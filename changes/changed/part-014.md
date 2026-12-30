# Changed — Bundle Modifications Report (Part 014 / 137)

- **Updated at**: `2026-12-31T03:58 JST`
- **Part**: `14 / 137` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (2872 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1074. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13688-L13711` → after: `L13688-L13711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13688-L13711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13688-L13711) · [Before (L13688-L13711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13688-L13711)

```diff
-           return xm
-         }
- 
-         function jV(mm) {
-           const xm = mm.toLowerCase();
-           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(xm) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(xm) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(xm) ? "explosion" : xm.length > 3 && xm.endsWith("s") && !xm.end … [truncated]
-         }
-         const qV = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
-           zV = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
-           LV = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
-           CV = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
-           RV = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
-           HV = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${GV}`, "gi"),
-           mD = /^\s*\((?:Place\s+)?P\d+\)/,
-           xD = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
- 
- ... (8 more removed lines; see GitHub link above)
+           return ED
+         }
+ 
+         function Zj(DD) {
+           const ED = DD.toLowerCase();
+           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(ED) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(ED) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(ED) ? "explosion" : ED.length > 3 && ED.endsWith("s") && !ED.end … [truncated]
+         }
+         const Oj = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
+           dj = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
+           DV = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
+           EV = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
+           aV = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
+           cV = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${Rj}`, "gi"),
+           mV = /^\s*\((?:Place\s+)?P\d+\)/,
+           kV = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 1075. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13713-L13722` → after: `L13713-L13722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13713-L13722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13713-L13722) · [Before (L13713-L13722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13713-L13722)

```diff
-           for (const Xm of mm.matchAll(HV)) {
-             var Qm, am;
-             const mm = null !== (Qm = Xm[1]) && void 0 !== Qm ? Qm : Xm[3],
-               Om = null !== (am = Xm[2]) && void 0 !== am ? am : Xm[4],
-               nm = Xm.index + Xm[0].search(/[(\-\d]/);
-             xm.some((mm => nm < mm.end && Xm.index + Xm[0].length > mm.start)) || xm.push({
-               x: Number(mm),
-               z: Number(Om),
-               start: nm,
-               end: Xm.index + Xm[0].length,
+           for (const mD of DD.matchAll(cV)) {
+             var aD, cD;
+             const DD = null !== (aD = mD[1]) && void 0 !== aD ? aD : mD[3],
+               kD = null !== (cD = mD[2]) && void 0 !== cD ? cD : mD[4],
+               TD = mD.index + mD[0].search(/[(\-\d]/);
+             ED.some((DD => TD < DD.end && mD.index + mD[0].length > DD.start)) || ED.push({
+               x: Number(DD),
+               z: Number(kD),
+               start: TD,
+               end: mD.index + mD[0].length,
```

#### 1076. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13726` → after: `L13726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13726) · [Before (L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13726)

```diff
-           return xm.sort(((mm, xm) => mm.start - xm.start))
+           return ED.sort(((DD, ED) => DD.start - ED.start))
```

#### 1077. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13729-L13730` → after: `L13729-L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13729-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13729-L13730) · [Before (L13729-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13729-L13730)

```diff
-         function aD(mm, xm, Qm) {
-           return mm >= Qm.x && mm < Qm.x + se && xm >= Qm.z && xm < Qm.z + se
+         function vV(DD, ED, aD) {
+           return DD >= aD.x && DD < aD.x + JS && ED >= aD.z && ED < aD.z + JS
```

#### 1078. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13733-L13734` → after: `L13733-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13733-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13733-L13734) · [Before (L13733-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13733-L13734)

```diff
-         function XD(mm) {
-           return new Set(mm.toLowerCase().split(/[^a-z\d]+/).filter((mm => "" !== mm)).map(jV))
+         function nV(DD) {
+           return new Set(DD.toLowerCase().split(/[^a-z\d]+/).filter((DD => "" !== DD)).map(Zj))
```

#### 1079. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13737-L13738` → after: `L13737-L13738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13737-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13737-L13738) · [Before (L13737-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13737-L13738)

```diff
-         function OD(mm, xm) {
-           return xm.words.some((xm => xm.length >= 3 && !LV.has(xm) && mm.has(xm)))
+         function sV(DD, ED) {
+           return ED.words.some((ED => ED.length >= 3 && !DV.has(ED) && DD.has(ED)))
```

#### 1080. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13741-L13743` → after: `L13741-L13743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13741-L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13741-L13743) · [Before (L13741-L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13741-L13743)

```diff
-         function nD(mm, xm) {
-           const Qm = new Set(xm.flatMap((xm => "" !== xm.category && mm.has(jV(xm.category)) ? [xm.category] : [])));
-           return 1 === Qm.size ? [...Qm][0] : null
+         function IV(DD, ED) {
+           const aD = new Set(ED.flatMap((ED => "" !== ED.category && DD.has(Zj(ED.category)) ? [ED.category] : [])));
+           return 1 === aD.size ? [...aD][0] : null
```

#### 1081. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13746-L13748` → after: `L13746-L13748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13746-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13746-L13748) · [Before (L13746-L13748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13746-L13748)

```diff
-         function gD(mm) {
-           const xm = "" === mm.category ? "" : ` in ${mm.category}`;
-           return null === mm.event ? `players spend time${xm}` : `\`${mm.event}\` events${xm} happen`
+         function uV(DD) {
+           const ED = "" === DD.category ? "" : ` in ${DD.category}`;
+           return null === DD.event ? `players spend time${ED}` : `\`${DD.event}\` events${ED} happen`
```

#### 1082. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13751-L13752` → after: `L13751-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13751-L13752) · [Before (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13751-L13752)

```diff
-         function YD(mm) {
-           return `x ${mm.x} to ${mm.x+se-1}, z ${mm.z} to ${mm.z+se-1}`
+         function yV(DD) {
+           return `x ${DD.x} to ${DD.x+JS-1}, z ${DD.z} to ${DD.z+JS-1}`
```

#### 1083. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13754` → after: `L13754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13754) · [Before (L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13754)

```diff
-         const vD = 4e3;
+         const SV = 4e3;
```

#### 1084. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13756-L13764` → after: `L13756-L13764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13756-L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13756-L13764) · [Before (L13756-L13764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13756-L13764)

```diff
-         function cD(mm) {
-           const xm = [];
-           let Qm = 0;
-           for (const am of mm.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
-             const Xm = am.index + 1;
-             xm.push({
-               sentence: mm.slice(Qm, Xm),
-               start: Qm
-             }), Qm = Xm
+         function CV(DD) {
+           const ED = [];
+           let aD = 0;
+           for (const cD of DD.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
+             const mD = cD.index + 1;
+             ED.push({
+               sentence: DD.slice(aD, mD),
+               start: aD
+             }), aD = mD
```

#### 1085. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13766-L13769` → after: `L13766-L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13766-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13766-L13769) · [Before (L13766-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13766-L13769)

```diff
-           return Qm < mm.length && xm.push({
-             sentence: mm.slice(Qm),
-             start: Qm
-           }), xm
+           return aD < DD.length && ED.push({
+             sentence: DD.slice(aD),
+             start: aD
+           }), ED
```

#### 1086. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13772-L13775` → after: `L13772-L13775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13772-L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13772-L13775) · [Before (L13772-L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13772-L13775)

```diff
-         function KD(mm, xm, Qm) {
-           if (mm.length > vD || 0 === xm.length) return [];
-           const am = [...mm.matchAll(/`[^`\n]*`/g)].map((mm => [mm.index, mm.index + mm[0].length])),
-             Xm = [];
+         function FV(DD, ED, aD) {
+           if (DD.length > SV || 0 === ED.length) return [];
+           const cD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => [DD.index, DD.index + DD[0].length])),
+             mD = [];
```

#### 1087. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13777-L13778` → after: `L13777-L13778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13777-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13777-L13778) · [Before (L13777-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13777-L13778)

```diff
-               sentence: Om,
-               start: nm
+               sentence: kD,
+               start: TD
```

#### 1088. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13780-L13791` → after: `L13780-L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13780-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13780-L13791) · [Before (L13780-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13780-L13791)

```diff
-             of cD(mm)) {
-             const mm = QD(Om);
-             if (0 === mm.length) continue;
-             const gm = XD(Om.replace(/\[\[[^\]\n]*\]\]/g, " ")),
-               Ym = qV.test(Om),
-               cm = nD(gm, xm),
-               Km = nm + Om.replace(/[\s*_]+$/, "").length;
-             for (const ym of mm) {
-               const mm = nm + ym.start;
-               if (am.some((xm => {
-                   let [Qm, am] = xm;
-                   return mm >= Qm && mm < am
+             of CV(DD)) {
+             const DD = TV(kD);
+             if (0 === DD.length) continue;
+             const vD = nV(kD.replace(/\[\[[^\]\n]*\]\]/g, " ")),
+               nD = Oj.test(kD),
+               sD = IV(vD, ED),
+               ID = TD + kD.replace(/[\s*_]+$/, "").length;
+             for (const uD of DD) {
+               const DD = TD + uD.start;
+               if (cD.some((ED => {
+                   let [aD, cD] = ED;
+                   return DD >= aD && DD < cD
```

#### 1089. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13793-L13798` → after: `L13793-L13798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13793-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13793-L13798) · [Before (L13793-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13793-L13798)

```diff
-               const em = eD(ym, gm, Ym && !yD(Om.slice(0, ym.start)), cm, xm, Qm);
-               null !== em && Xm.push({
-                 claim: em,
-                 start: mm,
-                 end: nm + ym.end,
-                 at: Km
+               const yD = VV(uD, vD, nD && !jV(kD.slice(0, uD.start)), sD, ED, aD);
+               null !== yD && mD.push({
+                 claim: yD,
+                 start: DD,
+                 end: TD + uD.end,
+                 at: ID
```

#### 1090. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13802` → after: `L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13802) · [Before (L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13802)

```diff
-           return Xm
+           return mD
```

#### 1091. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13805-L13807` → after: `L13805-L13807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13805-L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13805-L13807) · [Before (L13805-L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13805-L13807)

```diff
-         function yD(mm) {
-           const xm = zV.exec(mm);
-           return null !== xm && !qV.test(xm[0].replace(/^\S+/, ""))
+         function jV(DD) {
+           const ED = dj.exec(DD);
+           return null !== ED && !Oj.test(ED[0].replace(/^\S+/, ""))
```

#### 1092. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13810` → after: `L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13810) · [Before (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13810)

```diff
-         function eD(mm, xm, Qm, am, Xm, Om) {
+         function VV(DD, ED, aD, cD, mD, kD) {
```

#### 1093. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13812-L13819` → after: `L13812-L13819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13812-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13812-L13819) · [Before (L13812-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13812-L13819)

```diff
-             x: nm,
-             z: gm
-           } = mm, Ym = function(mm, xm, Qm) {
-             return Qm.flatMap((Qm => {
-               const am = Qm.spots.find((Qm => aD(mm, xm, Qm)));
-               return void 0 === am ? [] : [{
-                 layer: Qm,
-                 share: am.share
+             x: TD,
+             z: vD
+           } = DD, nD = function(DD, ED, aD) {
+             return aD.flatMap((aD => {
+               const cD = aD.spots.find((aD => vV(DD, ED, aD)));
+               return void 0 === cD ? [] : [{
+                 layer: aD,
+                 share: cD.share
```

#### 1094. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13821-L13823` → after: `L13821-L13823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13821-L13823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13821-L13823) · [Before (L13821-L13823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13821-L13823)

```diff
-             })).sort(((mm, xm) => xm.share - mm.share))
-           }(nm, gm, Xm);
-           if (0 === Ym.length) return null === Om || pV(nm, gm, Om) ? null : {
+             })).sort(((DD, ED) => ED.share - DD.share))
+           }(TD, vD, mD);
+           if (0 === nD.length) return null === kD || hj(TD, vD, kD) ? null : {
```

#### 1095. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13826` → after: `L13826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13826) · [Before (L13826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13826)

```diff
-           const cm = Ym.filter((mm => {
+           const sD = nD.filter((DD => {
```

#### 1096. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13828-L13830` → after: `L13828-L13830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13828-L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13828-L13830) · [Before (L13828-L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13828-L13830)

```diff
-               layer: xm
-             } = mm;
-             return !xm.isLoggingOnly
+               layer: ED
+             } = DD;
+             return !ED.isLoggingOnly
```

#### 1097. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13832` → after: `L13832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13832) · [Before (L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13832)

```diff
-           if (0 === cm.length) return {
+           if (0 === sD.length) return {
```

#### 1098. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13834` → after: `L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13834) · [Before (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13834)

```diff
-             event: Ym[0].layer.event
+             event: nD[0].layer.event
```

#### 1099. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13836-L13837` → after: `L13836-L13837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13836-L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13836-L13837) · [Before (L13836-L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13836-L13837)

```diff
-           if (!Qm) return null;
-           if (cm.some((mm => {
+           if (!aD) return null;
+           if (sD.some((DD => {
```

#### 1100. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13839-L13841` → after: `L13839-L13841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13839-L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13839-L13841) · [Before (L13839-L13841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13839-L13841)

```diff
-                 layer: Qm
-               } = mm;
-               return null !== Qm.event && OD(xm, Qm)
+                 layer: aD
+               } = DD;
+               return null !== aD.event && sV(ED, aD)
```

#### 1101. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13843-L13846` → after: `L13843-L13846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13843-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13843-L13846) · [Before (L13843-L13846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13843-L13846)

```diff
-           const Km = Xm.filter((mm => mm.isDeath && !mm.isLoggingOnly)),
-             ym = Km.filter((mm => OD(xm, mm))),
-             em = ym.length > 0 ? ym : Km;
-           if (cm.some((mm => {
+           const ID = mD.filter((DD => DD.isDeath && !DD.isLoggingOnly)),
+             uD = ID.filter((DD => sV(ED, DD))),
+             yD = uD.length > 0 ? uD : ID;
+           if (sD.some((DD => {
```

#### 1102. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13848-L13850` → after: `L13848-L13850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13848-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13848-L13850) · [Before (L13848-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13848-L13850)

```diff
-                 layer: xm
-               } = mm;
-               return em.includes(xm)
+                 layer: ED
+               } = DD;
+               return yD.includes(ED)
```

#### 1103. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13852-L13855` → after: `L13852-L13855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13852-L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13852-L13855) · [Before (L13852-L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13852-L13855)

```diff
-           const Fm = cm[0].layer,
-             bm = (mm, xm) => null === xm ? [] : mm.filter((mm => mm.category === xm)),
-             Vm = [bm(em, am), bm(em, Fm.category), em].find((mm => mm.length > 0)),
-             Dm = void 0 === Vm ? null : Vm.reduce(((mm, xm) => xm.total > mm.total ? xm : mm));
+           const SD = sD[0].layer,
+             CD = (DD, ED) => null === ED ? [] : DD.filter((DD => DD.category === ED)),
+             FD = [CD(yD, cD), CD(yD, SD.category), yD].find((DD => DD.length > 0)),
+             jD = void 0 === FD ? null : FD.reduce(((DD, ED) => ED.total > DD.total ? ED : DD));
```

#### 1104. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13858-L13862` → after: `L13858-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13858-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13858-L13862) · [Before (L13858-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13858-L13862)

```diff
-             other: gD(Fm),
-             subject: null === Dm ? null : {
-               event: Dm.event,
-               category: Dm.category,
-               text: (um = Dm.spots[0], Pm = mm.isRange, Pm ? YD(um) : `x ${um.x}, z ${um.z}`),
+             other: uV(SD),
+             subject: null === jD ? null : {
+               event: jD.event,
+               category: jD.category,
+               text: (VD = jD.spots[0], eD = DD.isRange, eD ? yV(VD) : `x ${VD.x}, z ${VD.z}`),
```

#### 1105. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13864-L13865` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13864-L13865) · [Before (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13864-L13865)

```diff
-                 x: Dm.spots[0].x,
-                 z: Dm.spots[0].z
+                 x: jD.spots[0].x,
+                 z: jD.spots[0].z
```

#### 1106. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13869` → after: `L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13869) · [Before (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13869)

```diff
-           var um, Pm
+           var VD, eD
```

#### 1107. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13872-L13875` → after: `L13872-L13875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13872-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13872-L13875) · [Before (L13872-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13872-L13875)

```diff
-         function FD(mm) {
-           var xm, Qm, am;
-           const Xm = null === (xm = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(mm)) || void 0 === xm ? void 0 : xm[1];
-           return null !== (Qm = null !== Xm && void 0 !== Xm ? Xm : null === (am = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(mm)) || void 0 === am ? void 0 : am[0]) && void 0 !== Qm ? Qm : nul … [truncated]
+         function eV(DD) {
+           var ED, aD, cD;
+           const mD = null === (ED = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(DD)) || void 0 === ED ? void 0 : ED[1];
+           return null !== (aD = null !== mD && void 0 !== mD ? mD : null === (cD = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(DD)) || void 0 === cD ? void 0 : cD[0]) && void 0 !== aD ? aD : nul … [truncated]
```

#### 1108. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13878-L13880` → after: `L13878-L13880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13878-L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13878-L13880) · [Before (L13878-L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13878-L13880)

```diff
-         function bD(mm, xm, Qm, am) {
-           if (0 === xm.length) return {
-             markdown: mm,
+         function bV(DD, ED, aD, cD) {
+           if (0 === ED.length) return {
+             markdown: DD,
```

#### 1109. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13883-L13893` → after: `L13883-L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13883-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13883-L13893) · [Before (L13883-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13883-L13893)

```diff
-           const Xm = [],
-             Om = YV(mm, (mm => function(mm, xm, Qm, am, Xm) {
-               const Om = KD(mm, xm, Qm);
-               if (0 === Om.length) return mm;
-               let nm = mm;
-               const gm = [],
-                 Ym = (mm, xm, Qm) => {
-                   gm.push({
-                     start: mm,
-                     shift: Qm.length - (xm - mm)
-                   }), nm = nm.slice(0, mm) + Qm + nm.slice(xm)
+           const mD = [],
+             kD = yj(DD, (DD => function(DD, ED, aD, cD, mD) {
+               const kD = FV(DD, ED, aD);
+               if (0 === kD.length) return DD;
+               let TD = DD;
+               const vD = [],
+                 nD = (DD, ED, aD) => {
+                   vD.push({
+                     start: DD,
+                     shift: aD.length - (ED - DD)
+                   }), TD = TD.slice(0, DD) + aD + TD.slice(ED)
```

#### 1110. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13895-L13896` → after: `L13895-L13896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13895-L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13895-L13896) · [Before (L13895-L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13895-L13896)

```diff
-               for (const Fm of [...Om].reverse()) {
-                 var cm, Km, ym;
+               for (const SD of [...kD].reverse()) {
+                 var sD, ID, uD;
```

#### 1111. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13898-L13903` → after: `L13898-L13903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13898-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13898-L13903) · [Before (L13898-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13898-L13903)

```diff
-                   claim: mm
-                 } = Fm, xm = nm.slice(Fm.end), Qm = null !== (cm = null === (Km = mD.exec(xm)) || void 0 === Km ? void 0 : Km[0]) && void 0 !== cm ? cm : "", Om = xD.exec(xm.slice(Qm.length)), bm = null !== (ym = null === Om || void 0 === Om ? void 0 : Om[0]) && void 0 !== ym ? y … [truncated]
-                 if ("otherLayer" === mm.kind) {
-                   var em;
-                   if (null === mm.subject) continue;
-                   const xm = gm.reduce(((mm, xm) => {
+                   claim: DD
+                 } = SD, ED = TD.slice(SD.end), aD = null !== (sD = null === (ID = mV.exec(ED)) || void 0 === ID ? void 0 : ID[0]) && void 0 !== sD ? sD : "", kD = kV.exec(ED.slice(aD.length)), CD = null !== (uD = null === kD || void 0 === kD ? void 0 : kD[0]) && void 0 !== uD ? u … [truncated]
+                 if ("otherLayer" === DD.kind) {
+                   var yD;
+                   if (null === DD.subject) continue;
+                   const ED = vD.reduce(((DD, ED) => {
```

#### 1112. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13905-L13929` → after: `L13905-L13929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13905-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13905-L13929) · [Before (L13905-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13905-L13929)

```diff
-                         start: Qm,
-                         shift: am
-                       } = xm;
-                       return Qm < Fm.at ? mm + am : mm
-                     }), Fm.at),
-                     Qm = nm.slice(0, xm),
-                     am = Qm.slice(0, Fm.start) + Qm.slice(Fm.end + Vm);
-                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(am) || CV.test(am)) continue;
-                   const cm = "" === mm.subject.category ? "" : ` in ${mm.subject.category}`,
-                     Km = void 0 !== (null === Om || void 0 === Om ? void 0 : Om[3]),
-                     ym = null === Om ? "" : `${null!==(em=Om[1])&&void 0!==em?em:""}${Km?" (":", "}where the most \`${mm.subject.event}\` events${cm} happen${Km&&Om[0].endsWith(")")?")":""}`,
-                     bm = null !== Om && !Km && /^\s+[a-z]/i.test(nm.slice(Fm.end + Vm)),
-                     Dm = mm.subject.text + ym + (bm ? "," : "");
-                   Xm.push({
-                     from: nm.slice(Fm.start, Fm.end + Vm),
-                     to: Dm,
- ... (9 more removed lines; see GitHub link above)
+                         start: aD,
+                         shift: cD
+                       } = ED;
+                       return aD < SD.at ? DD + cD : DD
+                     }), SD.at),
+                     aD = TD.slice(0, ED),
+                     cD = aD.slice(0, SD.start) + aD.slice(SD.end + FD);
+                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(cD) || EV.test(cD)) continue;
+                   const sD = "" === DD.subject.category ? "" : ` in ${DD.subject.category}`,
+                     ID = void 0 !== (null === kD || void 0 === kD ? void 0 : kD[3]),
+                     uD = null === kD ? "" : `${null!==(yD=kD[1])&&void 0!==yD?yD:""}${ID?" (":", "}where the most \`${DD.subject.event}\` events${sD} happen${ID&&kD[0].endsWith(")")?")":""}`,
+                     CD = null !== kD && !ID && /^\s+[a-z]/i.test(TD.slice(SD.end + FD)),
+                     jD = DD.subject.text + uD + (CD ? "," : "");
+                   mD.push({
+                     from: TD.slice(SD.start, SD.end + FD),
+                     to: jD,
+ ... (9 more added lines; see GitHub link above)
```

#### 1113. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13932` → after: `L13932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13932) · [Before (L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13932)

```diff
-                   }), Ym(xm, Fm.end + Vm + Qm, "")
+                   }), nD(ED, SD.end + FD + aD, "")
```

#### 1114. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13935-L13936` → after: `L13935-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13935-L13936) · [Before (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13935-L13936)

```diff
-               return nm
-             }(mm, xm, Qm, am, Xm)));
+               return TD
+             }(DD, ED, aD, cD, mD)));
```

#### 1115. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13938-L13939` → after: `L13938-L13939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13938-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13938-L13939) · [Before (L13938-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13938-L13939)

```diff
-             markdown: 0 === Xm.length ? mm : Om,
-             repairs: Xm
+             markdown: 0 === mD.length ? DD : kD,
+             repairs: mD
```

#### 1116. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13942-L13947` → after: `L13942-L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13942-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13942-L13947) · [Before (L13942-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13942-L13947)

```diff
-         const VD = "\\d{1,3}(?:,\\d{3})+|\\d+",
-           DD = new RegExp(`\\bof (${VD}) players(?: \\([^)]*\\))? at (.+?), (${VD}) reached (.+?)(?: or a later one)? \\(`, "g"),
-           uD = new RegExp(`^- (.+?) \u2192 (.+?): (${VD}) of (${VD}) players\\b`),
-           PD = /\bsince logging began\b|\ball[- ]time\b/i,
-           tD = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${VD})(?= players\\b| \\(|\\s*$)`, "g"),
-           JD = /(\d+(?:\.\d+)?) times the median\b/g;
+         const WV = "\\d{1,3}(?:,\\d{3})+|\\d+",
+           wV = new RegExp(`\\bof (${WV}) players(?: \\([^)]*\\))? at (.+?), (${WV}) reached (.+?)(?: or a later one)? \\(`, "g"),
+           MV = new RegExp(`^- (.+?) \u2192 (.+?): (${WV}) of (${WV}) players\\b`),
+           AV = /\bsince logging began\b|\ball[- ]time\b/i,
+           PV = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${WV})(?= players\\b| \\(|\\s*$)`, "g"),
+           NV = /(\d+(?:\.\d+)?) times the median\b/g;
```

#### 1117. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13949-L13950` → after: `L13949-L13950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13949-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13949-L13950) · [Before (L13949-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13949-L13950)

```diff
-         function AD(mm) {
-           return Number(mm.replace(/,/g, ""))
+         function GV(DD) {
+           return Number(DD.replace(/,/g, ""))
```

#### 1118. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13953-L13954` → after: `L13953-L13954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13953-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13953-L13954) · [Before (L13953-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13953-L13954)

```diff
-         function ZD(mm) {
-           return (0, AY.k)(mm).trim().toLowerCase()
+         function tV(DD) {
+           return (0, Wn.i)(DD).trim().toLowerCase()
```

#### 1119. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13957-L13962` → after: `L13957-L13962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13957-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13957-L13962) · [Before (L13957-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13957-L13962)

```diff
-         function kD(mm, xm) {
-           var Qm, am, Xm, Om, nm;
-           const gm = null === (Qm = mm[xm.event]) || void 0 === Qm ? void 0 : Qm.trim(),
-             Ym = -1 === xm.value ? "" : null !== (am = null === (Xm = mm[xm.value]) || void 0 === Xm ? void 0 : Xm.trim()) && void 0 !== am ? am : "",
-             cm = new RegExp(`^(${VD})\\b`).exec(null !== (Om = null === (nm = mm[xm.players]) || void 0 === nm ? void 0 : nm.trim()) && void 0 !== Om ? Om : "");
-           return void 0 === gm || "" === gm || null === cm ? null : [AD(cm[1]), "" === Ym ? gm : `${gm}: ${Ym}`]
+         function KV(DD, ED) {
+           var aD, cD, mD, kD, TD;
+           const vD = null === (aD = DD[ED.event]) || void 0 === aD ? void 0 : aD.trim(),
+             nD = -1 === ED.value ? "" : null !== (cD = null === (mD = DD[ED.value]) || void 0 === mD ? void 0 : mD.trim()) && void 0 !== cD ? cD : "",
+             sD = new RegExp(`^(${WV})\\b`).exec(null !== (kD = null === (TD = DD[ED.players]) || void 0 === TD ? void 0 : TD.trim()) && void 0 !== kD ? kD : "");
+           return void 0 === vD || "" === vD || null === sD ? null : [GV(sD[1]), "" === nD ? vD : `${vD}: ${nD}`]
```

#### 1120. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13965-L13972` → after: `L13965-L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13965-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13965-L13972) · [Before (L13965-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13965-L13972)

```diff
-         function oD(mm) {
-           const xm = new Map,
-             Qm = new Map,
-             am = new Set,
-             Xm = (mm, xm) => {
-               var am;
-               const Xm = null !== (am = Qm.get(mm)) && void 0 !== am ? am : [];
-               Xm.includes(xm) || Qm.set(mm, [...Xm, xm])
+         function HV(DD) {
+           const ED = new Map,
+             aD = new Map,
+             cD = new Set,
+             mD = (DD, ED) => {
+               var cD;
+               const mD = null !== (cD = aD.get(DD)) && void 0 !== cD ? cD : [];
+               mD.includes(ED) || aD.set(DD, [...mD, ED])
```

#### 1121. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13974-L13975` → after: `L13974-L13975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13974-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13974-L13975) · [Before (L13974-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13974-L13975)

```diff
-             Om = mm => {
-               xm.set(`${ZD(mm.from)} > ${ZD(mm.to)}`, mm)
+             kD = DD => {
+               ED.set(`${tV(DD.from)} > ${tV(DD.to)}`, DD)
```

#### 1122. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13977-L13988` → after: `L13977-L13988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13977-L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13977-L13988) · [Before (L13977-L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13977-L13988)

```diff
-           let nm = null;
-           for (const gm of mm.split(/\r?\n/)) {
-             for (const xm of (0, MO.e)(gm, JD, MO.r)) am.add(Number(xm[1]));
-             if (gm.startsWith("|")) {
-               const mm = gm.split("|"),
-                 xm = mm.findIndex((mm => PD.test(mm))),
-                 Qm = mm.findIndex((mm => /^\s*event\s*$/i.test(mm)));
-               if (-1 !== xm && -1 !== Qm) {
-                 nm = {
-                   event: Qm,
-                   value: mm.findIndex((mm => /^\s*value\s*$/i.test(mm))),
-                   players: xm
+           let TD = null;
+           for (const vD of DD.split(/\r?\n/)) {
+             for (const ED of (0, lk.g)(vD, NV, lk.p)) cD.add(Number(ED[1]));
+             if (vD.startsWith("|")) {
+               const DD = vD.split("|"),
+                 ED = DD.findIndex((DD => AV.test(DD))),
+                 aD = DD.findIndex((DD => /^\s*event\s*$/i.test(DD)));
+               if (-1 !== ED && -1 !== aD) {
+                 TD = {
+                   event: aD,
+                   value: DD.findIndex((DD => /^\s*value\s*$/i.test(DD))),
+                   players: ED
```

#### 1123. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13992-L13993` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13992-L13993) · [Before (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13992-L13993)

```diff
-               const am = null === nm ? null : kD(mm, nm);
-               null !== am && Xm(...am);
+               const cD = null === TD ? null : KV(DD, TD);
+               null !== cD && mD(...cD);
```

#### 1124. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13996-L14002` → after: `L13996-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13996-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L13996-L14002) · [Before (L13996-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L13996-L14002)

```diff
-             nm = null;
-             const mm = uD.exec(gm);
-             null !== mm && Om({
-               from: mm[1],
-               to: mm[2],
-               fromPlayers: AD(mm[4]),
-               toPlayers: AD(mm[3])
+             TD = null;
+             const DD = MV.exec(vD);
+             null !== DD && kD({
+               from: DD[1],
+               to: DD[2],
+               fromPlayers: GV(DD[4]),
+               toPlayers: GV(DD[3])
```

#### 1125. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14004-L14008` → after: `L14004-L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14004-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14004-L14008) · [Before (L14004-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14004-L14008)

```diff
-             for (const xm of gm.matchAll(DD)) Om({
-               from: xm[2],
-               to: xm[4],
-               fromPlayers: AD(xm[1]),
-               toPlayers: AD(xm[3])
+             for (const ED of vD.matchAll(wV)) kD({
+               from: ED[2],
+               to: ED[4],
+               fromPlayers: GV(ED[1]),
+               toPlayers: GV(ED[3])
```

#### 1126. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14010-L14012` → after: `L14010-L14012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14010-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14010-L14012) · [Before (L14010-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14010-L14012)

```diff
-             for (const xm of (0, MO.x)(gm, /\s+(?=[A-Z])/g, (0, MO.t)(".;")))
-               if (PD.test(xm))
-                 for (const mm of xm.matchAll(tD)) Xm(AD(mm[2]), mm[1].trim())
+             for (const ED of (0, lk.z)(vD, /\s+(?=[A-Z])/g, (0, lk.t)(".;")))
+               if (AV.test(ED))
+                 for (const DD of ED.matchAll(PV)) mD(GV(DD[2]), DD[1].trim())
```

#### 1127. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14015-L14046` → after: `L14015-L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14015-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14015-L14046) · [Before (L14015-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14015-L14046)

```diff
-             steps: [...xm.values()],
-             allTimeEvents: Qm,
-             ratios: am
-           }
-         }
- 
-         function SD(mm) {
-           const xm = (0, AY.k)(mm).trim(),
-             Qm = xm.lastIndexOf(": ");
-           if (Qm <= 0) return [xm];
-           const am = xm.slice(0, Qm),
-             Xm = xm.slice(Qm + 2);
-           return /^-?\d+$/.test(Xm) ? [xm, ...(0, lO.K)(am, Xm)] : /[a-z]{3}/i.test(Xm) ? [xm, Xm] : [xm]
-         }
- 
-         function TD(mm, xm) {
- ... (16 more removed lines; see GitHub link above)
+             steps: [...ED.values()],
+             allTimeEvents: aD,
+             ratios: cD
+           }
+         }
+ 
+         function QV(DD) {
+           const ED = (0, Wn.i)(DD).trim(),
+             aD = ED.lastIndexOf(": ");
+           if (aD <= 0) return [ED];
+           const cD = ED.slice(0, aD),
+             mD = ED.slice(aD + 2);
+           return /^-?\d+$/.test(mD) ? [ED, ...(0, fk.G)(cD, mD)] : /[a-z]{3}/i.test(mD) ? [ED, mD] : [ED]
+         }
+ 
+         function rV(DD, ED) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1128. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14048-L14054` → after: `L14048-L14054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14048-L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14048-L14054) · [Before (L14048-L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14048-L14054)

```diff
-               cm = Qm.allTimeEvents.get(gm);
-             if (!Ym || !xm.has(gm) || void 0 === cm) return [];
-             const Km = mm.slice(...(0, lO.N)(mm, Om)),
-               ym = new Set((0, MO.e)(Km, rD, dD).flatMap((mm => {
-                 var am;
-                 const Xm = AD(mm[1]);
-                 return xm.has(Xm) ? (null !== (am = Qm.allTimeEvents.get(Xm)) && void 0 !== am ? am : []).map(ZD) : []
+               sD = aD.allTimeEvents.get(vD);
+             if (!nD || !ED.has(vD) || void 0 === sD) return [];
+             const ID = DD.slice(...(0, fk.H)(DD, kD)),
+               uD = new Set((0, lk.g)(ID, qV, BV).flatMap((DD => {
+                 var cD;
+                 const mD = GV(DD[1]);
+                 return ED.has(mD) ? (null !== (cD = aD.allTimeEvents.get(mD)) && void 0 !== cD ? cD : []).map(tV) : []
```

#### 1129. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14056-L14059` → after: `L14056-L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14056-L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14056-L14059) · [Before (L14056-L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14056-L14059)

```diff
-               em = new Set(cm.map(ZD)),
-               Fm = Qm.steps.find((mm => {
-                 const xm = TD(Km, mm.to) && !ym.has(ZD(mm.to));
-                 return em.has(ZD(mm.from)) && (xm || (0, MO.e)(Km, new RegExp(`${mm.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, MO.k)("\\d,")).length > 0)
+               yD = new Set(sD.map(tV)),
+               SD = aD.steps.find((DD => {
+                 const ED = rV(ID, DD.to) && !uD.has(tV(DD.to));
+                 return yD.has(tV(DD.from)) && (ED || (0, lk.g)(ID, new RegExp(`${DD.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, lk.j)("\\d,")).length > 0)
```

#### 1130. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14061-L14064` → after: `L14061-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14061-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14061-L14064) · [Before (L14061-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14061-L14064)

```diff
-             if (void 0 !== Fm) return Fm.fromPlayers === gm ? [] : [{
-               start: Om,
-               end: nm,
-               text: Fm.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== SD) return SD.fromPlayers === vD ? [] : [{
+               start: kD,
+               end: TD,
+               text: SD.fromPlayers.toLocaleString("en-US")
```

#### 1131. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14066-L14078` → after: `L14066-L14078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14066-L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14066-L14078) · [Before (L14066-L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14066-L14078)

```diff
-             const bm = Qm.steps.some((mm => [mm.from, mm.to].some((mm => function(mm, xm) {
-                 return SD(xm).some((xm => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,lO.G)(xm)}(?![\\w]|\\.\\d)`, "i").test(mm)))
-               }(Km, mm))))),
-               Vm = Qm.steps.some((mm => [mm.from, mm.to].some((mm => ym.has(ZD(mm)) && TD(Km, mm)))));
-             if (!bm || Vm || /\bthan\b/i.test(Km)) return [];
-             const Dm = function(mm, xm, Qm) {
-               const am = mm.lastIndexOf("(", xm),
-                 Xm = mm.indexOf(")", Qm);
-               if (-1 !== am && -1 !== Xm && !mm.slice(am, Xm).includes(")")) {
-                 const xm = sD.exec(mm.slice(0, Xm + 1));
-                 if (null !== xm && xm.index <= am && xm.index + xm[0].length === Xm + 1) return {
-                   start: xm.index,
-                   end: Xm + 1,
+             const CD = aD.steps.some((DD => [DD.from, DD.to].some((DD => function(DD, ED) {
+                 return QV(ED).some((ED => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,fk.B)(ED)}(?![\\w]|\\.\\d)`, "i").test(DD)))
+               }(ID, DD))))),
+               FD = aD.steps.some((DD => [DD.from, DD.to].some((DD => uD.has(tV(DD)) && rV(ID, DD)))));
+             if (!CD || FD || /\bthan\b/i.test(ID)) return [];
+             const jD = function(DD, ED, aD) {
+               const cD = DD.lastIndexOf("(", ED),
+                 mD = DD.indexOf(")", aD);
+               if (-1 !== cD && -1 !== mD && !DD.slice(cD, mD).includes(")")) {
+                 const ED = JV.exec(DD.slice(0, mD + 1));
+                 if (null !== ED && ED.index <= cD && ED.index + ED[0].length === mD + 1) return {
+                   start: ED.index,
+                   end: mD + 1,
```

#### 1132. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14082-L14091` → after: `L14082-L14091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14082-L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14082-L14091) · [Before (L14082-L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14082-L14091)

```diff
-               if (!GD.test(mm.slice(Qm))) return null;
-               const Om = fD.exec(mm.slice(0, xm)),
-                 nm = null === Om ? xm : Om.index,
-                 gm = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(mm.slice(0, nm)),
-                 Ym = mm.slice(Qm).replace(/^\s+(?:of\s+)?/i, ""),
-                 cm = mm.length - Ym.length;
-               return gm ? {
-                 start: nm,
-                 end: cm + 1,
-                 text: Ym.charAt(0).toUpperCase()
+               if (!RV.test(DD.slice(aD))) return null;
+               const kD = XV.exec(DD.slice(0, ED)),
+                 TD = null === kD ? ED : kD.index,
+                 vD = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(DD.slice(0, TD)),
+                 nD = DD.slice(aD).replace(/^\s+(?:of\s+)?/i, ""),
+                 sD = DD.length - nD.length;
+               return vD ? {
+                 start: TD,
+                 end: sD + 1,
+                 text: nD.charAt(0).toUpperCase()
```

#### 1133. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14093-L14094` → after: `L14093-L14094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14093-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14093-L14094) · [Before (L14093-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14093-L14094)

```diff
-                 start: nm,
-                 end: cm,
+                 start: TD,
+                 end: sD,
```

#### 1134. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14097-L14098` → after: `L14097-L14098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14097-L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14097-L14098) · [Before (L14097-L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14097-L14098)

```diff
-             }(mm, Om, nm);
-             return null === Dm ? [] : [Dm]
+             }(DD, kD, TD);
+             return null === jD ? [] : [jD]
```

#### 1135. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14101-L14111` → after: `L14101-L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14101-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14101-L14111) · [Before (L14101-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14101-L14111)

```diff
-         const UD = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           ND = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function wD(mm, xm, Qm) {
-           return 0 === xm.ratios.size ? [] : (0, MO.e)(mm, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, MO.r).flatMap((am => {
-             var Xm;
-             const Om = am.index + am[0].length,
-               nm = UD.exec(mm.slice(Om)),
-               gm = Qm.every((mm => {
-                 let [xm, Qm] = mm;
-                 return Qm <= am.index || xm >= Om
+         const LV = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           xV = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function iV(DD, ED, aD) {
+           return 0 === ED.ratios.size ? [] : (0, lk.g)(DD, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, lk.p).flatMap((cD => {
+             var mD;
+             const kD = cD.index + cD[0].length,
+               TD = LV.exec(DD.slice(kD)),
+               vD = aD.every((DD => {
+                 let [ED, aD] = DD;
+                 return aD <= cD.index || ED >= kD
```

#### 1136. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14113-L14118` → after: `L14113-L14118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14113-L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14113-L14118) · [Before (L14113-L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14113-L14118)

```diff
-             if (null === nm || !gm || !xm.ratios.has(Number(am[1]))) return [];
-             const Ym = null !== (Xm = nm[2]) && void 0 !== Xm ? Xm : "";
-             return ("" === Ym || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Ym)) && ("" !== Ym || ND.test(mm.slice(Math.max(0, am.index - 80), am.index))) ? [{
-               start: Om,
-               end: Om + nm[0].length,
-               text: `${nm[1]}as many${Ym} as`
+             if (null === TD || !vD || !ED.ratios.has(Number(cD[1]))) return [];
+             const nD = null !== (mD = TD[2]) && void 0 !== mD ? mD : "";
+             return ("" === nD || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(nD)) && ("" !== nD || xV.test(DD.slice(Math.max(0, cD.index - 80), cD.index))) ? [{
+               start: kD,
+               end: kD + TD[0].length,
+               text: `${TD[1]}as many${nD} as`
```

#### 1137. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14122-L14148` → after: `L14122-L14148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14122-L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14122-L14148) · [Before (L14122-L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14122-L14148)

```diff
-         const ID = 50,
-           ED = ZY,
-           BD = 3,
-           pD = .1,
-           lD = .05,
-           MD = 2,
-           iD = 7,
-           WD = 7,
-           jD = 14,
-           qD = 7,
-           zD = 2;
- 
-         function LD(mm) {
-           var xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em;
-           const Fm = Ze(mm),
-             bm = mm.stats,
- ... (11 more removed lines; see GitHub link above)
+         const zV = 50,
+           fV = wn,
+           lV = 3,
+           hV = .1,
+           YV = .05,
+           UV = 2,
+           pV = 7,
+           gV = 7,
+           ZV = 14,
+           OV = 7,
+           dV = 2;
+ 
+         function De(DD) {
+           var ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD;
+           const SD = tS(DD),
+             CD = DD.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1138. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14150-L14151` → after: `L14150-L14151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14150-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14150-L14151) · [Before (L14150-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14150-L14151)

```diff
-               isBranch: !mm.isChain,
-               isOrLater: mm.isOrLater,
+               isBranch: !DD.isChain,
+               isOrLater: DD.isOrLater,
```

#### 1139. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14154-L14162` → after: `L14154-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14154-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14154-L14162) · [Before (L14154-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14154-L14162)

```diff
-             Am = Fm.progressions.flatMap((mm => {
-               const xm = xm => (0, AY.i)(mm.eventType, xm);
-               return mm.steps.flatMap((Qm => Qm.reached !== Qm.to.players ? [] : [{
-                 from: xm(Qm.from.value),
-                 to: xm(Qm.to.value),
-                 fromPlayers: Qm.from.players,
-                 toPlayers: Qm.to.players,
-                 share: 100 * Qm.share,
-                 group: `${mm.gameCategory}/${mm.eventType}`,
+             wD = SD.progressions.flatMap((DD => {
+               const ED = ED => (0, Wn.g)(DD.eventType, ED);
+               return DD.steps.flatMap((aD => aD.reached !== aD.to.players ? [] : [{
+                 from: ED(aD.from.value),
+                 to: ED(aD.to.value),
+                 fromPlayers: aD.from.players,
+                 toPlayers: aD.to.players,
+                 share: 100 * aD.share,
+                 group: `${DD.gameCategory}/${DD.eventType}`,
```

#### 1140. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14166-L14167` → after: `L14166-L14167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14166-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14166-L14167) · [Before (L14166-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14166-L14167)

```diff
-                   gameCategory: mm.gameCategory,
-                   eventType: mm.eventType,
+                   gameCategory: DD.gameCategory,
+                   eventType: DD.eventType,
```

#### 1141. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14172-L14173` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14172-L14173) · [Before (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14172-L14173)

```diff
-           let Zm = null;
-           if ("dropoff" === (null === tm || void 0 === tm ? void 0 : tm.kind)) Zm = {
+           let MD = null;
+           if ("dropoff" === (null === bD || void 0 === bD ? void 0 : bD.kind)) MD = {
```

#### 1142. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14175` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14175) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14175)

```diff
-             minute: tm.minute.minute
+             minute: bD.minute.minute
```

#### 1143. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14177` → after: `L14177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14177) · [Before (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14177)

```diff
-           else if ("flowStep" === (null === tm || void 0 === tm ? void 0 : tm.kind)) Zm = {
+           else if ("flowStep" === (null === bD || void 0 === bD ? void 0 : bD.kind)) MD = {
```

#### 1144. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14179-L14180` → after: `L14179-L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14179-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14179-L14180) · [Before (L14179-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14179-L14180)

```diff
-             from: (0, AY.k)(tm.step.from),
-             to: (0, AY.k)(tm.step.to)
+             from: (0, Wn.i)(bD.step.from),
+             to: (0, Wn.i)(bD.step.to)
```

#### 1145. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14182) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14182)

```diff
-           else if ("progressStep" === (null === tm || void 0 === tm ? void 0 : tm.kind)) {
+           else if ("progressStep" === (null === bD || void 0 === bD ? void 0 : bD.kind)) {
```

#### 1146. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14184-L14186` → after: `L14184-L14186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14184-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14184-L14186) · [Before (L14184-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14184-L14186)

```diff
-               eventType: mm
-             } = tm.progression;
-             Zm = {
+               eventType: DD
+             } = bD.progression;
+             MD = {
```

#### 1147. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14188-L14189` → after: `L14188-L14189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14188-L14189) · [Before (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14188-L14189)

```diff
-               from: (0, AY.i)(mm, tm.step.from.value),
-               to: (0, AY.i)(mm, tm.step.to.value)
+               from: (0, Wn.g)(DD, bD.step.from.value),
+               to: (0, Wn.g)(DD, bD.step.to.value)
```

#### 1148. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14191` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14191) · [Before (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14191)

```diff
-           } else "playsFalling" === (null === tm || void 0 === tm ? void 0 : tm.kind) && (Zm = {
+           } else "playsFalling" === (null === bD || void 0 === bD ? void 0 : bD.kind) && (MD = {
```

#### 1149. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14194-L14197` → after: `L14194-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14194-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14194-L14197) · [Before (L14194-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14194-L14197)

```diff
-           const km = null === bm ? [] : (0, nx.R)(bm).slice(-jD),
-             om = null !== (nm = null === Vm || void 0 === Vm ? void 0 : Vm.avgSessionMs) && void 0 !== nm ? nm : null,
-             Sm = null !== (gm = null === Vm || void 0 === Vm ? void 0 : Vm.sessionsPerPlayer) && void 0 !== gm ? gm : null,
-             Tm = null !== (Ym = null === Vm || void 0 === Vm ? void 0 : Vm.avgDailyPlays) && void 0 !== Ym ? Ym : null;
+           const AD = null === CD ? [] : (0, kE.db)(CD).slice(-ZV),
+             PD = null !== (TD = null === FD || void 0 === FD ? void 0 : FD.avgSessionMs) && void 0 !== TD ? TD : null,
+             ND = null !== (vD = null === FD || void 0 === FD ? void 0 : FD.sessionsPerPlayer) && void 0 !== vD ? vD : null,
+             GD = null !== (nD = null === FD || void 0 === FD ? void 0 : FD.avgDailyPlays) && void 0 !== nD ? nD : null;
```

#### 1150. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14199-L14204` → after: `L14199-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14199-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14199-L14204) · [Before (L14199-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14199-L14204)

```diff
-             dailyPlays: Tm,
-             weeklyPlayers: null === bm || bm.rankingWindow.days !== WD ? null : bm.rankingWindow.uniquePlayers,
-             sessions: null === um || null === Pm ? null : {
-               days: um.days,
-               percents: Pm.points.map((mm => mm.percent)),
-               typicalPercents: null !== (cm = null === (Km = mm.baseline) || void 0 === Km ? void 0 : Km.dropoffCurve.survivalPercents.map((mm => mm.p50))) && void 0 !== cm ? cm : []
+             dailyPlays: GD,
+             weeklyPlayers: null === CD || CD.rankingWindow.days !== gV ? null : CD.rankingWindow.uniquePlayers,
+             sessions: null === VD || null === eD ? null : {
+               days: VD.days,
+               percents: eD.points.map((DD => DD.percent)),
+               typicalPercents: null !== (sD = null === (ID = DD.baseline) || void 0 === ID ? void 0 : ID.dropoffCurve.survivalPercents.map((DD => DD.p50))) && void 0 !== sD ? sD : []
```

#### 1151. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14206-L14208` → after: `L14206-L14208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14206-L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14206-L14208) · [Before (L14206-L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14206-L14208)

```diff
-             averageSessionMinutes: null === om ? null : {
-               now: om / 6e4,
-               typical: null === Dm ? null : Dm.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === PD ? null : {
+               now: PD / 6e4,
+               typical: null === jD ? null : jD.sessionMs.p50 / 6e4
```

#### 1152. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14210-L14213` → after: `L14210-L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14210-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14210-L14213) · [Before (L14210-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14210-L14213)

```diff
-             sessionsPerPlayer: null === Sm || null === bm ? null : {
-               now: Sm,
-               typical: null !== (ym = null === Dm || void 0 === Dm ? void 0 : Dm.sessionsPerPlayer.p50) && void 0 !== ym ? ym : null,
-               days: bm.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === ND || null === CD ? null : {
+               now: ND,
+               typical: null !== (uD = null === jD || void 0 === jD ? void 0 : jD.sessionsPerPlayer.p50) && void 0 !== uD ? uD : null,
+               days: CD.sessionsPerPlayerWindowDays
```

#### 1153. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14215-L14217` → after: `L14215-L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14215-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14215-L14217) · [Before (L14215-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14215-L14217)

```diff
-             playsPerDay: null === Tm ? null : {
-               now: Tm,
-               typical: "playsFalling" === (null === tm || void 0 === tm ? void 0 : tm.kind) ? tm.previous : null !== (em = null === Dm || void 0 === Dm ? void 0 : Dm.dailyPlays.p50) && void 0 !== em ? em : null
+             playsPerDay: null === GD ? null : {
+               now: GD,
+               typical: "playsFalling" === (null === bD || void 0 === bD ? void 0 : bD.kind) ? bD.previous : null !== (yD = null === jD || void 0 === jD ? void 0 : jD.dailyPlays.p50) && void 0 !== yD ? yD : null
```

#### 1154. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14220-L14221` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14220-L14221) · [Before (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14220-L14221)

```diff
-               plays: km.flatMap((mm => null === mm.plays ? [] : [mm.plays])),
-               sessionMinutes: km.flatMap((mm => null === mm.avgSessionMs ? [] : [mm.avgSessionMs / 6e4]))
+               plays: AD.flatMap((DD => null === DD.plays ? [] : [DD.plays])),
+               sessionMinutes: AD.flatMap((DD => null === DD.avgSessionMs ? [] : [DD.avgSessionMs / 6e4]))
```

#### 1155. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14223-L14229` → after: `L14223-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14223-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14223-L14229) · [Before (L14223-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14223-L14229)

```diff
-             flowSteps: Jm,
-             progressSteps: Am,
-             problem: Zm,
-             deaths: Gy(mm),
-             heatmapEvents: mm.heatmaps.map((mm => ({
-               gameCategory: mm.gameCategoryId,
-               eventTypes: [...new Set(mm.events.map((mm => mm.eventType)))]
+             flowSteps: WD,
+             progressSteps: wD,
+             problem: MD,
+             deaths: Ry(DD),
+             heatmapEvents: DD.heatmaps.map((DD => ({
+               gameCategory: DD.gameCategoryId,
+               eventTypes: [...new Set(DD.events.map((DD => DD.eventType)))]
```

#### 1156. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14231-L14232` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14231-L14232) · [Before (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14231-L14232)

```diff
-             places: WV(mm),
-             loggedValues: WO(mm)
+             places: gj(DD),
+             loggedValues: Yk(DD)
```

#### 1157. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14236-L14239` → after: `L14236-L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14236-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14236-L14239) · [Before (L14236-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14236-L14239)

```diff
-         function CD(mm) {
-           return [...mm.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((mm => {
-             const xm = dQ(mm[1]);
-             return null === xm ? [] : [xm.key]
+         function Ee(DD) {
+           return [...DD.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((DD => {
+             const ED = Ka(DD[1]);
+             return null === ED ? [] : [ED.key]
```

#### 1158. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14243-L14245` → after: `L14243-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14243-L14245) · [Before (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14243-L14245)

```diff
-         function RD(mm) {
-           const xm = mm => mm.flatMap((mm => [mm.text, ...xm(mm.children)]));
-           return mm.blocks.flatMap((mm => "paragraph" === mm.kind ? [mm.text] : "list" === mm.kind ? xm(mm.items) : []))
+         function ae(DD) {
+           const ED = DD => DD.flatMap((DD => [DD.text, ...ED(DD.children)]));
+           return DD.blocks.flatMap((DD => "paragraph" === DD.kind ? [DD.text] : "list" === DD.kind ? ED(DD.items) : []))
```

#### 1159. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14248-L14250` → after: `L14248-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14248-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14248-L14250) · [Before (L14248-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14248-L14250)

```diff
-         function HD(mm, xm) {
-           const Qm = (0, lO.h)(xm.toLowerCase());
-           return (0, MO.e)(mm.toLowerCase(), new RegExp(`${Qm}(?![\\w])`), (0, MO.k)("\\w")).length > 0
+         function ce(DD, ED) {
+           const aD = (0, fk.g)(ED.toLowerCase());
+           return (0, lk.g)(DD.toLowerCase(), new RegExp(`${aD}(?![\\w])`), (0, lk.j)("\\w")).length > 0
```

#### 1160. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14253-L14257` → after: `L14253-L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14253-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14253-L14257) · [Before (L14253-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14253-L14257)

```diff
-         function mu(mm, xm, Qm) {
-           var am;
-           const Xm = mm.filter((mm => HD(xm, mm.from) && HD(xm, mm.to))).sort(((mm, xm) => xm.fromPlayers - mm.fromPlayers)),
-             Om = null === Qm || "flowStep" !== Qm.kind && "progressStep" !== Qm.kind ? void 0 : mm.find((mm => mm.from === Qm.from && mm.to === Qm.to));
-           return void 0 === Om || 0 !== Xm.length && !Xm.includes(Om) ? null !== (am = Xm[0]) && void 0 !== am ? am : null : Om
+         function me(DD, ED, aD) {
+           var cD;
+           const mD = DD.filter((DD => ce(ED, DD.from) && ce(ED, DD.to))).sort(((DD, ED) => ED.fromPlayers - DD.fromPlayers)),
+             kD = null === aD || "flowStep" !== aD.kind && "progressStep" !== aD.kind ? void 0 : DD.find((DD => DD.from === aD.from && DD.to === aD.to));
+           return void 0 === kD || 0 !== mD.length && !mD.includes(kD) ? null !== (cD = mD[0]) && void 0 !== cD ? cD : null : kD
```

#### 1161. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14260-L14261` → after: `L14260-L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14260-L14261) · [Before (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14260-L14261)

```diff
-         function xu(mm) {
-           return mm < 100 ? Math.max(10, 10 * Math.round(mm / 10)) : Number(mm.toPrecision(2))
+         function ke(DD) {
+           return DD < 100 ? Math.max(10, 10 * Math.round(DD / 10)) : Number(DD.toPrecision(2))
```

#### 1162. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14264-L14265` → after: `L14264-L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14264-L14265) · [Before (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14264-L14265)

```diff
-         function Qu(mm) {
-           return mm < 1e3 ? Math.round(mm) : Number(mm.toPrecision(2))
+         function Te(DD) {
+           return DD < 1e3 ? Math.round(DD) : Number(DD.toPrecision(2))
```

#### 1163. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14268-L14270` → after: `L14268-L14270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14268-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14268-L14270) · [Before (L14268-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14268-L14270)

```diff
-         function au(mm, xm) {
-           const Qm = Math.max(BD, null === xm ? 0 : (xm - mm) * pD);
-           return Math.min(99, Math.round(mm + Qm))
+         function ve(DD, ED) {
+           const aD = Math.max(lV, null === ED ? 0 : (ED - DD) * hV);
+           return Math.min(99, Math.round(DD + aD))
```

#### 1164. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14273-L14274` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14273-L14274) · [Before (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14273-L14274)

```diff
-         function Xu(mm, xm, Qm) {
-           return mm + Math.max(mm * lD, null === xm ? 0 : (xm - mm) * pD, Qm)
+         function ne(DD, ED, aD) {
+           return DD + Math.max(DD * YV, null === ED ? 0 : (ED - DD) * hV, aD)
```

#### 1165. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14276` → after: `L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14276) · [Before (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14276)

```diff
-         const Ou = {
+         const se = {
```

#### 1166. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14287-L14291` → after: `L14287-L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14287-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14287-L14291) · [Before (L14287-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14287-L14291)

```diff
-           nu = `(\\d{1,2}|${Object.keys(Ou).join("|")})`,
-           gu = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${nu}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${nu}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           Yu = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${nu}[\\s-]*min(?:ute)?s?\\b|\\b${nu}[\\s-]*minute mark\\b`, "i"),
-           vu = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${nu}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           cu = [2, 5, 10, 20, 30];
+           Ie = `(\\d{1,2}|${Object.keys(se).join("|")})`,
+           ue = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Ie}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Ie}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           ye = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${Ie}[\\s-]*min(?:ute)?s?\\b|\\b${Ie}[\\s-]*minute mark\\b`, "i"),
+           Se = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${Ie}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           Ce = [2, 5, 10, 20, 30];
```

#### 1167. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14293-L14295` → after: `L14293-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14293-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14293-L14295) · [Before (L14293-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14293-L14295)

```diff
-         function Ku(mm) {
-           var xm;
-           return null !== (xm = Ou[mm.toLowerCase()]) && void 0 !== xm ? xm : Number(mm)
+         function Fe(DD) {
+           var ED;
+           return null !== (ED = se[DD.toLowerCase()]) && void 0 !== ED ? ED : Number(DD)
```

#### 1168. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14298-L14299` → after: `L14298-L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14298-L14299) · [Before (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14298-L14299)

```diff
-         function yu(mm, xm) {
-           return null === xm || xm * mm < ID ? null : {
+         function je(DD, ED) {
+           return null === ED || ED * DD < zV ? null : {
```

#### 1169. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14301-L14302` → after: `L14301-L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14301-L14302) · [Before (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14301-L14302)

```diff
-             days: mm,
-             count: xu(xm * mm),
+             days: DD,
+             count: ke(ED * DD),
```

#### 1170. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14307-L14310` → after: `L14307-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14307-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14307-L14310) · [Before (L14307-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14307-L14310)

```diff
-         function eu(mm) {
-           if (mm.length < qD) return null;
-           const xm = mm.slice(1).reduce(((xm, Qm, am) => xm + (Qm - mm[am]) ** 2), 0) / (2 * (mm.length - 1)),
-             Qm = mm.slice(-iD);
+         function Ve(DD) {
+           if (DD.length < OV) return null;
+           const ED = DD.slice(1).reduce(((ED, aD, cD) => ED + (aD - DD[cD]) ** 2), 0) / (2 * (DD.length - 1)),
+             aD = DD.slice(-pV);
```

#### 1171. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14312-L14314` → after: `L14312-L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14312-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14312-L14314) · [Before (L14312-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14312-L14314)

```diff
-             low: Math.min(...Qm),
-             high: Math.max(...Qm),
-             averageMargin: zD * Math.sqrt(xm / iD)
+             low: Math.min(...aD),
+             high: Math.max(...aD),
+             averageMargin: dV * Math.sqrt(ED / pV)
```

#### 1172. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14318-L14319` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14318-L14319) · [Before (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14318-L14319)

```diff
-         function Fu(mm, xm) {
-           return null === mm || mm <= 0 || mm * iD < ID ? null : null !== xm ? {
+         function ee(DD, ED) {
+           return null === DD || DD <= 0 || DD * pV < zV ? null : null !== ED ? {
```

#### 1173. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14321) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14321)

```diff
-             days: iD,
+             days: pV,
```

#### 1174. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14323-L14324` → after: `L14323-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14323-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14323-L14324) · [Before (L14323-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14323-L14324)

```diff
-               low: xm.low,
-               high: xm.high
+               low: ED.low,
+               high: ED.high
```

#### 1175. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14328` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14328) · [Before (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14328)

```diff
-             days: Math.min(iD, Math.max(MD, Math.ceil(ID / mm))),
+             days: Math.min(pV, Math.max(UV, Math.ceil(zV / DD))),
```

#### 1176. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14333-L14343` → after: `L14333-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14333-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14333-L14343) · [Before (L14333-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14333-L14343)

```diff
-         function bu(mm, xm) {
-           var Qm, am;
-           const Xm = (null !== mm && void 0 !== mm ? mm : "").split("\n").filter((mm => "" !== mm.trim())),
-             Om = 1 === Xm.length ? (0, ov.h)(Xm[0]) : null;
-           if (null === Om || null === xm) return null;
-           let nm = Om.path,
-             gm = null !== (Qm = xm.get(nm)) && void 0 !== Qm ? Qm : null;
-           if (null === gm && !nm.includes(".")) {
-             const mm = [...xm].filter((mm => {
-               let [xm] = mm;
-               return xm.endsWith(`.${Om.path}`)
+         function be(DD, ED) {
+           var aD, cD;
+           const mD = (null !== DD && void 0 !== DD ? DD : "").split("\n").filter((DD => "" !== DD.trim())),
+             kD = 1 === mD.length ? (0, ts.j)(mD[0]) : null;
+           if (null === kD || null === ED) return null;
+           let TD = kD.path,
+             vD = null !== (aD = ED.get(TD)) && void 0 !== aD ? aD : null;
+           if (null === vD && !TD.includes(".")) {
+             const DD = [...ED].filter((DD => {
+               let [ED] = DD;
+               return ED.endsWith(`.${kD.path}`)
```

#### 1177. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14345` → after: `L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14345) · [Before (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14345)

```diff
-             nm = 1 === mm.length ? mm[0][0] : nm, gm = 1 === mm.length ? mm[0][1] : null
+             TD = 1 === DD.length ? DD[0][0] : TD, vD = 1 === DD.length ? DD[0][1] : null
```

#### 1178. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14347-L14350` → after: `L14347-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14347-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14347-L14350) · [Before (L14347-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14347-L14350)

```diff
-           const Ym = null === gm ? null : null === (am = (0, ov.h)(gm)) || void 0 === am ? void 0 : am.value,
-             cm = mm => mm.replace(/\s+/g, "");
-           if (null === gm || void 0 === Ym || null === Ym || cm(Ym) === cm(Om.value)) return null;
-           const Km = nm.lastIndexOf(".");
+           const nD = null === vD ? null : null === (cD = (0, ts.j)(vD)) || void 0 === cD ? void 0 : cD.value,
+             sD = DD => DD.replace(/\s+/g, "");
+           if (null === vD || void 0 === nD || null === nD || sD(nD) === sD(kD.value)) return null;
+           const ID = TD.lastIndexOf(".");
```

#### 1179. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14352-L14353` → after: `L14352-L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14352-L14353) · [Before (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14352-L14353)

```diff
-             line: gm,
-             inside: -1 === Km ? null : nm.slice(0, Km)
+             line: vD,
+             inside: -1 === ID ? null : TD.slice(0, ID)
```

#### 1180. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14357-L14362` → after: `L14357-L14362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14357-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14357-L14362) · [Before (L14357-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14357-L14362)

```diff
-         function Vu(mm) {
-           var xm, Qm;
-           const am = null === mm ? null : null !== (xm = null !== (Qm = (0, MO.e)(mm, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, MO.k)("\\w.,"))[0]) && void 0 !== Qm ? Qm : (0, MO.e)(mm, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === am ? null : {
-             now: Number(am[1].replace(/,/g, "")),
-             target: Number(am[2].replace(/,/g, ""))
+         function We(DD) {
+           var ED, aD;
+           const cD = null === DD ? null : null !== (ED = null !== (aD = (0, lk.g)(DD, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, lk.j)("\\w.,"))[0]) && void 0 !== aD ? aD : (0, lk.g)(DD, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === cD ? null : {
+             now: Number(cD[1].replace(/,/g, "")),
+             target: Number(cD[2].replace(/,/g, ""))
```

#### 1181. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14366-L14367` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14366-L14367) · [Before (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14366-L14367)

```diff
-         function Du(mm) {
-           return "playersStillPlaying" === mm ? "sessionDropoff" : mm
+         function we(DD) {
+           return "playersStillPlaying" === DD ? "sessionDropoff" : DD
```

#### 1182. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14370-L14372` → after: `L14370-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14370-L14372) · [Before (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14370-L14372)

```diff
-         function uu(mm, xm, Qm, am) {
-           let Xm = null;
-           if (null !== xm) Xm = Du(xm.statKey) === Du(Qm) ? Vu(xm.change) : null;
+         function Me(DD, ED, aD, cD) {
+           let mD = null;
+           if (null !== ED) mD = we(ED.statKey) === we(aD) ? We(ED.change) : null;
```

#### 1183. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14374-L14394` → after: `L14374-L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14374-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14374-L14394) · [Before (L14374-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14374-L14394)

```diff
-             var Om;
-             const xm = RD(mm).find((mm => /\b(check|target|aim)\b/i.test(mm) && null !== Vu(mm)));
-             Xm = null !== (Om = Vu(mm.target)) && void 0 !== Om ? Om : Vu(null !== xm && void 0 !== xm ? xm : null)
-           }
-           return null === Xm || ! function(mm, xm) {
-             return Math.abs(mm - xm) <= (xm >= 10 ? Math.max(.5, .01 * xm) : .05) + 1e-9
-           }(Xm.now, am) || Xm.target <= am ? null : Xm.target
-         }
- 
-         function Pu(mm, xm, Qm, am) {
-           var Xm, Om, nm;
-           const gm = function(mm, xm) {
-             const Qm = null === mm.target ? void 0 : CD(mm.target)[0];
-             if (void 0 !== Qm) return Qm;
-             if (null !== xm) return xm.statKey;
-             const am = RD(mm).find((mm => /\b(check|target|aim)\b/i.test(mm) && CD(mm).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var kD;
+             const ED = ae(DD).find((DD => /\b(check|target|aim)\b/i.test(DD) && null !== We(DD)));
+             mD = null !== (kD = We(DD.target)) && void 0 !== kD ? kD : We(null !== ED && void 0 !== ED ? ED : null)
+           }
+           return null === mD || ! function(DD, ED) {
+             return Math.abs(DD - ED) <= (ED >= 10 ? Math.max(.5, .01 * ED) : .05) + 1e-9
+           }(mD.now, cD) || mD.target <= cD ? null : mD.target
+         }
+ 
+         function Ae(DD, ED, aD, cD) {
+           var mD, kD, TD;
+           const vD = function(DD, ED) {
+             const aD = null === DD.target ? void 0 : Ee(DD.target)[0];
+             if (void 0 !== aD) return aD;
+             if (null !== ED) return ED.statKey;
+             const cD = ae(DD).find((DD => /\b(check|target|aim)\b/i.test(DD) && Ee(DD).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1184. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14397-L14416` → after: `L14397-L14416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14397-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14397-L14416) · [Before (L14397-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14397-L14416)

```diff
-                 var Xm, Om, nm;
-                 const mm = am.sessions;
-                 if (null === mm) return null;
-                 const Qm = function(mm) {
-                     var xm;
-                     if (null === mm) return null;
-                     if (/\bfirst minute\b/i.test(mm)) return 1;
-                     const Qm = mm.replace(/\[\[[^\]]*\]\]/g, ""),
-                       am = null !== (xm = (0, MO.e)(Qm, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, MO.k)("\\w."))[0]) && void 0 !== xm ? xm : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Qm);
-                     return null === am ? null : Number(am[1])
-                   }(xm.target),
-                   gm = null === Qm ? function(mm, xm) {
-                     var Qm;
-                     if (null === mm) return null;
-                     const am = mm => mm >= 1 && void 0 !== xm[mm],
-                       Xm = vu.exec(mm);
- ... (4 more removed lines; see GitHub link above)
+                 var mD, kD, TD;
+                 const DD = cD.sessions;
+                 if (null === DD) return null;
+                 const aD = function(DD) {
+                     var ED;
+                     if (null === DD) return null;
+                     if (/\bfirst minute\b/i.test(DD)) return 1;
+                     const aD = DD.replace(/\[\[[^\]]*\]\]/g, ""),
+                       cD = null !== (ED = (0, lk.g)(aD, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, lk.j)("\\w."))[0]) && void 0 !== ED ? ED : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(aD);
+                     return null === cD ? null : Number(cD[1])
+                   }(ED.target),
+                   vD = null === aD ? function(DD, ED) {
+                     var aD;
+                     if (null === DD) return null;
+                     const cD = DD => DD >= 1 && void 0 !== ED[DD],
+                       mD = Se.exec(DD);
+ ... (4 more added lines; see GitHub link above)
```

#### 1185. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14420-L14427` → after: `L14420-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14420-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14420-L14427) · [Before (L14420-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14420-L14427)

```diff
-                     for (const gm of gu) {
-                       const xm = gm.exec(mm);
-                       if (null !== xm) {
-                         const mm = Ku(xm[1]),
-                           Qm = cu.find((xm => xm > mm && am(xm)));
-                         return void 0 === Qm ? null : {
-                           minutes: Qm,
-                           after: mm
+                     for (const vD of ue) {
+                       const ED = vD.exec(DD);
+                       if (null !== ED) {
+                         const DD = Fe(ED[1]),
+                           aD = Ce.find((ED => ED > DD && cD(ED)));
+                         return void 0 === aD ? null : {
+                           minutes: aD,
+                           after: DD
```

#### 1186. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14431-L14434` → after: `L14431-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14431-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14431-L14434) · [Before (L14431-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14431-L14434)

```diff
-                     const Om = Yu.exec(mm),
-                       nm = null === Om ? null : Ku(null !== (Qm = Om[1]) && void 0 !== Qm ? Qm : Om[2]);
-                     return null !== nm && am(nm) ? {
-                       minutes: nm,
+                     const kD = ye.exec(DD),
+                       TD = null === kD ? null : Fe(null !== (aD = kD[1]) && void 0 !== aD ? aD : kD[2]);
+                     return null !== TD && cD(TD) ? {
+                       minutes: TD,
```

#### 1187. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14437-L14442` → after: `L14437-L14442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14437-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14437-L14442) · [Before (L14437-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14437-L14442)

```diff
-                   }(xm.title, mm.percents) : null,
-                   Ym = null !== (Xm = null !== Qm && void 0 !== Qm ? Qm : null === gm || void 0 === gm ? void 0 : gm.minutes) && void 0 !== Xm ? Xm : "dropoff" === (null === (Om = am.problem) || void 0 === Om ? void 0 : Om.kind) ? am.problem.minute : nx.h,
-                   cm = mm.percents[Ym],
-                   Km = yu(mm.days, am.dailyPlays);
-                 return void 0 === cm || Ym < 1 || null === Km ? null : {
-                   measure: null === gm || null === gm.after ? {
+                   }(ED.title, DD.percents) : null,
+                   nD = null !== (mD = null !== aD && void 0 !== aD ? aD : null === vD || void 0 === vD ? void 0 : vD.minutes) && void 0 !== mD ? mD : "dropoff" === (null === (kD = cD.problem) || void 0 === kD ? void 0 : kD.kind) ? cD.problem.minute : kE.m,
+                   sD = DD.percents[nD],
+                   ID = je(DD.days, cD.dailyPlays);
+                 return void 0 === sD || nD < 1 || null === ID ? null : {
+                   measure: null === vD || null === vD.after ? {
```

#### 1188. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14444` → after: `L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14444) · [Before (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14444)

```diff
-                     minutes: Ym
+                     minutes: nD
```

#### 1189. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14447-L14448` → after: `L14447-L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14447-L14448) · [Before (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14447-L14448)

```diff
-                     minutes: Ym,
-                     after: gm.after
+                     minutes: nD,
+                     after: vD.after
```

#### 1190. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14450-L14452` → after: `L14450-L14452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14450-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14450-L14452) · [Before (L14450-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14450-L14452)

```diff
-                   now: Math.round(cm),
-                   helped: au(cm, null !== (nm = mm.typicalPercents[Ym]) && void 0 !== nm ? nm : null),
-                   wait: Km
+                   now: Math.round(sD),
+                   helped: ve(sD, null !== (TD = DD.typicalPercents[nD]) && void 0 !== TD ? TD : null),
+                   wait: ID
```

#### 1191. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14456-L14461` → after: `L14456-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14456-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14456-L14461) · [Before (L14456-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14456-L14461)

```diff
-                 const mm = mu(am.flowSteps, Qm, am.problem);
-                 if (null === mm || mm.fromPlayers < ED) return null;
-                 const xm = function(mm, xm, Qm) {
-                     const am = Math.max(xm.fromPlayers, ...mm.filter((mm => mm.group === xm.group)).map((mm => mm.fromPlayers)));
-                     return null === Qm || Qm <= 0 || am <= Qm ? {
-                       players: xm.fromPlayers,
+                 const DD = me(cD.flowSteps, aD, cD.problem);
+                 if (null === DD || DD.fromPlayers < fV) return null;
+                 const ED = function(DD, ED, aD) {
+                     const cD = Math.max(ED.fromPlayers, ...DD.filter((DD => DD.group === ED.group)).map((DD => DD.fromPlayers)));
+                     return null === aD || aD <= 0 || cD <= aD ? {
+                       players: ED.fromPlayers,
```

#### 1192. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14464` → after: `L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14464) · [Before (L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14464)

```diff
-                       players: xm.fromPlayers * Qm / am,
+                       players: ED.fromPlayers * aD / cD,
```

#### 1193. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14467-L14469` → after: `L14467-L14469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14467-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14467-L14469) · [Before (L14467-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14467-L14469)

```diff
-                   }(am.flowSteps, mm, am.weeklyPlayers),
-                   Xm = xm.isScaled && xm.players < 100 ? Math.round(xm.players) : xu(xm.players),
-                   Om = {
+                   }(cD.flowSteps, DD, cD.weeklyPlayers),
+                   mD = ED.isScaled && ED.players < 100 ? Math.round(ED.players) : ke(ED.players),
+                   kD = {
```

#### 1194. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14471-L14472` → after: `L14471-L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14471-L14472) · [Before (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14471-L14472)

```diff
-                     days: WD,
-                     count: Xm,
+                     days: gV,
+                     count: mD,
```

#### 1195. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14478-L14480` → after: `L14478-L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14478-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14478-L14480) · [Before (L14478-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14478-L14480)

```diff
-                     from: mm.from,
-                     to: mm.to,
-                     isOrLater: mm.isOrLater
+                     from: DD.from,
+                     to: DD.to,
+                     isOrLater: DD.isOrLater
```

#### 1196. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14482-L14484` → after: `L14482-L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14482-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14482-L14484) · [Before (L14482-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14482-L14484)

```diff
-                   now: Math.round(mm.share),
-                   helped: au(mm.share, Ju(am.flowSteps, mm)),
-                   wait: Om
+                   now: Math.round(DD.share),
+                   helped: ve(DD.share, Ne(cD.flowSteps, DD)),
+                   wait: kD
```

#### 1197. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14488-L14492` → after: `L14488-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14488-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14488-L14492) · [Before (L14488-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14488-L14492)

```diff
-                 const mm = mu(am.progressSteps, Qm, am.problem);
-                 if (null === mm || mm.fromPlayers < ED) return null;
-                 const xm = au(mm.share, Ju(am.progressSteps, mm)),
-                   Xm = null !== am.weeklyPlayers ? 2 * am.weeklyPlayers / WD : null === am.dailyPlays ? 1 / 0 : 2 * am.dailyPlays,
-                   Om = xu(Math.max(ID, Math.min(.1 * mm.fromPlayers, Xm)));
+                 const DD = me(cD.progressSteps, aD, cD.problem);
+                 if (null === DD || DD.fromPlayers < fV) return null;
+                 const ED = ve(DD.share, Ne(cD.progressSteps, DD)),
+                   mD = null !== cD.weeklyPlayers ? 2 * cD.weeklyPlayers / gV : null === cD.dailyPlays ? 1 / 0 : 2 * cD.dailyPlays,
+                   kD = ke(Math.max(zV, Math.min(.1 * DD.fromPlayers, mD)));
```

#### 1198. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14496-L14499` → after: `L14496-L14499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14496-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14496-L14499) · [Before (L14496-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14496-L14499)

```diff
-                     from: mm.from,
-                     to: mm.to,
-                     fromPlayers: mm.fromPlayers,
-                     toPlayers: mm.toPlayers
+                     from: DD.from,
+                     to: DD.to,
+                     fromPlayers: DD.fromPlayers,
+                     toPlayers: DD.toPlayers
```

#### 1199. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14501-L14503` → after: `L14501-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14501-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14501-L14503) · [Before (L14501-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14501-L14503)

```diff
-                   selection: mm.selection,
-                   now: Math.round(mm.share),
-                   helped: xm,
+                   selection: DD.selection,
+                   now: Math.round(DD.share),
+                   helped: ED,
```

#### 1200. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14506-L14510` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14506-L14510) · [Before (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14506-L14510)

```diff
-                     at: mm.from,
-                     players: mm.fromPlayers + Om,
-                     more: Om,
-                     helpedAt: mm.to,
-                     helpedPlayers: tu(mm.toPlayers, xm, Om)
+                     at: DD.from,
+                     players: DD.fromPlayers + kD,
+                     more: kD,
+                     helpedAt: DD.to,
+                     helpedPlayers: Pe(DD.toPlayers, ED, kD)
```

#### 1201. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14515-L14520` → after: `L14515-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14515-L14520) · [Before (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14515-L14520)

```diff
-                 var gm;
-                 const mm = am.playsPerDay,
-                   xm = eu(am.dailySeries.plays),
-                   Qm = Fu(am.dailyPlays, xm);
-                 if (null === mm || null === Qm) return null;
-                 const Xm = Math.max(Xu(mm.now, mm.typical, 1), mm.now + (null !== (gm = null === xm || void 0 === xm ? void 0 : xm.averageMargin) && void 0 !== gm ? gm : 0));
+                 var vD;
+                 const DD = cD.playsPerDay,
+                   ED = Ve(cD.dailySeries.plays),
+                   aD = ee(cD.dailyPlays, ED);
+                 if (null === DD || null === aD) return null;
+                 const mD = Math.max(ne(DD.now, DD.typical, 1), DD.now + (null !== (vD = null === ED || void 0 === ED ? void 0 : ED.averageMargin) && void 0 !== vD ? vD : 0));
```

#### 1202. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14525-L14528` → after: `L14525-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14525-L14528) · [Before (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14525-L14528)

```diff
-                   now: Math.round(mm.now),
-                   helped: Xm < 1e3 ? Math.round(Xm) : Number(Xm.toPrecision(3)),
-                   wait: "days" === Qm.kind && null !== Qm.swing ? {
-                     ...Qm,
+                   now: Math.round(DD.now),
+                   helped: mD < 1e3 ? Math.round(mD) : Number(mD.toPrecision(3)),
+                   wait: "days" === aD.kind && null !== aD.swing ? {
+                     ...aD,
```

#### 1203. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14530-L14531` → after: `L14530-L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14530-L14531) · [Before (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14530-L14531)

```diff
-                       low: Qu(Qm.swing.low),
-                       high: Qu(Qm.swing.high)
+                       low: Te(aD.swing.low),
+                       high: Te(aD.swing.high)
```

#### 1204. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14533` → after: `L14533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14533) · [Before (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14533)

```diff
-                   } : Qm
+                   } : aD
```

#### 1205. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14537-L14542` → after: `L14537-L14542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14537-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14537-L14542) · [Before (L14537-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14537-L14542)

```diff
-                 var Ym;
-                 const mm = am.averageSessionMinutes,
-                   xm = eu(am.dailySeries.sessionMinutes),
-                   Qm = Fu(am.dailyPlays, xm);
-                 if (null === mm || null === Qm) return null;
-                 const Xm = mm => Math.round(10 * mm) / 10;
+                 var nD;
+                 const DD = cD.averageSessionMinutes,
+                   ED = Ve(cD.dailySeries.sessionMinutes),
+                   aD = ee(cD.dailyPlays, ED);
+                 if (null === DD || null === aD) return null;
+                 const mD = DD => Math.round(10 * DD) / 10;
```

#### 1206. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14547-L14550` → after: `L14547-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14547-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14547-L14550) · [Before (L14547-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14547-L14550)

```diff
-                   now: Xm(mm.now),
-                   helped: Xm(Math.max(Xu(mm.now, mm.typical, .1), mm.now + (null !== (Ym = null === xm || void 0 === xm ? void 0 : xm.averageMargin) && void 0 !== Ym ? Ym : 0))),
-                   wait: "days" === Qm.kind && null !== Qm.swing ? {
-                     ...Qm,
+                   now: mD(DD.now),
+                   helped: mD(Math.max(ne(DD.now, DD.typical, .1), DD.now + (null !== (nD = null === ED || void 0 === ED ? void 0 : ED.averageMargin) && void 0 !== nD ? nD : 0))),
+                   wait: "days" === aD.kind && null !== aD.swing ? {
+                     ...aD,
```

#### 1207. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14552-L14553` → after: `L14552-L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14552-L14553) · [Before (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14552-L14553)

```diff
-                       low: Xm(Qm.swing.low),
-                       high: Xm(Qm.swing.high)
+                       low: mD(aD.swing.low),
+                       high: mD(aD.swing.high)
```

#### 1208. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14555` → after: `L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14555) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14555)

```diff
-                   } : Qm
+                   } : aD
```

#### 1209. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14559-L14562` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14559-L14562) · [Before (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14559-L14562)

```diff
-                 const mm = am.sessionsPerPlayer,
-                   xm = null === mm ? null : yu(mm.days, am.dailyPlays);
-                 if (null === mm || null === xm) return null;
-                 const Qm = mm => Math.round(100 * mm) / 100;
+                 const DD = cD.sessionsPerPlayer,
+                   ED = null === DD ? null : je(DD.days, cD.dailyPlays);
+                 if (null === DD || null === ED) return null;
+                 const aD = DD => Math.round(100 * DD) / 100;
```

#### 1210. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14566` → after: `L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14566) · [Before (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14566)

```diff
-                     days: mm.days
+                     days: DD.days
```

#### 1211. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14568-L14570` → after: `L14568-L14570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14568-L14570) · [Before (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14568-L14570)

```diff
-                   now: Qm(mm.now),
-                   helped: Qm(mm.now + Math.max(.05, null === mm.typical ? 0 : (mm.typical - mm.now) * pD)),
-                   wait: xm
+                   now: aD(DD.now),
+                   helped: aD(DD.now + Math.max(.05, null === DD.typical ? 0 : (DD.typical - DD.now) * hV)),
+                   wait: ED
```

#### 1212. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14576-L14580` → after: `L14576-L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14576-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14576-L14580) · [Before (L14576-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14576-L14580)

```diff
-           }(gm, mm, [null !== (Xm = mm.title) && void 0 !== Xm ? Xm : "", ...RD(mm), null !== (Om = mm.target) && void 0 !== Om ? Om : ""].join("\n"), xm);
-           if (null === Ym) return null;
-           const cm = uu(mm, Qm, gm, Ym.now);
-           let Km = null === cm ? Ym.helped : Math.min(Ym.helped, cm);
-           if (null !== cm && cm - Km < (Km - Ym.now) / 2 && (Km = cm), Km <= Ym.now) return null;
+           }(vD, DD, [null !== (mD = DD.title) && void 0 !== mD ? mD : "", ...ae(DD), null !== (kD = DD.target) && void 0 !== kD ? kD : ""].join("\n"), ED);
+           if (null === nD) return null;
+           const sD = Me(DD, aD, vD, nD.now);
+           let ID = null === sD ? nD.helped : Math.min(nD.helped, sD);
+           if (null !== sD && sD - ID < (ID - nD.now) / 2 && (ID = sD), ID <= nD.now) return null;
```

#### 1213. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14582-L14586` → after: `L14582-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14582-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14582-L14586) · [Before (L14582-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14582-L14586)

```diff
-             measure: ym
-           } = Ym, em = "players" === Ym.wait.kind && "progressStep" === ym.kind ? {
-             ...Ym.wait,
-             helpedPlayers: tu(ym.toPlayers, Km, Ym.wait.more)
-           } : Ym.wait;
+             measure: uD
+           } = nD, yD = "players" === nD.wait.kind && "progressStep" === uD.kind ? {
+             ...nD.wait,
+             helpedPlayers: Pe(uD.toPlayers, ID, nD.wait.more)
+           } : nD.wait;
```

#### 1214. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14588-L14594` → after: `L14588-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14588-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14588-L14594) · [Before (L14588-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14588-L14594)

```diff
-             statKey: gm,
-             ...Ym,
-             selection: null !== (nm = Ym.selection) && void 0 !== nm ? nm : null,
-             helped: Km,
-             goal: cm,
-             wait: em,
-             undo: bu(mm.code, am)
+             statKey: vD,
+             ...nD,
+             selection: null !== (TD = nD.selection) && void 0 !== TD ? TD : null,
+             helped: ID,
+             goal: sD,
+             wait: yD,
+             undo: be(DD.code, cD)
```

#### 1215. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14598-L14599` → after: `L14598-L14599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14598-L14599) · [Before (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14598-L14599)

```diff
-         function tu(mm, xm, Qm) {
-           return Math.round(mm + xm / 100 * Qm)
+         function Pe(DD, ED, aD) {
+           return Math.round(DD + ED / 100 * aD)
```

#### 1216. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14602-L14608` → after: `L14602-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14602-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14602-L14608) · [Before (L14602-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14602-L14608)

```diff
-         function Ju(mm, xm) {
-           return function(mm) {
-             if (0 === mm.length) return null;
-             const xm = [...mm].sort(((mm, xm) => mm - xm)),
-               Qm = Math.floor(xm.length / 2);
-             return xm.length % 2 === 1 ? xm[Qm] : (xm[Qm - 1] + xm[Qm]) / 2
-           }(mm.filter((mm => mm !== xm && mm.group === xm.group && !mm.isBranch && mm.fromPlayers >= ED)).map((mm => mm.share)))
+         function Ne(DD, ED) {
+           return function(DD) {
+             if (0 === DD.length) return null;
+             const ED = [...DD].sort(((DD, ED) => DD - ED)),
+               aD = Math.floor(ED.length / 2);
+             return ED.length % 2 === 1 ? ED[aD] : (ED[aD - 1] + ED[aD]) / 2
+           }(DD.filter((DD => DD !== ED && DD.group === ED.group && !DD.isBranch && DD.fromPlayers >= fV)).map((DD => DD.share)))
```

#### 1217. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14611-L14612` → after: `L14611-L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14611-L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14611-L14612) · [Before (L14611-L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14611-L14612)

```diff
-         function Au(mm) {
-           return mm.toLocaleString("en-US", {
+         function Ge(DD) {
+           return DD.toLocaleString("en-US", {
```

#### 1218. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14617-L14618` → after: `L14617-L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14617-L14618) · [Before (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14617-L14618)

```diff
-         function Zu(mm, xm) {
-           return 1 === mm ? xm("last 1 minute or more") : `${xm("last")} ${mm} ${xm("minutes or more")}`
+         function te(DD, ED) {
+           return 1 === DD ? ED("last 1 minute or more") : `${ED("last")} ${DD} ${ED("minutes or more")}`
```

#### 1219. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14621` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14621) · [Before (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14621)

```diff
-         function ku(mm) {
+         function Ke(DD) {
```

#### 1220. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14623-L14624` → after: `L14623-L14624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14623-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14623-L14624) · [Before (L14623-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14623-L14624)

```diff
-             stat: mm.statKey,
-             selection: mm.selection
+             stat: DD.statKey,
+             selection: DD.selection
```

#### 1221. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14628` → after: `L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14628) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14628)

```diff
-         function ou(mm, xm) {
+         function He(DD, ED) {
```

#### 1222. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14630-L14635` → after: `L14630-L14635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14630-L14635) · [Before (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14630-L14635)

```diff
-             measure: Qm,
-             now: am,
-             wait: Xm
-           } = mm, Om = "players" === Xm.kind || 7 === Xm.days ? xm("in a week") : `${xm("in")} ${Xm.days} ${xm("days")}`;
-           let nm;
-           switch (Qm.kind) {
+             measure: aD,
+             now: cD,
+             wait: mD
+           } = DD, kD = "players" === mD.kind || 7 === mD.days ? ED("in a week") : `${ED("in")} ${mD.days} ${ED("days")}`;
+           let TD;
+           switch (aD.kind) {
```

#### 1223. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14637` → after: `L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14637) · [Before (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14637)

```diff
-               nm = [`${xm("if more than")} ${am} ${xm("in 100")} ${xm("sessions")} ${Zu(Qm.minutes,xm)}`];
+               TD = [`${ED("if more than")} ${cD} ${ED("in 100")} ${ED("sessions")} ${te(aD.minutes,ED)}`];
```

#### 1224. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14640-L14644` → after: `L14640-L14644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14640-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14640-L14644) · [Before (L14640-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14640-L14644)

```diff
-               nm = [`${xm("if more players at")} `, {
-                 code: Qm.from
-               }, ` ${xm("reach")} `, {
-                 code: Qm.to
-               }, Qm.isOrLater ? ` ${xm("or a later one")}` : "", ` ${xm("than now")} (${am} ${xm("in 100")})`];
+               TD = [`${ED("if more players at")} `, {
+                 code: aD.from
+               }, ` ${ED("reach")} `, {
+                 code: aD.to
+               }, aD.isOrLater ? ` ${ED("or a later one")}` : "", ` ${ED("than now")} (${cD} ${ED("in 100")})`];
```

#### 1225. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14647` → after: `L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14647) · [Before (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14647)

```diff
-               nm = [`${xm("if more players at")} ${Qm.from} ${xm("reach")} ${Qm.to} ${xm("than now")} (${am} ${xm("in 100")})`];
+               TD = [`${ED("if more players at")} ${aD.from} ${ED("reach")} ${aD.to} ${ED("than now")} (${cD} ${ED("in 100")})`];
```

#### 1226. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14650` → after: `L14650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14650) · [Before (L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14650)

```diff
-               nm = [xm("if most days have more plays than now")];
+               TD = [ED("if most days have more plays than now")];
```

#### 1227. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14653` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14653) · [Before (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14653)

```diff
-               nm = [`${xm("if sessions last longer than now")} (${Au(am)} ${xm("minutes")})`];
+               TD = [`${ED("if sessions last longer than now")} (${Ge(cD)} ${ED("minutes")})`];
```

#### 1228. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14656-L14679` → after: `L14656-L14679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14656-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14656-L14679) · [Before (L14656-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14656-L14679)

```diff
-               nm = [xm("if players come back more often than now")]
-           }
-           return [`${xm("Check")} `, ku(mm), ` ${Om}: `, ...nm, `, ${xm("it helped")}.`]
-         }
-         const Su = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           Tu = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           ru = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function du(mm) {
-           return Su.test(mm) || Tu.test(mm) && !ru.test(mm)
-         }
- 
-         function su(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Qm = mm.steps.filter((mm => du(mm.text))),
-             am = new Set(xm ? Qm.slice(1) : Qm);
- ... (8 more removed lines; see GitHub link above)
+               TD = [ED("if players come back more often than now")]
+           }
+           return [`${ED("Check")} `, Ke(DD), ` ${kD}: `, ...TD, `, ${ED("it helped")}.`]
+         }
+         const Qe = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           re = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           qe = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function Be(DD) {
+           return Qe.test(DD) || re.test(DD) && !qe.test(DD)
+         }
+ 
+         function Je(DD) {
+           let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const aD = DD.steps.filter((DD => Be(DD.text))),
+             cD = new Set(ED ? aD.slice(1) : aD);
+ ... (8 more added lines; see GitHub link above)
```

#### 1229. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14683-L14723` → after: `L14683-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14683-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14683-L14723) · [Before (L14683-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14683-L14723)

```diff
-             ...mm,
-             blocks: Om,
-             steps: mm.steps.filter(Xm)
-           }
-         }
-         const Gu = HY,
-           fu = 10,
-           hu = 3,
-           Uu = 8,
-           Nu = /tutorial|onboarding/i,
-           wu = /event|flow|heatmap|order players/i,
-           Iu = .15,
-           Eu = .1,
-           Bu = 3,
-           pu = .25,
-           lu = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...DD,
+             blocks: kD,
+             steps: DD.steps.filter(mD)
+           }
+         }
+         const Re = Ds,
+           Xe = 10,
+           oe = 3,
+           Le = 8,
+           xe = /tutorial|onboarding/i,
+           ie = /event|flow|heatmap|order players/i,
+           ze = .15,
+           fe = .1,
+           le = 3,
+           he = .25,
+           Ye = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1230. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14725` → after: `L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14725) · [Before (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14725)

```diff
-               Xm = (mm, xm) => {
+               mD = (DD, ED) => {
```

#### 1231. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14727-L14731` → after: `L14727-L14731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14727-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14727-L14731) · [Before (L14727-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14727-L14731)

```diff
-                   from: zu(mm.from),
-                   to: zu(mm.to),
-                   isOrLater: mm.isOrLater,
-                   fromPlayers: mm.fromPlayers,
-                   lost: mm.lost,
+                   from: de(DD.from),
+                   to: de(DD.to),
+                   isOrLater: DD.isOrLater,
+                   fromPlayers: DD.fromPlayers,
+                   lost: DD.lost,
```

#### 1232. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14735-L14737` → after: `L14735-L14737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14735-L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14735-L14737) · [Before (L14735-L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14735-L14737)

```diff
-                   share: mm.share,
-                   players: (Qm = mm.fromPlayers, nm > 0 ? Math.min(Qm, nm) : Qm),
-                   later: xm
+                   share: DD.share,
+                   players: (aD = DD.fromPlayers, TD > 0 ? Math.min(aD, TD) : aD),
+                   later: ED
```

#### 1233. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14739` → after: `L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14739) · [Before (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14739)

```diff
-                 var Qm
+                 var aD
```

#### 1234. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14741-L14748` → after: `L14741-L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14741-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14741-L14748) · [Before (L14741-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14741-L14748)

```diff
-               gm = [Om.step, Om.mostLost, mm.lowestShare].filter((mm => null !== mm && am.includes(mm)));
-             return [...new Set(gm)].map((xm => {
-               const Qm = function(mm, xm) {
-                   const Qm = new Set([xm]),
-                     am = [xm];
-                   for (; am.length > 0;) {
-                     const xm = am.shift();
-                     for (const Xm of mm) Xm.from !== xm || Qm.has(Xm.to) || (Qm.add(Xm.to), am.push(Xm.to))
+               vD = [kD.step, kD.mostLost, DD.lowestShare].filter((DD => null !== DD && cD.includes(DD)));
+             return [...new Set(vD)].map((ED => {
+               const aD = function(DD, ED) {
+                   const aD = new Set([ED]),
+                     cD = [ED];
+                   for (; cD.length > 0;) {
+                     const ED = cD.shift();
+                     for (const mD of DD) mD.from !== ED || aD.has(mD.to) || (aD.add(mD.to), cD.push(mD.to))
```

#### 1235. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14750-L14753` → after: `L14750-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14750-L14753) · [Before (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14750-L14753)

```diff
-                   return Qm
-                 }(mm.steps, xm.to),
-                 Om = am.filter((mm => mm !== xm && Qm.has(mm.from)));
-               return Xm(xm, Om.map((mm => Xm(mm, []))))
+                   return aD
+                 }(DD.steps, ED.to),
+                 kD = cD.filter((DD => DD !== ED && aD.has(DD.from)));
+               return mD(ED, kD.map((DD => mD(DD, []))))
```

#### 1236. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14756` → after: `L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14756) · [Before (L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14756)

```diff
-           if ("progressStep" === (null === Om || void 0 === Om ? void 0 : Om.kind)) {
+           if ("progressStep" === (null === kD || void 0 === kD ? void 0 : kD.kind)) {
```

#### 1237. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14758-L14764` → after: `L14758-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14758-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14758-L14764) · [Before (L14758-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14758-L14764)

```diff
-               progression: mm
-             } = Om, xm = mm.values[0].players, Qm = mm.steps.filter((mm => mm.from.players >= xm * Eu)), am = (Qm, am) => ({
-               from: qu(mm.eventType, Qm.from.value),
-               to: qu(mm.eventType, Qm.to.value),
-               isOrLater: Qm.reached > Qm.to.players,
-               fromPlayers: Qm.from.players,
-               lost: Qm.lost,
+               progression: DD
+             } = kD, ED = DD.values[0].players, aD = DD.steps.filter((DD => DD.from.players >= ED * fe)), cD = (aD, cD) => ({
+               from: Oe(DD.eventType, aD.from.value),
+               to: Oe(DD.eventType, aD.to.value),
+               isOrLater: aD.reached > aD.to.players,
+               fromPlayers: aD.from.players,
+               lost: aD.lost,
```

#### 1238. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14768-L14769` → after: `L14768-L14769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14768-L14769) · [Before (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14768-L14769)

```diff
-                 gameCategory: mm.gameCategory,
-                 eventType: mm.eventType,
+                 gameCategory: DD.gameCategory,
+                 eventType: DD.eventType,
```

#### 1239. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14772-L14776)

```diff
-               share: Qm.share,
-               players: Qm.from.players * Math.min(1, xm > 0 && nm > 0 ? nm / xm : 1),
-               later: am
-             }), Xm = [Om.step, Om.mostLost, mm.lowestShare].filter((mm => null !== mm && Qm.includes(mm)));
-             return [...new Set(Xm)].map((mm => am(mm, Qm.slice(Qm.indexOf(mm) + 1).map((mm => am(mm, []))))))
+               share: aD.share,
+               players: aD.from.players * Math.min(1, ED > 0 && TD > 0 ? TD / ED : 1),
+               later: cD
+             }), mD = [kD.step, kD.mostLost, DD.lowestShare].filter((DD => null !== DD && aD.includes(DD)));
+             return [...new Set(mD)].map((DD => cD(DD, aD.slice(aD.indexOf(DD) + 1).map((DD => cD(DD, []))))))
```

#### 1240. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14781-L14798` → after: `L14781-L14798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14781-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14781-L14798) · [Before (L14781-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14781-L14798)

```diff
-         function Cu(mm, xm) {
-           const Qm = (0, AY.k)(mm);
-           return Qm.startsWith(`${xm}: `) ? Qm.slice(xm.length + 2) : null
-         }
- 
-         function Ru(mm, xm) {
-           var Qm, am;
-           const Xm = function(mm) {
-             var xm, Qm, am, Xm;
-             const Om = null !== (xm = null === (Qm = mm.playerTotals) || void 0 === Qm ? void 0 : Qm.playerTotals) && void 0 !== xm ? xm : {},
-               nm = null !== (am = null === (Xm = mm.flow) || void 0 === Xm ? void 0 : Xm.edges) && void 0 !== am ? am : [];
-             let gm = null;
-             return (0, AY.d)(Om, ((xm, Qm, am) => {
-               var Xm;
-               const Om = null === (Xm = mm.worldCode) || void 0 === Xm ? void 0 : Xm.events.find((mm => mm.isLiteralType && mm.eventType === Qm));
-               if (!Nu.test(Qm) || void 0 === Om || null !== Om.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function Eb(DD, ED) {
+           const aD = (0, Wn.i)(DD);
+           return aD.startsWith(`${ED}: `) ? aD.slice(ED.length + 2) : null
+         }
+ 
+         function ab(DD, ED) {
+           var aD, cD;
+           const mD = function(DD) {
+             var ED, aD, cD, mD;
+             const kD = null !== (ED = null === (aD = DD.playerTotals) || void 0 === aD ? void 0 : aD.playerTotals) && void 0 !== ED ? ED : {},
+               TD = null !== (cD = null === (mD = DD.flow) || void 0 === mD ? void 0 : mD.edges) && void 0 !== cD ? cD : [];
+             let vD = null;
+             return (0, Wn.c)(kD, ((ED, aD, cD) => {
+               var mD;
+               const kD = null === (mD = DD.worldCode) || void 0 === mD ? void 0 : mD.events.find((DD => DD.isLiteralType && DD.eventType === aD));
+               if (!xe.test(aD) || void 0 === kD || null !== kD.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1241. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14800-L14801` → after: `L14800-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14800-L14801) · [Before (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14800-L14801)

```diff
-                     value: xm,
-                     players: Qm
+                     value: ED,
+                     players: aD
```

#### 1242. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14803-L14804` → after: `L14803-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14803-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14803-L14804) · [Before (L14803-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14803-L14804)

```diff
-                 })).sort(((mm, xm) => xm.players - mm.players)),
-                 cm = new Map(Ym.map(((mm, xm) => {
+                 })).sort(((DD, ED) => ED.players - DD.players)),
+                 sD = new Map(nD.map(((DD, ED) => {
```

#### 1243. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14806-L14808` → after: `L14806-L14808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14806-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14806-L14808) · [Before (L14806-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14806-L14808)

```diff
-                     value: Qm
-                   } = mm;
-                   return [Qm, xm]
+                     value: aD
+                   } = DD;
+                   return [aD, ED]
```

#### 1244. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14810` → after: `L14810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14810) · [Before (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14810)

```diff
-                 Km = Ym.every((mm => {
+                 ID = nD.every((DD => {
```

#### 1245. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14812-L14814` → after: `L14812-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14812-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14812-L14814) · [Before (L14812-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14812-L14814)

```diff
-                     value: xm
-                   } = mm;
-                   return Om.values.includes(xm)
+                     value: ED
+                   } = DD;
+                   return kD.values.includes(ED)
```

#### 1246. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14816) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14816)

```diff
-                 ym = Ym.slice(1).every(((mm, xm) => {
+                 uD = nD.slice(1).every(((DD, ED) => {
```

#### 1247. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14818-L14820` → after: `L14818-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14818-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14818-L14820) · [Before (L14818-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14818-L14820)

```diff
-                     players: Qm
-                   } = mm;
-                   return Qm < Ym[xm].players
+                     players: aD
+                   } = DD;
+                   return aD < nD[ED].players
```

#### 1248. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14822-L14826` → after: `L14822-L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14822-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14822-L14826) · [Before (L14822-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14822-L14826)

```diff
-                 em = nm.some((mm => {
-                   var xm, am;
-                   const Xm = cm.get(null !== (xm = Cu(mm.from, Qm)) && void 0 !== xm ? xm : ""),
-                     Om = cm.get(null !== (am = Cu(mm.to, Qm)) && void 0 !== am ? am : "");
-                   return void 0 !== Xm && void 0 !== Om && Xm > Om
+                 yD = TD.some((DD => {
+                   var ED, cD;
+                   const mD = sD.get(null !== (ED = Eb(DD.from, aD)) && void 0 !== ED ? ED : ""),
+                     kD = sD.get(null !== (cD = Eb(DD.to, aD)) && void 0 !== cD ? cD : "");
+                   return void 0 !== mD && void 0 !== kD && mD > kD
```

#### 1249. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14828-L14832` → after: `L14828-L14832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14828-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14828-L14832) · [Before (L14828-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14828-L14832)

```diff
-                 Fm = null === gm || Ym[0].players > gm.values[0].players;
-               Ym.length >= hu && Km && ym && !em && Fm && (gm = {
-                 gameCategory: xm,
-                 eventType: Qm,
-                 values: Ym
+                 SD = null === vD || nD[0].players > vD.values[0].players;
+               nD.length >= oe && ID && uD && !yD && SD && (vD = {
+                 gameCategory: ED,
+                 eventType: aD,
+                 values: nD
```

#### 1250. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14834-L14837` → after: `L14834-L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14834-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14834-L14837) · [Before (L14834-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14834-L14837)

```diff
-             })), gm
-           }(mm);
-           if (null === Xm) return [];
-           const Om = null !== (Qm = null === (am = mm.stats) || void 0 === am ? void 0 : am.rankingWindow.uniquePlayers) && void 0 !== Qm ? Qm : 0,
+             })), vD
+           }(DD);
+           if (null === mD) return [];
+           const kD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0,
```

#### 1251. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14839-L14845` → after: `L14839-L14845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14839-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14839-L14845) · [Before (L14839-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14839-L14845)

```diff
-               values: nm,
-               eventType: gm
-             } = Xm,
-             Ym = nm[0].players,
-             cm = {
-               gameCategory: Xm.gameCategory,
-               eventType: gm,
+               values: TD,
+               eventType: vD
+             } = mD,
+             nD = TD[0].players,
+             sD = {
+               gameCategory: mD.gameCategory,
+               eventType: vD,
```

#### 1252. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14848-L14853` → after: `L14848-L14853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14848-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14848-L14853) · [Before (L14848-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14848-L14853)

```diff
-             Km = nm.slice(1).flatMap(((mm, Qm) => {
-               const am = nm[Qm];
-               return am.players >= xm && am.players >= Ym * Eu ? [{
-                 from: am,
-                 to: mm,
-                 lost: am.players - mm.players
+             ID = TD.slice(1).flatMap(((DD, aD) => {
+               const cD = TD[aD];
+               return cD.players >= ED && cD.players >= nD * fe ? [{
+                 from: cD,
+                 to: DD,
+                 lost: cD.players - DD.players
```

#### 1253. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14856-L14858` → after: `L14856-L14858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14856-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14856-L14858) · [Before (L14856-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14856-L14858)

```diff
-             ym = (mm, xm) => ({
-               from: mm.from.value,
-               to: mm.to.value,
+             uD = (DD, ED) => ({
+               from: DD.from.value,
+               to: DD.to.value,
```

#### 1254. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14860-L14861` → after: `L14860-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14860-L14861) · [Before (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14860-L14861)

```diff
-               fromPlayers: mm.from.players,
-               lost: mm.lost,
+               fromPlayers: DD.from.players,
+               lost: DD.lost,
```

#### 1255. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14864-L14868` → after: `L14864-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14864-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14864-L14868) · [Before (L14864-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14864-L14868)

```diff
-               selection: cm,
-               group: gm,
-               share: mm.to.players / mm.from.players,
-               players: mm.from.players * Math.min(1, Ym > 0 && Om > 0 ? Om / Ym : 1),
-               later: xm
+               selection: sD,
+               group: vD,
+               share: DD.to.players / DD.from.players,
+               players: DD.from.players * Math.min(1, nD > 0 && kD > 0 ? kD / nD : 1),
+               later: ED
```

#### 1256. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14870-L14875` → after: `L14870-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14870-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14870-L14875) · [Before (L14870-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14870-L14875)

```diff
-             em = [...Km].sort(((mm, xm) => xm.lost - mm.lost))[0],
-             Fm = [...Km].sort(((mm, xm) => mm.to.players / mm.from.players - xm.to.players / xm.from.players))[0];
-           return [...new Set([em, Fm])].flatMap((mm => {
-             if (void 0 === mm) return [];
-             const xm = Km.slice(Km.indexOf(mm) + 1).map((mm => ym(mm, [])));
-             return [ym(mm, xm)]
+             yD = [...ID].sort(((DD, ED) => ED.lost - DD.lost))[0],
+             SD = [...ID].sort(((DD, ED) => DD.to.players / DD.from.players - ED.to.players / ED.from.players))[0];
+           return [...new Set([yD, SD])].flatMap((DD => {
+             if (void 0 === DD) return [];
+             const ED = ID.slice(ID.indexOf(DD) + 1).map((DD => uD(DD, [])));
+             return [uD(DD, ED)]
```

#### 1257. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14879` → after: `L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14879) · [Before (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14879)

```diff
-         function Hu(mm, xm) {
+         function cb(DD, ED) {
```

#### 1258. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14881-L14887` → after: `L14881-L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14881-L14887) · [Before (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14881-L14887)

```diff
-             share: Qm,
-             players: am,
-             later: Xm,
-             ...Om
-           } = mm, nm = 1 - Qm - Iu;
-           return nm > 0 && am >= xm && Om.fromPlayers >= xm ? {
-             ...Om,
+             share: aD,
+             players: cD,
+             later: mD,
+             ...kD
+           } = DD, TD = 1 - aD - ze;
+           return TD > 0 && cD >= ED && kD.fromPlayers >= ED ? {
+             ...kD,
```

#### 1259. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14889` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14889) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14889)

```diff
-             score: nm * am
+             score: TD * cD
```

#### 1260. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14893-L14898` → after: `L14893-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14893-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14893-L14898) · [Before (L14893-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14893-L14898)

```diff
-         function mP(mm, xm, Qm, am, Xm, Om) {
-           if (Qm.length < hu || Qm[0].players < am) return null;
-           const nm = Qm.slice(1).flatMap(((mm, xm) => {
-             const Om = Qm[xm],
-               nm = Xm > 0 ? Math.min(Om.players, Xm) : Om.players;
-             return Om.players >= am ? [(1 - Math.min(1, mm.players / Om.players) - Iu) * nm] : []
+         function mb(DD, ED, aD, cD, mD, kD) {
+           if (aD.length < oe || aD[0].players < cD) return null;
+           const TD = aD.slice(1).flatMap(((DD, ED) => {
+             const kD = aD[ED],
+               TD = mD > 0 ? Math.min(kD.players, mD) : kD.players;
+             return kD.players >= cD ? [(1 - Math.min(1, DD.players / kD.players) - ze) * TD] : []
```

#### 1261. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14902-L14919` → after: `L14902-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14902-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14902-L14919) · [Before (L14902-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14902-L14919)

```diff
-             eventType: mm,
-             order: xm,
-             values: Qm.slice(0, Uu),
-             hasMore: Qm.length > Uu,
-             selection: Om,
-             score: (0, cm.L)(nm, 0)
-           }
-         }
- 
-         function xP(mm, xm, Qm) {
-           var am, Xm, Om, nm;
-           const gm = null !== (am = null === (Xm = mm.stats) || void 0 === Xm ? void 0 : Xm.rankingWindow.uniquePlayers) && void 0 !== am ? am : 0,
-             Ym = null !== (Om = null === (nm = xm.dropoff) || void 0 === nm ? void 0 : nm.mostAboveMedian) && void 0 !== Om ? Om : null;
-           if (null === Ym || gm < Qm) return null;
-           const cm = by(Ym);
-           if (null === cm.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: DD,
+             order: ED,
+             values: aD.slice(0, Le),
+             hasMore: aD.length > Le,
+             selection: kD,
+             score: (0, sD.O)(TD, 0)
+           }
+         }
+ 
+         function kb(DD, ED, aD) {
+           var cD, mD, kD, TD;
+           const vD = null !== (cD = null === (mD = DD.stats) || void 0 === mD ? void 0 : mD.rankingWindow.uniquePlayers) && void 0 !== cD ? cD : 0,
+             nD = null !== (kD = null === (TD = ED.dropoff) || void 0 === TD ? void 0 : TD.mostAboveMedian) && void 0 !== kD ? kD : null;
+           if (null === nD || vD < aD) return null;
+           const sD = by(nD);
+           if (null === sD.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1262. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14921-L14924` → after: `L14921-L14924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14921-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14921-L14924) · [Before (L14921-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14921-L14924)

```diff
-             minute: cm.minute,
-             ended: cm.endedPercent,
-             typicalEnded: cm.medianEndedPercent,
-             score: Km / 100 * gm
+             minute: sD.minute,
+             ended: sD.endedPercent,
+             typicalEnded: sD.medianEndedPercent,
+             score: ID / 100 * vD
```

#### 1263. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14928-L14929` → after: `L14928-L14929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14928-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14928-L14929) · [Before (L14928-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14928-L14929)

```diff
-         function QP(mm, xm) {
-           const Qm = 1 === mm.events.filter((mm => mm.eventType === xm.eventType)).length;
+         function Tb(DD, ED) {
+           const aD = 1 === DD.events.filter((DD => DD.eventType === ED.eventType)).length;
```

#### 1264. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14931-L14933` → after: `L14931-L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14931-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14931-L14933) · [Before (L14931-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14931-L14933)

```diff
-             gameCategory: mm.gameCategoryId,
-             eventType: xm.eventType,
-             eventValue: Qm ? null : xm.eventValue
+             gameCategory: DD.gameCategoryId,
+             eventType: ED.eventType,
+             eventValue: aD ? null : ED.eventValue
```

#### 1265. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14937-L14941` → after: `L14937-L14941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14937-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14937-L14941) · [Before (L14937-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14937-L14941)

```diff
-         function aP(mm, xm) {
-           var Qm, am;
-           const Xm = null !== (Qm = null === (am = mm.stats) || void 0 === am ? void 0 : am.rankingWindow.uniquePlayers) && void 0 !== Qm ? Qm : 0,
-             Om = [...mm.heatmaps].sort(((mm, xm) => xm.players.totalCount - mm.players.totalCount))[0];
-           if (void 0 === Om || Xm < xm) return null;
+         function vb(DD, ED) {
+           var aD, cD;
+           const mD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0,
+             kD = [...DD.heatmaps].sort(((DD, ED) => ED.players.totalCount - DD.players.totalCount))[0];
+           if (void 0 === kD || mD < ED) return null;
```

#### 1266. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14943-L14950` → after: `L14943-L14950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14943-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14943-L14950) · [Before (L14943-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14943-L14950)

```diff
-             areas: nm,
-             total: gm
-           } = Ue(Om.players), Ym = nm[0];
-           if (void 0 === Ym || gm <= 0 || Ym.count / gm < pu) return null;
-           const cm = mm => ({
-               x: mm.x,
-               z: mm.z,
-               y: mm.busiestY
+             areas: TD,
+             total: vD
+           } = LS(kD.players), nD = TD[0];
+           if (void 0 === nD || vD <= 0 || nD.count / vD < he) return null;
+           const sD = DD => ({
+               x: DD.x,
+               z: DD.z,
+               y: DD.busiestY
```

#### 1267. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14952` → after: `L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14952) · [Before (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14952)

```diff
-             Km = Ym.count / gm;
+             ID = nD.count / vD;
```

#### 1268. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14955-L14960` → after: `L14955-L14960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14955-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14955-L14960) · [Before (L14955-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14955-L14960)

```diff
-             category: Om.gameCategoryId,
-             square: cm(Ym),
-             share: Km,
-             next: nm.slice(1, 1 + Mu).filter((mm => mm.count / gm >= lu)).map((mm => ({
-               square: cm(mm),
-               share: mm.count / gm
+             category: kD.gameCategoryId,
+             square: sD(nD),
+             share: ID,
+             next: TD.slice(1, 1 + Ue).filter((DD => DD.count / vD >= Ye)).map((DD => ({
+               square: sD(DD),
+               share: DD.count / vD
```

#### 1269. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14963` → after: `L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14963) · [Before (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14963)

```diff
-               gameCategory: Om.gameCategoryId,
+               gameCategory: kD.gameCategoryId,
```

#### 1270. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14967-L14983` → after: `L14967-L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14967-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14967-L14983) · [Before (L14967-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14967-L14983)

```diff
-             score: (Km - pu) * Xm
-           }
-         }
-         const XP = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           OP = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function nP(mm, xm) {
-           var Qm, am, Xm, Om;
-           if (! function(mm) {
-               var xm, Qm, am, Xm;
-               const Om = mm.worldCode;
-               return [...(null !== (xm = null === Om || void 0 === Om ? void 0 : Om.functions) && void 0 !== xm ? xm : []).map((mm => mm.name)), ...(null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.constants) && void 0 !== Qm ? Qm : []).map((mm => mm.name)), ...(null !== … [truncated]
-             }(mm)) return null;
-           const nm = mm.heatmaps.some((mm => mm.players.totalCount > 0 || mm.events.some((mm => mm.heatmap.totalCount > 0)))),
-             gm = mm.missing.some((mm => wu.test(mm)));
-           if ((null !== (Qm = null === (am = mm.flow) || void 0 === am ? void 0 : am.edges.length) && void 0 !== Qm ? Qm : 0) > 0 || xm.progressions.length > 0 || nm || gm) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (ID - he) * mD
+           }
+         }
+         const nb = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           sb = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function Ib(DD, ED) {
+           var aD, cD, mD, kD;
+           if (! function(DD) {
+               var ED, aD, cD, mD;
+               const kD = DD.worldCode;
+               return [...(null !== (ED = null === kD || void 0 === kD ? void 0 : kD.functions) && void 0 !== ED ? ED : []).map((DD => DD.name)), ...(null !== (aD = null === kD || void 0 === kD ? void 0 : kD.constants) && void 0 !== aD ? aD : []).map((DD => DD.name)), ...(null !== … [truncated]
+             }(DD)) return null;
+           const TD = DD.heatmaps.some((DD => DD.players.totalCount > 0 || DD.events.some((DD => DD.heatmap.totalCount > 0)))),
+             vD = DD.missing.some((DD => ie.test(DD)));
+           if ((null !== (aD = null === (cD = DD.flow) || void 0 === cD ? void 0 : cD.edges.length) && void 0 !== aD ? aD : 0) > 0 || ED.progressions.length > 0 || TD || vD) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1271. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14986` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14986) · [Before (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14986)

```diff
-             line: LK(mm.worldCode, Ym),
+             line: Dy(DD.worldCode, nD),
```

#### 1272. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14991-L15004` → after: `L14991-L15004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14991-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14991-L15004) · [Before (L14991-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L14991-L15004)

```diff
-         function gP(mm) {
-           var xm, Qm, am, Xm;
-           const Om = Ze(mm),
-             nm = null !== (xm = null === (Qm = mm.stats) || void 0 === Qm ? void 0 : Qm.rankingWindow.uniquePlayers) && void 0 !== xm ? xm : 0,
-             gm = nm >= fu && nm < Gu,
-             Ym = gm ? fu : Gu,
-             cm = function(mm, xm) {
-               return mm.flatMap((mm => {
-                 const Qm = Hu(mm, xm);
-                 if (null === Qm) return [];
-                 const am = mm.later.map((mm => Hu(mm, xm))).filter((mm => null !== mm && mm.lost >= Qm.lost * Wu)).sort(((mm, xm) => xm.lost - mm.lost))[0];
-                 return [void 0 === am ? Qm : {
-                   ...Qm,
-                   next: am
+         function ub(DD) {
+           var ED, aD, cD, mD;
+           const kD = tS(DD),
+             TD = null !== (ED = null === (aD = DD.stats) || void 0 === aD ? void 0 : aD.rankingWindow.uniquePlayers) && void 0 !== ED ? ED : 0,
+             vD = TD >= Xe && TD < Re,
+             nD = vD ? Xe : Re,
+             sD = function(DD, ED) {
+               return DD.flatMap((DD => {
+                 const aD = cb(DD, ED);
+                 if (null === aD) return [];
+                 const cD = DD.later.map((DD => cb(DD, ED))).filter((DD => null !== DD && DD.lost >= aD.lost * ge)).sort(((DD, ED) => ED.lost - DD.lost))[0];
+                 return [void 0 === cD ? aD : {
+                   ...aD,
+                   next: cD
```

#### 1273. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15006-L15011` → after: `L15006-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15006-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15006-L15011) · [Before (L15006-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15006-L15011)

```diff
-               })).sort(((mm, xm) => xm.score - mm.score)).slice(0, iu)
-             }([...Lu(mm, Om, Ym), ...Ru(mm, Ym)], Ym),
-             Km = null !== (am = gm ? function(mm, xm, Qm) {
-               var am, Xm;
-               const Om = Fy(null !== (am = null === (Xm = mm.playerTotals) || void 0 === Xm ? void 0 : Xm.playerTotals) && void 0 !== am ? am : {}, xm)[0];
-               if (void 0 === Om) return null;
+               })).sort(((DD, ED) => ED.score - DD.score)).slice(0, pe)
+             }([...Db(DD, kD, nD), ...ab(DD, nD)], nD),
+             ID = null !== (cD = vD ? function(DD, ED, aD) {
+               var cD, mD;
+               const kD = ey(null !== (cD = null === (mD = DD.playerTotals) || void 0 === mD ? void 0 : mD.playerTotals) && void 0 !== cD ? cD : {}, ED)[0];
+               if (void 0 === kD) return null;
```

#### 1274. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15013-L15014)

```diff
-                 eventType: nm
-               } = Om, gm = Om.values.map((mm => {
+                 eventType: TD
+               } = kD, vD = kD.values.map((DD => {
```

#### 1275. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15016-L15018)

```diff
-                   value: xm,
-                   players: Qm
-                 } = mm;
+                   value: ED,
+                   players: aD
+                 } = DD;
```

#### 1276. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15020-L15021)

```diff
-                   name: qu(nm, xm),
-                   players: Qm
+                   name: Oe(TD, ED),
+                   players: aD
```

#### 1277. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15023-L15025` → after: `L15023-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15023-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15023-L15025) · [Before (L15023-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15023-L15025)

```diff
-               })), Ym = {
-                 gameCategory: Om.gameCategory,
-                 eventType: nm,
+               })), nD = {
+                 gameCategory: kD.gameCategory,
+                 eventType: TD,
```

#### 1278. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15027-L15029` → after: `L15027-L15029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15027-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15027-L15029) · [Before (L15027-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15027-L15029)

```diff
-               }, cm = mP(nm, "number", gm, xm, Qm, Ym), Km = Om.steps.filter((mm => mm.from.players >= ju && 1 - mm.share > Iu)).sort(((mm, xm) => mm.share - xm.share || xm.lost - mm.lost))[0];
-               return "ladder" !== (null === cm || void 0 === cm ? void 0 : cm.kind) || void 0 === Km ? cm : {
-                 ...cm,
+               }, sD = mb(TD, "number", vD, ED, aD, nD), ID = kD.steps.filter((DD => DD.from.players >= Ze && 1 - DD.share > ze)).sort(((DD, ED) => DD.share - ED.share || ED.lost - DD.lost))[0];
+               return "ladder" !== (null === sD || void 0 === sD ? void 0 : sD.kind) || void 0 === ID ? sD : {
+                 ...sD,
```

#### 1279. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15031-L15035` → after: `L15031-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15031-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15031-L15035) · [Before (L15031-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15031-L15035)

```diff
-                   from: qu(nm, Km.from.value),
-                   to: qu(nm, Km.to.value),
-                   fromPlayers: Km.from.players,
-                   reached: Km.reached,
-                   isOrLater: Km.reached > Km.to.players
+                   from: Oe(TD, ID.from.value),
+                   to: Oe(TD, ID.to.value),
+                   fromPlayers: ID.from.players,
+                   reached: ID.reached,
+                   isOrLater: ID.reached > ID.to.players
```

#### 1280. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15038-L15045` → after: `L15038-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15038-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15038-L15045) · [Before (L15038-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15038-L15045)

```diff
-             }(mm, Ym, nm) : null) && void 0 !== am ? am : 0 === cm.length ? function(mm, xm, Qm) {
-               var am, Xm;
-               let Om = null;
-               const nm = null !== (am = null === (Xm = mm.playerTotals) || void 0 === Xm ? void 0 : Xm.playerTotals) && void 0 !== am ? am : {};
-               return (0, AY.d)(nm, ((mm, am, Xm) => {
-                 if (!Nu.test(am)) return;
-                 const nm = mP(am, "players", Object.entries(Xm).map((mm => {
-                   let [xm, Qm] = mm;
+             }(DD, nD, TD) : null) && void 0 !== cD ? cD : 0 === sD.length ? function(DD, ED, aD) {
+               var cD, mD;
+               let kD = null;
+               const TD = null !== (cD = null === (mD = DD.playerTotals) || void 0 === mD ? void 0 : mD.playerTotals) && void 0 !== cD ? cD : {};
+               return (0, Wn.c)(TD, ((DD, cD, mD) => {
+                 if (!xe.test(cD)) return;
+                 const TD = mb(cD, "players", Object.entries(mD).map((DD => {
+                   let [ED, aD] = DD;
```

#### 1281. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15047-L15048` → after: `L15047-L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15047-L15048) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15047-L15048)

```diff
-                     name: xm,
-                     players: Qm
+                     name: ED,
+                     players: aD
```

#### 1282. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15050-L15052` → after: `L15050-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15050-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15050-L15052) · [Before (L15050-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15050-L15052)

```diff
-                 })).sort(((mm, xm) => xm.players - mm.players)), xm, Qm, {
-                   gameCategory: mm,
-                   eventType: am,
+                 })).sort(((DD, ED) => ED.players - DD.players)), ED, aD, {
+                   gameCategory: DD,
+                   eventType: cD,
```

#### 1283. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15055-L15067` → after: `L15055-L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15055-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15055-L15067) · [Before (L15055-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15055-L15067)

```diff
-                 "ladder" === (null === nm || void 0 === nm ? void 0 : nm.kind) && (null === Om || nm.values[0].players > Om.values[0].players) && (Om = nm)
-               })), Om
-             }(mm, Ym, nm) : null,
-             ym = null === Km ? cm : [Km],
-             em = xP(mm, Om, Ym),
-             Fm = null !== (Xm = function(mm, xm) {
-               var Qm, am;
-               const Xm = null !== (Qm = null === (am = mm.stats) || void 0 === am ? void 0 : am.rankingWindow.uniquePlayers) && void 0 !== Qm ? Qm : 0;
-               if (Xm < xm) return null;
-               let Om = null;
-               for (const nm of mm.heatmaps)
-                 for (const Qm of nm.events) {
-                   if (!(0, Uc.h)(Qm.eventType) || null !== (0, JY.h)(Qm.eventType, Qm.eventValue, mm.worldCode)) continue;
+                 "ladder" === (null === TD || void 0 === TD ? void 0 : TD.kind) && (null === kD || TD.values[0].players > kD.values[0].players) && (kD = TD)
+               })), kD
+             }(DD, nD, TD) : null,
+             uD = null === ID ? sD : [ID],
+             yD = kb(DD, kD, nD),
+             SD = null !== (mD = function(DD, ED) {
+               var aD, cD;
+               const mD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0;
+               if (mD < ED) return null;
+               let kD = null;
+               for (const TD of DD.heatmaps)
+                 for (const aD of TD.events) {
+                   if (!(0, LI.m)(aD.eventType) || null !== (0, bn.f)(aD.eventType, aD.eventValue, DD.worldCode)) continue;
```

#### 1284. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15069-L15072` → after: `L15069-L15072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15069-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15069-L15072) · [Before (L15069-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15069-L15072)

```diff
-                     areas: am,
-                     total: Xm
-                   } = Ue(Qm.heatmap), gm = am[0];
-                   void 0 === gm || Xm < xm || gm.count / Xm < pu || null !== Om && gm.count <= Om.count || (Om = {
+                     areas: cD,
+                     total: mD
+                   } = LS(aD.heatmap), vD = cD[0];
+                   void 0 === vD || mD < ED || vD.count / mD < he || null !== kD && vD.count <= kD.count || (kD = {
```

#### 1285. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15074` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15074) · [Before (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15074)

```diff
-                     category: nm.gameCategoryId,
+                     category: TD.gameCategoryId,
```

#### 1286. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15076-L15078` → after: `L15076-L15078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15076-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15076-L15078) · [Before (L15076-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15076-L15078)

```diff
-                       x: gm.x,
-                       z: gm.z,
-                       y: gm.busiestY
+                       x: vD.x,
+                       z: vD.z,
+                       y: vD.busiestY
```

#### 1287. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15080-L15083` → after: `L15080-L15083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15080-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15080-L15083) · [Before (L15080-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15080-L15083)

```diff
-                     count: gm.count,
-                     total: Xm,
-                     death: "" === Qm.eventValue ? null : `${Qm.eventType}: ${Qm.eventValue}`,
-                     selection: QP(nm, Qm)
+                     count: vD.count,
+                     total: mD,
+                     death: "" === aD.eventValue ? null : `${aD.eventType}: ${aD.eventValue}`,
+                     selection: Tb(TD, aD)
```

#### 1288. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15086-L15088` → after: `L15086-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15086-L15088) · [Before (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15086-L15088)

```diff
-               return null === Om ? null : {
-                 ...Om,
-                 score: (Om.count / Om.total - pu) * Xm
+               return null === kD ? null : {
+                 ...kD,
+                 score: (kD.count / kD.total - he) * mD
```

#### 1289. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15090-L15101` → after: `L15090-L15101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15090-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15090-L15101) · [Before (L15090-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15090-L15101)

```diff
-             }(mm, Ym)) && void 0 !== Xm ? Xm : aP(mm, Ym),
-             bm = null !== em && (0 === ym.length || em.score > ym[0].score) ? [em, ...ym] : ym,
-             Vm = (null === Fm ? bm : [...bm, Fm]).map((mm => gm ? {
-               ...mm,
-               fewPlayers: nm
-             } : mm)),
-             Dm = nP(mm, Om);
-           return null === Dm ? Vm : [...Vm, Dm]
-         }
- 
-         function YP(mm) {
-           return ` ${mm.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const vP=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function cP(mm,xm){const Qm=YP(xm);switch(mm.kind){case"step":{const xm=function(mm){var xm,Qm;return null!==(xm … [truncated]
+             }(DD, nD)) && void 0 !== mD ? mD : vb(DD, nD),
+             CD = null !== yD && (0 === uD.length || yD.score > uD[0].score) ? [yD, ...uD] : uD,
+             FD = (null === SD ? CD : [...CD, SD]).map((DD => vD ? {
+               ...DD,
+               fewPlayers: TD
+             } : DD)),
+             jD = Ib(DD, kD);
+           return null === jD ? FD : [...FD, jD]
+         }
+ 
+         function yb(DD) {
+           return ` ${DD.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Sb=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Cb(DD,ED){const aD=yb(ED);switch(DD.kind){case"step":{const ED=function(DD){var ED,aD;return null!==(ED … [truncated]
```

#### 1290. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15103) · [Before (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15103)

```diff
-             xm[1]
+             ED[1]
```

#### 1291. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15106` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15106) · [Before (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15106)

```diff
-             xm[2]
+             ED[2]
```

#### 1292. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15108` → after: `L15108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15108) · [Before (L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15108)

```diff
-           `]}(mm).some((mm=>function(mm,xm){const Qm=YP(xm).trim();return""!==Qm&&mm.includes(`
+           `]}(DD).some((DD=>function(DD,ED){const aD=yb(ED).trim();return""!==aD&&DD.includes(`
```

#### 1293. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15110` → after: `L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15110) · [Before (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15110)

```diff
-             Qm
+             aD
```

#### 1294. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15112) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15112)

```diff
-           `)}(Qm,mm)));return am(mm.to)||am(mm.from)&&null!==xm&&Qm.includes(`
+           `)}(aD,DD)));return cD(DD.to)||cD(DD.from)&&null!==ED&&aD.includes(`
```

#### 1295. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15114` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15114) · [Before (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15114)

```diff
-             xm
+             ED
```

#### 1296. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15116` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15116) · [Before (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15116)

```diff
-           `)}case"deaths":case"place":{const{square:Qm}=mm;return function(mm){return[...mm.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((mm=>({x:Number(mm[1]),z:Number(mm[2])})))}(xm).some((mm=>function(mm,xm){return mm.x>=xm.x&&mm.x<xm.x+se&&mm.z>=x … [truncated]
+           `)}case"deaths":case"place":{const{square:aD}=DD;return function(DD){return[...DD.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((DD=>({x:Number(DD[1]),z:Number(DD[2])})))}(ED).some((DD=>function(DD,ED){return DD.x>=ED.x&&DD.x<ED.x+JS&&DD.z>=E … [truncated]
```

#### 1297. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15118` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15118) · [Before (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15118)

```diff
-             am
+             cD
```

#### 1298. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15122) · [Before (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15122)

```diff
-             am
+             cD
```

#### 1299. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15126` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15126) · [Before (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15126)

```diff
-             am
+             cD
```

#### 1300. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15130` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15130) · [Before (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15130)

```diff
-             am
+             cD
```

#### 1301. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15134) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15134)

```diff
-             mm
+             DD
```

#### 1302. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15136) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15136)

```diff
-           `)))}}}function KP(mm,xm,Qm){if("young"===Qm){var am;const Qm=[mm.reduce(((mm,xm)=>"unseen"!==xm.kind&&(null===mm||xm.score>mm.score)?xm:mm),null),null!==(am=mm.find((mm=>"unseen"===mm.kind)))&&void 0!==am?am:null].find((mm=>null!==mm&&!cP(mm,xm)));return void 0===Qm||n … [truncated]
+           `)))}}}function Fb(DD,ED,aD){if("young"===aD){var cD;const aD=[DD.reduce(((DD,ED)=>"unseen"!==ED.kind&&(null===DD||ED.score>DD.score)?ED:DD),null),null!==(cD=DD.find((DD=>"unseen"===DD.kind)))&&void 0!==cD?cD:null].find((DD=>null!==DD&&!Cb(DD,ED)));return void 0===aD||n … [truncated]
```

#### 1303. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15138) · [Before (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15138)

```diff
-             mm
+             DD
```

#### 1304. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15141) · [Before (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15141)

```diff
-             am[2]
+             cD[2]
```

#### 1305. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15145) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15145)

```diff
-             mm
+             DD
```

#### 1306. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15148) · [Before (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15148)

```diff
-             xm
+             ED
```

#### 1307. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15152` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15152) · [Before (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15152)

```diff
-             mm.x
+             DD.x
```

#### 1308. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15155) · [Before (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15155)

```diff
-             mm.x + Qm
+             DD.x + aD
```

#### 1309. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15157) · [Before (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15157)

```diff
-             mm.z
+             DD.z
```

#### 1310. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15160) · [Before (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15160)

```diff
-             mm.z + Qm
+             DD.z + aD
```

#### 1311. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15163)

```diff
-             xm ? ` (height y ${mm.y})` : ""
+             ED ? ` (height y ${DD.y})` : ""
```

#### 1312. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15167) · [Before (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15167)

```diff
-             mm.x + xm
+             DD.x + ED
```

#### 1313. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15169` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15169) · [Before (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15169)

```diff
-             mm.z + xm
+             DD.z + ED
```

#### 1314. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15173)

```diff
-             xm("deaths")
+             ED("deaths")
```

#### 1315. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15175` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15175) · [Before (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15175)

```diff
-           `];const Qm=mm.indexOf(": "),am=-1===Qm?null:function(mm){const xm=mm.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((mm=>""!==mm));return xm.length>0&&xm.length<=3&&xm.every((mm=>/^[A-Za-z]+$/.test(mm)&&!/^[a-z]{3,}ed$/i.test(mm)&&!VP.test(mm.toLowerCase()) … [truncated]
+           `];const aD=DD.indexOf(": "),cD=-1===aD?null:function(DD){const ED=DD.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((DD=>""!==DD));return ED.length>0&&ED.length<=3&&ED.every((DD=>/^[A-Za-z]+$/.test(DD)&&!/^[a-z]{3,}ed$/i.test(DD)&&!Wb.test(DD.toLowerCase()) … [truncated]
```

#### 1316. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15177) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15177)

```diff
-             xm("deaths logged as")
+             ED("deaths logged as")
```

#### 1317. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15181) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15181)

```diff
-             am
+             cD
```

#### 1318. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15184) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15184)

```diff
-             xm("deaths")
+             ED("deaths")
```

#### 1319. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15188)

```diff
-             mm.to
+             DD.to
```

#### 1320. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15191` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15191) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15191)

```diff
-             Qm("or later")
+             aD("or later")
```

#### 1321. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15195) · [Before (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15195)

```diff
-             (0, lO.e)(mm.group)
+             (0, fk.d)(DD.group)
```

#### 1322. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15197) · [Before (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15197)

```diff
-             mm.from
+             DD.from
```

#### 1323. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15200)

```diff
-             mm.to
+             DD.to
```

#### 1324. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15204) · [Before (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15204)

```diff
-             (0, lO.j)(mm.lost)
+             (0, fk.j)(DD.lost)
```

#### 1325. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15207` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15207) · [Before (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15207)

```diff
-             Qm("of the")
+             aD("of the")
```

#### 1326. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15210) · [Before (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15210)

```diff
-             (0, lO.j)(mm.fromPlayers)
+             (0, fk.j)(DD.fromPlayers)
```

#### 1327. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15213` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15213) · [Before (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15213)

```diff
-             Qm("players who reached")
+             aD("players who reached")
```

#### 1328. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15216) · [Before (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15216)

```diff
-             mm.from
+             DD.from
```

#### 1329. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15219` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15219) · [Before (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15219)

```diff
-             Qm("didn't reach")
+             aD("didn't reach")
```

#### 1330. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15222` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15222) · [Before (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15222)

```diff
-             Xm
+             mD
```

#### 1331. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15224) · [Before (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15224)

```diff
-             Ym
+             nD
```

#### 1332. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15227` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15227) · [Before (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15227)

```diff
-             Om
+             kD
```

#### 1333. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15230` → after: `L15230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15230) · [Before (L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15230)

```diff
-             Qm("in 100 players who get to")
+             aD("in 100 players who get to")
```

#### 1334. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15233) · [Before (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15233)

```diff
-             mm.from
+             DD.from
```

#### 1335. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15236)

```diff
-             Qm("don't get to")
+             aD("don't get to")
```

#### 1336. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15239) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15239)

```diff
-             Xm
+             mD
```

#### 1337. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15243) · [Before (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15243)

```diff
-             Om
+             kD
```

#### 1338. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15246)

```diff
-             Qm("of every 100 players who reach")
+             aD("of every 100 players who reach")
```

#### 1339. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15249)

```diff
-             mm.from
+             DD.from
```

#### 1340. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15251) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15251)

```diff
-             (0, lO.j)(mm.fromPlayers)
+             (0, fk.j)(DD.fromPlayers)
```

#### 1341. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15253)

```diff
-             Qm("don't reach")
+             aD("don't reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15256` → after: `L15256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15256) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15256)

```diff
-             Xm
+             mD
```

#### 1343. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15258` → after: `L15258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15258) · [Before (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15258)

```diff
-             (0, lO.j)(mm.fromPlayers - mm.lost)
+             (0, fk.j)(DD.fromPlayers - DD.lost)
```

#### 1344. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15260) · [Before (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15260)

```diff
-             Ym
+             nD
```

#### 1345. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15264` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15264) · [Before (L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15264)

```diff
-             Om
+             kD
```

#### 1346. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15267` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15267) · [Before (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15267)

```diff
-             Qm("of every 100 players who reach")
+             aD("of every 100 players who reach")
```

#### 1347. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15270)

```diff
-             mm.from
+             DD.from
```

#### 1348. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15273` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15273) · [Before (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15273)

```diff
-             Qm("don't reach")
+             aD("don't reach")
```

#### 1349. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15276` → after: `L15276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15276) · [Before (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15276)

```diff
-             Xm
+             mD
```

#### 1350. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15278) · [Before (L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15278)

```diff
-               (0, lO.j)(mm.lost)
+               (0, fk.j)(DD.lost)
```

#### 1351. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15281` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15281) · [Before (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15281)

```diff
-               Qm("of")
+               aD("of")
```

#### 1352. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15284` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15284) · [Before (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15284)

```diff
-               (0, lO.j)(mm.fromPlayers)
+               (0, fk.j)(DD.fromPlayers)
```

#### 1353. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15286) · [Before (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15286)

```diff
-               Ym
+               nD
```

#### 1354. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15289) · [Before (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15289)

```diff
-             Qm("in")
+             aD("in")
```

#### 1355. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15292)

```diff
-             mm.category
+             DD.category
```

#### 1356. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15296) · [Before (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15296)

```diff
-             (0, lO.j)(mm.count)
+             (0, fk.j)(DD.count)
```

#### 1357. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15299) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15299)

```diff
-             Qm("of")
+             aD("of")
```

#### 1358. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15302) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15302)

```diff
-             (0, lO.j)(mm.total)
+             (0, fk.j)(DD.total)
```

#### 1359. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15304` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15304) · [Before (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15304)

```diff
-           `:null,nm=yP(mm.count,mm.total),gm=DP(mm.death,Qm);return xm?{label:2*mm.count>mm.total?Qm("Most deaths"):Qm("Many deaths"),parts:[null!==Om&&void 0!==Om?Om:`
+           `:null,TD=jb(DD.count,DD.total),vD=wb(DD.death,aD);return ED?{label:2*DD.count>DD.total?aD("Most deaths"):aD("Many deaths"),parts:[null!==kD&&void 0!==kD?kD:`
```

#### 1360. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15306)

```diff
-             nm
+             TD
```

#### 1361. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15309) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15309)

```diff
-             Qm("in 100")
+             aD("in 100")
```

#### 1362. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15313` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15313) · [Before (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15313)

```diff
-             Qm("happen near")
+             aD("happen near")
```

#### 1363. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15316) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15316)

```diff
-             bP(mm.square)
+             bb(DD.square)
```

#### 1364. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15319)

```diff
-             Xm
+             mD
```

#### 1365. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15323) · [Before (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15323)

```diff
-             Qm("Death hotspot")
+             aD("Death hotspot")
```

#### 1366. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15326) · [Before (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15326)

```diff
-             Xm
+             mD
```

#### 1367. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15328` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15328) · [Before (L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15328)

```diff
-           `,parts:[null!==Om&&void 0!==Om?Om:`
+           `,parts:[null!==kD&&void 0!==kD?kD:`
```

#### 1368. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15330) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15330)

```diff
-             nm
+             TD
```

#### 1369. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15333) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15333)

```diff
-             Qm("of every 100")
+             aD("of every 100")
```

#### 1370. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15337` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15337) · [Before (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15337)

```diff
-             Xm
+             mD
```

#### 1371. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15340) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15340)

```diff
-             Qm("in the past week happened at")
+             aD("in the past week happened at")
```

#### 1372. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15343) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15343)

```diff
-             FP(mm.square)
+             eb(DD.square)
```

#### 1373. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15347) · [Before (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15347)

```diff
-             Qm("in")
+             aD("in")
```

#### 1374. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15350) · [Before (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15350)

```diff
-             mm.category
+             DD.category
```

#### 1375. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15354` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15354) · [Before (L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15354)

```diff
-             Qm("near")
+             aD("near")
```

#### 1376. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15357)

```diff
-             bP(mm.square)
+             bb(DD.square)
```

#### 1377. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15360` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15360) · [Before (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15360)

```diff
-             am
+             cD
```

#### 1378. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15362) · [Before (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15362)

```diff
-             Xm
+             mD
```

#### 1379. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15365` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15365) · [Before (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15365)

```diff
-             Qm("in 100 minutes of play")
+             aD("in 100 minutes of play")
```

#### 1380. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15369` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15369) · [Before (L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15369)

```diff
-             FP(xm, !1)
+             eb(ED, !1)
```

#### 1381. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15371) · [Before (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15371)

```diff
-               yP(am, 1)
+               jb(cD, 1)
```

#### 1382. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15374` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15374) · [Before (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15374)

```diff
-               Qm("of 100")
+               aD("of 100")
```

#### 1383. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15377) · [Before (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15377)

```diff
-             Qm("Busiest place")
+             aD("Busiest place")
```

#### 1384. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15380` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15380) · [Before (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15380)

```diff
-             am
+             cD
```

#### 1385. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15384` → after: `L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15384) · [Before (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15384)

```diff
-             FP(mm.square)
+             eb(DD.square)
```

#### 1386. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15386) · [Before (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15386)

```diff
-             Qm("with")
+             aD("with")
```

#### 1387. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15389) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15389)

```diff
-             Xm
+             mD
```

#### 1388. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15392)

```diff
-             Qm("of every 100 minutes played")
+             aD("of every 100 minutes played")
```

#### 1389. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15395) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15395)

```diff
-             0 === Om.length ? "" : `; ${Qm("next busiest")}: ${Om.join(", ")}`
+             0 === kD.length ? "" : `; ${aD("next busiest")}: ${kD.join(", ")}`
```

#### 1390. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15399)

```diff
-             am
+             cD
```

#### 1391. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15401)

```diff
-             (0, lO.j)(Xm)
+             (0, fk.j)(mD)
```

#### 1392. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15404) · [Before (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15404)

```diff
-             0 === xm ? ` ${Qm("players")}` : ""
+             0 === ED ? ` ${aD("players")}` : ""
```

#### 1393. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15408` → after: `L15408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15408) · [Before (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15408)

```diff
-             Qm("Players per")
+             aD("Players per")
```

#### 1394. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15411)

```diff
-             mm.eventType
+             DD.eventType
```

#### 1395. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15414) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15414)

```diff
-             Qm("event")
+             aD("event")
```

#### 1396. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15418` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15418) · [Before (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15418)

```diff
-             Qm("Players at each")
+             aD("Players at each")
```

#### 1397. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15421)

```diff
-             mm.eventType
+             DD.eventType
```

#### 1398. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15424)

```diff
-             eP(Om.from, Om.to)
+             Vb(kD.from, kD.to)
```

#### 1399. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15427` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15427) · [Before (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15427)

```diff
-             Om.isOrLater ? ` ${Qm("or later")}` : ""
+             kD.isOrLater ? ` ${aD("or later")}` : ""
```

#### 1400. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15430` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15430) · [Before (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15430)

```diff
-             Qm("loses the most")
+             aD("loses the most")
```

#### 1401. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15432` → after: `L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15432) · [Before (L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15432)

```diff
-             (0, lO.j)(Om.fromPlayers)
+             (0, fk.j)(kD.fromPlayers)
```

#### 1402. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15435)

```diff
-             (0, lO.j)(Om.reached)
+             (0, fk.j)(kD.reached)
```

#### 1403. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15438) · [Before (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15438)

```diff
-             Qm("players")
+             aD("players")
```

#### 1404. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15442` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15442) · [Before (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15442)

```diff
-             Xm
+             mD
```

#### 1405. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15444` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15444) · [Before (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15444)

```diff
-             xm.join(", ")
+             ED.join(", ")
```

#### 1406. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15447) · [Before (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15447)

```diff
-             mm.hasMore ? ", \u2026" : ""
+             DD.hasMore ? ", \u2026" : ""
```

#### 1407. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15450)

```diff
-             nm
+             TD
```

#### 1408. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15454` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15454) · [Before (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15454)

```diff
-             Xm
+             mD
```

#### 1409. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15457)

```diff
-             Qm("This line, first inside")
+             aD("This line, first inside")
```

#### 1410. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15460)

```diff
-             Qm("would log it")
+             aD("would log it")
```

#### 1411. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15463` → after: `L15463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15463) · [Before (L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15463)

```diff
-             Qm("between minute")
+             aD("between minute")
```

#### 1412. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15466) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15466)

```diff
-             mm.minute - 1
+             DD.minute - 1
```

#### 1413. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15469) · [Before (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15469)

```diff
-             Qm("and")
+             aD("and")
```

#### 1414. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15472)

```diff
-             mm.minute
+             DD.minute
```

#### 1415. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15476)

```diff
-             Qm("Minute")
+             aD("Minute")
```

#### 1416. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15479) · [Before (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15479)

```diff
-             mm.minute
+             DD.minute
```

#### 1417. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15483) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15483)

```diff
-             mm.ended
+             DD.ended
```

#### 1418. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15486)

```diff
-             Qm("in 100 plays end")
+             aD("in 100 plays end")
```

#### 1419. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15489)

```diff
-             am
+             cD
```

#### 1420. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15491` → after: `L15491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15491) · [Before (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15491)

```diff
-             Qm("most games")
+             aD("most games")
```

#### 1421. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15493)

```diff
-             mm.typicalEnded
+             DD.typicalEnded
```

#### 1422. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15496)

```diff
-             mm.ended
+             DD.ended
```

#### 1423. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15499)

```diff
-             Qm("of every 100 sessions end")
+             aD("of every 100 sessions end")
```

#### 1424. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15502)

```diff
-             am
+             cD
```

#### 1425. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15505) · [Before (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15505)

```diff
-             Qm("in a typical Bloxd game")
+             aD("in a typical Bloxd game")
```

#### 1426. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15507)

```diff
-             mm.typicalEnded
+             DD.typicalEnded
```

#### 1427. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15510)

```diff
-             Qm("do")
+             aD("do")
```

#### 1428. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15514) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15514)

```diff
-             Qm("Only")
+             aD("Only")
```

#### 1429. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15517)

```diff
-             (0, lO.j)(mm.fewPlayers)
+             (0, fk.j)(DD.fewPlayers)
```

#### 1430. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15520) · [Before (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15520)

```diff
-             Qm("players this week, so this is a hint.")
+             aD("players this week, so this is a hint.")
```

#### 1431. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15524` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15524) · [Before (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15524)

```diff
-             Qm("Only")
+             aD("Only")
```

#### 1432. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15527)

```diff
-             (0, lO.j)(mm.fewPlayers)
+             (0, fk.j)(DD.fewPlayers)
```

#### 1433. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15530) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15530)

```diff
-             Qm("players this week, so this is a hint:")
+             aD("players this week, so this is a hint:")
```

#### 1434. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15534)

```diff
-             nm
+             TD
```

#### 1435. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15537) · [Before (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15537)

```diff
-             Xm
+             mD
```

#### 1436. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15539)

```diff
-           `,...Om]:[nm,...am.parts]}}function tP(mm,xm){var Qm,am;const Xm=null!==(Qm=null===(am=mm.stats)||void 0===am?void 0:am.rankingWindow.uniquePlayers)&&void 0!==Qm?Qm:0;return mm.heatmaps.flatMap((Qm=>Qm.events.flatMap((am=>{if(!(0,Uc.h)(am.eventType)||null!==(0,JY.h)(am. … [truncated]
+           `,...kD]:[TD,...cD.parts]}}function Pb(DD,ED){var aD,cD;const mD=null!==(aD=null===(cD=DD.stats)||void 0===cD?void 0:cD.rankingWindow.uniquePlayers)&&void 0!==aD?aD:0;return DD.heatmaps.flatMap((aD=>aD.events.flatMap((cD=>{if(!(0,LI.m)(cD.eventType)||null!==(0,bn.f)(cD. … [truncated]
```

#### 1437. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15541) · [Before (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15541)

```diff
-             am.eventType
+             cD.eventType
```

#### 1438. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15543)

```diff
-             am.eventValue
+             cD.eventValue
```

#### 1439. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15545)

```diff
-           `,selection:QP(Qm,am),score:(gm.count/nm-pu)*Xm}]}))))}function JP(mm){var xm,Qm;if((null!==(xm=null===(Qm=mm.stats)||void 0===Qm?void 0:Qm.rankingWindow.uniquePlayers)&&void 0!==xm?xm:0)<Gu)return[];const am=xP(mm,Ze(mm),Gu),Xm=aP(mm,Gu);return[...null===am?[]:[am],... … [truncated]
+           `,selection:Tb(aD,cD),score:(vD.count/TD-he)*mD}]}))))}function Nb(DD){var ED,aD;if((null!==(ED=null===(aD=DD.stats)||void 0===aD?void 0:aD.rankingWindow.uniquePlayers)&&void 0!==ED?ED:0)<Re)return[];const cD=kb(DD,tS(DD),Re),mD=vb(DD,Re);return[...null===cD?[]:[cD],... … [truncated]
```

#### 1440. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15547)

```diff
-             xm[Qm - 1]
+             ED[aD - 1]
```

#### 1441. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15550)

```diff
-             mm
+             DD
```

#### 1442. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15552) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15552)

```diff
-           `])).some((mm=>kP.test(mm)))&&!xm.some((mm=>oP.test(mm)))}((0,AY.k)(mm.to))&&mm.players>=ZP&&mm.players>=mm.fromPlayers*AP));if(1!==Xm.length)return null;const[Om]=Xm;return{step:xm.from,fromPlayers:Om.fromPlayers,event:(0,AY.k)(Om.to),players:Om.players}}function rP(mm … [truncated]
+           `])).some((DD=>Kb.test(DD)))&&!ED.some((DD=>Hb.test(DD)))}((0,Wn.i)(DD.to))&&DD.players>=tb&&DD.players>=DD.fromPlayers*Gb));if(1!==mD.length)return null;const[kD]=mD;return{step:ED.from,fromPlayers:kD.fromPlayers,event:(0,Wn.i)(kD.to),players:kD.players}}function qb(DD … [truncated]
```

#### 1443. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15554-L15555` → after: `L15554-L15555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15554-L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15554-L15555) · [Before (L15554-L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15554-L15555)

```diff
-             nm.params[Xm]
-           })`;return WK(Om,nm.callback,nm.params[xm],Qm,gm,am)}}function lP(mm){return xm=>{const Qm=LK(xm,[]);return null!==Qm&&mm.test(Qm.code)?Qm:null}}const MP=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),iP=new Set(["e … [truncated]
+             TD.params[mD]
+           })`;return gu(kD,TD.callback,TD.params[ED],aD,vD,cD)}}function Yb(DD){return ED=>{const aD=Dy(ED,[]);return null!==aD&&DD.test(aD.code)?aD:null}}const Ub=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),pb=new Set(["e … [truncated]
```

#### 1444. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15557) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15557)

```diff
-             xm("and")
+             ED("and")
```

#### 1445. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15559)

```diff
-           `:", "],{code:Qm}]))}const xt=3;const Qt=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Xt=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,Ot=3,nt=.15,gt=5,Yt=.1,vt=3,ct=3,Kt=2;function yt( … [truncated]
+           `:", "],{code:aD}]))}const kW=3;const TW=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,vW=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,nW=3,sW=.15,IW=5,uW=.1,yW=3,SW=3,CW=2;function FW( … [truncated]
```

#### 1446. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15561)

```diff
-             mm
+             DD
```

#### 1447. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15564)

```diff
-             xm
+             ED
```

#### 1448. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15566` → after: `L15566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15566) · [Before (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15566)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function bt(mm,xm){return mm.filter((mm=>mm.fromPlayers>=Math.max(gt,xm*Yt)&&1-mm.reached/mm.fromPlayers>nt)).sort(((mm,xm)=>mm.reached/mm.fromPlayers-xm.reached/xm.fromPlayers||xm.fromPlayers-xm.reached-(mm.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function eW(DD,ED){return DD.filter((DD=>DD.fromPlayers>=Math.max(IW,ED*uW)&&1-DD.reached/DD.fromPlayers>sW)).sort(((DD,ED)=>DD.reached/DD.fromPlayers-ED.reached/ED.fromPlayers||ED.fromPlayers-ED.reached-(DD.fro … [truncated]
```

#### 1449. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15568` → after: `L15568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15568) · [Before (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15568)

```diff
-             Ym.from.split(" / ").slice(0, -1).join(" / ")
+             nD.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1450. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15570)

```diff
-             mm.type
+             DD.type
```

#### 1451. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15572) · [Before (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15572)

```diff
-           `,am=null!==(nm=Om.get(Qm))&&void 0!==nm?nm:{steps:[],firstPlayers:0,lastFrom:Ym.from,lastNumber:-1/0};am.steps.push({from:et(Ym.from),to:et(Ym.to),fromPlayers:Ym.fromPlayers,reached:Ym.players,isEnd:!1}),am.firstPlayers=Math.max(am.firstPlayers,Ym.fromPlayers),xm.to>am … [truncated]
+           `,cD=null!==(TD=kD.get(aD))&&void 0!==TD?TD:{steps:[],firstPlayers:0,lastFrom:nD.from,lastNumber:-1/0};cD.steps.push({from:jW(nD.from),to:jW(nD.to),fromPlayers:nD.fromPlayers,reached:nD.players,isEnd:!1}),cD.firstPlayers=Math.max(cD.firstPlayers,nD.fromPlayers),ED.to>cD … [truncated]
```

#### 1452. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15574` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15574) · [Before (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15574)

```diff
-             xm.type
+             ED.type
```

#### 1453. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15577` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15577) · [Before (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15577)

```diff
-             xm.value
+             ED.value
```

#### 1454. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15579-L15580` → after: `L15579-L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15579-L15580) · [Before (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15579-L15580)

```diff
-           `)})),Qm=void 0===mm?Ym.steps:[...Ym.steps,{from:et(mm.from),to:et(mm.to),fromPlayers:mm.fromPlayers,reached:mm.players,isEnd:!0}];Qm.length>=Ot&&Ym.firstPlayers>=xm&&(null===gm||Ym.firstPlayers>gm.firstPlayers)&&(gm={steps:Qm,firstPlayers:Ym.firstPlayers})}return gm}(m … [truncated]
-             xm.toLocaleString("en-US")
+           `)})),aD=void 0===DD?nD.steps:[...nD.steps,{from:jW(DD.from),to:jW(DD.to),fromPlayers:DD.fromPlayers,reached:DD.players,isEnd:!0}];aD.length>=nW&&nD.firstPlayers>=ED&&(null===vD||nD.firstPlayers>vD.firstPlayers)&&(vD={steps:aD,firstPlayers:nD.firstPlayers})}return vD}(D … [truncated]
+             ED.toLocaleString("en-US")
```

#### 1455. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/120.js#L15582)

```diff
-             xm
+             ED
```
