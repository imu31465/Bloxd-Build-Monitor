# Changed — Bundle Modifications Report (Part 016 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `16 / 79` (**312** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L35-L37` → after: `L6933-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6933-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L6933-L7832) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L35-L37)

```diff
-       var Lr, tr;
-       const Kr = sr.p[rr];
-       if (!Kr || Kr.itemTexture || !Kr.textureInfo) return null;
+       let {
+         keys: oU,
+         deal: yU,
+         pending: qU,
+         boughtCount: RU,
+         onBuy: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, TR.J)(), kU = function(UU) {
+         return UU.prices.every((UU => {
+           let {
+             amount: oU,
+             owned: yU
+           } = UU;
+           return oU <= yU
+ ... (884 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L39-L49` → after: `L7834-L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L7834-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L7834-L7857) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L39-L49)

```diff
-         textureInfo: br,
-         texturePerSide: kr
-       } = Kr, Sr = rr => {
-         return "string" === typeof(Lr = kr && Array.isArray(br) ? br[kr[rr]] : br) ? Nr(Lr, Cr.j.BLOCK) : Lr && "object" === typeof Lr && "animTextures" in Lr ? Nr((0, pr.k)(Lr), Cr.j.BLOCK) : null;
-         var Lr
-       }, Rr = Sr(2);
-       return Rr ? {
-         top: Rr,
-         left: null !== (Lr = Sr(4)) && void 0 !== Lr ? Lr : Rr,
-         right: null !== (tr = Sr(0)) && void 0 !== tr ? tr : Rr
-       } : null
+         t: qU
+       } = (0, TR.J)(), RU = (0, hR.l)(vq, oU.getSnapshot()), DU = RU.islands.find((UU => UU.id === yU));
+       if (!RU.enabled || void 0 === DU) return null;
+       const VU = qU("skyblockGame:regularsOpen");
+       return (0, PR.jsxs)("button", {
+         type: "button",
+         className: "SkyblockRegularsStrip",
+         "aria-label": VU,
+         title: VU,
+         onClick: () => {
+           oU.openIsland(yU)
+         },
+         children: [(0, PR.jsx)("span", {
+           className: "SkyblockRegularsStripTitle",
+           children: qU("skyblockGame:regularsTitle")
+         }), DU.regulars.map((UU => (0, PR.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L54-L55` → after: `L7862-L8237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L7862-L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L7862-L8237) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L54-L55)

```diff
-       const tr = sr.p[rr];
-       return Nr(null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.itemTexture) && void 0 !== Lr ? Lr : "string" === typeof(null === tr || void 0 === tr ? void 0 : tr.textureInfo) ? tr.textureInfo : rr, Cr.j.ITEM)
+       let {
+         controller: yU
+       } = UU;
+       const qU = (0, hR.l)(vq, yU.getSnapshot()),
+         {
+           t: RU
+         } = (0, TR.J)(),
+         DU = aR();
+       if (!qU.enabled) return null;
+       const VU = null !== (oU = qU.islands.find((UU => UU.id === qU.selected))) && void 0 !== oU ? oU : null;
+       return (0, PR.jsx)(lR.e, {
+         show: qU.open,
+         close: yU.dismiss,
+         togglePointerLock: !1,
+         className: "SkyblockSkillsOverlay",
+         children: (0, PR.jsxs)("section", {
+ ... (360 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L60` → after: `L8242-L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L8242-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L8242-L9037) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L60)

```diff
-       return sr.p[rr] ? null !== (Lr = null === (tr = yr(rr)) || void 0 === tr ? void 0 : tr.top) && void 0 !== Lr ? Lr : qr(rr) : null
+       let {
+         controller: qU,
+         regulars: RU,
+         hiddenWaters: DU
+       } = UU;
+       const VU = (0, hR.l)(hq, qU.getSnapshot()),
+         kU = function(UU) {
+           return (0, hR.l)(Bq, UU.getSnapshot())
+         }(DU),
+         MU = (0, hR.l)(vq, RU.getSnapshot()),
+         {
+           t: ZU
+         } = (0, TR.J)(),
+         nU = aR();
+       if (!VU.enabled) return null;
+       const TU = null !== (oU = VU.pages.find((UU => UU.id === VU.selected))) && void 0 !== oU ? oU : null;
+ ... (780 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L64` → after: `L9041-L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R9041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L9041-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L9041-L9526) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L64)

```diff
-       return Nr(rr, Cr.j.ICON)
+       let {
+         view: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, TR.J)();
+       return (0, PR.jsx)("div", {
+         className: "SkyblockMailbox",
+         style: {
+           "--mail-duration": `${oU.durationMs}ms`,
+           "--flag-up": "300ms",
+           "--door-open": "500ms",
+           "--more-land": `${XV(oU.letters.length)+300}ms`
+         },
+         role: "status",
+         "aria-live": "polite",
+ ... (470 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L68-L71` → after: `L9530-L9915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L9530-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L9530-L9915) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L68-L71)

```diff
-       try {
-         return tr(4872)(`./${rr}.png`)
-       } catch {
-         return Rr(rr), null
+       let {
+         controller: oU
+       } = UU;
+       return (0, PR.jsxs)(PR.Fragment, {
+         children: [(0, PR.jsx)(AR, {
+           controller: oU.map,
+           navigation: oU.navigation
+         }), (0, PR.jsx)(xR, {
+           controller: oU.skills,
+           surface: "menu"
+         }), (0, PR.jsx)(BR, {
+           controller: oU.quests,
+           surface: "menu"
+         }), (0, PR.jsx)(sD, {
+           controller: oU.dungeons
+         }), (0, PR.jsx)(OD, {
+ ... (370 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L75` → after: `L10419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R10419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L10419) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L75)

```diff
-   39251: (rr, Lr, tr) => {
+   41471: (UU, oU, yU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L77` → after: `L10421-L10422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R10421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L10421-L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L10421-L10422) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L77)

```diff
-       d: () => pr
+       b: () => DU,
+       f: () => RU
```

#### 15. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L79-L235` → after: `L10424-L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L10424-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/273.js#L10424-L10455) · [Before (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/273.js#L79-L235)

```diff
-     const pr = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (141 more removed lines; see GitHub link above)
+     var qU = yU(411);
+     const RU = (0, qU._b)([0, 0, -1]),
+       DU = [{
+         name: "S",
+         bearing: (0, qU._b)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, qU._b)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: RU
+       }, {
+         name: "W",
+         bearing: (0, qU._b)([1, 0, 0])
+       }]
+   },
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/274.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/274.js#L4-L8)

```diff
-   39287: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Kr,
-       d: () => pr,
-       f: () => sr
+   39082: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => aU
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10-L195` → after: `L8-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/274.js#L8-L131) · [Before (L10-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/274.js#L10-L195)

```diff
-     const pr = 1 / 2.2,
-       sr = 2.2;
-     Math.sqrt(5);
-     let Kr = .001
-   },
-   39319: (rr, Lr, tr) => {
-     function pr(rr) {
-       return parseInt(rr.toString().replace(/\W/g, ""))
-     }
- 
-     function sr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(rr - Lr) <= tr
-     }
- 
-     function Kr(rr, Lr, tr) {
- ... (170 more removed lines; see GitHub link above)
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1877),
+       VU = yU(1347),
+       kU = yU(996),
+       MU = yU(1440),
+       ZU = yU(1799),
+       nU = yU(1870),
+       TU = yU(5463),
+       hU = yU(1721),
+       PU = yU(5395),
+       pU = yU(4024),
+       mU = yU(1548);
+     const CU = 2;
+ 
+     function wU(UU) {
+ ... (108 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L197-L227` → after: `L133-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L133-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/274.js#L133-L215) · [Before (L197-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/274.js#L197-L227)

```diff
-         if ("function" !== typeof pr) return null;
-         const sr = function() {
-           const pr = rr.length,
-             Kr = sr.previous.apply(rr, arguments);
-           return tr(Lr, pr), Kr
-         };
-         return pr.next = sr, sr.previous = pr, rr[Lr] = sr, () => {
-           const tr = sr.previous;
-           if (!tr) return;
-           const pr = sr.next;
-           pr ? (tr.next = pr, pr.previous = tr) : (tr.next = void 0, rr[Lr] = tr), sr.next = void 0, sr.previous = void 0
-         }
-       }(rr, tr, Lr)));
-       return () => {
-         for (const rr of tr) rr?.()
-       }
- ... (15 more removed lines; see GitHub link above)
+         return (0, mU.jsx)(FU, {
+           ...oU,
+           landscape: !0
+         }, oU.id)
+       }))
+     }
+     const sU = {
+       parkourPlace: [{
+         columnCount: 2
+       }, {
+         columnCount: 6
+       }, {
+         columnCount: 4
+       }, {
+         columnCount: 3
+       }, {
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L3)

```diff
- export const ids = [275, 282];
+ export const ids = [275];
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L5-L25)

```diff
-   40538: rr => {
-     rr.exports = function(rr) {
-       return null != rr && null != rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
-     }
-   },
-   40515: (rr, Lr, tr) => {
-     var pr = tr(40522),
-       sr = tr(40529),
-       Kr = tr(40538);
-     tr.g.__TYPEDARRAY_POOL || (tr.g.__TYPEDARRAY_POOL = {
-       UINT8: sr([32, 0]),
-       UINT16: sr([32, 0]),
-       UINT32: sr([32, 0]),
-       INT8: sr([32, 0]),
-       INT16: sr([32, 0]),
-       INT32: sr([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   39105: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => rU
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L27-L31` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L8-L15) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L27-L31)

```diff
-     var Cr = "undefined" !== typeof Uint8ClampedArray,
-       br = tr.g.__TYPEDARRAY_POOL;
-     br.UINT8C || (br.UINT8C = sr([32, 0])), br.BUFFER || (br.BUFFER = sr([32, 0]));
-     var kr = br.DATA,
-       Sr = br.BUFFER;
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(39118),
+       kU = yU(39131),
+       MU = yU(39140),
+       ZU = yU(39110);
+     const nU = new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L34-L37` → after: `L18-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L18-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L18-L26) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L34-L37)

```diff
-       if (rr) {
-         var Lr = rr.length || rr.byteLength,
-           tr = pr.log2(Lr);
-         kr[tr].push(rr)
+       const oU = `${UU.palette.join(",")}|${UU.pixels}`;
+       let yU = nU.get(oU);
+       if (void 0 === yU) {
+         const qU = document.createElement("canvas");
+         qU.width = ZU.i, qU.height = ZU.i;
+         const RU = qU.getContext("2d");
+         (0, VU.e)(UU).forEach(((UU, oU) => {
+           null !== UU && (RU.fillStyle = UU, RU.fillRect(oU % ZU.i, Math.floor(oU / ZU.i), 1, 1))
+         })), yU = qU.toDataURL(), nU.set(oU, yU)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L42-L77` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L41) · [Before (L42-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L42-L77)

```diff
-       rr = pr.nextPow2(rr);
-       var Lr = pr.log2(rr),
-         tr = kr[Lr];
-       return tr.length > 0 ? tr.pop() : new ArrayBuffer(rr)
-     }
- 
-     function yr(rr) {
-       return new Uint8Array(Nr(rr), 0, rr)
-     }
- 
-     function qr(rr) {
-       return new Uint16Array(Nr(2 * rr), 0, rr)
-     }
- 
-     function Br(rr) {
-       return new Uint32Array(Nr(4 * rr), 0, rr)
- ... (20 more removed lines; see GitHub link above)
+       return PU.has(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L81-L82` → after: `L45-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L45-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L45-L63) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L81-L82)

```diff
-       return Cr ? new Uint8ClampedArray(Nr(rr), 0, rr) : yr(rr)
-     }
+       const oU = PU.get(UU);
+       if (!oU) return Promise.resolve(null);
+       let yU = pU.get(UU);
+       return yU || (yU = oU().catch((oU => (console.error(`Failed to load achievement icons for ${UU}`, oU), pU.delete(UU), null))), pU.set(UU, yU)), yU
+     }
+     const wU = new Map([
+       [ZU.cb, () => yU.e(339).then((() => yU(53851))).then((UU => UU.default))]
+     ]);
+     var KU = yU(1721),
+       FU = yU(1548);
+     const eU = (0, VU.g)({
+         palette: {
+           a: "#b9bdc8",
+           b: "#8a8f9e",
+           c: "#5d6272"
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L85-L242` → after: `L66-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L66-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L66-L83) · [Before (L85-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L85-L242)

```diff
-       return new DataView(Nr(rr), 0, rr)
-     }
-     Lr.free = function(rr) {
-       if (Kr(rr)) Sr[pr.log2(rr.length)].push(rr);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(rr) && (rr = rr.buffer), !rr) return;
-         var Lr = rr.length || rr.byteLength,
-           tr = 0 | pr.log2(Lr);
-         kr[tr].push(rr)
-       }
-     }, Lr.freeUint8 = Lr.freeUint16 = Lr.freeUint32 = Lr.freeInt8 = Lr.freeInt16 = Lr.freeInt32 = Lr.freeFloat32 = Lr.freeFloat = Lr.freeFloat64 = Lr.freeDouble = Lr.freeUint8Clamped = Lr.freeDataView = function(rr) {
-       Rr(rr.buffer)
-     }, Lr.freeArrayBuffer = Rr, Lr.freeBuffer = function(rr) {
-       Sr[pr.log2(rr.length)].push(rr)
-     }, Lr.malloc = function(rr, Lr) {
-       if (void 0 === Lr || "arraybuffer" === Lr) return Nr(rr);
- ... (142 more removed lines; see GitHub link above)
+       var oU;
+       const [yU, RU] = (0, qU.useState)(null);
+       return (0, qU.useEffect)((() => {
+         if (null === UU || lU.has(UU) || ! function(UU) {
+             return mU(UU) || wU.has(UU)
+           }(UU)) return;
+         let oU = !0;
+         return async function(UU) {
+           const oU = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wU).get(UU),
+             [yU, qU] = await Promise.all([CU(UU), oU ? oU().catch((oU => (console.error(`Failed to load achievement art for ${UU}`, oU), null))) : null]);
+           if (oU && !qU || mU(UU) && !yU) return null;
+           if (!qU) return yU;
+           const RU = {
+             ...yU
+           };
+           for (const DU of Object.keys(qU)) RU[DU] = {
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L245-L287` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L93) · [Before (L245-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L245-L287)

```diff
-       }
-     }
- 
-     function Rr(rr, Lr) {
-       pr.push([rr, Lr])
-     }
-   },
-   40570: (rr, Lr) => {
-     var tr = "d",
-       pr = "ax",
-       sr = "fp",
-       Kr = "es",
-       Cr = "rs",
-       br = "re",
-       kr = "rb",
-       Sr = "bs",
- ... (27 more removed lines; see GitHub link above)
+       }), [UU]), null === UU ? null : (null === yU || void 0 === yU ? void 0 : yU.scope) === UU ? yU.art : null !== (oU = lU.get(UU)) && void 0 !== oU ? oU : null
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L289` → after: `L95-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L95-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L95-L140) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L289)

```diff
-     Lr.partial = qr(!1), Lr.full = qr(!0)
+     const rU = (0, qU.memo)((function(UU) {
+       var oU;
+       let {
+         scope: yU,
+         id: qU,
+         locked: RU,
+         hidden: VU = !1,
+         silhouette: ZU = !1,
+         className: nU
+       } = UU;
+       const hU = sU(VU ? null : yU),
+         PU = null !== (oU = hU && Object.hasOwn(hU, qU) ? hU[qU] : null) && void 0 !== oU ? oU : eU,
+         pU = function(UU) {
+           return "svg" in UU
+         }(PU),
+         mU = VU ? null : function(UU, oU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L291-L413` → after: `L142-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L142-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L142-L159) · [Before (L291-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L291-L413)

```diff
-   40562: (rr, Lr, tr) => {
-     rr.exports = function(rr, Lr, tr, Kr, Rr, Hr, Er, Yr, Fr) {
-       ! function(rr, Lr) {
-         var tr = 8 * sr.log2(Lr + 1) * (rr + 1) | 0,
-           Kr = sr.nextPow2(xr * tr);
-         gr.length < Kr && (pr.free(gr), gr = pr.mallocInt32(Kr));
-         var Cr = sr.nextPow2(jr * tr);
-         cr.length < Cr && (pr.free(cr), cr = pr.mallocDouble(Cr))
-       }(rr, Kr + Er);
-       var ir, nr = 0,
-         Dr = 2 * rr;
-       lr(nr++, 0, 0, Kr, 0, Er, tr ? 16 : 0, -1 / 0, 1 / 0), tr || lr(nr++, 0, 0, Er, 0, Kr, 1, -1 / 0, 1 / 0);
-       for (; nr > 0;) {
-         var Tr = (nr -= 1) * xr,
-           Jr = gr[Tr],
-           Wr = gr[Tr + 1],
- ... (107 more removed lines; see GitHub link above)
+   39149: (UU, oU, yU) => {
+     yU.d(oU, {
+       C: () => hU,
+       G: () => nU,
+       J: () => KU,
+       d: () => wU,
+       h: () => mU,
+       k: () => PU,
+       o: () => CU,
+       q: () => VU,
+       s: () => pU,
+       t: () => kU,
+       x: () => MU,
+       z: () => TU
+     });
+     var qU = yU(1922),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L415-L435` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L161-L162) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L415-L435)

```diff
-     function ur(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
-       var Rr = 2 * rr,
-         Nr = br * Rr,
-         yr = kr[Nr + Lr];
-       rr: for (var qr = pr, Br = pr * Rr; qr < sr; ++qr, Br += Rr) {
-         var ar = Cr[qr];
-         if (ar !== Sr) {
-           var er = Kr[Br + Lr],
-             Zr = Kr[Br + Lr + rr];
-           if (!(yr < er || Zr < yr)) {
-             for (var vr = Lr + 1; vr < rr; ++vr) {
-               er = Kr[Br + vr], Zr = Kr[Br + vr + rr];
-               var wr = kr[Nr + vr],
-                 xr = kr[Nr + vr + rr];
-               if (Zr < wr || xr < er) continue rr
-             }
- ... (5 more removed lines; see GitHub link above)
+     function VU(UU, oU) {
+       return UU(`achievements:set_${oU}`)
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L484-L493` → after: `L165-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L165-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L165-L179) · [Before (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L484-L493)

```diff
-     function Kr(rr, Lr, tr, pr, sr, Kr) {
-       for (var Cr = 2 * rr, br = Cr * (tr + 1) + Lr, kr = tr + 1; kr < pr; ++kr, br += Cr)
-         for (var Sr = sr[br], Rr = kr, Nr = Cr * (kr - 1); Rr > tr && sr[Nr + Lr] > Sr; --Rr, Nr -= Cr) {
-           for (var yr = Nr, qr = Nr + Cr, Br = 0; Br < Cr; ++Br, ++yr, ++qr) {
-             var ar = sr[yr];
-             sr[yr] = sr[qr], sr[qr] = ar
-           }
-           var er = Kr[Rr];
-           Kr[Rr] = Kr[Rr - 1], Kr[Rr - 1] = er
-         }
+     function kU(UU, oU, yU, qU) {
+       const kU = qU.filter((UU => {
+         var oU;
+         return (null === (oU = (0, RU.k)(UU)) || void 0 === oU ? void 0 : oU.scope) === yU
+       })).length;
+       if (yU === DU.cb) return 1 === kU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
+         count: kU.toLocaleString(oU)
+       });
+       const MU = VU(UU, yU);
+       return 1 === kU ? UU("achievements:toastBackfillOne", {
+         game: MU
+       }) : UU("achievements:toastBackfillMany", {
+         count: kU.toLocaleString(oU),
+         game: MU
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L513-L521` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L183-L189) · [Before (L513-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L513-L521)

```diff
-       for (var pr = 2 * (rr + 1), sr = rr + 1; sr <= Lr; ++sr) {
-         for (var Kr = tr[pr++], Cr = tr[pr++], br = sr, kr = pr - 2; br-- > rr;) {
-           var Sr = tr[kr - 2],
-             Rr = tr[kr - 1];
-           if (Sr < Kr) break;
-           if (Sr === Kr && Rr < Cr) break;
-           tr[kr] = Sr, tr[kr + 1] = Rr, kr -= 2
-         }
-         tr[kr] = Kr, tr[kr + 1] = Cr
+       const qU = yU.slice(0, 2).join(UU("achievements:toastTitlesSeparator")),
+         RU = yU.length - 2;
+       return {
+         named: qU,
+         more: RU > 0 ? UU("achievements:toastMoreTitles", {
+           count: RU.toLocaleString(oU)
+         }) : null
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L526-L529` → after: `L194-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L194-L199) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L526-L529)

```diff
-       Lr *= 2;
-       var pr = tr[rr *= 2],
-         sr = tr[rr + 1];
-       tr[rr] = tr[Lr], tr[rr + 1] = tr[Lr + 1], tr[Lr] = pr, tr[Lr + 1] = sr
+       const qU = yU.amount.toLocaleString(oU);
+       return 1 === yU.amount ? UU(`achievements:reward_${yU.currency}_one`, {
+         count: qU
+       }) : UU(`achievements:reward_${yU.currency}_many`, {
+         count: qU
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L533` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L203-L206) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L533)

```diff
-       Lr *= 2, tr[rr *= 2] = tr[Lr], tr[rr + 1] = tr[Lr + 1]
+       let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
+       return yU <= 0 || null === (0, qU.f)(RU) ? null : UU("achievements:seasonPassXp", {
+         xp: yU.toLocaleString(oU)
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L537-L540` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L210-L213) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L537-L540)

```diff
-       Lr *= 2, tr *= 2;
-       var sr = pr[rr *= 2],
-         Kr = pr[rr + 1];
-       pr[rr] = pr[Lr], pr[rr + 1] = pr[Lr + 1], pr[Lr] = pr[tr], pr[Lr + 1] = pr[tr + 1], pr[tr] = sr, pr[tr + 1] = Kr
+       const RU = nU(UU, oU, yU),
+         DU = null === RU ? [] : [RU];
+       for (const VU of qU) DU.push(ZU(UU, oU, VU));
+       return DU
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L544-L551` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L217-L226) · [Before (L544-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L544-L551)

```diff
-       Lr *= 2, sr[rr *= 2] = sr[Lr], sr[Lr] = tr, sr[rr + 1] = sr[Lr + 1], sr[Lr + 1] = pr
-     }
- 
-     function br(rr, Lr, tr) {
-       Lr *= 2;
-       var pr = tr[rr *= 2],
-         sr = tr[Lr];
-       return !(pr < sr) && (pr !== sr || tr[rr + 1] > tr[Lr + 1])
+       const DU = TU(UU, oU, yU, qU);
+       if (0 === DU.length) return null;
+       const kU = 1 === DU.length ? DU[0] : UU("achievements:claimAnd", {
+         first: DU.slice(0, -1).join(", "),
+         last: DU.at(-1)
+       });
+       return null === RU ? kU : UU("achievements:toastClaimIn", {
+         what: kU,
+         game: VU(UU, RU)
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L995-L1002` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L230) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L995-L1002)

```diff
-       var tr = rr._map[Lr];
-       if (delete rr.hash[Lr], delete rr._map[Lr], tr === rr.list.length - 1) rr.list.pop(), rr._idList.pop();
-       else {
-         var pr = rr.list.pop();
-         rr.list[tr] = pr;
-         var sr = rr._idList.pop();
-         rr._idList[tr] = sr, rr._map[sr] = tr
-       }
+       return UU(`achievements:difficulty_${oU}`)
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1072` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L234) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1072)

```diff
-       return rr.set(Lr[0], Lr[1]), rr
+       return oU.hidden ? UU("achievements:secretTitle") : oU.definition.title
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1076-L1196` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L238-L240) · [Before (L1076-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1076-L1196)

```diff
-       return rr.add(Lr), rr
-     }
- 
-     function Ir(rr, Lr, tr, pr) {
-       var sr = -1,
-         Kr = rr ? rr.length : 0;
-       for (pr && Kr && (tr = rr[++sr]); ++sr < Kr;) tr = Lr(tr, rr[sr], sr, rr);
-       return tr
-     }
- 
-     function Xr(rr) {
-       var Lr = !1;
-       if (null != rr && "function" != typeof rr.toString) try {
-         Lr = !!(rr + "")
-       } catch (tr) {}
-       return Lr
- ... (105 more removed lines; see GitHub link above)
+       return oU.hidden ? oU.definition.hint ? UU("achievements:secretHint", {
+         hint: oU.definition.hint
+       }) : "" : oU.definition.description
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1200-L1201` → after: `L244-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L244-L254) · [Before (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1200-L1201)

```diff
-       var pr = rr[Lr];
-       LL.call(rr, Lr) && hL(pr, tr) && (void 0 !== tr || Lr in rr) || (rr[Lr] = tr)
+       const qU = UU(`achievements:rarity_${yU.tier}`);
+       if (yU.percent > 0 && yU.percent < .1) return UU("achievements:rarityUnderTenth", {
+         tier: qU
+       });
+       const RU = yU.percent < 1 ? 1 : 0;
+       return UU("achievements:rarityLine", {
+         tier: qU,
+         percent: (Math.floor(yU.percent * 10 ** RU) / 10 ** RU).toLocaleString(oU, {
+           maximumFractionDigits: RU
+         })
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1205-L1315` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L258-L262) · [Before (L1205-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1205-L1315)

```diff
-       for (var tr = rr.length; tr--;)
-         if (hL(rr[tr][0], Lr)) return tr;
-       return -1
-     }
- 
-     function TL(rr, Lr, tr, pr, sr, qr, vr) {
-       var ir;
-       if (pr && (ir = qr ? pr(rr, sr, qr, vr) : pr(rr)), void 0 !== ir) return ir;
-       if (!zL(rr)) return rr;
-       var nr = mL(rr);
-       if (nr) {
-         if (ir = function(rr) {
-             var Lr = rr.length,
-               tr = rr.constructor(Lr);
-             Lr && "string" == typeof rr[0] && LL.call(rr, "index") && (tr.index = rr.index, tr.input = rr.input);
-             return tr
- ... (95 more removed lines; see GitHub link above)
+       return new Date(1e3 * oU).toLocaleDateString(UU, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1318-L1440` → after: `L265-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L265-L270) · [Before (L1318-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1318-L1440)

```diff
-     function JL(rr) {
-       return !(!zL(rr) || (Lr = rr, Ur && Ur in Lr)) && (VL(rr) || Xr(rr) ? pL : ir).test(ML(rr));
-       var Lr
-     }
- 
-     function WL(rr) {
-       var Lr = new rr.constructor(rr.byteLength);
-       return new CL(Lr).set(new CL(rr)), Lr
-     }
- 
-     function PL(rr, Lr, tr, pr) {
-       tr || (tr = {});
-       for (var sr = -1, Kr = Lr.length; ++sr < Kr;) {
-         var Cr = Lr[sr],
-           br = pr ? pr(tr[Cr], rr[Cr], Cr, tr, rr) : void 0;
-         nL(tr, Cr, void 0 === br ? rr[Cr] : br)
- ... (107 more removed lines; see GitHub link above)
+     function KU(UU, oU, yU) {
+       return UU("achievements:levelProgress", {
+         value: yU.xpIntoLevel.toLocaleString(oU),
+         target: yU.xpForNextLevel.toLocaleString(oU),
+         next: (yU.level + 1).toLocaleString(oU)
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1442-L1461` → after: `L272-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L272-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L272-L280) · [Before (L1442-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1442-L1461)

```diff
- 
-     function hL(rr, Lr) {
-       return rr === Lr || rr !== rr && Lr !== Lr
-     }(BL && dL(new BL(new ArrayBuffer(1))) != xr || aL && dL(new aL) != Rr || eL && dL(eL.resolve()) != qr || ZL && dL(new ZL) != ar || vL && dL(new vL) != vr) && (dL = function(rr) {
-       var Lr = tL.call(rr),
-         tr = Lr == yr ? rr.constructor : void 0,
-         pr = tr ? ML(tr) : void 0;
-       if (pr) switch (pr) {
-         case xL:
-           return xr;
-         case jL:
-           return Rr;
-         case gL:
-           return qr;
-         case cL:
-           return ar;
- ... (4 more removed lines; see GitHub link above)
+   },
+   39094: (UU, oU, yU) => {
+     const qU = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, yU(1440).b)(qU)
+   },
+   39118: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => ZU,
+       g: () => MU
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1463` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L282-L285) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1463)

```diff
-     var mL = Array.isArray;
+     var qU = yU(39110);
+     const RU = ".",
+       DU = "#000000",
+       VU = qU.i - 2;
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1465-L1481` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L287-L289) · [Before (L1465-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1465-L1481)

```diff
-     function GL(rr) {
-       return null != rr && function(rr) {
-         return "number" == typeof rr && rr > -1 && rr % 1 == 0 && rr <= sr
-       }(rr.length) && !VL(rr)
-     }
-     var QL = yL || function() {
-       return !1
-     };
- 
-     function VL(rr) {
-       var Lr = zL(rr) ? tL.call(rr) : "";
-       return Lr == kr || Lr == Sr
-     }
- 
-     function zL(rr) {
-       var Lr = typeof rr;
- ... (1 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU) {
+       const RU = (oU, yU) => oU >= 0 && oU < qU.i && yU >= 0 && yU < qU.i && UU(oU * qU.i + yU);
+       return RU(oU - 1, yU) || RU(oU + 1, yU) || RU(oU, yU - 1) || RU(oU, yU + 1)
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1485-L1503` → after: `L293-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L293-L315) · [Before (L1485-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1485-L1503)

```diff
-       return GL(rr) ? iL(rr) : function(rr) {
-         if (!XL(rr)) return qL(rr);
-         var Lr = [];
-         for (var tr in Object(rr)) LL.call(rr, tr) && "constructor" != tr && Lr.push(tr);
-         return Lr
-       }(rr)
-     }
-     rr.exports = function(rr) {
-       return TL(rr, !0, !0)
-     }
-   },
-   40703: rr => {
-     function Lr(rr, Lr, tr) {
-       for (var pr = rr.length, sr = -1 / 0, Kr = 1 / 0, Cr = 0; Cr < pr; Cr++) {
-         var br = (tr[0][Cr] - rr[Cr]) / Lr[Cr],
-           kr = (tr[1][Cr] - rr[Cr]) / Lr[Cr];
- ... (3 more removed lines; see GitHub link above)
+       if (UU.grid.length !== VU || UU.grid.some((UU => UU.length !== VU))) throw new Error(`Item-style achievement icons are ${VU}\xd7${VU}`);
+       const oU = [DU],
+         yU = new Map;
+       for (const qU in UU.palette) {
+         const RU = UU.palette[qU].toLowerCase();
+         if (RU === DU) throw new Error("Item art has no pure black fill; the outline is the only black");
+         yU.set(qU, oU.length), oU.push(RU)
+       }
+       const MU = new Array(qU.i * qU.i).fill(-1);
+       for (let DU = 0; DU < VU; DU++)
+         for (let oU = 0; oU < VU; oU++) {
+           const VU = UU.grid[DU][oU];
+           if (VU === RU) continue;
+           const kU = yU.get(VU);
+           if (void 0 === kU) throw new Error(`Palette has no colour for "${VU}"`);
+           MU[(DU + 1) * qU.i + oU + 1] = kU
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1505-L1506` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L317-L319) · [Before (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1505-L1506)

```diff
-         if (kr < sr || br > Kr) return 1 / 0;
-         br > sr && (sr = br), kr < Kr && (Kr = kr)
+       return {
+         palette: oU,
+         pixels: nU
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L1524-L1539` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/275.js#L324-L325) · [Before (L1524-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/275.js#L1524-L1539)

```diff
-       for (var Lr, tr, sr = 0, Kr = rr.length, Cr = 0; Cr < rr.length;) {
-         for (Lr = rr[Cr], tr = 0; Cr < Kr && rr[Cr] === Lr;) ++Cr, ++tr;
-         sr += pr.log2(tr) / 7 | 0, sr += pr.log2(Lr >>> 0) / 7 | 0, sr += 2
-       }
-       return sr
-     }
-     Lr.size = sr, Lr.encode = function(rr, Lr) {
-       Lr || (Lr = new Uint8Array(sr(rr)));
-       for (var tr, pr, Kr = 0, Cr = Lr.length, br = 0; br < rr.length;) {
-         for (tr = rr[br], pr = 0; br < rr.length && rr[br] === tr;) ++br, ++pr;
-         for (; Kr < Cr && pr >= 128;) Lr[Kr++] = 128 + (127 & pr), pr >>>= 7;
-         if (Kr >= Cr) throw new Error("RLE buffer overflow");
-         for (Lr[Kr++] = pr, tr >>>= 0; Kr < Cr && tr >= 128;) Lr[Kr++] = 128 + (127 & tr), tr >>>= 7;
-         if (Kr >= Cr) throw new Error("RLE buffer overflow");
-         Lr[Kr++] = tr
-       }
+       const oU = [];
+       for (const yU of UU.pixels) oU.push(yU === RU ? null : UU.palette[parseInt(yU, 36)]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276, 282, 286];
+ export const ids = [276];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   43019: (rr, Lr, tr) => {
+   39127: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       d: () => Cr,
+       b: () => kU,
+       c: () => ZU,
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L46` → after: `L10-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L10-L55) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L9-L46)

```diff
-     var pr = tr(41029),
-       sr = tr(42797),
-       Kr = tr(42982),
-       Cr = {};
-     class br {
-       constructor(rr) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = rr, this.checkInputs = () => {}
-       }
-       add(rr) {
-         const Lr = rr.getSimpleName();
-         this.attached[Lr] ? pr.b.Warn("camera input of type " + Lr + " already exists on camera") : (this.attached[Lr] = rr, rr.camera = this.camera, rr.checkInputs && (this.checkInputs = this._addCheckInputs(rr.checkInputs.bind(rr))), this.attachedToElement && rr.attachControl(t … [truncated]
-       }
-       remove(rr) {
-         for (const Lr in this.attached) {
-           const tr = this.attached[Lr];
-           if (tr === rr) return tr.detachControl(), tr.camera = null, delete this.attached[Lr], void this.rebuildInputCheck()
- ... (22 more removed lines; see GitHub link above)
+     var qU = yU(39110);
+ 
+     function RU(UU) {
+       return Number.isInteger(UU) && UU > 0 && UU <= qU.q
+     }
+ 
+     function DU(UU, oU, yU, DU) {
+       const VU = (0, qU.lb)(oU);
+       return void 0 === oU.reward || DU && RU(oU.reward) || VU.push(`reward must be an integer 1-${qU.q}, in a set with a reward`), (0, qU.fb)(UU) || VU.push(`id must match ${qU.l} and not be a prototype key`), oU.progress && (Object.hasOwn(yU, oU.progress.counter) || VU.push(`pr … [truncated]
+     }
+     const VU = function(UU) {
+         var oU, yU, VU, kU, MU;
+         const ZU = null !== (oU = UU.counters) && void 0 !== oU ? oU : {},
+           nU = function(UU) {
+             const oU = [],
+               yU = UU.scope === qU.cb;
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L48-L58` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L57-L59) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L48-L58)

```diff
-       }
-       detachElement() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Lr in this.attached) this.attached[Lr].detachControl(), rr && (this.attached[Lr].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const rr in this.attached) {
-           const Lr = this.attached[rr];
-           Lr.checkInputs && (this.checkInputs = this._addCheckInputs(Lr.checkInputs.bind(Lr)))
+         if (nU.length > 0) {
+           const oU = `Invalid achievement set "${UU.scope}":\n${nU.join("\n")}`;
+           0, console.error(oU)
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L60-L69` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L61-L70) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L60-L69)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(rr) {
-         const Lr = {};
-         for (const tr in this.attached) {
-           const rr = this.attached[tr],
-             pr = sr.e.Serialize(rr);
-           Lr[rr.getClassName()] = pr
+         return {
+           scope: UU.scope,
+           games: UU.games,
+           earnIn: null !== (VU = UU.earnIn) && void 0 !== VU ? VU : "publicLobbies",
+           seedVersion: null !== (kU = UU.seedVersion) && void 0 !== kU ? kU : null,
+           killsPerVictim: null !== (MU = UU.killsPerVictim) && void 0 !== MU ? MU : 3,
+           reward: hU,
+           launchedAt: UU.launchedAt,
+           counters: ZU,
+           achievements: PU
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L71-L83` → after: `L72-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L72-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L72-L124) · [Before (L71-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L71-L83)

```diff
-         rr.inputsmgr = Lr
-       }
-       parse(rr) {
-         const Lr = rr.inputsmgr;
-         if (Lr) {
-           this.clear();
-           for (const rr in Lr) {
-             const tr = Cr[rr];
-             if (tr) {
-               const pr = Lr[rr],
-                 Kr = sr.e.Parse((() => new tr), pr, null);
-               this.add(Kr)
-             }
+       }({
+         scope: qU.cb,
+         games: qU.x,
+         launchedAt: "2026-11-12",
+         seedVersion: 2,
+         counters: {
+           games_played: {
+             maxPerMinute: 5,
+             publicOnly: !0
+           },
+           wins: {
+             maxPerMinute: 5,
+             counts: "matchResults"
+           },
+           losses: {
+             maxPerMinute: 5,
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L85-L90` → after: `L126-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L126-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L126-L325) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L85-L90)

```diff
-         } else
-           for (const tr in this.attached) {
-             const Lr = Cr[this.attached[tr].getClassName()];
-             if (Lr) {
-               const pr = sr.e.Parse((() => new Lr), rr, null);
-               this.remove(this.attached[tr]), this.add(pr)
+         },
+         achievements: {
+           welcome: {
+             title: "Welcome to Bloxd",
+             description: "Join your first game",
+             category: "general"
+           },
+           games_10: {
+             title: "Regular",
+             description: "Play 10 public games",
+             category: "general",
+             progress: {
+               counter: "games_played",
+               target: 10
+             }
+           },
+ ... (184 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L93` → after: `L433-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L433-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L433-L450) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L93)

```diff
-       }
+         }
+       }),
+       kU = [{
+         set: VU,
+         loadIcons: () => yU.e(277).then((() => yU(54057))).then((UU => UU.globalAchievementIcons))
+       }],
+       MU = kU.map((UU => {
+         let {
+           set: oU
+         } = UU;
+         return oU.scope
+       }));
+ 
+     function ZU(UU, oU) {
+       var yU;
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L96-L103` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L453) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L96-L103)

```diff
-   43027: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr.c
-     });
-     var pr = tr(43036);
-     (0, pr.f)()
-   },
-   43036: (rr, Lr, tr) => {
+   39140: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L106` → after: `L456-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L456-L458) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L106)

```diff
-       f: () => yr
+       f: () => DU,
+       g: () => kU,
+       k: () => MU
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L108-L191` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L460-L461) · [Before (L108-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L108-L191)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39282),
-       Cr = tr(39406),
-       br = tr(43042),
-       kr = tr(42988),
-       Sr = tr(39332);
-     let Rr = (() => {
-         var rr;
-         let Lr, tr, kr = br.e,
-           Sr = [],
-           Rr = [],
-           Nr = [],
-           yr = [];
-         return rr = class extends kr {
-           constructor(rr, Lr, tr, sr) {
- ... (68 more removed lines; see GitHub link above)
+     var qU = yU(39110);
+     const RU = /^custom_[A-Za-z0-9_-]{21}$/;
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L193-L194` → after: `L463-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L463-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L463-L479) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L193-L194)

```diff
-     function yr() {
-       Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_3", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.HemisphericLight", Rr))
+     function DU(UU, oU) {
+       return `${UU}/${oU}`
+     }
+     const VU = DU(qU.cb, qU.o);
+ 
+     function kU(UU) {
+       return RU.test(UU)
+     }
+ 
+     function MU(UU) {
+       const oU = UU.indexOf("/"),
+         yU = UU.slice(0, oU),
+         RU = UU.slice(oU + 1);
+       return oU > 0 && ((0, qU.fb)(yU) || kU(yU)) && (0, qU.fb)(RU) ? {
+         scope: yU,
+         name: RU
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L197` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L482) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L197)

```diff
-   39402: (rr, Lr, tr) => {
+   39184: (UU, oU, yU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L199-L200` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L484-L486) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L199-L200)

```diff
-       Color3: () => pr.d,
-       d: () => pr.f
+       e: () => RU,
+       g: () => pU,
+       i: () => TU
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L202-L203` → after: `L488-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L488-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L488-L549) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L202-L203)

```diff
-     var pr = tr(39406);
-     (0, pr.j)()
+     var qU = yU(36526);
+     const RU = !1,
+       DU = 12e3,
+       VU = 101,
+       kU = qU.d,
+       MU = (() => {
+         const UU = (DU / 1e3) ** (1 / (VU - 2)),
+           oU = 1e3 / kU,
+           yU = [0, 0];
+         for (let qU = 2; qU <= VU; qU++) yU.push(yU[qU - 1] + Math.round(oU * UU ** (qU - 2)) * kU);
+         return yU
+       })();
+ 
+     function ZU(UU) {
+       return UU < VU ? MU[UU + 1] - MU[UU] : DU
+     }
+ ... (46 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L205` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L551) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L205)

```diff
-   39991: (rr, Lr, tr) => {
+   39156: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L207` → after: `L553-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L553-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L553-L557) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L207)

```diff
-       c: () => sr
+       b: () => MU,
+       e: () => kU,
+       f: () => hU,
+       j: () => ZU,
+       m: () => PU
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L209-L246` → after: `L559-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L559-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L559-L583) · [Before (L209-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L209-L246)

```diff
-     var pr = tr(39997);
-     class sr {
-       static GetPlanes(rr) {
-         const Lr = [];
-         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
-         return sr.GetPlanesToRef(rr, Lr), Lr
-       }
-       static GetNearPlaneToRef(rr, Lr) {
-         const tr = rr.m;
-         Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
-       }
-       static GetFarPlaneToRef(rr, Lr) {
-         const tr = rr.m;
-         Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
-       }
-       static GetLeftPlaneToRef(rr, Lr) {
- ... (22 more removed lines; see GitHub link above)
+     var qU = yU(236),
+       RU = yU(39140),
+       DU = yU(39110),
+       VU = yU(39160);
+     const kU = 3,
+       MU = 64,
+       ZU = 20,
+       nU = 64,
+       TU = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function hU() {
+       return {
+         unlocks: (0, qU.i)(),
+         claims: (0, qU.i)(),
+         counters: (0, qU.i)(),
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L250` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L596) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L250)

```diff
-   39997: (rr, Lr, tr) => {
+   39131: (UU, oU, yU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L252` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L598-L599) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L252)

```diff
-       e: () => sr
+       e: () => VU,
+       g: () => kU
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L254` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L601-L603) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L254)

```diff
-     var pr = tr(39282);
+     var qU = yU(39140),
+       RU = yU(39110),
+       DU = yU(39127);
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L256-L315` → after: `L605-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L605-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L605-L611) · [Before (L256-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L256-L315)

```diff
-       constructor(rr, Lr, tr, sr) {
-         this.normal = new pr.r(rr, Lr, tr), this.d = sr
-       }
-       VKr() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let rr = this.normal.getHashCode();
-         return rr = 397 * rr ^ this.d, rr
-       }
- ... (44 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const oU = UU.filter((UU => UU.games === RU.x));
+         if (1 !== oU.length) throw new Error(`Expected one global achievement set, got ${oU.length}`);
+         this.globalSet = oU[0];
+         for (const yU of UU) this.add(yU);
+         for (const yU of this.setsByGame.values()) yU.sort(((UU, oU) => UU.games.length - oU.games.length))
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L317-L319` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L613-L620) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L317-L319)

```diff
-       static FromPoints(rr, Lr, tr) {
-         const pr = new sr(0, 0, 0, 0);
-         return pr.copyFromPoints(rr, Lr, tr), pr
+       add(UU) {
+         if (this.setByScope.has(UU.scope) || (0, qU.g)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(UU.scope, UU), UU.games !== RU.x)
+           for (const yU of UU.games) {
+             var oU;
+             const qU = null !== (oU = this.setsByGame.get(yU)) && void 0 !== oU ? oU : [];
+             qU.push(UU), this.setsByGame.set(yU, qU)
+           }
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L321-L323` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L622-L624) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L321-L323)

```diff
-       static FromPositionAndNormal(rr, Lr) {
-         const tr = new sr(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(rr, Lr, tr)
+       getAchievementSet(UU) {
+         var oU;
+         return null !== (oU = this.setByScope.get(UU)) && void 0 !== oU ? oU : null
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L325-L326` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L626-L628) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(rr, Lr, tr) {
-         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
+       getAchievementSetsForGame(UU) {
+         var oU;
+         return null !== (oU = this.setsByGame.get(UU)) && void 0 !== oU ? oU : []
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L328-L330` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L630-L632) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(rr, Lr, tr) {
-         const sr = -(Lr.x * rr.x + Lr.y * rr.y + Lr.z * rr.z);
-         return pr.r.Dot(tr, Lr) + sr
+       getModeKey(UU) {
+         var oU, yU;
+         return null !== (oU = null === (yU = this.getAchievementSetsForGame(UU)[0]) || void 0 === yU ? void 0 : yU.scope) && void 0 !== oU ? oU : UU
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L332-L354` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L634-L637) · [Before (L332-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L332-L354)

```diff
-     }
-     sr._TmpMatrix = pr.c.Identity()
-   },
-   39277: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       Matrix: () => pr.c,
-       Quaternion: () => pr.e,
-       RegisterMathVector: () => pr.h,
-       TmpVectors: () => pr.k,
-       Vector2: () => pr.n,
-       ra: () => pr.r,
-       Vector4: () => pr.u
-     });
-     var pr = tr(39282);
-     (0, pr.h)()
-   },
- ... (7 more removed lines; see GitHub link above)
+       getDefinition(UU) {
+         const oU = (0, qU.k)(UU),
+           yU = oU && this.getAchievementSet(oU.scope);
+         return yU && Object.hasOwn(yU.achievements, oU.name) ? yU.achievements[oU.name] : null
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L356-L357` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L639-L642) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L356-L357)

```diff
-       toGlobal(rr, Lr) {
-         return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
+       getReward(UU) {
+         const oU = (0, qU.k)(UU),
+           yU = oU && this.getAchievementSet(oU.scope);
+         return yU ? (0, RU.P)(yU, oU.name) : null
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L359-L360` → after: `L644-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L644-L648) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L359-L360)

```diff
-       toGlobalToRef(rr, Lr, tr) {
-         return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
+       isClaimableIn(UU, oU) {
+         var yU;
+         if (null === this.getReward(UU)) return !0;
+         const RU = null === (yU = (0, qU.k)(UU)) || void 0 === yU ? void 0 : yU.scope;
+         return void 0 !== RU && oU.includes(RU)
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L362-L363` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L650-L651) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L362-L363)

```diff
-       clone() {
-         return new pr(this.x, this.y, this.width, this.height)
+       getKnownKeys(UU) {
+         return UU.filter((UU => null !== this.getDefinition(UU)))
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L367` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L661) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L367)

```diff
-   43183: (rr, Lr, tr) => {
+   39110: (UU, oU, yU) => {
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L369` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L663-L686) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L369)

```diff
-       b: () => Sr
+       A: () => PU,
+       D: () => eU,
+       E: () => GU,
+       I: () => aU,
+       M: () => QU,
+       P: () => JU,
+       S: () => AU,
+       V: () => HU,
+       Z: () => OU,
+       _: () => YU,
+       cb: () => TU,
+       e: () => ZU,
+       fb: () => CU,
+       h: () => RU,
+       i: () => pU,
+       jb: () => rU,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L371-L375` → after: `L688-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L688-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L688-L704) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L371-L375)

```diff
-     var pr = tr(39282),
-       sr = tr(39406),
-       Kr = tr(43186),
-       Cr = tr(43195),
-       br = tr(43212);
+     var qU = yU(236);
+     const RU = ["easy", "medium", "hard"],
+       DU = {
+         easy: 100,
+         medium: 250,
+         hard: 500
+       },
+       VU = 5e3,
+       kU = ["coins", "diamonds"],
+       MU = 1e3,
+       ZU = ["general", "combat", "building", "exploration", "social", "mastery"],
+       nU = "*",
+       TU = "account",
+       hU = "play_minutes",
+       PU = ["modes_played", "achievements_unlocked", "achievement_xp", "games_mastered"],
+       pU = 8,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L378-L427` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L707) · [Before (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L378-L427)

```diff
-       let Lr = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const tr = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Kr = [],
-         kr = rr.width || rr.size || 1,
-         Sr = rr.height || rr.size || 1,
-         Rr = rr.depth || rr.size || 1,
-         Nr = rr.wrap || !1;
-       let yr = void 0 === rr.topBaseAt ? 1 : rr.topBaseAt,
-         qr = void 0 === rr.bottomBaseAt ? 0 : rr.bottomBaseAt;
-       yr = (yr + 4) % 4, qr = (qr + 4) % 4;
-       let Br = [2, 0, 3, 1][yr],
-         ar = [2, 0, 1, 3][qr],
-         er = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (Nr) {
-         Lr = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], er = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let rr = [
- ... (34 more removed lines; see GitHub link above)
+       return mU.test(UU) && !(0, qU.h)(UU)
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L431-L435` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L716-L721) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L431-L435)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const pr = new Kr.c(rr, tr);
-       Lr.sideOrientation = Kr.c._GetDefaultSideOrientation(Lr.sideOrientation), pr._originalBuilderSideOrientation = Lr.sideOrientation;
-       return kr(Lr).applyToMesh(pr, Lr.updatable), pr
+       const oU = [];
+       return (0 === UU.title.trim().length || UU.title.length > wU) && oU.push(`title must be 1-${wU} characters`), (0 === UU.description.trim().length || UU.description.length > KU) && oU.push(`description must be 1-${KU} characters`), void 0 !== UU.hint && (0 === UU.hint.trim() … [truncated]
+     }
+ 
+     function rU(UU, oU) {
+       return Number.isInteger(UU) && UU >= oU && UU <= lU
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L458-L486` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L725-L726) · [Before (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L458-L486)

```diff
-       const Lr = [],
-         tr = [],
-         pr = rr.lines,
-         sr = rr.colors,
-         Cr = [];
-       let br = 0;
-       for (let Kr = 0; Kr < pr.length; Kr++) {
-         const rr = pr[Kr];
-         for (let pr = 0; pr < rr.length; pr++) {
-           const {
-             x: kr,
-             y: Sr,
-             z: Rr
-           } = rr[pr];
-           if (tr.push(kr, Sr, Rr), sr) {
-             const rr = sr[Kr],
- ... (13 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = UU.difficulty) && void 0 !== oU ? oU : "easy"
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L490-L507` → after: `L730-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L730-L731) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L490-L507)

```diff
-       const Lr = rr.dashSize || 3,
-         tr = rr.gapSize || 1,
-         sr = rr.dashNb || 200,
-         Cr = rr.points,
-         br = [],
-         kr = [],
-         Sr = pr.r.Zero();
-       let Rr, Nr, yr, qr = 0,
-         Br = 0;
-       for (yr = 0; yr < Cr.length - 1; yr++) Cr[yr + 1].subtractToRef(Cr[yr], Sr), qr += Sr.length();
-       const ar = qr / sr,
-         er = Lr * ar / (Lr + tr);
-       for (yr = 0; yr < Cr.length - 1; yr++) {
-         Cr[yr + 1].subtractToRef(Cr[yr], Sr), Rr = Math.floor(Sr.length() / ar), Sr.normalize();
-         for (let rr = 0; rr < Rr; rr++) Nr = ar * rr, br.push(Cr[yr].x + Nr * Sr.x, Cr[yr].y + Nr * Sr.y, Cr[yr].z + Nr * Sr.z), br.push(Cr[yr].x + (Nr + er) * Sr.x, Cr[yr].y + (Nr + er) * Sr.y, Cr[yr].z + (Nr + er) * Sr.z), kr.push(Br, Br + 1), Br += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       var oU;
+       return null !== (oU = UU.xp) && void 0 !== oU ? oU : DU[aU(UU)]
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L511-L525` → after: `L735-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L735-L740) · [Before (L511-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L511-L525)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const pr = Lr.instance,
-         sr = Lr.lines,
-         Kr = Lr.colors;
-       if (pr) {
-         const rr = pr.getVerticesData(br.m.PositionKind);
-         let Lr, tr;
-         Kr && (Lr = pr.getVerticesData(br.m.ColorKind));
-         let Cr = 0,
-           kr = 0;
-         for (let pr = 0; pr < sr.length; pr++) {
-           const br = sr[pr];
-           for (let sr = 0; sr < br.length; sr++) rr[Cr] = br[sr].x, rr[Cr + 1] = br[sr].y, rr[Cr + 2] = br[sr].z, Kr && Lr && (tr = Kr[pr], Lr[kr] = tr[sr].r, Lr[kr + 1] = tr[sr].g, Lr[kr + 2] = tr[sr].b, Lr[kr + 3] = tr[sr].a, kr += 4), Cr += 3
-         }
-         return pr.updateVerticesData(br.m.PositionKind, rr, !1, !1), Kr && Lr && pr.updateVerticesData(br.m.ColorKind, Lr, !1, !1), pr.refreshBoundingInfo(), pr
+       var yU;
+       if (!UU.reward || !Object.hasOwn(UU.achievements, oU)) return null;
+       const qU = UU.achievements[oU];
+       return {
+         currency: UU.reward.currency,
+         amount: null !== (yU = qU.reward) && void 0 !== yU ? yU : UU.reward.byDifficulty[aU(qU)]
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L533-L542` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L745-L746) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L533-L542)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const pr = Lr.colors ? [Lr.colors] : null;
-       return Nr(rr, {
-         lines: [Lr.points],
-         updatable: Lr.updatable,
-         instance: Lr.instance,
-         colors: pr,
-         useVertexAlpha: Lr.useVertexAlpha,
-         material: Lr.material
-       }, tr)
+       var yU;
+       return null !== (yU = UU.counters[oU].kind) && void 0 !== yU ? yU : "sum"
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L545-L568` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L749-L750) · [Before (L545-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L545-L568)

```diff
-     function qr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Kr = Lr.points,
-         br = Lr.instance,
-         Sr = Lr.gapSize || 1,
-         Nr = Lr.dashSize || 3;
-       if (br) {
-         const rr = rr => {
-           const Lr = pr.r.Zero(),
-             tr = rr.length / 6;
-           let sr, Cr, kr, Sr, Rr = 0,
-             Nr = 0;
-           for (kr = 0; kr < Kr.length - 1; kr++) Kr[kr + 1].subtractToRef(Kr[kr], Lr), Rr += Lr.length();
-           const yr = Rr / tr,
-             qr = br._creationDataStorage.dashSize,
-             Br = qr * yr / (qr + br._creationDataStorage.gapSize);
- ... (8 more removed lines; see GitHub link above)
+     function YU(UU) {
+       return Object.keys(UU.achievements).filter((oU => !UU.achievements[oU].retired))
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L570-L691` → after: `L752-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L752-L757) · [Before (L570-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L570-L691)

```diff
-     let Br = !1;
-     Br || (Br = !0, Kr.b.CreateLineSystem = Sr, Kr.b.CreateDashedLines = Rr, sr.c.CreateLines = function(rr, Lr) {
-       return yr(rr, {
-         points: Lr,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, sr.c.CreateDashedLines = function(rr, Lr, tr, pr, sr) {
-       return qr(rr, {
-         points: Lr,
-         dashSize: tr,
-         gapSize: pr,
-         dashNb: sr,
-         updatable: arguments.length > 6 ? arguments[6] : void 0,
-         instance: arguments.length > 7 ? arguments[7] : void 0
-       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
- ... (106 more removed lines; see GitHub link above)
+ 
+     function QU(UU, oU) {
+       return Object.keys(UU.achievements).filter((yU => {
+         var qU;
+         return (null === (qU = UU.achievements[yU].progress) || void 0 === qU ? void 0 : qU.counter) === oU
+       })).sort(((oU, yU) => UU.achievements[oU].progress.target - UU.achievements[yU].progress.target))
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L693-L700` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L759-L761) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L693-L700)

```diff
-     yr.ForceGLSL = !1;
-     class qr extends kr.c {
-       constructor(rr, Lr) {
-         super(rr, Lr), this.intersectionThreshold = Lr.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+ 
+     function AU(UU, oU) {
+       return QU(UU, oU).filter((oU => !UU.achievements[oU].retired))
```

#### 44. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L704-L747` → after: `L764-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L764-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L764-L771) · [Before (L704-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L704-L747)

```diff
-     function ar() {
-       Br || (Br = !0, br.c._LinesMeshParser = (rr, Lr) => yr.Parse(rr, Lr))
-     }(pr = yr.prototype).enableEdgesRendering ?? (pr.enableEdgesRendering = (0, Nr.h)("LinesMesh", "enableEdgesRendering")), (sr = qr.prototype).enableEdgesRendering ?? (sr.enableEdgesRendering = (0, Nr.h)("InstancedLinesMesh", "enableEdgesRendering"))
-   },
-   41024: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr
-     });
-     var pr = tr(41029);
-     const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
-       ...rr
-     } : null : rr.clone(Lr) : null;
-     class Kr {
-       static DeepCopy(rr, Lr, tr, Kr) {
-         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const br = function(rr) {
- ... (28 more removed lines; see GitHub link above)
+     function HU(UU) {
+       const oU = [];
+       for (const yU in UU.counters) {
+         const qU = AU(UU, yU);
+         qU.length >= 2 && oU.push({
+           counter: yU,
+           ids: qU
+         })
```

#### 45. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L751-L757` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L776) · [Before (L751-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L751-L757)

```diff
-   40150: (rr, Lr, tr) => {
-     function pr() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
-         const Lr = 16 * Math.random() | 0;
-         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
-       }))
-     }
+   39160: (UU, oU, yU) => {
```

#### 46. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L837-L838` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/276.js#L780-L782) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/276.js#L837-L838)

```diff
-     var pr = tr(42863);
-     (0, pr.e)()
+     var qU = yU(39140),
+       RU = yU(39110);
+     const DU = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((UU => (0, qU.f)(RU.cb, UU)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 282];
+ export const ids = [277];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   55096: (rr, Lr, tr) => {
+   39118: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L6)

```diff
-       b: () => Cr
+       e: () => ZU,
+       g: () => MU
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L10` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L9-L12) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L8-L10)

```diff
-     var pr = tr(55037),
-       sr = tr(42771);
-     let Kr = !1;
+     var qU = yU(39110);
+     const RU = ".",
+       DU = "#000000",
+       VU = qU.i - 2;
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L12-L14173` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L14-L26) · [Before (L12-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L12-L14173)

```diff
-     function Cr() {
-       Kr || (Kr = !0, sr.c.prototype._sphericalPolynomialTargetSize = 0, sr.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(sr.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = pr.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = rr, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(rr) {
-           this._texture && (this._texture._sphericalPolynomial = rr)
-         },
- ... (14146 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU) {
+       const RU = (oU, yU) => oU >= 0 && oU < qU.i && yU >= 0 && yU < qU.i && UU(oU * qU.i + yU);
+       return RU(oU - 1, yU) || RU(oU + 1, yU) || RU(oU, yU - 1) || RU(oU, yU + 1)
+     }
+ 
+     function MU(UU) {
+       if (UU.grid.length !== VU || UU.grid.some((UU => UU.length !== VU))) throw new Error(`Item-style achievement icons are ${VU}\xd7${VU}`);
+       const oU = [DU],
+         yU = new Map;
+       for (const qU in UU.palette) {
+         const RU = UU.palette[qU].toLowerCase();
+         if (RU === DU) throw new Error("Item art has no pure black fill; the outline is the only black");
+         yU.set(qU, oU.length), oU.push(RU)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14175-L14176` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L28-L29) · [Before (L14175-L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14175-L14176)

```diff
-       static _ExportMotionData(rr, Lr, tr, pr) {
-         let sr = "";
+       const MU = new Array(qU.i * qU.i).fill(-1);
+       for (let DU = 0; DU < VU; DU++)
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14178-L14179` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L31-L35) · [Before (L14178-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14178-L14179)

```diff
-           const Lr = [];
-           this._CollectFrameValues(rr, Kr + tr, Lr, pr), sr += Lr.map((rr => rr.toFixed(6))).join(" ") + "\n"
+           const VU = UU.grid[DU][oU];
+           if (VU === RU) continue;
+           const kU = yU.get(VU);
+           if (void 0 === kU) throw new Error(`Palette has no colour for "${VU}"`);
+           MU[(DU + 1) * qU.i + oU + 1] = kU
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14181-L14212` → after: `L37-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L37-L46) · [Before (L14181-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14181-L14212)

```diff
-         return sr
-       }
-       static _CollectFrameValues(rr, Lr, tr, pr) {
-         for (const sr of rr)
-           if (!this._IsEndSite(sr)) {
-             if (sr.hasPositionChannels) {
-               const rr = this._GetPositionAtFrameIndex(sr.positionKeys, Lr);
-               tr.push(rr.x, rr.y, rr.z)
-             }
-             if (sr.hasRotationChannels) {
-               const rr = this._GetRotationAtFrameIndex(sr.rotationKeys, Lr),
-                 pr = this._QuaternionToEuler(rr);
-               tr.push(pr.z, pr.x, pr.y)
-             }
-             sr.children.length > 0 && this._CollectFrameValues(sr.children, Lr, tr, pr)
-           }
- ... (16 more removed lines; see GitHub link above)
+       const ZU = UU => MU[UU] > 0;
+       let nU = "";
+       for (let DU = 0; DU < qU.i; DU++)
+         for (let UU = 0; UU < qU.i; UU++) {
+           const oU = MU[DU * qU.i + UU];
+           oU > 0 ? nU += oU.toString(36) : kU(ZU, DU, UU) ? nU += "0" : nU += RU
+         }
+       return {
+         palette: oU,
+         pixels: nU
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14217-L14223` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L51-L53) · [Before (L14217-L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14217-L14223)

```diff
-       return "string" === typeof rr?.name
-     }
-     const iC = Symbol("__xml:meta$__"),
-       nC = Symbol("__xml:name$__");
- 
-     function DC(rr, Lr) {
-       Object.prototype.hasOwnProperty.call(rr.metadata, iC) || (rr.metadata[iC] = []), rr.metadata[iC].push(Lr)
+       const oU = [];
+       for (const yU of UU.pixels) oU.push(yU === RU ? null : UU.palette[parseInt(yU, 36)]);
+       return oU
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14227-L14236` → after: `L82-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L82-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L82-L89) · [Before (L14227-L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14227-L14236)

```diff
-       return (Lr, tr) => {
-         Lr[nC] = rr
-       }
-     }
- 
-     function JC() {
-       return (rr, Lr) => DC(Lr, {
-         kind: "none",
-         prop: String(Lr.name),
-         ignore: !0
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark,
+           b: "#3a3d41"
+         },
+         grid: ["LMLLML", "MDLLDM", "MDLLDM", ".DDDD.", "..DD..", ".bbbb."]
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14241-L14244` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L94-L101) · [Before (L14241-L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14241-L14244)

```diff
-       return (Lr, tr) => DC(tr, {
-         kind: "attr",
-         prop: String(tr.name),
-         ...rr
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark,
+           ...kU
+         },
+         grid: ["....LM", "...LMD", "g.LMD.", ".gMD..", ".wg...", "w..g.."]
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14249-L14252` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L106-L112) · [Before (L14249-L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14249-L14252)

```diff
-       return (Lr, tr) => DC(tr, {
-         kind: "elem",
-         prop: String(tr.name),
-         ...rr
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark
+         },
+         grid: ["..LM..", "LLLMMD", ".LLMD.", ".LMMD.", "LM..MD", "......"]
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14257-L14272` → after: `L117-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L117-L124) · [Before (L14257-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14257-L14272)

```diff
-       const Lr = "function" === typeof rr ? rr : rr?.constructor,
-         tr = Lr?.[Symbol.metadata];
-       if (!tr) return [];
-       const pr = [];
-       let sr = tr;
-       for (; sr;) Object.prototype.hasOwnProperty.call(sr, iC) && pr.push(...sr[iC]), sr = Object.getPrototypeOf(sr);
-       return pr
-     }
- 
-     function OC(rr) {
-       const Lr = rr?.constructor?.[nC];
-       return Lr || void 0
-     }
- 
-     function AC(rr) {
-       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(rr)
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           D: UU.dark
+         },
+         grid: [".DDDD.", "DLLMLD", "DLLMLD", "DLLMMD", "DLLLLD", ".DDDD."]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14276-L14299` → after: `L128-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L128-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L128-L135) · [Before (L14276-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14276-L14299)

```diff
-       if (FC(rr)) return rr;
-       const Lr = (rr ?? "").trim();
-       if (!Lr) return {
-         name: ""
-       };
-       const tr = Lr.indexOf(":");
-       if (-1 === tr) return {
-         name: Lr
-       };
-       if (-1 !== Lr.indexOf(":", tr + 1)) return {
-         name: Lr
-       };
-       const pr = Lr.slice(0, tr),
-         sr = Lr.slice(tr + 1);
-       return AC(pr) && AC(sr) ? {
-         ns: pr,
- ... (8 more removed lines; see GitHub link above)
+       return (0, qU.g)({
+         palette: {
+           L: UU.light,
+           M: UU.mid,
+           ...kU
+         },
+         grid: [".LLLL.", "....ML", "...g.M", "..w..M", ".g...M", "w....."]
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14301-L14306` → after: `L137-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L137-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L137-L145) · [Before (L14301-L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14301-L14306)

```diff
-     const XC = Object.freeze({
-         eps: 1e-6,
-         maxDecimalsCap: 15,
-         trimTrailingZeros: !0,
-         allowScientific: !1,
-         snapNearZero: !0
+     const PU = {
+       welcome: (0, qU.g)({
+         palette: {
+           d: "#6b4a38",
+           Y: "#ffe27a",
+           D: "#a87a45",
+           g: "#6fa53c"
+         },
+         grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14308-L16097` → after: `L147-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L147-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L147-L197) · [Before (L14308-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L14308-L16097)

```diff
-       MC = Object.freeze({
-         number: XC
-       });
- 
-     function hC(rr) {
-       const Lr = rr?.eps ?? XC.eps;
-       return {
-         eps: Lr,
-         maxDecimalsCap: rr?.maxDecimalsCap ?? XC.maxDecimalsCap,
-         trimTrailingZeros: rr?.trimTrailingZeros ?? XC.trimTrailingZeros,
-         fixedDecimals: rr?.fixedDecimals,
-         allowScientific: rr?.allowScientific ?? XC.allowScientific,
-         snapNearZero: rr?.snapNearZero ?? XC.snapNearZero,
-         zeroThreshold: rr?.zeroThreshold ?? Lr,
-         perAttributeEps: rr?.perAttributeEps
-       }
- ... (1774 more removed lines; see GitHub link above)
+       games_10: nU(RU),
+       games_100: nU(DU),
+       games_1000: nU(VU),
+       play_hour: TU(RU),
+       play_10_hours: TU(DU),
+       first_win: MU(RU),
+       wins_25: MU(DU),
+       wins_250: MU(VU),
+       try_again: (0, qU.g)({
+         palette: {
+           r: "#c9343a",
+           R: "#ff6b70",
+           p: "#f2d3a2",
+           P: "#d9a86c"
+         },
+         grid: [".rr.rr", "rRrrRr", "rppPpr", ".pPpp.", "..rr..", "......"]
+ ... (35 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L16100-L16197` → after: `L230-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L230-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/277.js#L230-L360) · [Before (L16100-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/277.js#L16100-L16197)

```diff
-       }
-       toModel(rr) {
-         for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
-         tr = tr.filter((rr => rr instanceof Rp.c || rr instanceof qr.b));
-         const sr = new Ub,
-           Kr = rr,
-           Cr = new Map,
-           br = this.options.exportInstances ? [] : null;
-         for (let kr = 0; kr < tr.length; kr++) {
-           const rr = tr[kr];
-           if (rr instanceof qr.b) {
-             br?.push(rr);
-             continue
-           }
-           const Lr = rr.name || `mesh${kr}`,
-             pr = rr.getWorldMatrix(),
- ... (82 more removed lines; see GitHub link above)
+       }({
+         light: "#a8f08a",
+         mid: "#4fc24a",
+         dark: "#2f8f3a"
+       }),
+       first_emote: (0, qU.g)({
+         palette: {
+           w: "#c9ced6",
+           W: "#f5f7fa",
+           k: "#3a3d41"
+         },
+         grid: [".wwww.", "wWWWWw", "WkWWkW", "WWkkWW", "wWWWWw", ".w...."]
+       }),
+       explorer: (0, qU.g)({
+         palette: {
+           b: "#7c5a37",
+ ... (115 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   39303: (rr, Lr, tr) => {
+   44350: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       c: () => sr
+       c: () => MU,
+       e: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L15` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L9-L38) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L8-L15)

```diff
-     var pr = tr(39312);
-     class sr {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var qU = yU(39110),
+       RU = yU(1440),
+       DU = yU(39149),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       return `AchievementDifficulty-${UU}`
+     }
+ 
+     function MU(UU) {
+       let {
+         difficulty: oU,
+         labelShown: yU = !0
+       } = UU;
+       const {
+         t: MU
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L19` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L41) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L19)

```diff
-   39301: (rr, Lr, tr) => {
+   44363: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L21` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L43) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L21)

```diff
-       c: () => pr
+       e: () => kU
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L23-L32` → after: `L45-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L45-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L45-L177) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L23-L32)

```diff
-     class pr {
-       static SetMatrixPrecision(rr) {
-         if (pr.MatrixTrackPrecisionChange = !1, rr && !pr.MatrixUse64Bits && pr.MatrixTrackedMatrices)
-           for (let Lr = 0; Lr < pr.MatrixTrackedMatrices.length; ++Lr) {
-             const rr = pr.MatrixTrackedMatrices[Lr],
-               tr = rr._m;
-             rr._m = new Array(16);
-             for (let Lr = 0; Lr < 16; ++Lr) rr._m[Lr] = tr[Lr]
-           }
-         pr.MatrixUse64Bits = rr, pr.MatrixCurrentType = pr.MatrixUse64Bits ? Array : Float32Array, pr.MatrixTrackedMatrices = null
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1440),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         value: oU,
+         target: yU,
+         compact: qU = !1
+       } = UU;
+       const {
+         t: kU,
+         selectedLanguage: MU
+       } = (0, DU.J)(), ZU = kU("achievements:progress", {
+         value: oU.toLocaleString(MU.code),
+ ... (117 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L37` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L200) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L37)

```diff
-   39327: (rr, Lr, tr) => {
+   44335: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L39-L40` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L202) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L39-L40)

```diff
-       d: () => br,
-       f: () => Sr,
+       c: () => PU,
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L42-L44` → after: `L204-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L204-L210) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L42-L44)

```diff
-       h: () => pr,
-       i: () => Kr,
-       m: () => Cr
+       j: () => CU,
+       m: () => mU,
+       n: () => wU,
+       r: () => pU,
+       s: () => eU,
+       t: () => KU,
+       v: () => rU
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L46` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L212-L218) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L46)

```diff
-     class pr {}
+     var qU = yU(236),
+       RU = yU(39110),
+       DU = yU(39140),
+       VU = yU(39131),
+       kU = yU(44297),
+       MU = yU(39184);
+     const ZU = new Map;
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L49` → after: `L221-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L221-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L221-L238) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L49)

```diff
-       rr.updateFlag = pr._UpdateFlagSeed++
+       let oU = ZU.get(UU);
+       if (!oU) {
+         oU = new Map;
+         for (const yU of (0, RU.V)(UU)) yU.ids.forEach(((UU, qU) => {
+           oU.set(UU, {
+             index: qU + 1,
+             count: yU.ids.length
+           })
+         }));
+         ZU.set(UU, oU)
+       }
+       return oU
+     }
+ 
+     function TU(UU, oU) {
+       var yU;
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L53-L88` → after: `L242-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L242-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L242-L272) · [Before (L53-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L53-L88)

```diff
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const sr = rr.VKr(),
-         Kr = Lr.VKr(),
-         Cr = sr[0],
-         br = sr[1],
-         kr = sr[2],
-         Sr = sr[3],
-         Rr = sr[4],
-         Nr = sr[5],
-         yr = sr[6],
-         qr = sr[7],
-         Br = sr[8],
-         ar = sr[9],
-         er = sr[10],
-         Zr = sr[11],
-         vr = sr[12],
- ... (20 more removed lines; see GitHub link above)
+       var kU, MU, ZU, hU;
+       const PU = oU.achievements[yU],
+         pU = (0, DU.f)(oU.scope, yU),
+         mU = Object.hasOwn(UU.unlocks, pU) ? UU.unlocks[pU] : null,
+         CU = null !== mU && !Object.hasOwn(UU.claims, pU),
+         wU = null !== (kU = null === (MU = PU.progress) || void 0 === MU ? void 0 : MU.target) && void 0 !== kU ? kU : 0,
+         KU = PU.progress && (0, DU.f)(oU.scope, PU.progress.counter),
+         FU = KU && Object.hasOwn(UU.counters, KU) ? UU.counters[KU] : 0,
+         eU = void 0 !== UU.otherPlayer,
+         lU = !eU && null === mU && void 0 !== PU.progress && wU > 1;
+       return {
+         key: pU,
+         scope: oU.scope,
+         id: yU,
+         definition: PU,
+         difficulty: (0, RU.I)(PU),
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L92-L93` → after: `L276-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L276-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L276-L322) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L92-L93)

```diff
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       Kr(rr, Lr, tr.VKr(), pr), sr(tr)
+       var RU, DU;
+       const ZU = (0, qU.i)();
+       for (const qU of oU.achUnlocked) ZU[qU] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: yU,
+         shown: (0, kU.c)(VU.g, yU).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: ZU,
+         claims: ZU,
+         counters: (0, qU.i)(),
+         xp: null !== (RU = UU.achXp) && void 0 !== RU ? RU : 0,
+         level: (0, MU.i)(null !== (DU = UU.achXp) && void 0 !== DU ? DU : 0),
+         unclaimed: [],
+         claimable: [],
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L97-L99` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L326) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L97-L99)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const pr = rr.VKr();
-       Lr[tr] = pr[0], Lr[tr + 1] = pr[1], Lr[tr + 2] = pr[2], Lr[tr + 3] = pr[3], Lr[tr + 4] = pr[4], Lr[tr + 5] = pr[5], Lr[tr + 6] = pr[6], Lr[tr + 7] = pr[7], Lr[tr + 8] = pr[8], Lr[tr + 9] = pr[9], Lr[tr + 10] = pr[10], Lr[tr + 11] = pr[11], Lr[tr + 12] = pr[12], Lr[tr + 13]  … [truncated]
+       return Object.keys(oU.achievements).map((yU => hU(UU, oU, yU))).filter((UU => !UU.definition.retired || null !== UU.unlockedAt))
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L103-L104` → after: `L330-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L330-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L330-L360) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L103-L104)

```diff
-       const tr = Sr(rr, Lr.VKr());
-       return tr && sr(Lr), tr
+       let yU = 0,
+         qU = 0,
+         VU = 0;
+       const kU = (0, RU._)(oU);
+       for (const MU of kU) {
+         const kU = (0, RU.Z)(oU.achievements[MU]);
+         VU += kU;
+         const ZU = (0, DU.f)(oU.scope, MU);
+         Object.hasOwn(UU.unlocks, ZU) && (yU++, qU += Object.hasOwn(UU.claims, ZU) ? kU : 0)
+       }
+       return yU = Math.min(kU.length, yU + pU(UU, oU.scope)), {
+         scope: oU.scope,
+         unlocked: yU,
+         total: kU.length,
+         toClaim: UU.unclaimed.filter((UU => {
+           var yU;
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L108-L162` → after: `L364-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L364-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L364-L379) · [Before (L108-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L108-L162)

```diff
-       const tr = rr.VKr(),
-         pr = tr[0],
-         sr = tr[1],
-         Kr = tr[2],
-         Cr = tr[3],
-         br = tr[4],
-         kr = tr[5],
-         Sr = tr[6],
-         Rr = tr[7],
-         Nr = tr[8],
-         yr = tr[9],
-         qr = tr[10],
-         Br = tr[11],
-         ar = tr[12],
-         er = tr[13],
-         Zr = tr[14],
- ... (39 more removed lines; see GitHub link above)
+       return FU(oU) - FU(UU) || UU.xp - oU.xp
+     }
+     const sU = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+     ];
+ 
+     function rU(UU) {
+       let oU = UU,
+         yU = "";
+       for (const [qU, RU] of sU)
+         for (; oU >= qU;) yU += RU, oU -= qU;
+       return yU
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L166` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L382) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L166)

```diff
-   39282: (rr, Lr, tr) => {
+   39166: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L169-L174` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L385-L386) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L169-L174)

```diff
-       e: () => Br,
-       h: () => xr,
-       k: () => Zr,
-       n: () => Nr,
-       r: () => yr,
-       u: () => qr
+       f: () => nU,
+       g: () => PU
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L176-L487` → after: `L388-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L388-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L388-L401) · [Before (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L176-L487)

```diff
-     var pr = tr(39287),
-       sr = tr(39296),
-       Kr = tr(39301),
-       Cr = tr(39303),
-       br = tr(39319),
-       kr = tr(39327),
-       Sr = tr(39332);
-     const Rr = rr => parseInt(rr.toString().replace(/\W/g, ""));
-     class Nr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = rr, this.y = Lr
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (296 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1989),
+       DU = yU.n(RU),
+       VU = yU(1860),
+       kU = yU(1369);
+     const MU = new(DU())({
+         ttl: 6e4,
+         max: 100
+       }),
+       ZU = new Set;
+ 
+     function nU() {
+       MU.clear();
+       for (const UU of ZU) UU()
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L489-L617` → after: `L403-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L403-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L403-L413) · [Before (L489-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L489-L617)

```diff
-     Nr._V8PerformanceHack = new Nr(.5, .5), Nr._ZeroReadOnly = Nr.Zero();
-     class yr {
-       get x() {
-         return this._x
-       }
-       set x(rr) {
-         this._x = rr, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(rr) {
-         this._y = rr, this._isDirty = !0
-       }
-       get z() {
-         return this._z
- ... (113 more removed lines; see GitHub link above)
+ 
+     function TU(UU) {
+       var oU, yU, qU;
+       return `${null!==(oU=UU.playerUrlId)&&void 0!==oU?oU:""}|${null!==(yU=UU.playerLowerCaseName)&&void 0!==yU?yU:""}|${null!==(qU=UU.achScope)&&void 0!==qU?qU:""}|${!0===UU.achAll}`
+     }
+ 
+     function hU(UU) {
+       return UU.urlId ? {
+         playerUrlId: UU.urlId
+       } : {
+         playerLowerCaseName: UU.name.toLowerCase()
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L619-L629` → after: `L415-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L415-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L415-L425) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L619-L629)

```diff
-       projectOnPlaneToRef(rr, Lr, tr) {
-         const pr = rr.normal,
-           sr = rr.d,
-           Kr = er.ra[0];
-         this.subtractToRef(Lr, Kr), Kr.normalize();
-         const Cr = yr.Dot(Kr, pr);
-         if (Math.abs(Cr) < 1e-10) tr.ILr(1 / 0);
-         else {
-           const rr = -(yr.Dot(Lr, pr) + sr) / Cr,
-             br = Kr.scaleInPlace(rr);
-           Lr.addToRef(br, tr)
+     }
+ 
+     function PU(UU) {
+       const {
+         userContext: oU,
+         isUserContextUpdating: yU
+       } = (0, kU.c)(), RU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, DU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, nU = null === UU || void 0 === UU ? void 0 : UU.achScope, hU = null === UU || void 0 === UU ? void 0 : UU.achAll, PU = UU && TU … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L631-L1905` → after: `L427-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L427-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L427-L489) · [Before (L631-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L631-L1905)

```diff
-         return tr
-       }
-       equals(rr) {
-         return rr && this._x === rr._x && this._y === rr._y && this._z === rr._z
-       }
-       equalsWithEpsilon(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr.b;
-         return rr && (0, br.WithinEpsilon)(this._x, rr._x, Lr) && (0, br.WithinEpsilon)(this._y, rr._y, Lr) && (0, br.WithinEpsilon)(this._z, rr._z, Lr)
-       }
-       FSr(rr, Lr, tr) {
-         return this._x === rr && this._y === Lr && this._z === tr
-       }
-       multiplyInPlace(rr) {
-         return this._x *= rr._x, this._y *= rr._y, this._z *= rr._z, this._isDirty = !0, this
-       }
-       multiply(rr) {
- ... (1259 more removed lines; see GitHub link above)
+       }), [CU, wU] = (0, qU.useState)(0);
+       return (0, qU.useEffect)((() => {
+         const UU = () => {
+           wU((UU => UU + 1))
+         };
+         return ZU.add(UU), () => {
+           ZU.delete(UU)
+         }
+       }), []), (0, qU.useEffect)((() => {
+         if (null === PU || yU) return;
+         let UU = !0;
+         return mU((UU => UU.key === PU && UU.userContext === oU && "loaded" === UU.state.status ? UU : {
+             key: PU,
+             userContext: oU,
+             state: {
+               status: "loading"
+ ... (47 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2783` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L493) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L2783)

```diff
-   39312: (rr, Lr, tr) => {
+   39711: (UU, oU, yU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2785` → after: `L495-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L495-L497) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L2785)

```diff
-       c: () => Cr
+       d: () => RU,
+       h: () => qU,
+       j: () => kU
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2787-L2810` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L499-L504) · [Before (L2787-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L2787-L2810)

```diff
-     const pr = "undefined" !== typeof WeakRef;
-     class sr {
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 ? arguments[2] : void 0,
-           pr = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(rr, Lr, tr, pr)
-       }
-       initialize(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 ? arguments[2] : void 0,
-           pr = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = rr, this.skipNextObservers = Lr, this.target = tr, this.currentTarget = pr, this
-       }
-     }
-     class Kr {
- ... (8 more removed lines; see GitHub link above)
+     const qU = "Plugin|Achievements",
+       RU = 8,
+       DU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function VU(UU) {
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2812-L2916` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L506-L508) · [Before (L2812-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L2812-L2916)

```diff
-     class Cr {
-       static FromPromise(rr, Lr) {
-         const tr = new Cr;
-         return rr.then((rr => {
-           tr.notifyObservers(rr)
-         })).catch((rr => {
-           if (!Lr) throw rr;
-           Lr.notifyObservers(rr)
-         })), tr
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = Lr, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sr(0), rr && (this._onObserverAdded = rr)
- ... (89 more removed lines; see GitHub link above)
+ 
+     function kU(UU) {
+       return VU(UU) && DU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2918` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/278.js#L510-L511) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/278.js#L2918)

```diff
-   }
+   },
+   44379: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   39406: (rr, Lr, tr) => {
+   39218: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/279.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/279.js#L6-L9)

```diff
-       d: () => Nr,
-       f: () => yr,
-       j: () => ar,
-       k: () => qr
+       showInterestPopup: () => MU
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L11-L14` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/279.js#L8-L13) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/279.js#L11-L14)

```diff
-     var pr = tr(39296),
-       sr = tr(39287),
-       Kr = tr(39319),
-       Cr = tr(39332);
+     yU(6021);
+     var qU = yU(68),
+       RU = yU(1687),
+       DU = yU(6023),
+       VU = yU(5617),
+       kU = yU(1548);
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L16-L17` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/279.js#L15-L32) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/279.js#L16-L17)

```diff
-     function br(rr) {
-       return Math.pow(rr, sr.f)
+     function MU() {
+       const UU = {
+         saved: !1
+       };
+       return RU.NotificationProvider.showCustomPopup({
+         body: oU => (0, kU.jsx)(ZU, {
+           onSave: yU => {
+             UU.saved = !0, (0, VU.o)(yU), oU()
+           },
+           onSkip: oU
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           UU.saved || (0, VU.p)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L21-L800` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/279.js#L36-L46) · [Before (L21-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/279.js#L21-L800)

```diff
-       return rr <= .04045 ? .0773993808 * rr : Math.pow(.947867299 * (rr + .055), 2.4)
-     }
- 
-     function Sr(rr) {
-       return Math.pow(rr, sr.d)
-     }
- 
-     function Rr(rr) {
-       return rr <= .0031308 ? 12.92 * rr : 1.055 * Math.pow(rr, .41666) - .055
-     }
-     class Nr {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = rr, this.g = Lr, this.b = tr
- ... (764 more removed lines; see GitHub link above)
+       let {
+         onSave: oU,
+         onSkip: yU
+       } = UU;
+       return (0, qU.useEffect)((() => {
+         (0, VU.l)()
+       }), []), (0, kU.jsx)(DU.c, {
+         onSave: oU,
+         onSkip: yU,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39303: (rr, Lr, tr) => {
+   39243: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L21` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L6-L14) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L6-L21)

```diff
-       c: () => sr
-     });
-     var pr = tr(39312);
-     class sr {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     sr.Instances = [], sr.OnEnginesDisposedObservable = new pr.c, sr._LastCreatedScene = null, sr.UseFallbackTexture = !0, sr.FallbackTexture = ""
-   },
-   41024: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr
+       c: () => Mo,
+       e: () => Fo,
+       h: () => Po,
+       l: () => no,
+       p: () => po,
+       r: () => ho,
+       u: () => eo,
+       v: () => To,
+       w: () => Co
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L23-L56` → after: `L16-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L16-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L16-L138) · [Before (L23-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L23-L56)

```diff
-     var pr = tr(41029);
-     const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
-       ...rr
-     } : null : rr.clone(Lr) : null;
-     class Kr {
-       static DeepCopy(rr, Lr, tr, Kr) {
-         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const br = function(rr) {
-           const Lr = [];
-           do {
-             const tr = Object.getOwnPropertyNames(rr);
-             for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
-           } while (rr = Object.getPrototypeOf(rr));
-           return Lr
-         }(rr);
-         for (const Sr of br) {
- ... (18 more removed lines; see GitHub link above)
+     const qU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       RU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       DU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       VU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       kU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       MU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       ZU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       nU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       TU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       hU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       PU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       pU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       mU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       CU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       wU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       KU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L58` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L140) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L58)

```diff
-         }
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L61-L67` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L152-L154) · [Before (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L61-L67)

```diff
-   },
-   40150: (rr, Lr, tr) => {
-     function pr() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
-         const Lr = 16 * Math.random() | 0;
-         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
-       }))
+ 
+     function no(UU) {
+       return Zo(UU).group
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L69-L128` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L156-L158) · [Before (L69-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L69-L128)

```diff
-     tr.d(Lr, {
-       d: () => pr
-     })
-   },
-   41029: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr {
-       static _CheckLimit(rr, Lr) {
-         let tr = pr._LogLimitOutputs[rr];
-         return tr ? tr.current++ : (tr = {
-           limit: Lr,
-           current: 1
-         }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function To(UU) {
+       return Zo(UU).file
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L130-L161` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L160-L162) · [Before (L130-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L130-L161)

```diff
-     pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
-   },
-   39312: (rr, Lr, tr) => {
-     tr.d(Lr, {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function ho(UU) {
+       return ko.has(UU)
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L163-L171` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L164-L166) · [Before (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L163-L171)

```diff
-     class Kr {
-       constructor(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = rr, this.mask = Lr, this.scope = tr, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(rr)
-       }
+ 
+     function Po(UU, oU) {
+       return po(UU).includes(oU)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L173-L277` → after: `L168-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L168-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L168-L197) · [Before (L173-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L173-L277)

```diff
-     class Cr {
-       static FromPromise(rr, Lr) {
-         const tr = new Cr;
-         return rr.then((rr => {
-           tr.notifyObservers(rr)
-         })).catch((rr => {
-           if (!Lr) throw rr;
-           Lr.notifyObservers(rr)
-         })), tr
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = Lr, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sr(0), rr && (this._onObserverAdded = rr)
- ... (89 more removed lines; see GitHub link above)
+ 
+     function po(UU) {
+       if (!(UU in Vo)) throw new Error(`Invalid sound group ${UU}`);
+       return Object.keys(Vo[UU].sounds)
+     }
+     const mo = new Map;
+ 
+     function Co(UU) {
+       let oU = mo.get(UU);
+       return void 0 === oU && (oU = [...ko.keys()].filter((oU => oU.startsWith(UU))), mo.set(UU, oU)), oU
+     }
+     const wo = new Map,
+       Ko = new Map;
+ 
+     function Fo(UU) {
+       const oU = Co(UU),
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L280-L290` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L200) · [Before (L280-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L280-L290)

```diff
-   65488: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       AsyncLoop: () => pr.d,
-       RegisterTools: () => pr.g,
-       Tools: () => pr.j,
-       className: () => pr.n
-     });
-     var pr = tr(42866);
-     (0, pr.g)()
-   },
-   39332: (rr, Lr, tr) => {
+   39252: (UU, oU, yU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L292-L293` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L202-L203) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L292-L293)

```diff
-       d: () => Kr,
-       h: () => sr
+       b: () => qU,
+       c: () => DU
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L295` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L205-L206) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L295)

```diff
-     const pr = {};
+     const qU = "__default",
+       RU = ["end", "stop", "playerror"];
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L298-L302` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/280.js#L209-L218) · [Before (L298-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/280.js#L298-L302)

```diff
-       pr[rr] = Lr
-     }
- 
-     function Kr(rr) {
-       return pr[rr]
+       const yU = () => {
+         if (function(UU) {
+             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
+           }(UU)) {
+           for (const oU of RU) UU.off(oU, yU);
+           UU.unload(), null === oU || void 0 === oU || oU()
+         }
+       };
+       for (const qU of RU) UU.on(qU, yU);
+       yU()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39360: (rr, Lr, tr) => {
+   39363: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/281.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/281.js#L6-L8)

```diff
-       c: () => br,
-       g: () => Cr,
-       j: () => sr
+       settleGuestBackupConflict: () => PU
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L10-L31` → after: `L8-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/281.js#L8-L39) · [Before (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/281.js#L10-L31)

```diff
-     const pr = 1024,
-       sr = 16,
-       Kr = 36e4;
-     class Cr {
-       constructor(rr) {
-         this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let rr = 0; rr < this.boneCount; rr++)
-           if (0 !== this.touched[rr])
-             for (let Lr = 3 * rr; Lr < 3 * rr + 3; Lr++) {
-               const rr = this.rotation[Lr],
-                 tr = this.position[Lr],
-                 Cr = this.scale[Lr];
-               rr >= -36e4 && rr <= Kr || (this.rotation[Lr] = kr(rr, Kr)), tr >= -1024 && tr <= pr || (this.position[Lr] = kr(tr, pr)), Cr >= -sr && Cr <= sr || (this.scale[Lr] = kr(Cr, sr, 1))
-             }
- ... (6 more removed lines; see GitHub link above)
+     var qU = yU(1429),
+       RU = yU(2276),
+       DU = yU(1573),
+       VU = yU(2217),
+       kU = yU(21),
+       MU = yU(2665),
+       ZU = yU(1449),
+       nU = yU(919),
+       TU = yU(1377),
+       hU = yU(2682);
+     async function PU() {
+       try {
+         await VU.b;
+         const oU = await TU.userContextManager.getCurrentUserContext(),
+           yU = nU.e.heldConflict();
+         if (null === yU) return;
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L33-L63` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/281.js#L41-L56) · [Before (L33-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/281.js#L33-L63)

```diff
-       }
-     }
-     class br {
-       constructor(rr) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Arra … [truncated]
-       }
-       touch(rr, Lr, tr) {
-         0 === this.touched[rr] && (this.touched[rr] = 1, this.touchedBones[this.touchedCount++] = rr), this.boneWeight[rr] += Lr, tr && (this.overrides[rr] = 1)
-       }
-       applyTo(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let sr = 0; sr < this.touchedCount; sr++) {
-           const Kr = this.touchedBones[sr],
-             Cr = this.boneWeight[Kr];
-           if (tr || 1 === this.overrides[Kr]) {
-             const tr = Lr * Math.min(1, Cr);
- ... (15 more removed lines; see GitHub link above)
+           if (!pU(await TU.userContextManager.getCurrentUserContext(), UU)) return void mU("AZ", UU);
+           const {
+             backup: qU
+           } = UU;
+           mU("yielded", UU);
+           const {
+             gameAccountReleased: RU
+           } = oU, DU = await (0, hU.i)(qU, {
+             leftKeepsGameAccount: !RU,
+             gameAccountReleased: RU
+           });
+           if (DU !== qU.accountId) return void console.error(`The app's guest backup gave the device ${qU.accountId}, but it signed in as ${DU}`);
+           (0, MU.g)(await TU.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(yU, qU)
+       } catch (UU) {
+         console.error("Failed to settle the app's guest backup's conflict:", UU)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L68-L364` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/281.js#L61-L65) · [Before (L68-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/281.js#L68-L364)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(rr) ? tr : Math.min(Lr, Math.max(-Lr, rr))
-     }
-   },
-   39351: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => kr,
-       f: () => br
-     });
-     var pr = tr(39341),
-       sr = tr(388),
-       Kr = tr(2203),
-       Cr = tr(39360);
- 
-     function br(rr) {
-       if ("KC" in rr) return fr.createAnimationScript(rr);
- ... (281 more removed lines; see GitHub link above)
+       let {
+         whamm: yU,
+         type: DU
+       } = UU;
+       return yU === oU.pageAccountId && null !== DU && (DU === qU.e.ANONYMOUS || (0, RU.b)(DU)) && !(0, kU.h)(kU.e.get("gameState"))
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L368` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/281.js#L69-L79) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/281.js#L368)

```diff
-       return Math.abs(sr.d.computeShortestRotation(rr[0], Lr[0])) + Math.abs(sr.d.computeShortestRotation(rr[1], Lr[1])) + Math.abs(sr.d.computeShortestRotation(rr[2], Lr[2]))
+       let {
+         unread: yU,
+         pageAccountId: qU,
+         backup: RU
+       } = oU;
+       (0, DU.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: UU,
+         unread: yU ? "1" : "0",
+         page: qU,
+         backup: RU.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4-L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/282.js#L4-L2311) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   39402: (rr, Lr, tr) => {
+   44431: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       LobbyManageView: () => Fo
+     });
+     var qU = yU(68),
+       RU = yU(1833),
+       DU = yU(39891),
+       VU = yU(3783),
+       kU = yU(3788),
+       MU = yU(3761),
+       ZU = yU(39500);
+ 
+     function nU() {
+       const [UU, oU] = (0, qU.useState)(new Map);
+       return {
+         get: oU => UU.get(oU),
+ ... (2292 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L7` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/282.js#L2313) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/282.js#L6-L7)

```diff
-       Color3: () => pr.d,
-       d: () => pr.f
+       d: () => DU
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L10` → after: `L2315-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2315-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/282.js#L2315-L2332) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/282.js#L9-L10)

```diff
-     var pr = tr(39406);
-     (0, pr.j)()
+     var qU = yU(68),
+       RU = yU(3761);
+ 
+     function DU() {
+       const UU = (0, RU.g)("lobbyLeaderboardInfo");
+       return (0, qU.useMemo)((() => function(UU) {
+         if (null === UU) return null;
+         const oU = Object.entries(UU),
+           yU = oU.filter((UU => {
+             let [, oU] = UU;
+             return void 0 !== oU
+           }));
+         if (yU.length === oU.length) return UU;
+         const qU = Object.fromEntries(yU),
+           RU = Object.keys(UU).filter((UU => !Object.hasOwn(qU, UU)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${RU.join(", ")}`), qU
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L4-L7)

```diff
-   65515: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       DEVTOOLS_SHADERS: () => Kr,
-       registerDevtoolsShader: () => Cr
+   39828: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => lU,
+       i: () => eU
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9-L30` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L9-L26) · [Before (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L9-L30)

```diff
-     var pr = tr(42634),
-       sr = tr(39423);
-     const Kr = {
-       devtoolsNormal: function(rr) {
-         return {
-           vertex: `\n\t\t\t${(0,sr.h)(rr,"position","vec3")}\n\t\t\t${(0,sr.h)(rr,"normal","vec3")}\n\t\t\t${(0,sr.Ab)(rr,"worldViewProjection","mat4")}\n\t\t\t${(0,sr.Ab)(rr,"world","mat4")}\n\t\t\t${(0,sr.Db)(rr,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sr.Gb)(rr,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,sr.Db)(rr,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,sr.O)(rr,`\n\t\t\t\t\n\t\t\t\t${(0,sr.z)(rr,"vec3","normalColor",`abs(${(0,sr.S)(rr,"vNormal")})`)}\n\t\t\t\t${(0,sr.I)(rr)} = ${(0,sr.p)(rr,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(rr) {
-         return {
-           vertex: `\n\t\t\t${(0,sr.h)(rr,"position","vec3")}\n\t\t\t${(0,sr.Ab)(rr,"worldViewProjection","mat4")}\n\n\t\t\t${(0,sr.Gb)(rr,`\n\t\t\t\t${(0,sr.l)(rr)} = ${(0,sr.Bb)(rr,"worldViewProjection")} * ${(0,sr.p)(rr,"vec4",(0,sr.Jb)(rr,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,sr.O)(rr,`\n\t\t\t\t${(0,sr.I)(rr)} = ${(0,sr.p)(rr,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsDepth: function(rr) {
- ... (6 more removed lines; see GitHub link above)
+     var qU = yU(3489),
+       RU = yU(1793),
+       DU = yU(68),
+       VU = yU(7938),
+       kU = yU(3366),
+       MU = yU(1560),
+       ZU = yU(2335),
+       nU = yU(2306),
+       TU = yU(1799),
+       hU = yU(1440),
+       PU = yU(39831),
+       pU = yU(1350),
+       mU = yU.n(pU),
+       CU = yU(1653),
+       wU = yU(1721),
+       KU = yU(1532),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L32` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L28) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L32)

```diff
-     function Cr(rr, Lr) {
+     function lU() {
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L34-L37` → after: `L30-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L30-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L30-L139) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L34-L37)

```diff
-         vertex: tr,
-         fragment: sr
-       } = Kr[rr](Lr), Cr = pr.b.GetShadersStore(Lr);
-       Cr[`${rr}VertexShader`] = tr, Cr[`${rr}FragmentShader`] = sr
+         t: UU
+       } = (0, hU.J)(), [oU, yU] = (0, DU.useState)(!1), [pU, lU] = (0, DU.useState)(null), [rU, aU] = (0, DU.useState)(1), [OU, JU] = (0, DU.useState)(!1), [GU, YU] = (0, DU.useState)(!1), QU = (0, DU.useRef)(0), AU = (0, DU.useRef)(!1), HU = (0, DU.useRef)(!1), bU = (0, DU.useRe … [truncated]
+ 
+       function NU() {
+         const UU = null !== pU && void 0 !== pU ? pU : "Rested Speed";
+         ZU.gameBridge.send("wakeUp", GU ? UU : null), xU.current = null, yU(!1), lU(null), aU(1), JU(!1), YU(!1)
+       }
+ 
+       function zU() {
+         return !OU && (NU(), !0)
+       }
+       return (0, RU.i)("PlayerPhysicsTypeUpdate", (UU => {
+         UU !== xU.current && (xU.current = UU, UU === VU.n.SLEEPING ? (HU.current || (QU.current = ZU.gameBridge.lookup("cameraZoom", null), HU.current = !0), AU.current = !0, ZU.gameBridge.send("setCameraZoom", 3), yU(!0), aU(function() {
+           for (const UU of ZU.gameBridge.lookup("blocksStandingOn", null)) {
+             if (PU.c.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
+             if (PU.c.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
+ ... (94 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L40-L265` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L161) · [Before (L40-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L40-L265)

```diff
-   39423: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       $: () => nr,
-       A: () => lr,
-       Ab: () => Zr,
-       Bb: () => Yr,
-       D: () => ir,
-       Db: () => er,
-       E: () => Kr,
-       Gb: () => wr,
-       I: () => Tr,
-       Jb: () => ur,
-       Lb: () => Hr,
-       M: () => Dr,
-       O: () => xr,
-       S: () => Er,
- ... (210 more removed lines; see GitHub link above)
+   43943: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L270-L277` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L189-L196) · [Before (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L270-L277)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersRepository : pr.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.ShadersStore : pr.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? pr.IncludesShadersStore : pr.IncludesShadersStoreWGSL
+       constructor() {
+         this.lostAtMs = null
+       }
+       update(UU, oU) {
+         return UU ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= oU, oU - this.lostAtMs >= 250)
+       }
+       reset() {
+         this.lostAtMs = null
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L280` → after: `L199-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L199-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/283.js#L199-L801) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/283.js#L280)

```diff
-     pr.ShadersRepository = "src/Shaders/", pr.ShadersStore = {}, pr.IncludesShadersStore = {}, pr.ShadersRepositoryWGSL = "src/ShadersWGSL/", pr.ShadersStoreWGSL = {}, pr.IncludesShadersStoreWGSL = {}
+     class GU {
+       constructor(UU, oU) {
+         this.press = UU, this.release = oU, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(UU, oU, yU, qU) {
+         if (UU && null === this.downAtMs) return this.downAtMs = yU, this.latched = qU, void(this.token = this.press(qU));
+         null !== this.downAtMs && (this.latched ? UU && this.end() : !oU && yU - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+ ... (587 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/284.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   43656: (rr, Lr, tr) => {
+   43197: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       getBlockFaces: () => hU,
+       getIngameIconUrl: () => mU,
+       getItemIconUrl: () => pU,
+       getItemTextureUrl: () => PU,
+       getParticleTextureUrl: () => CU
+     });
+     var qU = yU(5835),
+       RU = yU(39906),
+       DU = yU(11117),
+       VU = yU(5004);
+     const kU = new Set,
+       MU = new Set;
+     let ZU = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/284.js#L77) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/284.js#L6)

```diff
-       noaDevTools: () => Nr
+       b: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L37` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/284.js#L79-L178) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/284.js#L8-L37)

```diff
-     var pr = tr(39693),
-       sr = tr(39677),
-       Kr = tr(2600),
-       Cr = tr(1995),
-       br = tr(43582);
- 
-     function kr(rr) {
-       const {
-         PN: Lr
-       } = rr, tr = Lr.engine, pr = {
-         width: tr.getRenderWidth(),
-         height: tr.getRenderHeight()
-       };
-       return {
-         canvas: tr.getRenderingCanvas(),
-         maxTextureSize: tr.getCaps().maxTextureSize,
- ... (14 more removed lines; see GitHub link above)
+     const qU = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [285, 286];
+ export const ids = [285];
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   43036: (rr, Lr, tr) => {
+   39979: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L6-L7)

```diff
-       c: () => Rr,
-       f: () => yr
+       b: () => DU,
+       d: () => qU,
+       h: () => RU
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9-L96` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L10-L13) · [Before (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L9-L96)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39282),
-       Cr = tr(39406),
-       br = tr(43042),
-       kr = tr(42988),
-       Sr = tr(39332);
-     let Rr = (() => {
-         var rr;
-         let Lr, tr, kr = br.e,
-           Sr = [],
-           Rr = [],
-           Nr = [],
-           yr = [];
-         return rr = class extends kr {
-           constructor(rr, Lr, tr, sr) {
- ... (72 more removed lines; see GitHub link above)
+     const qU = 1 / 2.2,
+       RU = 2.2;
+     Math.sqrt(5);
+     let DU = .001
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L98-L140` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L15-L17) · [Before (L98-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L98-L140)

```diff
-   39991: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr
-     });
-     var pr = tr(39997);
-     class sr {
-       static GetPlanes(rr) {
-         const Lr = [];
-         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
-         return sr.GetPlanesToRef(rr, Lr), Lr
-       }
-       static GetNearPlaneToRef(rr, Lr) {
-         const tr = rr.m;
-         Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
-       }
-       static GetFarPlaneToRef(rr, Lr) {
- ... (27 more removed lines; see GitHub link above)
+   40012: (UU, oU, yU) => {
+     function qU(UU) {
+       return parseInt(UU.toString().replace(/\W/g, ""))
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L142-L224` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L19-L22) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L142-L224)

```diff
-   },
-   39997: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr
-     });
-     var pr = tr(39282);
-     class sr {
-       constructor(rr, Lr, tr, sr) {
-         this.normal = new pr.r(rr, Lr, tr), this.d = sr
-       }
-       VKr() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+ 
+     function RU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(UU - oU) <= yU
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L226-L244` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L24-L27) · [Before (L226-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L226-L244)

```diff
-     sr._TmpMatrix = pr.c.Identity()
-   },
-   40320: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr {
-       constructor(rr, Lr, tr, pr) {
-         this.x = rr, this.y = Lr, this.width = tr, this.height = pr
-       }
-       toGlobal(rr, Lr) {
-         return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
-       }
-       toGlobalToRef(rr, Lr, tr) {
-         return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
-       }
- ... (3 more removed lines; see GitHub link above)
+ 
+     function DU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return UU < oU - qU || UU > yU + qU
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L246-L287` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L29-L31) · [Before (L246-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L246-L287)

```diff
-   },
-   41024: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr
-     });
-     var pr = tr(41029);
-     const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
-       ...rr
-     } : null : rr.clone(Lr) : null;
-     class Kr {
-       static DeepCopy(rr, Lr, tr, Kr) {
-         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const br = function(rr) {
-           const Lr = [];
-           do {
-             const tr = Object.getOwnPropertyNames(rr);
- ... (26 more removed lines; see GitHub link above)
+ 
+     function VU(UU, oU) {
+       return UU === oU ? UU : Math.random() * (oU - UU) + UU
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L289-L295` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L33-L35) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L289-L295)

```diff
-   },
-   40150: (rr, Lr, tr) => {
-     function pr() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
-         const Lr = 16 * Math.random() | 0;
-         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
-       }))
+ 
+     function kU(UU, oU, yU) {
+       return UU + (oU - UU) * yU
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L297-L356` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L37-L40) · [Before (L297-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L297-L356)

```diff
-     tr.d(Lr, {
-       d: () => pr
-     })
-   },
-   41029: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr {
-       static _CheckLimit(rr, Lr) {
-         let tr = pr._LogLimitOutputs[rr];
-         return tr ? tr.current++ : (tr = {
-           limit: Lr,
-           current: 1
-         }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function MU(UU, oU, yU) {
+       let qU = CU(oU - UU, 360);
+       return qU > 180 && (qU -= 360), UU + qU * hU(yU)
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L358-L417` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L42-L45) · [Before (L358-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L358-L417)

```diff
-     pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
-   },
-   65495: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
- ... (44 more removed lines; see GitHub link above)
+ 
+     function ZU(UU, oU, yU) {
+       let qU;
+       return qU = UU != oU ? hU((yU - UU) / (oU - UU)) : 0, qU
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L419-L449` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L47-L51) · [Before (L419-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L419-L449)

```diff
-     Rr.VertexUrl = "fxaa", Rr.FragmentUrl = "fxaa", Rr.Uniforms = ["texelSize"];
-     class Nr extends Kr.e {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           sr = arguments.length > 3 ? arguments[3] : void 0,
-           Kr = arguments.length > 4 ? arguments[4] : void 0,
-           Cr = arguments.length > 5 ? arguments[5] : void 0,
-           br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const kr = {
-           uniforms: Rr.Uniforms,
-           size: "number" === typeof Lr ? Lr : void 0,
-           camera: tr,
-           samplingMode: sr || pr.f.BILINEAR_SAMPLINGMODE,
- ... (15 more removed lines; see GitHub link above)
+ 
+     function nU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU,
+         VU = RU * DU;
+       return UU * (2 * VU - 3 * DU + 1) + yU * (-2 * VU + 3 * DU) + oU * (VU - 2 * DU + RU) + qU * (VU - DU)
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L451-L476` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L53-L56) · [Before (L451-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L451-L476)

```diff
-     var yr = tr(41029),
-       qr = tr(42866),
-       Br = tr(55090),
-       ar = tr(55072),
-       er = tr(42678);
-     const Zr = 0;
-     class vr {
-       constructor(rr, Lr, tr) {
-         this.name = rr, this._parentTask = Lr, this._context = tr, this.disabled = !1
-       }
-       setInitializeFunc(rr) {
-         this._initFunc = rr
-       }
-       setExecuteFunc(rr) {
-         this._executeFunc = rr
-       }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function TU(UU, oU, yU, qU, RU) {
+       const DU = RU * RU;
+       return 6 * (DU - RU) * UU + (3 * DU - 4 * RU + 1) * oU + 6 * (-DU + RU) * yU + (3 * DU - 2 * RU) * qU
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L478-L494` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L58-L62) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L478-L494)

```diff
-     class wr extends vr {
-       static IsObjectListPass(rr) {
-         return void 0 !== rr.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(rr) {
-         this._objectList = rr
-       }
-       constructor(rr, Lr, tr, pr) {
-         super(rr, Lr, tr), this._engine = pr
-       }
-       _isValid() {
-         const rr = super._isValid();
-         return rr || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function hU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(yU, Math.max(oU, UU))
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L496-L550` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L64-L66) · [Before (L496-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L496-L550)

```diff
-     class xr extends vr {
-       static IsRenderPass(rr) {
-         return void 0 !== rr.setRenderTarget
-       }
-       get renderTarget() {
-         return this._renderTarget
-       }
-       get renderTargetDepth() {
-         return this._renderTargetDepth
-       }
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
-       }
-       constructor(rr, Lr, tr, pr) {
-         super(rr, Lr, tr), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = pr
-       }
- ... (39 more removed lines; see GitHub link above)
+ 
+     function PU(UU) {
+       return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L552-L659` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L68-L71) · [Before (L552-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L552-L659)

```diff
-     var jr = tr(39312);
-     class gr {
-       get name() {
-         return this._name
-       }
-       set name(rr) {
-         this._name = rr
-       }
-       get disabled() {
-         return this._disabled
-       }
-       set disabled(rr) {
-         this._disabled = rr
-       }
-       get passes() {
-         return this._passes
- ... (92 more removed lines; see GitHub link above)
+ 
+     function pU(UU) {
+       const oU = UU.toString(16);
+       return UU <= 15 ? ("0" + oU).toUpperCase() : oU.toUpperCase()
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L661-L707` → after: `L73-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L73-L84) · [Before (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L661-L707)

```diff
-     class cr extends gr {
-       get alphaMode() {
-         return this.postProcess.alphaMode
-       }
-       set alphaMode(rr) {
-         this.postProcess.alphaMode = rr
-       }
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
-       }
-       constructor(rr, Lr, tr) {
-         super(rr, Lr), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = tr, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
-       }
-       isReady() {
-         return this.postProcess.isReady()
-       }
- ... (31 more removed lines; see GitHub link above)
+ 
+     function mU(UU) {
+       if (Math.log2) return Math.floor(Math.log2(UU));
+       if (UU < 0) return NaN;
+       if (0 === UU) return -1 / 0;
+       let oU = 0;
+       if (UU < 1) {
+         for (; UU < 1;) oU++, UU *= 2;
+         oU = -oU
+       } else if (UU > 1)
+         for (; UU > 1;) oU++, UU = Math.floor(UU / 2);
+       return oU
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L709-L722` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L86-L88) · [Before (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L709-L722)

```diff
-     class lr extends cr {
-       constructor(rr, Lr, tr) {
-         super(rr, Lr, tr || new Rr(rr, Lr.engine))
-       }
-       getClassName() {
-         return "FrameGraphFXAATask"
-       }
-       record() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Lr = arguments.length > 1 ? arguments[1] : void 0,
-           tr = arguments.length > 2 ? arguments[2] : void 0;
-         const pr = super.record(rr, Lr, tr);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, pr
-       }
+ 
+     function CU(UU, oU) {
+       return UU - Math.floor(UU / oU) * oU
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L724-L731` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L90-L92) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L724-L731)

```diff
-     var fr = tr(55083);
-     class ur extends cr {
-       constructor(rr, Lr, tr) {
-         super(rr, Lr, tr || new fr.e(rr, Lr.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function wU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L733-L820` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L94-L96) · [Before (L733-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L733-L820)

```diff
-     var Hr = tr(42863),
-       Er = tr(42940),
-       Yr = tr(42903),
-       Fr = tr(43036),
-       ir = tr(39406);
-     class nr {
-       getRenderCamera(rr) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let Lr;
-           return Lr = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, rr && Lr && Lr.isRigCamera ? Lr.rigParent : Lr
-         }
-       }
-       setRenderCamera(rr) {
-         this._renderCamera = rr
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function KU(UU, oU, yU) {
+       return UU * (yU - oU) + oU
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L847-L886` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L99-L101) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L847-L886)

```diff
-     function Jr(rr, Lr, tr, pr) {
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Cr = arguments.length > 6 ? arguments[6] : void 0,
-         br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: Sr,
-         width: Rr
-       } = dr(rr, Lr, tr);
-       if (!Sr || !Rr) return void yr.b.Error("Invalid 'size' parameter !");
-       const Nr = Lr.rM();
-       let Br = Nr.activeCamera !== Lr;
-       if (Nr.frameGraph) {
-         const rr = Dr.FindMainObjectRenderer(Nr.frameGraph);
-         rr && (Br = rr.camera !== Lr)
- ... (24 more removed lines; see GitHub link above)
+     function FU(UU, oU) {
+       let yU = CU(oU - UU, 360);
+       return yU > 180 && (yU -= 360), yU
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L888-L898` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L103-L106) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L888-L898)

```diff
-     async function Wr(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         sr = arguments.length > 4 ? arguments[4] : void 0,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((kr, Sr) => {
-         Jr(rr, Lr, tr, (rr => {
-           "undefined" !== typeof rr ? kr(rr) : Sr(new Error("Data is undefined"))
-         }), pr, br, sr, Kr, Cr)
-       }))
+ 
+     function eU(UU, oU) {
+       const yU = CU(UU, 2 * oU);
+       return oU - Math.abs(yU - oU)
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L900-L911` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L108-L111) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L900-L911)

```diff
-     async function Pr(rr, Lr, tr, pr) {
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Kr = arguments.length > 5 ? arguments[5] : void 0,
-         Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((br => {
-         Jr(rr, Lr, {
-           width: tr,
-           height: pr
-         }, (() => {
-           br()
-         }), sr, !0, Kr, Cr)
-       }))
+ 
+     function lU(UU, oU, yU) {
+       let qU = hU(yU);
+       return qU = -2 * qU * qU * qU + 3 * qU * qU, oU * qU + UU * (1 - qU)
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L914-L986` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L114-L116) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L914-L986)

```diff
-     function or(rr, Lr, Kr, Cr) {
-       let br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         Sr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Rr = arguments.length > 7 ? arguments[7] : void 0,
-         qr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Zr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         vr = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         wr = arguments.length > 11 ? arguments[11] : void 0,
-         xr = arguments.length > 12 ? arguments[12] : void 0,
-         jr = arguments.length > 13 ? arguments[13] : void 0,
-         gr = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         cr = arguments.length > 15 ? arguments[15] : void 0;
-       const lr = Lr.rM();
-       if (lr.frameGraph) return void Ar(lr.frameGraph, Lr, Kr, br, kr, Sr, Rr, wr, jr, !Cr).then((rr => {
-         Cr && Cr(rr)
- ... (57 more removed lines; see GitHub link above)
+     function sU(UU, oU, yU) {
+       let qU;
+       return qU = Math.abs(oU - UU) <= yU ? oU : UU + Math.sign(oU - UU) * yU, qU
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L988-L1003` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L118-L122) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L988-L1003)

```diff
-     async function Or(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Cr = arguments.length > 6 ? arguments[6] : void 0,
-         br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Sr = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         Rr = arguments.length > 10 ? arguments[10] : void 0,
-         Nr = arguments.length > 11 ? arguments[11] : void 0,
-         yr = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((qr, Br) => {
-         or(rr, Lr, tr, (rr => {
-           "undefined" !== typeof rr ? qr(rr) : Br(new Error("Data is undefined"))
-         }), pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr)
-       }))
+ 
+     function rU(UU, oU, yU) {
+       const qU = FU(UU, oU);
+       let RU;
+       return RU = -yU < qU && qU < yU ? oU : sU(UU, oU = UU + qU, yU), RU
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1005-L1092` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L124-L126) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L1005-L1092)

```diff
-     async function Ar(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Cr = arguments.length > 6 ? arguments[6] : void 0,
-         br = arguments.length > 7 ? arguments[7] : void 0,
-         kr = arguments.length > 8 ? arguments[8] : void 0,
-         Sr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         Rr = arguments.length > 10 ? arguments[10] : void 0;
-       const Nr = rr.engine,
-         yr = rr.textureManager,
-         {
-           height: qr,
-           width: ar,
-           finalWidth: er,
-           finalHeight: vr
- ... (72 more removed lines; see GitHub link above)
+ 
+     function aU(UU, oU, yU) {
+       return (UU - oU) / (yU - oU)
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1096-L1108` → after: `L130-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L130-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L130-L211) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L1096-L1108)

```diff
-       let pr = 0,
-         sr = 0,
-         Kr = 0,
-         Cr = 0;
-       if ("object" === typeof tr) {
-         const br = tr.precision ? Math.abs(tr.precision) : 1;
-         tr.width && tr.height ? (pr = tr.height * br, sr = tr.width * br) : tr.width && !tr.height ? (sr = tr.width * br, pr = Math.round(sr / rr.getAspectRatio(Lr))) : tr.height && !tr.width ? (pr = tr.height * br, sr = Math.round(pr * rr.getAspectRatio(Lr))) : (sr = Math.round( … [truncated]
-       } else isNaN(tr) || (pr = tr, sr = tr, Kr = tr, Cr = tr);
-       return sr && (sr = Math.floor(sr)), pr && (pr = Math.floor(pr)), Kr && (Kr = Math.floor(Kr)), Cr && (Cr = Math.floor(Cr)), {
-         height: 0 | pr,
-         width: 0 | sr,
-         finalWidth: 0 | Kr,
-         finalHeight: 0 | Cr
+       return (yU - oU) * UU + oU
+     }
+ 
+     function JU(UU, oU) {
+       const yU = UU % oU;
+       return 0 === yU ? oU : JU(oU, yU)
+     }
+     yU.r(oU), yU.d(oU, {
+       Clamp: () => hU,
+       DeltaAngle: () => FU,
+       Denormalize: () => KU,
+       ExtractAsInt: () => qU,
+       Hermite: () => nU,
+       Hermite1stDerivative: () => TU,
+       HighestCommonFactor: () => JU,
+       ILog2: () => mU,
+ ... (66 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1111-L1119` → after: `L214-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L214-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L214-L224) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L1111-L1119)

```diff
-     const Ir = {
-       CreateScreenshot: Jr,
-       CreateScreenshotAsync: Wr,
-       CreateScreenshotWithResizeAsync: Pr,
-       CreateScreenshotUsingRenderTarget: or,
-       CreateScreenshotUsingRenderTargetAsync: Or,
-       CreateScreenshotForFrameGraphAsync: Ar
-     };
-     let Xr = !1;
+   },
+   40021: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => DU,
+       e: () => RU
+     });
+     const qU = {};
+ 
+     function RU(UU, oU) {
+       qU[UU] = oU
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L1121-L1124` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/285.js#L226-L227) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/285.js#L1121-L1124)

```diff
-     function Mr() {
-       if (Xr) return;
-       Xr = !0;
-       qr.j.CreateScreenshot = Jr, qr.j.CreateScreenshotAsync = Wr, qr.j.CreateScreenshotUsingRenderTarget = or, qr.j.CreateScreenshotUsingRenderTargetAsync = Or
+     function DU(UU) {
+       return qU[UU]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [286];
+ export const ids = [286, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L5-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L5-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L5-L1627) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   39991: (rr, Lr, tr) => {
+   41221: UU => {
+     UU.exports = function(UU) {
+       return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
+     }
+   },
+   41204: (UU, oU, yU) => {
+     var qU = yU(41211),
+       RU = yU(41217),
+       DU = yU(41221);
+     yU.g.__TYPEDARRAY_POOL || (yU.g.__TYPEDARRAY_POOL = {
+       UINT8: RU([32, 0]),
+       UINT16: RU([32, 0]),
+       UINT32: RU([32, 0]),
+       INT8: RU([32, 0]),
+       INT16: RU([32, 0]),
+       INT32: RU([32, 0]),
+ ... (1607 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L1629-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1629-L1630) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L6)

```diff
-       c: () => sr
+       Color3: () => qU.d,
+       c: () => qU.e
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8` → after: `L1632-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1632-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1632-L1639) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L8)

```diff
-     var pr = tr(39997);
+     var qU = yU(40088);
+     (0, qU.g)()
+   },
+   40653: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU
+     });
+     var qU = yU(40662);
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L12` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1643) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L12)

```diff
-         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L49` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1680) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L49)

```diff
-   39997: (rr, Lr, tr) => {
+   40662: (UU, oU, yU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L51` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1682) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L51)

```diff
-       e: () => sr
+       b: () => RU
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L53` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1684) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L53)

```diff
-     var pr = tr(39282);
+     var qU = yU(39975);
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L56` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1687) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L56)

```diff
-         this.normal = new pr.r(rr, Lr, tr), this.d = sr
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L58` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1689) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L58)

```diff
-       VKr() {
+       LVU() {
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L105` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1736) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L105)

```diff
-         return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
+         return PU = 0 !== hU ? 1 / hU : 0, this.normal.x = ZU * PU, this.normal.y = nU * PU, this.normal.z = TU * PU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L108` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1739) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L108)

```diff
-         return pr.r.Dot(this.normal, rr) <= Lr
+         return qU.q.Dot(this.normal, UU) <= oU
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L111` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1742) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L111)

```diff
-         return pr.r.Dot(rr, this.normal) + this.d
+         return qU.q.Dot(UU, this.normal) + this.d
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L125` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1756) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L125)

```diff
-         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
+         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L129` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1760) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L129)

```diff
-         return pr.r.Dot(tr, Lr) + sr
+         return qU.q.Dot(yU, oU) + RU
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L132` → after: `L1763-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1763-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1763-L1776) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L132)

```diff
-     sr._TmpMatrix = pr.c.Identity()
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   39972: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Matrix: () => qU.e,
+       Quaternion: () => qU.h,
+       RegisterMathVector: () => qU.i,
+       TmpVectors: () => qU.l,
+       Vector2: () => qU.p,
+       cp: () => qU.q,
+       Vector4: () => qU.u
+     });
+     var qU = yU(39975);
+     (0, qU.i)()
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L134` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1778) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L134)

```diff
-   41024: (rr, Lr, tr) => {
+   41034: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L136` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1780) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L136)

```diff
-       e: () => Kr
+       b: () => qU
```

#### 19. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L143-L173` → after: `L1783-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1783-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1783-L1793) · [Before (L143-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L143-L173)

```diff
-       static DeepCopy(rr, Lr, tr, Kr) {
-         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const br = function(rr) {
-           const Lr = [];
-           do {
-             const tr = Object.getOwnPropertyNames(rr);
-             for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
-           } while (rr = Object.getPrototypeOf(rr));
-           return Lr
-         }(rr);
-         for (const Sr of br) {
-           if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
-           if (Sr.endsWith("Observable")) continue;
-           if (tr && -1 !== tr.indexOf(Sr)) continue;
-           const br = rr[Sr],
-             Rr = typeof br;
- ... (15 more removed lines; see GitHub link above)
+       constructor(UU, oU, yU, qU) {
+         this.x = UU, this.y = oU, this.width = yU, this.height = qU
+       }
+       toGlobal(UU, oU) {
+         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
+       }
+       toGlobalToRef(UU, oU, yU) {
+         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
+       }
+       clone() {
+         return new qU(this.x, this.y, this.width, this.height)
```

#### 20. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L177` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1797) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L177)

```diff
-   40150: (rr, Lr, tr) => {
+   40832: (UU, oU, yU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L181` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1801) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L181)

```diff
-         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
```

#### 22. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L185` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/286.js#L1805) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/286.js#L185)

```diff
-       d: () => pr
+       c: () => qU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [286, 287];
+ export const ids = [287, 293, 297];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L4-L7) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L4-L11)

```diff
-   65501: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       RegisterShaderMaterial: () => pr.e,
-       ShaderMaterial: () => pr.s,
-       ShaderMaterialCreateFromSnippetAsync: () => pr.f,
-       ShaderMaterialParse: () => pr.o,
-       ShaderMaterialParseFromFileAsync: () => pr.j,
-       ShaderMaterialParseFromSnippetAsync: () => pr.k
+   43621: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       d: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L13-L14` → after: `L9-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L9-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L9-L94) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L13-L14)

```diff
-     var pr = tr(43248);
-     (0, pr.e)()
+     var qU = yU(41680),
+       RU = yU(43411),
+       DU = yU(43587),
+       VU = {};
+     class kU {
+       constructor(UU) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
+       }
+       add(UU) {
+         const oU = UU.getSimpleName();
+         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+       }
+       remove(UU) {
+         for (const oU in this.attached) {
+           const yU = this.attached[oU];
+           if (yU === UU) return yU.detachControl(), yU.camera = null, delete this.attached[oU], void this.rebuildInputCheck()
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L16` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L96) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L16)

```diff
-   39991: (rr, Lr, tr) => {
+   43623: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L18` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L98) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L18)

```diff
-       c: () => sr
+       d: () => qU.c
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L20` → after: `L100-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L100-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L100-L209) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L20)

```diff
-     var pr = tr(39997);
+     var qU = yU(43625);
+     (0, qU.g)()
+   },
+   43625: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       g: () => hU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(40088),
+       kU = yU(43633),
+       MU = yU(43595),
+       ZU = yU(40021);
+     let nU = (() => {
+ ... (94 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L24` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L213) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L24)

```diff
-         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L61` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L250) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L61)

```diff
-   39997: (rr, Lr, tr) => {
+   40662: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L63` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L252) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L63)

```diff
-       e: () => sr
+       b: () => RU
```

#### 10. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L65` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L254) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L65)

```diff
-     var pr = tr(39282);
+     var qU = yU(39975);
```

#### 11. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L68` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L257) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L68)

```diff
-         this.normal = new pr.r(rr, Lr, tr), this.d = sr
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 12. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L70` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L259) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L70)

```diff
-       VKr() {
+       LVU() {
```

#### 13. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L117` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L306) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L117)

```diff
-         return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
+         return PU = 0 !== hU ? 1 / hU : 0, this.normal.x = ZU * PU, this.normal.y = nU * PU, this.normal.z = TU * PU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 14. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L120` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L309) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L120)

```diff
-         return pr.r.Dot(this.normal, rr) <= Lr
+         return qU.q.Dot(this.normal, UU) <= oU
```

#### 15. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L123` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L312) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L123)

```diff
-         return pr.r.Dot(rr, this.normal) + this.d
+         return qU.q.Dot(UU, this.normal) + this.d
```

#### 16. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L137` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L326) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L137)

```diff
-         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
+         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
```

#### 17. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L141` → after: `L330-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L330-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L330-L483) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L141)

```diff
-         return pr.r.Dot(tr, Lr) + sr
+         return qU.q.Dot(yU, oU) + RU
+       }
+     }
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   39972: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Matrix: () => qU.e,
+       Quaternion: () => qU.h,
+       RegisterMathVector: () => qU.i,
+       TmpVectors: () => qU.l,
+       Vector2: () => qU.p,
+       cp: () => qU.q,
+       Vector4: () => qU.u
+     });
+     var qU = yU(39975);
+ ... (138 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L144` → after: `L488-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L488-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L488-L586) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L144)

```diff
-     sr._TmpMatrix = pr.c.Identity()
+ 
+     function nU(UU) {
+       const oU = UU.dashSize || 3,
+         yU = UU.gapSize || 1,
+         RU = UU.dashNb || 200,
+         VU = UU.points,
+         kU = [],
+         MU = [],
+         ZU = qU.q.Zero();
+       let nU, TU, hU, PU = 0,
+         pU = 0;
+       for (hU = 0; hU < VU.length - 1; hU++) VU[hU + 1].subtractToRef(VU[hU], ZU), PU += ZU.length();
+       const mU = PU / RU,
+         CU = oU * mU / (oU + yU);
+       for (hU = 0; hU < VU.length - 1; hU++) {
+         VU[hU + 1].subtractToRef(VU[hU], ZU), nU = Math.floor(ZU.length() / mU), ZU.normalize();
+ ... (83 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L146` → after: `L588-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L588-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L588-L708) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L146)

```diff
-   41024: (rr, Lr, tr) => {
+   43837: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => hU,
+       g: () => mU
+     });
+     var qU, RU, DU = yU(40088),
+       VU = yU(43520),
+       kU = yU(43778),
+       MU = yU(43843),
+       ZU = yU(43664),
+       nU = yU(43849),
+       TU = yU(43262);
+     class hU extends kU.b {
+       _isShaderMaterial(UU) {
+         return !!UU && "ShaderMaterial" === UU.getClassName()
+       }
+ ... (105 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L150` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L712) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L150)

```diff
-     var pr = tr(41029);
+     var qU = yU(41680);
```

#### 21. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L183` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L745) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L183)

```diff
-             pr.b.Warn(kr.message)
+             qU.d.Warn(MU.message)
```

#### 22. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L189` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L751) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L189)

```diff
-   40150: (rr, Lr, tr) => {
+   40832: (UU, oU, yU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L193` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L755) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L193)

```diff
-         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
```

#### 24. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L197` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L759) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L197)

```diff
-       d: () => pr
+       c: () => qU
```

#### 25. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L200` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L762) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L200)

```diff
-   41029: (rr, Lr, tr) => {
+   41680: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L202` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L764) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L202)

```diff
-       b: () => pr
+       d: () => qU
```

#### 27. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L223` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L785) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L223)

```diff
-         const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
+         const oU = UU => UU < 10 ? "0" + UU : "" + UU,
```

#### 28. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L238` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/287.js#L800) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/287.js#L238)

```diff
-         const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
+         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (406 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288];
+ export const ids = [288, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L4-L41) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   40780: (rr, Lr, tr) => {
+   56276: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(56214),
+       RU = yU(43375);
+     let DU = !1;
+ 
+     function VU() {
+       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L9` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L45) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L8-L9)

```diff
-     var pr = tr(40787);
-     const sr = [0, 0, 0];
+     var qU = yU(40662);
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11-L13` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L47-L50) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11-L13)

```diff
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
-         this.pool = rr, this.origin = Lr, this.count = 0, this.free = []
+       static GetPlanes(UU) {
+         const oU = [];
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
+         return RU.GetPlanesToRef(UU, oU), oU
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15-L18` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L52-L54) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15-L18)

```diff
-       take() {
-         var rr;
-         const Lr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
-         return Lr >= this.pool.Ky && this.pool.grow(Math.max(2 * this.pool.Ky, Lr + 1)), this.hide(Lr), Lr
+       static GetNearPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L20-L21` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L56-L58) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L20-L21)

```diff
-       release(rr) {
-         this.hide(rr), this.free.push(rr)
+       static GetFarPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L23-L29` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L60-L62) · [Before (L23-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L23-L29)

```diff
-       write(rr, Lr, tr, sr) {
-         const {
-           records: Kr
-         } = this.pool, {
-           origin: Cr
-         } = this, br = rr * pr.d;
-         Kr[br] = Lr - Cr[0], Kr[br + 1] = tr - Cr[1], Kr[br + 2] = sr - Cr[2], Kr[br + pr.f] = 0, this.pool.markDirty(rr)
+       static GetLeftPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L31-L32` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L64-L66) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L31-L32)

```diff
-       hide(rr) {
-         this.pool.records[rr * pr.d + pr.f] = 1, this.pool.markDirty(rr)
+       static GetRightPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[0], oU.normal.y = yU[7] - yU[4], oU.normal.z = yU[11] - yU[8], oU.d = yU[15] - yU[12], oU.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L34-L35` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L68-L70) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L34-L35)

```diff
-       commit() {
-         this.pool.commit(this.count)
+       static GetTopPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[1], oU.normal.y = yU[7] - yU[5], oU.normal.z = yU[11] - yU[9], oU.d = yU[15] - yU[13], oU.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L37-L38` → after: `L72-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L72-L82) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L37-L38)

```diff
-       dispose() {
-         this.pool.dispose()
+       static GetBottomPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[1], oU.normal.y = yU[7] + yU[5], oU.normal.z = yU[11] + yU[9], oU.d = yU[15] + yU[13], oU.normalize()
+       }
+       static GetPlanesToRef(UU, oU) {
+         RU.GetNearPlaneToRef(UU, oU[0]), RU.GetFarPlaneToRef(UU, oU[1]), RU.GetLeftPlaneToRef(UU, oU[2]), RU.GetRightPlaneToRef(UU, oU[3]), RU.GetTopPlaneToRef(UU, oU[4]), RU.GetBottomPlaneToRef(UU, oU[5])
+       }
+       static IsPointInFrustum(UU, oU) {
+         for (let yU = 0; yU < 6; yU++)
+           if (oU[yU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L42-L43` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L92-L93) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L42-L43)

```diff
-       constructor(rr, Lr, tr) {
-         this.api = rr, this.model = Lr, this.initialCapacity = tr, this.kinds = new Map, this.origin = [0, 0, 0]
+       constructor(UU, oU, yU, RU) {
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L45-L54` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L95-L96) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L45-L54)

```diff
-       kindOf(rr) {
-         let Lr = this.kinds.get(rr);
-         if (void 0 === Lr) {
-           const tr = this.api.createInstancePool({
-             ...this.model,
-             item: rr
-           }, this.initialCapacity);
-           null === tr || void 0 === tr || tr.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Lr = tr && new Kr(tr, this.origin), this.kinds.set(rr, Lr)
-         }
-         return Lr
+       LVU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L56-L63` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L98-L99) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L56-L63)

```diff
-       follow(rr) {
-         const {
-           origin: Lr
-         } = this;
-         if (Math.abs(rr[0] - Lr[0]) <= 512 && Math.abs(rr[1] - Lr[1]) <= 512 && Math.abs(rr[2] - Lr[2]) <= 512) return !1;
-         Lr[0] = Math.floor(rr[0]), Lr[1] = Math.floor(rr[1]), Lr[2] = Math.floor(rr[2]);
-         for (const tr of this.kinds.values()) null === tr || void 0 === tr || tr.pool.setOrigin(Lr[0], Lr[1], Lr[2]);
-         return !0
+       clone() {
+         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L65-L66` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L101-L102) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L65-L66)

```diff
-       commit() {
-         for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.commit()
+       getClassName() {
+         return "Plane"
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L68-L70` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L104-L106) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L68-L70)

```diff
-       dispose() {
-         for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.dispose();
-         this.kinds.clear()
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L72` → after: `L108-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L108-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L108-L182) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L72)

```diff
-     }
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let oU = 0;
+         return 0 !== UU && (oU = 1 / UU), this.normal.x *= oU, this.normal.y *= oU, this.normal.z *= oU, this.d *= oU, this
+       }
+       transform(UU) {
+         const oU = RU._TmpMatrix;
+         UU.invertToRef(oU);
+         const yU = oU.m,
+           qU = this.normal.x,
+           DU = this.normal.y,
+           VU = this.normal.z,
+           kU = this.d,
+           MU = qU * yU[0] + DU * yU[1] + VU * yU[2] + kU * yU[3],
+           ZU = qU * yU[4] + DU * yU[5] + VU * yU[6] + kU * yU[7],
+           nU = qU * yU[8] + DU * yU[9] + VU * yU[10] + kU * yU[11],
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L74` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L184) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L74)

```diff
-   40800: (rr, Lr, tr) => {
+   41034: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L76-L78` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L186) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L76-L78)

```diff
-       e: () => Cr,
-       g: () => br,
-       h: () => kr
+       b: () => qU
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L80-L85` → after: `L188-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L188-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L188-L200) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L80-L85)

```diff
-     const pr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       sr = [0, 1, 2, 0, 2, 3],
-       Kr = [4, 5];
- 
-     function Cr(rr, Lr, tr, pr, sr) {
-       for (let Cr = 0; Cr < 6; Cr++) Kr.includes(Cr) === sr && Sr(rr, Lr, tr, pr, Cr)
+     class qU {
+       constructor(UU, oU, yU, qU) {
+         this.x = UU, this.y = oU, this.width = yU, this.height = qU
+       }
+       toGlobal(UU, oU) {
+         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
+       }
+       toGlobalToRef(UU, oU, yU) {
+         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
+       }
+       clone() {
+         return new qU(this.x, this.y, this.width, this.height)
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L87-L89` → after: `L202-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L202-L215) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L87-L89)

```diff
- 
-     function br(rr, Lr, tr, pr) {
-       for (let sr = 0; sr < 6; sr++) Sr(rr, Lr, tr, pr, sr)
+   },
+   56214: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => ZU
+     });
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(43371),
+       VU = yU(39979),
+       kU = yU(40088);
+     class MU {
+       constructor(UU, oU, yU, qU) {
+         this.name = UU, this.worldAxisForNormal = oU, this.worldAxisForFileX = yU, this.worldAxisForFileY = qU
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L91-L105` → after: `L217-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L217-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L217-L282) · [Before (L91-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L91-L105)

```diff
- 
-     function kr(rr, Lr, tr, Kr, Cr) {
-       for (let br = 0; br < 6; br++)
-         for (const kr of [0, 1]) {
-           const [Sr, Rr, Nr] = [kr + 2, kr + 1, (kr + 3) % 4], yr = rr.length / 3;
-           for (const [Lr, sr] of [
-               [kr, Rr],
-               [Sr, Rr],
-               [Sr, Nr],
-               [kr, Nr]
-             ])
-             for (let kr = 0; kr < 3; kr++) {
-               const Sr = pr[3 * (4 * br + Lr) + kr],
-                 Rr = pr[3 * (4 * br + sr) + kr];
-               rr.push((Sr + (Rr - Sr) * Cr) * Kr / 2 + tr[kr])
+     class ZU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+         UU.iW()?.Ep().flushFramebuffer();
+         const oU = UU.getSize().width,
+           yU = UU._sphericalPolynomialTargetSize,
+           qU = yU > 0 ? this._NearestPow2Floor(yU) : 0,
+           RU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
+           DU = qU > 0 && qU < oU && RU,
+           VU = DU ? Math.max(0, Math.round(Math.log2(oU / qU))) : 0,
+           kU = DU ? Math.max(1, Math.floor(oU / Math.pow(2, VU))) : oU,
+           MU = UU.readPixels(0, VU, void 0, !1),
+           ZU = UU.readPixels(1, VU, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L107` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L284) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L107)

```diff
-           for (const rr of sr) Lr.push(yr + rr)
+           }
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L110-L116` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L344) · [Before (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L110-L116)

```diff
- 
-     function Sr(rr, Lr, tr, Kr, Cr) {
-       let [br, kr, Sr] = tr, [Rr, Nr, yr] = Kr;
-       const qr = rr.length / 3;
-       for (let sr = 4 * Cr; sr < 4 * Cr + 4; sr++) rr.push(pr[3 * sr] * Rr / 2 + br, pr[3 * sr + 1] * Nr / 2 + kr, pr[3 * sr + 2] * yr / 2 + Sr);
-       for (const pr of sr) Lr.push(qr + pr)
-     }
+     ZU._FileFaces = [new MU("right", new qU.q(1, 0, 0), new qU.q(0, 0, -1), new qU.q(0, -1, 0)), new MU("left", new qU.q(-1, 0, 0), new qU.q(0, 0, 1), new qU.q(0, -1, 0)), new MU("up", new qU.q(0, 1, 0), new qU.q(1, 0, 0), new qU.q(0, 0, 1)), new MU("down", new qU.q(0, -1, 0), ne … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L118-L120` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L346-L349) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L118-L120)

```diff
-   40751: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => yv
+   56075: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU.h,
+       f: () => qU.q
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L122-L582` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L351-L354) · [Before (L122-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L122-L582)

```diff
-     var pr = tr(72);
-     const sr = [{
-         nameKey: "tierBurner",
-         cost: [],
-         islandRadius: 11.5,
-         machineAllowance: 16,
-         beltAllowance: 64,
-         newDeposits: [],
-         unlocks: [],
-         reward: null
-       }, {
-         nameKey: "tierCurrent",
-         cost: [{
-           item: "Iron Bar",
-           amount: 40
-         }, {
- ... (445 more removed lines; see GitHub link above)
+     var qU = yU(43432);
+     (0, qU.x)()
+   },
+   40832: (UU, oU, yU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L584` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L356-L359) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L584)

```diff
-       return Cr
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L586-L588` → after: `L361-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L361-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L361-L407) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L586-L588)

```diff
- 
-     function kr(rr) {
-       Cr = rr
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   56249: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
+     });
+     var qU = yU(56240),
+       RU = yU(56252);
+     class DU {
+       static ExpandRGBDTexture(UU) {
+         const oU = UU._texture;
+         if (!oU || !UU.isRGBD) return;
+         const RU = oU.Ep(),
+           DU = RU.getCaps(),
+ ... (31 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L590-L599` → after: `L409-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L409-L452) · [Before (L590-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L590-L599)

```diff
-     const Sr = {
-       11: "uraniumLine",
-       12: "centrifuge",
-       13: "reactorOnline",
-       14: "cryoCoolant",
-       15: "moreLasers"
-     };
- 
-     function Rr() {
-       return Cr ? sr.length : Kr
+   },
+   66761: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       AsyncLoop: () => qU.e,
+       RegisterTools: () => qU.i,
+       Tools: () => qU.m,
+       className: () => qU.p
+     });
+     var qU = yU(43483);
+     (0, qU.i)()
+   },
+   56294: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     class qU {
+ ... (28 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L601-L604` → after: `L454-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L454-L480) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L601-L604)

```diff
- 
-     function Nr(rr) {
-       var Lr, tr;
-       return null !== (Lr = null === (tr = sr[rr - 1]) || void 0 === tr ? void 0 : tr.reactorTier) && void 0 !== Lr ? Lr : 0
+     class RU extends qU {
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RU.DefaultOptions;
+         super([]), this._maxWorkers = UU, this._createWorkerAsync = oU, this._options = yU
+       }
+       push(UU) {
+         if (!this._executeOnIdleWorker(UU))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const oU = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(oU), this._execute(oU, UU)
+           } else this._pendingActions.push(UU)
+       }
+       _execute(UU, oU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L606-L609` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L482-L483) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L606-L609)

```diff
- 
-     function yr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nr(rr) > 0;
-       return tr && !Cr ? "hidden" : rr <= Lr ? "open" : tr ? Lr < 5 ? "hidden" : Lr < Kr ? "teaser" : "locked" : "locked"
+     RU.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L611-L621` → after: `L485-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L485-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L485-L669) · [Before (L611-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L611-L621)

```diff
- 
-     function qr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const {
-         kind: pr,
-         n: sr
-       } = er(rr);
-       return {
-         key: Lr[pr],
-         params: {
-           [pr]: tr ? String(sr) : sr
+   },
+   66783: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       AbstractThreeMfSerializer: () => Ek,
+       BVHExporter: () => GV,
+       ContentTypeFileName: () => Ck,
+       DefaultXmlSerializerFormatOptions: () => jV,
+       DefaultXmlSerializerNumberOptions: () => BV,
+       EXT_lights_area: () => KR,
+       EXT_mesh_gpu_instancing: () => Lq,
+       EXT_texture_avif: () => VV,
+       EXT_texture_webp: () => yV,
+       GLTF2Export: () => vq,
+       GLTFData: () => ZU,
+       GetXmlFieldMeta: () => vV,
+       GetXmlName: () => tV,
+ ... (169 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L625-L632` → after: `L682-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L682-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L682-L699) · [Before (L625-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L625-L632)

```diff
-     const Br = {
-       tier: "coreTierName",
-       stage: "coreStageName",
-       atomic: "coreAtomicName"
-     };
- 
-     function ar(rr, Lr) {
-       return Nr(rr) > 0 && Lr < Kr
+     var kU = 0,
+       MU = yU(56075);
+     class ZU {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const UU in this.files) {
+           const oU = this.files[UU],
+             yU = new Blob([oU], {
+               type: (0, MU.b)(UU)
+             });
+           RU.Tools.Download(yU, UU)
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L634-L640` → after: `L701-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L701-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L701-L715) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L634-L640)

```diff
- 
-     function er(rr) {
-       const Lr = Nr(rr);
-       if (Lr > 0) return {
-         kind: "atomic",
-         n: Lr,
-         short: `A${Lr}`
+     var nU = yU(44525),
+       TU = yU(44469),
+       hU = yU(56068),
+       PU = yU(44479),
+       pU = yU(43215),
+       mU = yU(39996),
+       CU = yU(40080),
+       wU = yU(40012);
+     const KU = wU.HighestCommonFactor,
+       FU = {
+         ...wU,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: KU
```

#### 34. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L642-L652` → after: `L717-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L717-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L717-L762) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L642-L652)

```diff
-       const tr = function(rr) {
-         return rr >= 6 && rr <= 10 ? rr - 6 + 1 : 0
-       }(rr);
-       return tr > 0 ? {
-         kind: "stage",
-         n: tr,
-         short: `S${tr}`
-       } : {
-         kind: "tier",
-         n: rr,
-         short: String(rr)
+     var eU = yU(56252),
+       lU = yU(44497),
+       sU = yU(56029),
+       rU = yU(56038),
+       aU = yU(56269);
+     (0, aU.RegisterDumpTools)();
+     var OU = yU(43384),
+       JU = yU(43388),
+       GU = yU(41680),
+       YU = yU(43497),
+       QU = yU(43857),
+       AU = yU(56249);
+     let HU = 0;
+     const bU = (UU, oU, yU, qU) => {
+         if (!UU[yU]) {
+           const RU = UU.useDelayedTextureLoading;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L655-L894` → after: `L765-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L765-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L765-L788) · [Before (L655-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L655-L894)

```diff
- 
-     function Zr(rr) {
-       return sr[Math.max(1, Math.min(rr, sr.length)) - 1]
-     }
- 
-     function vr(rr, Lr) {
-       return rr < Lr ? function(rr) {
-         var Lr;
-         return null !== (Lr = sr[rr]) && void 0 !== Lr ? Lr : null
-       }(rr) : null
-     }
-     const wr = "baf2coresubmit",
-       xr = "baf2corebankpause",
-       jr = "baf2coredeposit",
-       gr = "baf2corechargepause";
- 
- ... (224 more removed lines; see GitHub link above)
+     let jU = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU;
+       let nU, TU, hU, PU, pU, mU, CU, wU, KU, FU = IU.c,
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+         aU = [],
+         GU = [],
+         YU = [],
+         QU = [],
+         AU = [],
+         HU = [],
+         bU = [],
+         xU = [],
+         NU = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L896-L900` → after: `L790-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L790-L791) · [Before (L896-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L896-L900)

```diff
-       },
-       iL = function(rr, Lr) {
-         return {
-           ...FL(rr, Lr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
-           nuclear: !0
+         set useEnergyConservation(UU) {
+           (0, OU.c)(this, oU, UU, "f")
```

#### 37. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L902-L1143` → after: `L793-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L793-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L793-L994) · [Before (L902-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L902-L1143)

```diff
-       },
-       nL = EL.map((rr => iL(rr, "Biomass", 2))),
-       DL = {
-         "Burner Drill": {
-           kind: "Burner Drill",
-           opMs: 4e3,
-           inputSlot: null,
-           fuelSlot: 0,
-           outputSlots: [1, 2, 3],
-           recipes: []
-         },
-         Crusher: {
-           kind: "Crusher",
-           opMs: 4e3,
-           inputSlot: 0,
-           fuelSlot: 1,
- ... (226 more removed lines; see GitHub link above)
+         get useSmithVisibilityHeightCorrelated() {
+           return (0, OU.b)(this, yU, "f")
+         }
+         set useSmithVisibilityHeightCorrelated(UU) {
+           (0, OU.c)(this, yU, UU, "f")
+         }
+         get useSphericalHarmonics() {
+           return (0, OU.b)(this, qU, "f")
+         }
+         set useSphericalHarmonics(UU) {
+           (0, OU.c)(this, qU, UU, "f")
+         }
+         get useSpecularGlossinessInputEnergyConservation() {
+           return (0, OU.b)(this, RU, "f")
+         }
+         set useSpecularGlossinessInputEnergyConservation(UU) {
+ ... (186 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1163-L1171` → after: `L997-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L997-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L997-L1100) · [Before (L1163-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L1163-L1171)

```diff
-     const mL = (rr, Lr, tr, pr) => ({
-         output: rr,
-         outputAmount: Lr,
-         tier: tr,
-         inputs: pr.map((rr => {
-           let [Lr, tr] = rr;
-           return {
-             item: Lr,
-             amount: tr
+     let Uo = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU;
+       let nU, TU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU = IU.c,
+         GU = [],
+         YU = [],
+         QU = [],
+         AU = [],
+         HU = [],
+         bU = [],
+         xU = [],
+         NU = [],
+         zU = [],
+         vU = [],
+         tU = [],
+         gU = [],
+         LU = [],
+ ... (88 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1173-L1293` → after: `L1102-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1102-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1102-L1120) · [Before (L1173-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L1173-L1293)

```diff
-         }))
-       }),
-       GL = Object.fromEntries([mL("Conveyor Belt", 4, 1, [
-         ["Iron Bar", 2]
-       ]), mL("Motor", 1, 2, [
-         ["Iron Plate", 2],
-         ["Copper Wire", 6],
-         ["Iron Bar", 1]
-       ]), mL("Splitter", 2, 2, [
-         ["Conveyor Belt", 2],
-         ["Iron Plate", 1]
-       ]), mL("Logic Board", 1, 3, [
-         ["Gold Plate", 1],
-         ["Copper Wire", 6],
-         ["Glass", 1]
-       ]), mL("Machine Hull", 1, 3, [
- ... (105 more removed lines; see GitHub link above)
+           return !0
+         }
+         prepareDefinesBeforeAttributes(oU, yU) {
+           this._isEnabled ? (oU.CLEARCOAT = !0, oU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, oU.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, oU._areTexturesDirty && yU.texturesEnabled && (this._texture && WU.d.ClearCoatTextureEnabled ?  … [truncated]
+         }
+         bindForSubMesh(UU, oU, yU, qU) {
+           if (!this._isEnabled) return;
+           const RU = qU.materialDefines,
+             DU = this._material.isFrozen,
+             VU = this._material._disableBumpMap,
+             kU = this._material._invertNormalMapX,
+             MU = this._material._invertNormalMapY;
+           if (!UU.useUbo || !DU || !UU.isSync) {
+             (this._texture || this._textureRoughness) && WU.d.ClearCoatTextureEnabled && (UU.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._ … [truncated]
+             const qU = 1 - this._indexOfRefraction,
+               DU = 1 + this._indexOfRefraction,
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1295-L1387` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1122) · [Before (L1295-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L1295-L1387)

```diff
-           return tr
-         }(tr)), tr.synth) return ML(tr, Lr.taught);
-       if (Lr.coupled && tr.couplable) return dL(tr, Lr.level);
-       const pr = tr.inputSlots && null !== Lr.taught ? GL[Lr.taught] : void 0;
-       if (!pr) return tr;
-       const sr = `${rr}|${pr.output}`;
-       let Kr = QL.get(sr);
-       return Kr || (Kr = {
-         ...tr,
-         bench: pr
-       }, QL.set(sr, Kr)), Kr
-     }
-     const zL = ["Diamond", "Moonstone"];
- 
-     function UL(rr) {
-       return new Set(rr.flatMap((rr => rr.bonus ? [rr.output, rr.bonus.item] : [rr.output])).filter((rr => !zL.includes(rr))))
- ... (77 more removed lines; see GitHub link above)
+           oU.texturesEnabled && (this._texture && WU.d.ClearCoatTextureEnabled && UU.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !RU.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && WU.d.ClearCoatTextureEnabled && UU.setTexture("clearCoatRoughnessSampler", … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1389-L1626` → after: `L1124-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1124-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1124-L1392) · [Before (L1389-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L1389-L1626)

```diff
-       },
-       lt = "Reactor Frame",
-       ft = "Reactor Glass",
-       ut = {
-         edge: [lt],
-         cap: [ft, vt],
-         wall: [ft, vt],
-         inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
-         ctrl: [Zt]
-       },
-       Ht = {
-         edge: [wt],
-         cap: [wt],
-         wall: [wt],
-         inside: [wt],
-         ctrl: [wt]
- ... (222 more removed lines; see GitHub link above)
+         hasTexture(UU) {
+           return this._texture === UU || (this._textureRoughness === UU || (this._bumpTexture === UU || this._tintTexture === UU))
+         }
+         getActiveTextures(UU) {
+           this._texture && UU.push(this._texture), this._textureRoughness && UU.push(this._textureRoughness), this._bumpTexture && UU.push(this._bumpTexture), this._tintTexture && UU.push(this._tintTexture)
+         }
+         getAnimatables(UU) {
+           this._texture && this._texture.animations && this._texture.animations.length > 0 && UU.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && UU.push(this._textureRoughness), this._bumpTexture  … [truncated]
+         }
+         dispose(UU) {
+           UU && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
+         }
+         getClassName() {
+           return "PBRClearCoatConfiguration"
+         }
+         addFallbacks(UU, oU, yU) {
+ ... (253 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1629-L1640` → after: `L1395-L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1395-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1395-L1445) · [Before (L1629-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L1629-L1640)

```diff
- 
-     function wp(rr, Lr, tr) {
-       const pr = Lr => Math.abs(rr[0] - Lr[0]) <= 1 && Math.abs(rr[1] - Lr[1]) <= 1;
-       return pr(Lr) || pr(tr)
-     }
- 
-     function xp(rr, Lr) {
-       return function(rr, Lr, tr, pr) {
-         return [0, 1, 2, 3].map((sr => {
-           for (let Kr = 1; Kr <= bp.LASER_D; Kr++) {
-             const Cr = Zp(rr, sr, Kr);
-             if (wp([Cr[0], Cr[2]], Lr, tr) || !pr(Cr)) return !1
+     let yo = (() => {
+       var UU, oU, yU, qU;
+       let RU, DU, VU, kU, MU, ZU, nU, TU = IU.c,
+         hU = [],
+         PU = [],
+         pU = [],
+         mU = [],
+         CU = [],
+         wU = [],
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+         aU = [],
+ ... (35 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1951-L2021` → after: `L1605-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1605-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1605-L1720) · [Before (L1951-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L1951-L2021)

```diff
-     var Hs = tr(1317),
-       Es = tr(1554),
-       Ys = tr(2227),
-       Fs = tr(2207),
-       is = tr(1627),
-       ns = tr(38976),
-       Ds = tr(33),
-       Ts = tr(38971);
-     const Ws = "baf2QuestView",
-       Ps = "baf2PlayerY",
-       os = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
-     class Os {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
-         this.requestBook = rr, this.view = {
-           name: null,
- ... (55 more removed lines; see GitHub link above)
+     let Ro = (() => {
+       var UU, oU, yU, qU;
+       let RU, DU, VU, kU, MU, ZU = IU.c,
+         nU = [],
+         TU = [],
+         hU = [],
+         PU = [],
+         pU = [],
+         mU = [],
+         CU = [],
+         wU = [],
+         KU = [],
+         FU = [];
+       return UU = class extends ZU {
+         get isEnabled() {
+           return (0, OU.b)(this, oU, "f")
+ ... (100 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2023-L2078` → after: `L1722-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1722-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1722-L1785) · [Before (L2023-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L2023-L2078)

```diff
-           sideCameUpAt: gr ? Date.now() : this.view.sideCameUpAt,
-           tier: rr.baf2QuestTier,
-           core: rr.baf2QuestCore,
-           chapters: this.view.chapters,
-           also: null !== (br = rr.baf2QuestAlso) && void 0 !== br ? br : [],
-           depth: null !== (kr = rr.baf2QuestDepth) && void 0 !== kr ? kr : null,
-           tutorial: null !== (Sr = this.pickedTutorial) && void 0 !== Sr ? Sr : this.serverTutorial,
-           tutorialKnown: !0
-         }, this.qN(), ar && this.scheduleClear(), cr && this.requestBook()
-       }
-       setTutorial(rr) {
-         return this.endPick(), this.pickedTutorial = rr, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
-           this.pickTimer = null, this.pickedTutorial = null, this.view = {
-             ...this.view,
-             tutorial: this.serverTutorial
-           }, this.qN()
- ... (40 more removed lines; see GitHub link above)
+           metadata: oU
+         }, nU, TU), (0, OU.g)(UU, null, kU, {
+           kind: "accessor",
+           name: "texture",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "texture" in UU,
+             get: UU => UU.texture,
+             set: (UU, oU) => {
+               UU.texture = oU
+             }
+           },
+           metadata: oU
+         }, CU, wU), (0, OU.g)(UU, null, MU, {
+           kind: "accessor",
+ ... (48 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2081-L2136` → after: `L1788-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1788-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L1788-L2054) · [Before (L2081-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L2081-L2136)

```diff
- 
-     function As(rr, Lr) {
-       return rr.sideCameUpAt > 0 && Lr - rr.sideCameUpAt < 2400
-     }
- 
-     function ds(rr) {
-       return (null === rr.name || Is(rr)) && null === rr.side && null !== rr.chapters
-     }
- 
-     function Is(rr) {
-       var Lr;
-       return "quest_forgeOngoing" === (null === (Lr = rr.name) || void 0 === Lr ? void 0 : Lr[0])
-     }
- 
-     function Xs(rr) {
-       return rr.filter((rr => !os.has(rr.key)))
- ... (40 more removed lines; see GitHub link above)
+     let Vo = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU;
+       let MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU = IU.c,
+         KU = [],
+         FU = [],
+         eU = [],
+         lU = [],
+         sU = [],
+         rU = [],
+         aU = [],
+         GU = [],
+         YU = [],
+         QU = [],
+         AU = [],
+         HU = [],
+         bU = [],
+ ... (251 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2139-L2614` → after: `L2057-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2057-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L2057-L2122) · [Before (L2139-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L2139-L2614)

```diff
-     const Qs = "baf2QuestItems",
-       Vs = new Set;
-     let zs = new Set,
-       Us = null;
- 
-     function rK(rr) {
-       const Lr = nr(rr.tutorial),
-         tr = Lr ? hs(rr, !0) : Vs;
-       "inventory" === ws.d.get("openInGameMenuName") ? (Us = null, (0, Ts.y)(tr)) : Us = tr;
-       const pr = Lr ? hs(rr, !1) : Vs;
-       (0, ns.e)(pr, zs) || (zs = pr, Ds.l.qN(Qs, zs))
-     }
- 
-     function LK() {
-       return (0, is.c)(Qs, (() => zs))
-     }
- ... (460 more removed lines; see GitHub link above)
+     let Mo = (() => {
+       var UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU;
+       let wU, KU, FU, eU, lU, sU, rU, aU, GU, YU, QU, AU, HU, bU, xU, NU, zU, vU, gU, LU, BU, jU, SU, uU, XU, EU, cU, fU, Uo, oo, yo = IU.c,
+         qo = [],
+         Ro = [],
+         Do = [],
+         Vo = [],
+         Mo = [],
+         Zo = [],
+         no = [],
+         To = [],
+         ho = [],
+         Po = [],
+         po = [],
+         mo = [],
+         Co = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2616-L3029` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L2124-L2125) · [Before (L2616-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L2616-L3029)

```diff
-       }
-     }
- 
-     function dK(rr) {
-       return !RK(rr)
-     }
- 
-     function IK(rr) {
-       let {
-         seconds: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Hs.z)();
-       return (0, jK.jsx)(YK, {
-         title: tr("buildAFactory2Game:recipesCuts", {
- ... (398 more removed lines; see GitHub link above)
+         set isRefractionEnabled(UU) {
+           (0, OU.c)(this, oU, UU, "f")
```

#### 48. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3031-L3319` → after: `L2127-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2127-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L2127-L2841) · [Before (L3031-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3031-L3319)

```diff
-         return [...Lr.values()]
-       }(PK(Lr, pr).filter(Rt)), (rr => TK(rr.output))).filter((rr => oK(TK(rr.output), pr, WK(rr.output))));
-       return (0, jK.jsx)(YK, {
-         title: Kr("buildAFactory2Game:recipesEach", {
-           seconds: sr
-         }),
-         count: br.length,
-         children: br.map((rr => {
-           const Lr = null !== tr && rr.inputs.includes(tr),
-             sr = rr.inputs.length > 3 ? [Lr ? tr : rr.inputs[0]] : rr.inputs,
-             br = TK(rr.output) > pr ? TK(rr.output) : null,
-             kr = null === br && Cr.has(rr.output);
-           return (0, jK.jsxs)("li", {
-             className: cs()("Baf2Recipe", {
-               InUse: Lr,
-               Locked: null !== br,
- ... (273 more removed lines; see GitHub link above)
+         get isTranslucencyEnabled() {
+           return (0, OU.b)(this, yU, "f")
+         }
+         set isTranslucencyEnabled(UU) {
+           (0, OU.c)(this, yU, UU, "f")
+         }
+         get isDispersionEnabled() {
+           return (0, OU.b)(this, qU, "f")
+         }
+         set isDispersionEnabled(UU) {
+           (0, OU.c)(this, qU, UU, "f")
+         }
+         get isScatteringEnabled() {
+           return (0, OU.b)(this, RU, "f")
+         }
+         set isScatteringEnabled(UU) {
+ ... (699 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3321-L3323` → after: `L2843-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2843-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L2843-L2844) · [Before (L3321-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3321-L3323)

```diff
-       set(rr) {
-         this.message = rr;
-         for (const Lr of this.listeners) Lr()
+       reset() {
+         super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
```

#### 50. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3325-L3326` → after: `L2846-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2846-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L2846-L3409) · [Before (L3325-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3325-L3326)

```diff
-       get() {
-         return this.message
+     }
+     class so extends((0, Co.c)(EU.b)) {}
+     let ro = (() => {
+       var UU, oU;
+       let qU, RU = so,
+         VU = [],
+         kU = [];
+       return UU = class extends RU {
+         get realTimeFiltering() {
+           return this._realTimeFiltering
+         }
+         set realTimeFiltering(UU) {
+           this._realTimeFiltering = UU, this.VDU(1)
+         }
+         get realTimeFilteringQuality() {
+           return this._realTimeFilteringQuality
+ ... (548 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3328-L3330` → after: `L3411-L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3411-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L3411-L3489) · [Before (L3328-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3328-L3330)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
+       _rebuild() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (this._count < 1 || UU) return;
+         const qU = this._createInternaTextureIndexMapping();
+         this.releaseInternalTextures(), this._createInternalTextures(), oU && (this._releaseTextures(), this._createTextures(yU));
+         const RU = this._renderTarget.textures;
+         for (let DU = 0; DU < RU.length; DU++) {
+           const UU = this._textures[DU];
+           void 0 !== qU[DU] && this._renderTarget.setTexture(RU[qU[DU]], DU), UU._texture = RU[DU], UU._texture && (UU._noMipmap = !UU._texture.useMipMaps, UU._useSRGBBuffer = UU._texture._useSRGBBuffer)
+         }
+         1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
+       }
+       _createInternalTextures() {
+         this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
+ ... (63 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3334-L3354` → after: `L3493-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3493-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L3493-L3504) · [Before (L3334-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3334-L3354)

```diff
-     class xC extends wC {}
- 
-     function jC(rr, Lr) {
-       const tr = () => {
-           const tr = rr.get();
-           if (!tr || !Lr) return tr;
-           const [pr, sr, Kr] = tr.baf2PowerAt;
-           return pr === Lr[0] && sr === Lr[1] && Kr === Lr[2] ? tr : null
-         },
-         [sr, Kr] = (0, pr.useState)(tr);
-       return (0, pr.useEffect)((() => (Kr(tr()), rr.subscribe((() => {
-         Kr(tr())
-       })))), [rr, ...null !== Lr && void 0 !== Lr ? Lr : []]), sr
-     }
- 
-     function gC(rr) {
- ... (5 more removed lines; see GitHub link above)
+     var No = yU(43553);
+     class zo {
+       constructor(UU) {
+         this.name = No.e.NAME_GEOMETRYBUFFERRENDERER, this.kC = UU
+       }
+       register() {
+         this.kC._gatherRenderTargetsStage.registerStep(No.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
+       }
+       rebuild() {}
+       dispose() {}
+       _gatherRenderTargets(UU) {
+         this.kC._geometryBufferRenderer && UU.push(this.kC._geometryBufferRenderer.getGBuffer())
```

#### 53. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3359-L3367` → after: `L3986-L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3986-L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L3986-L4649) · [Before (L3359-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3359-L3367)

```diff
-       let {
-         stored: Lr,
-         cap: tr
-       } = rr;
-       return (0, jK.jsx)("div", {
-         className: "Baf2PowerBar",
-         children: (0, jK.jsx)("div", {
-           style: {
-             width: `${Math.min(100,100*Lr/Math.max(1,tr))}%`
+       if ("number" === typeof UU) return 1;
+       if (UU instanceof tU.p) return 2;
+       if (UU instanceof tU.q || UU instanceof dU.d) return 3;
+       if (UU instanceof tU.u || UU instanceof dU.e) return 4;
+       throw new Error("Unsupported OpenPBR property type.")
+     }
+     class uo {
+       populateVectorFromLinkedProperties(UU) {
+         const oU = So(UU);
+         for (const yU in this.linkedProperties) {
+           const UU = this.linkedProperties[yU],
+             qU = UU.numComponents;
+           if (oU < qU || UU.targetUniformComponentOffset > oU - qU) return void(1 == qU ? GU.d.Error(`Float property ${UU.name} has an offset that is too large.`) : GU.d.Error(`Vector${qU} property ${UU.name} won't fit in Vector${oU} or has an offset that is too large.`));
+           "number" === typeof UU.value ? uo._tmpArray[UU.targetUniformComponentOffset] = UU.value : UU.value.toArray(uo._tmpArray, UU.targetUniformComponentOffset)
+         }
+         UU.nT(uo._tmpArray)
+ ... (648 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3369-L3929` → after: `L4651-L4652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4651-L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L4651-L4652) · [Before (L3369-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3369-L3929)

```diff
-         })
-       })
-     }
- 
-     function lC(rr) {
-       let {
-         figures: Lr,
-         labelled: tr = !1
-       } = rr;
-       const {
-         t: pr
-       } = (0, Hs.z)(), sr = Lr.madePerS - Lr.usedPerS, {
-         text: Kr,
-         draining: Cr
-       } = function(rr, Lr) {
-         let {
- ... (545 more removed lines; see GitHub link above)
+           set geometryThickness(UU) {
+             (0, OU.c)(this, vo, UU, "f")
```

#### 55. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L3931-L4147` → after: `L4654-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4654-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L4654-L5030) · [Before (L3931-L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L3931-L4147)

```diff
-           return {
-             item: JL,
-             emptyKey: "buildAFactory2Game:upgradeEmpty"
-           }
-         }(Lr, tr),
-         Rr = Cr(pr ? MC[sr - 1] : Sr.emptyKey),
-         Nr = null !== tr ? function(rr, Lr, tr, pr) {
-           if (!br() || !tr || "Crusher" === rr || Lr < 10) return null;
-           const sr = Qr(PL);
-           if (pr < 3 && sr > 1 && (2 === pr || Lr >= sr)) return {
-             tier: sr,
-             lockedKey: "buildAFactory2Game:upgradeNovaLocked",
-             nextKey: "buildAFactory2Game:upgradeNovaNext"
-           };
-           const Kr = Qr(WL);
-           if (1 === pr && Kr > 1) return {
- ... (201 more removed lines; see GitHub link above)
+           get geometryThicknessTexture() {
+             return (0, OU.b)(this, to, "f")
+           }
+           set geometryThicknessTexture(UU) {
+             (0, OU.c)(this, to, UU, "f")
+           }
+           get emissionLuminance() {
+             return (0, OU.b)(this, go, "f")
+           }
+           set emissionLuminance(UU) {
+             (0, OU.c)(this, go, UU, "f")
+           }
+           get emissionColor() {
+             return (0, OU.b)(this, Lo, "f")
+           }
+           set emissionColor(UU) {
+ ... (361 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4149-L4162` → after: `L5032-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5032-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5032-L5076) · [Before (L4149-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4149-L4162)

```diff
-           case "condenser": {
-             var pr;
-             const [sr, Kr] = null !== (pr = Lr.baf2WaterThisRates) && void 0 !== pr ? pr : [(0, zr.J)(tr, tr.cryoMade), (0, zr.J)(tr, tr.powerPerOp)];
-             return !0 === Lr.baf2WaterDriven ? {
-               text: rr("buildAFactory2Game:cryoThisMixerDriven", {
-                 rate: UC(sr)
-               }),
-               bad: !1
-             } : {
-               text: rr("buildAFactory2Game:cryoThisMixer", {
-                 rate: UC(sr),
-                 power: UC(Kr)
-               }),
-               bad: !1
+             this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
+             (() => {
+               if (this._breakShaderLoadedCheck) return;
+               const yU = new io({
+                   ...this._eventInfo.defineNames || {},
+                   ...this._samplerDefines || {}
+                 }),
+                 RU = this._prepareEffect(UU, UU, yU, void 0, void 0, qU.useInstances, qU.clipPlane);
+               this._onEffectCreatedObservable && (jo.effect = RU, jo.subMesh = null, this._onEffectCreatedObservable.notifyObservers(jo)), RU.isReady() ? oU && oU(this) : RU.onCompileObservable.add((() => {
+                 oU && oU(this)
+               }))
+             })()
+           }
+           isReadyForSubMesh(oU, yU, qU) {
+             this._uniformBufferLayoutBuilt || this.buildUniformLayout();
+             const RU = yU._drawWrapper;
+ ... (29 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4165-L4167` → after: `L5094-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5094-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5094-L5107) · [Before (L4165-L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4165-L4167)

```diff
-           default:
-             return {
-               text: rr("buildAFactory2Game:cryoThisUser"), bad: !1
+           buildUniformLayout() {
+             const UU = this._uniformBuffer;
+             UU.addUniform("vTangentSpaceParams", 2), UU.addUniform("vLightingIntensity", 4), UU.addUniform("pointSize", 1), UU.addUniform("vDebugMode", 2), UU.addUniform("renderTargetSize", 2), UU.addUniform("cameraInfo", 4), UU.addUniform("vTextureRepetitionHexTilingParams", 4), … [truncated]
+               UU.addUniform(oU.name, oU.numComponents)
+             })), Object.values(this._samplersList).forEach((oU => {
+               UU.addUniform(oU.samplerInfoName, 2), UU.addUniform(oU.samplerMatrixName, 16)
+             })), super.buildUniformLayout()
+           }
+           bindPropertiesForSubMesh(UU, oU, yU, qU) {
+             if (0 === this.geometryThickness) UU.updateFloat("vGeometryThickness", 0);
+             else {
+               qU.getRenderingMesh().getWorldMatrix().decompose(tU.l.cp[0]);
+               const oU = Math.max(Math.abs(tU.l.cp[0].x), Math.abs(tU.l.cp[0].y), Math.abs(tU.l.cp[0].z));
+               UU.updateFloat("vGeometryThickness", this.geometryThickness * oU)
```

#### 58. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4212-L4215` → after: `L5110-L5158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5110-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5110-L5158) · [Before (L4212-L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4212-L4215)

```diff
-         }
-         default:
-           return {
-             text: rr("buildAFactory2Game:waterThisUser"), bad: !1
+           bindForSubMesh(oU, yU, qU) {
+             const RU = this.iW(),
+               DU = qU.materialDefines;
+             if (!DU) return;
+             const VU = qU.effect;
+             if (!VU) return;
+             this._activeEffect = VU, yU.getMeshUniformBuffer().bindToEffect(VU, "Mesh"), yU.transferToEffect(oU);
+             const kU = RU.Ep();
+             this._uniformBuffer.bindToEffect(VU, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, RU, yU, oU, this.isFrozen), Po.b.Bind(kU.currentRenderPassId, this._activeEffect, yU, oU, this);
+             const MU = RU.activeCamera;
+             MU ? this._uniformBuffer.updateFloat4("cameraInfo", MU.minZ, MU.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
+             const ZU = this.textureRepetitionHexTilingParams;
+             this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", ZU[0], ZU[1], ZU[2], ZU[3]), this._eventInfo.subMesh = qU, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), DU.OBJECTSPACE_NORMALMAP && (oU.toNormalMatrix(this._normalMatrix), this.bind … [truncated]
+             const nU = this._mustRebind(RU, VU, qU, yU.visibility),
+               TU = kU._features.needToAlwaysBindUniformBuffers;
+             (0, iU.f)(yU, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, To.b)(this._activeEffect, this._vertexPullingMetadata);
+ ... (33 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4217-L4545` → after: `L5160-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5160-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5160-L5166) · [Before (L4217-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4217-L4545)

```diff
-       }
-     }
- 
-     function bb(rr, Lr) {
-       const tr = Lr.baf2WaterMakers.some((rr => !0 === rr[5]));
-       if (!0 === Lr.baf2WaterCryo) {
-         const pr = Lr.baf2WaterUsedPerS - Lr.baf2WaterMadePerS,
-           sr = tr || pr <= VC ? 0 : (0, zr.H)(pr);
-         return 0 === sr ? null : sr > 1 ? rr("buildAFactory2Game:cryoNextMixers", {
-           mixers: String(sr)
-         }) : rr("buildAFactory2Game:cryoNextOne")
-       }
-       const pr = tr ? null : function(rr, Lr) {
-         const tr = Lr - rr;
-         return tr <= VC ? null : Math.ceil(tr / QC)
-       }(Lr.baf2WaterMadePerS, Lr.baf2WaterUsedPerS);
- ... (313 more removed lines; see GitHub link above)
+           getAnimatables() {
+             const UU = super.getAnimatables();
+             for (const oU in this._samplersList) {
+               const yU = this._samplersList[oU];
+               yU.value && yU.value.animations && yU.value.animations.length > 0 && UU.push(yU.value)
+             }
+             return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && UU.push(this._radianceTexture), UU
```

#### 60. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4547-L4687` → after: `L5168-L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5168-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5168-L5278) · [Before (L4547-L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4547-L4687)

```diff
-         }, sr)
-       })
-     }
- 
-     function jb(rr, Lr, tr) {
-       let [pr, sr] = tr;
-       const Kr = 1 !== pr ? us(Lr) : null;
-       return {
-         amount: pr,
-         have: sr,
-         item: rr(Kr || (0, tK.e)(Lr))
-       }
-     }
- 
-     function gb(rr) {
-       return Lt(rr) ? "buildAFactory2Game:machineBarMining" : tt(rr) ? "buildAFactory2Game:machineBarCutting" : void 0 !== rr.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
- ... (125 more removed lines; see GitHub link above)
+           getActiveTextures() {
+             const UU = super.getActiveTextures();
+             for (const oU in this._samplersList) {
+               const yU = this._samplersList[oU];
+               yU.value && UU.push(yU.value)
+             }
+             return this._radianceTexture && UU.push(this._radianceTexture), UU
+           }
+           hasTexture(UU) {
+             if (super.hasTexture(UU)) return !0;
+             for (const oU in this._samplersList) {
+               if (this._samplersList[oU].value === UU) return !0
+             }
+             return this._radianceTexture === UU
+           }
+           setPrePassRenderer() {
+ ... (95 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4689-L4987` → after: `L5280-L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5280-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5280-L5498) · [Before (L4689-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4689-L4987)

```diff
-               })
-             })]
-           }), hr && null !== Qr && (0, jK.jsxs)("div", {
-             className: "Baf2FuelLine SmallTextLight",
-             children: [(0, jK.jsx)(Es.d, {
-               name: "arrows-rotate"
-             }), fr(tt(Fr) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
-               amount: String(Qr)
-             })]
-           }), (Ir || Mr) && (0, jK.jsxs)("div", {
-             className: "Baf2FuelLine SmallTextLight",
-             children: [(0, jK.jsx)(Es.d, {
-               name: "fire"
-             }), fr(Ir ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
-           }), Hr.couplable && (0, jK.jsx)(hC, {
-             kind: xr,
- ... (283 more removed lines; see GitHub link above)
+                 const UU = this._getRadianceTexture(),
+                   oU = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || ZU.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
+                 if ((0, iU.V)(MU, UU, qU, this.realTimeFiltering, this.realTimeFilteringQuality, !oU), this._baseMetalnessTexture && (qU.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), qU.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, qU.SPE … [truncated]
+                   qU.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && WU.d.RefractionTextureEnabled, qU.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, qU.REFRACTED_LIGHTS = !0;
+                   const UU = this._getRadianceTexture();
+                   UU ? (qU.REFRACTED_ENVIRONMENT = WU.d.RefractionTextureEnabled, qU.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.iW().useRightHandedSystem ? !UU.invertZ : UU.invertZ, qU.REFRACTED_ENVIRONMENT_LOCAL_CUBE = UU.isCube && UU.boundingBoxSize) : qU.REFRACTED_ENVIRONMENT = !1
+                 } else qU.REFRACTED_BACKGROUND = !1, qU.REFRACTED_LIGHTS = !1, qU.REFRACTED_ENVIRONMENT = !1;
+                 this._shouldUseAlphaFromBaseColorTexture() ? qU.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : qU.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
+               }
+               this._lightFalloff === DU.d.LIGHTFALLOFF_STANDARD ? (qU.USEPHYSICALLIGHTFALLOFF = !1, qU.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === DU.d.LIGHTFALLOFF_GLTF ? (qU.USEPHYSICALLIGHTFALLOFF = !1, qU.USEGLTFLIGHTFALLOFF = !0) : (qU.USEPHYSICALLIGHTFALLOFF = !0, qU … [truncated]
+             }(qU._areTexturesDirty || qU._areMiscDirty) && (qU.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, qU.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, qU.ALPHABLEND = this.needAlphaBlendingForMesh(oU)), qU._areTexturesDirty && … [truncated]
+             if (qU.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, qU.TRANSMISSION_SLAB = this.transmissionWeight > 0, qU.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, qU.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !qU.PREPASS && ( … [truncated]
+               let UU = !1;
+               if (!this.sssIrradianceTexture && MU.geometryBufferRenderer) {
+                 const oU = MU.geometryBufferRenderer.getTextureIndex(Io.IRRADIANCE_TEXTURE_TYPE);
+                 this.sssIrradianceTexture = MU.geometryBufferRenderer.getGBuffer().textures[oU], UU = !0
+ ... (203 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4989-L5034` → after: `L5500-L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5500-L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5500-L5511) · [Before (L4989-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L4989-L5034)

```diff
-               Cr[Kr] = ib * (1 + nb * Math.min(Lr, Db)), Rr += Cr[Kr]
-             } else if (2 === qr) kr++;
-             else if (3 === qr) {
-               Sr++;
-               Mb.some((Lr => {
-                 let [tr, sr, Kr] = Lr;
-                 return 1 === yr(pr + tr, er + sr, rr + Kr)
-               })) && (Nr += Tb)
-             }
-           }
-       const qr = mb(tr + 2, pr + 2, sr + 2),
-         Br = Math.min(Rr, Nr, qr),
-         ar = br > 0 ? Rr * Wb / br : 0;
-       return {
-         rods: br,
-         graphite: kr,
- ... (30 more removed lines; see GitHub link above)
+             },
+             metadata: oU
+           }, nD, TD), (0, OU.g)(UU, null, Xy, {
+             kind: "accessor",
+             name: "specularRoughnessAnisotropyTexture",
+             static: !1,
+             private: !1,
+             access: {
+               has: UU => "specularRoughnessAnisotropyTexture" in UU,
+               get: UU => UU.specularRoughnessAnisotropyTexture,
+               set: (UU, oU) => {
+                 UU.specularRoughnessAnisotropyTexture = oU
```

#### 63. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5036-L5273` → after: `L5513-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5513-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L5513-L6688) · [Before (L5036-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5036-L5273)

```diff
-               Kr[kr] = zb + Math.min(Lr, Db)
-             } else if (3 === Sr) {
-               const Lr = Mb.some((Lr => {
-                 let [tr, sr, Kr] = Lr;
-                 return 1 === Cr(pr + tr, br + sr, rr + Kr)
-               }));
-               Kr[kr] = Lr ? Ub : rk
-             } else 2 === Sr && (Kr[kr] = Lk)
-           }
-       return Kr
-     }
- 
-     function pk(rr) {
-       return rr.fuelHeat <= rr.cooling && rr.fuelHeat <= rr.size ? "fuel" : rr.cooling <= rr.size ? "cooling" : "size"
-     }
-     const sk = Ab;
- ... (222 more removed lines; see GitHub link above)
+             },
+             metadata: oU
+           }, hD, PD), (0, OU.g)(UU, null, Ey, {
+             kind: "accessor",
+             name: "specularIor",
+             static: !1,
+             private: !1,
+             access: {
+               has: UU => "specularIor" in UU,
+               get: UU => UU.specularIor,
+               set: (UU, oU) => {
+                 UU.specularIor = oU
+               }
+             },
+             metadata: oU
+           }, pD, mD), (0, OU.g)(UU, null, Wy, {
+ ... (1160 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5303-L5311` → after: `L6694-L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6694-L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6694-L6769) · [Before (L5303-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5303-L5311)

```diff
- 
-     function Tk(rr, Lr, tr) {
-       if (qp(Lr) >= 0) {
-         const Lr = function(rr, Lr) {
-           return rr.find((rr => {
-             let {
-               focus: tr
-             } = rr;
-             return tr[0] === Lr[0] && tr[2] === Lr[2] && (Lr[1] === tr[1] || Lr[1] === tr[1] - 1)
+     var Ry = yU(43693);
+     let Dy = (() => {
+       var UU;
+       let oU, qU, RU, VU, kU, MU = QU.f,
+         ZU = [],
+         nU = [],
+         TU = [],
+         hU = [],
+         PU = [],
+         pU = [],
+         CU = [],
+         wU = [],
+         KU = [];
+       return UU = class extends MU {
+         get shaderLanguage() {
+           return this._shaderLanguage
+ ... (60 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5360-L5369` → after: `L6772-L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6772-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6772-L6790) · [Before (L5360-L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5360-L5369)

```diff
-       }
-       var pr;
-       if (!Bp(Lr)) return null;
-       const sr = function(rr, Lr) {
-         for (const tr of rr) {
-           const rr = vp(tr.focus, [Lr[0], Lr[1], Lr[2]]);
-           if (rr && rr.gb === bp.LASER_D && tr.lasers[rr.dir]) return {
-             entry: tr,
-             dir: rr.dir
-           }
+         isReady() {
+           const UU = this._fullEngine;
+           if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
+           if (!this._fragment) return !1;
+           if (this._fallbackTextureUsed) return !0;
+           if (!this._texture) return !1;
+           const oU = this._getDefines();
+           if (this._drawWrapper.effect && oU === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
+           const qU = {
+             vertex: "procedural",
+             fragmentElement: this._fragment.fragmentElement,
+             fragmentSource: this._fragment.fragmentSource,
+             fragment: "string" === typeof this._fragment ? this._fragment : void 0
+           };
+           return this._cachedDefines !== oU && (this._cachedDefines = oU, this._drawWrapper.effect = UU.createEffect(qU, [gU.n.PositionKind], this._uniforms, this._samplers, oU, void 0, void 0, (() => {
+             this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
+ ... (3 more added lines; see GitHub link above)
```
