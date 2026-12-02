# Changed — Bundle Modifications Report (Part 003 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `3 / 83` (**248** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/102.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/102.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860)

#### 2. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L4-L116` → after: `L4-L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L4-L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/102.js#L4-L7343) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/102.js#L4-L116)

```diff
-   6158: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => TV
-     });
-     const tV = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       pV = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       fV = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       IV = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       SV = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       gV = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var jV = PV(6167),
-       ZV = PV(6174);
-     const cV = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       bV = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function kV(VV) {
- ... (97 more removed lines; see GitHub link above)
+     6332: (UU, oU, yU) => {
+       yU.d(oU, {
+         d: () => CU,
+         g: () => wU
+       });
+       var qU = yU(1350),
+         RU = yU.n(qU),
+         DU = yU(68),
+         VU = yU(1440),
+         kU = yU(6335),
+         MU = yU(2306),
+         ZU = yU(3761),
+         nU = yU(6340),
+         TU = yU(1548);
+       const hU = new WeakMap;
+       let PU = 0;
+ ... (7324 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/103.js#L4-L1724) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/103.js#L4-L5)

```diff
-   6167: VV => {
-     VV.exports = '# Block Names (1539 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   6235: UU => {
+     function oU(UU) {
+       return UU instanceof Map ? UU.clear = UU.delete = UU.set = function() {
+         throw new Error("map is read-only")
+       } : UU instanceof Set && (UU.add = UU.clear = UU.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(UU), Object.getOwnPropertyNames(UU).forEach((yU => {
+         const qU = UU[yU],
+           RU = typeof qU;
+         "object" !== RU && "function" !== RU || Object.isFrozen(qU) || oU(qU)
+       })), UU
+     }
+     class yU {
+       constructor(UU) {
+         void 0 === UU.data && (UU.data = {}), this.data = UU.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L5` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L112) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L5)

```diff
-   6174: VV => {
-     VV.exports = "# Item Names (1539 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   6242: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => mU
+     });
+     const qU = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       RU = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       DU = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       VU = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       kU = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       MU = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var ZU = yU(6245),
+       nU = yU(6247);
+     const TU = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       hU = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function PU(UU) {
+ ... (93 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 729];
+ export const ids = [105];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4-L8621` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/105.js#L4-L5) · [Before (L4-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/105.js#L4-L8621)

```diff
-   55279: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       ServerBotStatusRequest: () => fV,
-       postToGameServer: () => pV
-     });
-     var tV = PV(32);
-     async function pV(VV, XV, tV) {
-       const [{
-         clientSideServerUrls: pV
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: fV
-       }, {
-         gameBridge: IV
-       }] = await Promise.all([Promise.resolve().then((() => PV(1351))), Promise.resolve().then((() => PV(1272))), Promise.resolve().then((() => PV(2298)))]), SV = IV.latest("connectedGame").websocketUrl;
-       if (!SV) throw new Error("AI Helper: not connected to a game server");
-       const gV = `${pV.getHttpUrlFromWebSocketUrl(SV)}${VV}`;
- ... (8602 more removed lines; see GitHub link above)
+   6245: UU => {
+     UU.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4-L32742` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/106.js#L4-L9) · [Before (L4-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/106.js#L4-L32742)

```diff
-     7978: (VV, XV, PV) => {
-       PV.d(XV, {
-         d: () => eV
-       });
-       var tV = PV(70),
-         pV = PV(1736),
-         fV = PV(1786),
-         IV = PV(2609),
-         SV = PV(1270),
-         gV = PV(1593),
-         jV = PV(1646),
-         ZV = PV(1596),
-         cV = PV(1250),
-         bV = PV.n(cV),
-         kV = PV(7972),
-         LV = PV(1452);
- ... (32723 more removed lines; see GitHub link above)
+   6247: UU => {
+     UU.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const UU in modules) Object.freeze(modules[UU]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107];
+ export const ids = [107, 743];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L4)

```diff
-   6187: (VV, XV, PV) => {
+   55934: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L8-L2792` → after: `L72-L11563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L72-L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L72-L11563) · [Before (L8-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L8-L2792)

```diff
-     const tV = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (2769 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         title: oU,
+         children: yU,
+         isCalm: RU = !1,
+         isElsewhere: kU = !1,
+         defaultOpen: MU = !1,
+         isOpen: ZU,
+         onToggle: nU,
+         className: TU
+       } = UU;
+ ... (11476 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2794` → after: `L11565-L11570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R11565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L11565-L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L11565-L11570) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2794)

```diff
- export type HealthbarColourGradient = Readonly<{ healthFraction: number; colour: string }>
+ function WZ(UU) {
+   return [...new Set(UU.flatMap((UU => {
+     const oU = /^\s/.test(UU) ? void 0 : uZ(UU);
+     return oU ? [oU] : []
+   })))]
+ }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2796` → after: `L11572-L11853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R11572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L11572-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L11572-L11853) · [Before (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2796)

```diff
- export type NameTagBorderStyle = (_TypeOf["nameTagBorderStyles"])[number]
+ function cZ(UU) {
+   var oU;
+   return UU.length <= 1 ? null !== (oU = UU[0]) && void 0 !== oU ? oU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
+ }
+ 
+ function iZ(UU) {
+   return UU.replace(/_/g, " ").replace(/([a-z\d])([A-Z])/g, "$1 $2").trim().toLowerCase()
+ }
+ 
+ function fZ(UU) {
+   return UU.charAt(0).toUpperCase() + UU.slice(1)
+ }
+ const Un = new Set("api const let var function return if else for of in new true false null undefined this typeof while break continue playerId attacker killed damaged command ms Math Date JSON String Number Object Array console length push".split(" "));
+ 
+ function yn(UU) {
+   return [...new Set(UU.flatMap((UU => {
+ ... (266 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2798` → after: `L11855-L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L11855-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L11855-L11857) · [Before (L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2798)

```diff
- export type NameTagBorderTarget = (_TypeOf["nameTagBorderTargets"])[number]
+ function hn(UU) {
+   return UU.replace(/^(?:xml|html|text|plaintext)[ \t]*\n+(?=```|<tool_call\b)/gm, "")
+ }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2800-L2814` → after: `L11859-L11951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R11859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L11859-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L11859-L11951) · [Before (L2800-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2800-L2814)

```diff
- export type MultilineTextBox = {
- 	content: (CustomTextStyling[number] | RankInfo)[]
- 	backgroundColor?: string
- 	animateIn?: boolean
- 	/** Overrides canSeeNametagsThroughWalls for this text: true draws it over blocks and entities, false lets them hide it. */
- 	visibleThroughWalls?: boolean
- }
- 
- export type TempParticleSystemOpts = ParticleSystemOpts & {
- 	dir1: number[]
- 	dir2: number[]
- 	pos1: number[]
- 	pos2: number[]
- 	manualEmitCount: number
- 	hideDist: number
+ function Pn(UU) {
+   let {
+     path: oU,
+     field: yU,
+     onWrite: RU,
+     isChanged: DU
+   } = UU;
+   const [kU, MU] = (0, qU.useState)(null), [ZU, nU] = (0, qU.useState)(null), TU = GZ(yU), [hU, PU] = (0, qU.useState)(!1), pU = (0, qU.useRef)(null), mU = async UU => {
+     if (RU && !hU) {
+       MU(null), PU(!0);
+       try {
+         const VU = await RU(oU, yU, UU);
+         var qU, DU;
+         if (nU(VU ? null : "Your code changed here. Look at it again."), VU) null === (qU = pU.current) || void 0 === qU || null === (DU = qU.scrollIntoView) || void 0 === DU || DU.call(qU, {
+           block: "nearest"
+         })
+ ... (77 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2817-L2820` → after: `L11954-L12019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R11954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L11954-L12019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L11954-L12019) · [Before (L2817-L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2817-L2820)

```diff
- export type ParticlePresetOpts = {
- 	presetId: ParticlePresetId
- 	pos1: number[]
- 	pos2: number[]
+ function pn(UU) {
+   let {
+     files: oU,
+     onWrite: yU,
+     onTryIt: qU,
+     onUndo: RU,
+     before: DU
+   } = UU;
+   const kU = Object.entries(oU).flatMap((UU => {
+     let [oU, yU] = UU;
+     const qU = aZ(yU);
+     return qU.length > 0 ? [{
+       path: oU,
+       fields: qU
+     }] : []
+   }));
+ ... (50 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2823-L2846` → after: `L12023-L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12023-L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12023-L12028) · [Before (L2823-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2823-L2846)

```diff
- export type ParticleSystemOpts = {
- 	texture: string
- 	minLifeTime: number
- 	maxLifeTime: number
- 	minEmitPower: number
- 	maxEmitPower: number
- 	minSize: number
- 	maxSize: number
- 	gravity: number[]
- 	velocityGradients: VelocityGradient[]
- 	colorGradients: TimeColorGradient[] | RandomColorGradient[]
- 	blendMode: ParticleSystemBlendMode
- }
- 
- export type VelocityGradient = {
- 	timeFraction: number
- ... (8 more removed lines; see GitHub link above)
+ function Cn() {
+   try {
+     return "false" !== localStorage.getItem(mn)
+   } catch {
+     return !0
+   }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2849-L2850` → after: `L12031-L12032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12031-L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12031-L12032) · [Before (L2849-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2849-L2850)

```diff
- export type RandomColorGradient = {
- 	color: [number, number, number]
+ function wn(UU) {
+   return UU ? "direct" : "offer"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2853` → after: `L12049-L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12049-L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12049-L12054) · [Before (L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2853)

```diff
- export type ParticlePresetId = keyof _TypeOf["particlePresets"]
+ function en(UU) {
+   return UU.map((UU => {
+     var oU;
+     return null !== (oU = (0, aU.e)(Fn, UU)) && void 0 !== oU ? oU : UU.replaceAll("_", " ")
+   })).join(", ")
+ }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2855-L2859` → after: `L12056-L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12056-L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12056-L12066) · [Before (L2855-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2855-L2859)

```diff
- export type AnimationSchema = Readonly<{
- 	animationDurationMs: number
- 	loop?: LoopModeSchema
- 	nodeAnimations?: NodeSkeletonAnimationSchema
- }>
+ function sn(UU, oU) {
+   const yU = en(oU);
+   switch (UU) {
+     case "unsafeContext":
+       return `Something in your code was flagged for: ${yU}, so it wasn't sent.`;
+     case "personalInfo":
+       return `I can't help with that because it was flagged for: ${yU}. Ask again without names, addresses or schools.`;
+     case "unsafe":
+       return `I can't help with that because it was flagged for: ${yU}.`
+   }
+ }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2861-L2865` → after: `L12068-L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12068-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12068-L12081) · [Before (L2861-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2861-L2865)

```diff
- export type BlockbenchAnimationSchema = Readonly<{
- 	animation_length: number // The duration of the animation in seconds.
- 	loop?: BlockbenchLoopModeSchema
- 	bones?: BlockbenchBonesAnimationSchema
- }>
+ function rn(UU) {
+   const oU = [];
+   return Gn(UU, 0, !1, oU), oU.map((UU => UU.trim())).filter((UU => "" !== UU))
+ }
+ const an = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+ function On(UU, oU) {
+   let yU = oU - 1;
+   for (; yU >= 0 && /\s/.test(UU[yU]);) yU--;
+   if (yU < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(UU[yU])) return !0;
+   let qU = yU;
+   for (; qU > 0 && /[\w$]/.test(UU[qU - 1]);) qU--;
+   return an.has(UU.slice(qU, yU + 1))
+ }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2867` → after: `L12083-L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12083-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12083-L12096) · [Before (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2867)

```diff
- export type LoopModeSchema = boolean | "hold-on-last-frame"
+ function Jn(UU, oU) {
+   let yU = !1;
+   for (let qU = oU + 1; qU < UU.length; qU++) {
+     const oU = UU[qU];
+     if ("\\" === oU) qU++;
+     else {
+       if ("\n" === oU) break;
+       if (yU) yU = "]" !== oU;
+       else if ("[" === oU) yU = !0;
+       else if ("/" === oU) return qU + 1
+     }
+   }
+   return oU + 1
+ }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2869` → after: `L12098-L12127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12098-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12098-L12127) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2869)

```diff
- export type AnimationTimelineSchema = readonly KeyframeSchema[]
+ function Gn(UU, oU, yU, qU) {
+   let RU = oU,
+     DU = 0;
+   for (; RU < UU.length;) {
+     const oU = UU[RU],
+       VU = UU[RU + 1];
+     if ("/" === oU && "/" === VU) {
+       const oU = UU.indexOf("\n", RU);
+       qU.push(UU.slice(RU + 2, -1 === oU ? UU.length : oU)), RU = -1 === oU ? UU.length : oU
+     } else if ("/" === oU && "*" === VU) {
+       const oU = UU.indexOf("*/", RU + 2);
+       qU.push(UU.slice(RU + 2, -1 === oU ? UU.length : oU)), RU = -1 === oU ? UU.length : oU + 2
+     } else if ("/" === oU && On(UU, RU)) RU = Jn(UU, RU);
+     else if ('"' === oU || "'" === oU || "`" === oU) {
+       const yU = qU.length;
+       qU.push("");
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2871-L2876` → after: `L12129-L12171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12129-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12129-L12171) · [Before (L2871-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2871-L2876)

```diff
- export type KeyframeSchema = Readonly<{
- 	timeFraction: number
- 	rotation?: LerpPointSchema // Rotations are assumed to be in radians.
- 	position?: LerpPointSchema // Position offsets in mesh-local units; (0, 0, 0) means the node's rest pose.
- 	scale?: LerpPointSchema // Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is.
- }>
+ function Yn(UU, oU) {
+   const yU = new Map;
+   for (const RU of rn(UU)) {
+     var qU;
+     yU.set(RU, (null !== (qU = yU.get(RU)) && void 0 !== qU ? qU : 0) + 1)
+   }
+   return rn(oU).filter((UU => {
+     var oU;
+     const qU = null !== (oU = yU.get(UU)) && void 0 !== oU ? oU : 0;
+     return yU.set(UU, qU - 1), qU <= 0
+   }))
+ }
+ async function Qn(UU, oU, yU) {
+   try {
+     return await (0, iR.postToGameServer)(UU, oU, yU)
+   } catch (qU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2878-L2888` → after: `L12173-L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12173-L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12173-L12351) · [Before (L2878-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2878-L2888)

```diff
- export type LerpPointSchema =
- 	| Point
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			point: Point
- 	  }>
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			pre: Point // When lerping towards a point, we lerp towards its pre.
- 			post: Point // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function xn(UU, oU) {
+   var yU;
+   const qU = oU && null !== (yU = UU[oU]) && void 0 !== yU ? yU : [],
+     RU = qU.length >= 2 ? qU : Object.values(UU).flat();
+   return RU.length < 2 ? "Usually under a minute." : `Usually ${function(UU){const oU=Math.max(5,5*Math.round(UU/5e3));if(oU<60)return`about ${oU} seconds`;const yU=10*Math.round(UU/1e4),qU=Math.floor(yU/60),RU=yU%60,DU=`${qU} ${1===qU?"minute":"minutes"}`;return 0===RU?`about ${ … [truncated]
+ }
+ var Nn = yU(1833),
+   zn = yU(6325);
+ var vn = yU(8036);
+ const tn = "aiHelperChatGptNotice",
+   gn = new OM.d((() => {
+     yZ.k.setItem(tn, !0)
+   }), {
+     title: "aiHelperChatGpt:title",
+     confirmText: "aiHelperChatGpt:open",
+     notice: async () => {
+ ... (163 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2890` → after: `L12353-L12730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12353-L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12353-L12730) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2890)

```diff
- export type Point = Readonly<Vec3>
+ function dn(UU, oU) {
+   return UU.filter((UU => UU.path !== oU)).map((UU => ({
+     path: UU.path,
+     line: Sn(UU.before, UU.after)
+   })))
+ }
+ 
+ function un(UU) {
+   return `Moving to ${UU} code\u2026`
+ }
+ 
+ function Xn(UU) {
+   return UU.fromLine === UU.toLine ? `line ${UU.fromLine}` : `lines ${UU.fromLine}-${UU.toLine}`
+ }
+ 
+ function En(UU) {
+ ... (362 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2892` → after: `L12732-L12740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12732-L12740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12732-L12740) · [Before (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2892)

```diff
- export type LerpModeSchema = "linear" | "catmull-rom-spline"
+ function aT(UU, oU) {
+   var yU;
+   const qU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== oU.path && (0, CU.e)(oU.path)),
+     RU = !0 === (null === (yU = oU.path) || void 0 === yU ? void 0 : yU.endsWith(".ts")),
+     DU = oU => [...UU.codeWarnings(oU, qU), ...mT(oU, qU, RU), ...wT(oU), ...rT(oU)],
+     VU = new Set(DU(oU.before).map(CT));
+   return DU(oU.after).filter((UU => !VU.has(CT(UU))))
+ }
+ const OT = "Looking up";
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2894` → after: `L12742-L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12742-L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L12742-L13038) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2894)

```diff
- export type BlockbenchLoopModeSchema = boolean | "hold_on_last_frame"
+ function JT(UU) {
+   return {
+     ...UU,
+     call: void 0
+   }
+ }
+ const GT = 15e3,
+   YT = new Map;
+ const QT = function(UU) {
+     let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "bloxd_worldCodeAi";
+     if ("undefined" === typeof indexedDB) return UU;
+     let yU = "unknown",
+       qU = null;
+     const RU = () => (qU ??= new Promise(((UU, yU) => {
+         const RU = indexedDB.open(oU, 1);
+         RU.onupgradeneeded = () => {
+ ... (281 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2896` → after: `L13040-L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13040-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13040-L13048) · [Before (L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2896)

```diff
- export type BlockbenchAnimationTimelineSchema<P = Point> = P | Readonly<Record<TimestampString, BlockbenchAnimationFrameSchema<P>>>
+ function jT(UU) {
+   let {
+     useFree: oU,
+     retryOf: yU,
+     isAutoFix: qU,
+     lookupOf: RU
+   } = UU;
+   return !0 !== oU && (void 0 !== yU || !0 !== qU && void 0 === RU)
+ }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2898` → after: `L13050-L13052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13050-L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13050-L13052) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2898)

```diff
- export type TimestampString = string
+ function ST(UU, oU, yU) {
+   return `They asked: "${UU}"\nYour last answer wrote this for ${oU}, but you hadn't seen that file, so it didn't go in. ${oU} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${yU.replace(/ … [truncated]
+ }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2900-L2906` → after: `L13054-L13056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13054-L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13054-L13056) · [Before (L2900-L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2900-L2906)

```diff
- export type BlockbenchAnimationFrameSchema<P = Point> =
- 	| P
- 	| Readonly<{
- 			lerp_mode?: BlockbenchLerpModeSchema
- 			pre?: P // When lerping towards a point, we lerp towards its pre.
- 			post: P // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function dT() {
+   return "The world's blocks can't be seen from here."
+ }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2908` → after: `L13058-L13062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13058-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13058-L13062) · [Before (L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2908)

```diff
- export type BlockbenchLerpModeSchema = "linear" | "catmullrom"
+ function uT() {
+   return "The world can't be seen from here."
+ }
+ const XT = "Try the missing change again",
+   ET = 1e4;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2910` → after: `L13064-L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13064-L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13064-L13085) · [Before (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2910)

```diff
- export type NodeSkeletonAnimationSchema = Readonly<Record<NodeName, NodeAnimationSchema>>
+ function WT(UU) {
+   return UU ? "Apply this change first, then press Switch to World Code." : "Apply this change first, then ask me again to go to World Code."
+ }
+ const cT = 1500;
+ 
+ function iT(UU, oU) {
+   var yU;
+   return Object.entries(null !== (yU = UU.leftFiles) && void 0 !== yU ? yU : {}).every((UU => {
+     var yU;
+     let [qU, RU] = UU;
+     return (null !== (yU = oU[qU]) && void 0 !== yU ? yU : "") === RU
+   }))
+ }
+ const fT = "Check your code: go through my request part by part and play it in your head as each player, from the start: what do they see and when, and what happens the first time, the last time, and with things that shouldn't count? Only something that stops my request working i … [truncated]
+ 
+ function Uh(UU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2912` → after: `L13087-L13380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13087-L13380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13087-L13380) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2912)

```diff
- export type NodeName = string
+ function oh(UU) {
+   var oU, yU, RU, MU, ZU, nU, TU;
+   let {
+     entry: hU,
+     isOutOfDate: PU = !1,
+     canEdit: pU,
+     onApply: mU,
+     onUndo: CU,
+     onTryIt: wU,
+     isLatest: KU,
+     canUndo: FU,
+     onFixWarnings: eU,
+     onCheck: lU,
+     busy: sU,
+     checkPicked: rU,
+     onPickedChange: aU,
+ ... (278 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2914-L2916` → after: `L13382-L13396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13382-L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13382-L13396) · [Before (L2914-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2914-L2916)

```diff
- export type NodeAnimationSchema = Readonly<{
- 	timeline: AnimationTimelineSchema
- }>
+ function yh(UU) {
+   let {
+     target: oU,
+     isOpen: yU
+   } = UU;
+   return (0, VU.jsxs)("div", {
+     className: DU()("WorldCodeAiTargetLabel", yU && "WorldCodeAiTargetLabel-open"),
+     children: [(0, VU.jsx)("span", {
+       children: oU.label
+     }), yU && (0, VU.jsx)("span", {
+       className: "WorldCodeAiTargetLabelNote",
+       children: "Open now"
+     })]
+   })
+ }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2918` → after: `L13398-L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13398-L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13398-L13444) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2918)

```diff
- export type BlockbenchBonesAnimationSchema = Readonly<Record<NodeName, BlockbenchBoneAnimationSchema>>
+ function qh(UU) {
+   let {
+     code: oU,
+     onSwitch: yU,
+     defaultOpen: RU,
+     isElsewhere: DU
+   } = UU;
+   const [MU, ZU] = (0, qU.useState)(!1), nU = (0, qU.useMemo)((() => ({
+     path: "World Code",
+     before: "",
+     after: oU
+   })), [oU]);
+   return (0, VU.jsxs)("div", {
+     className: "WorldCodeAiToolCard WorldCodeAiWorldCodePart",
+     children: [(0, VU.jsx)(kU, {
+       className: "WorldCodeAiChangeLog",
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2920-L2926` → after: `L13446-L13485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13446-L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13446-L13485) · [Before (L2920-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2920-L2926)

```diff
- export type BlockbenchBoneAnimationSchema = Readonly<{
- 	rotation?: BlockbenchAnimationTimelineSchema // Blockbench rotations are in degrees.
- 	position?: BlockbenchAnimationTimelineSchema // Blockbench position offsets in mesh-local units; rest pose is (0, 0, 0).
- 	// Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is. A number scales every axis
- 	// alike, as Blockbench writes a uniform scale.
- 	scale?: BlockbenchAnimationTimelineSchema<Point | number>
- }>
+ function Rh(UU) {
+   var oU;
+   let {
+     failed: yU,
+     nothingChanged: qU,
+     onRetry: RU,
+     defaultOpen: DU,
+     isElsewhere: MU
+   } = UU;
+   const ZU = null === (oU = yU.find((UU => null !== UU.closest))) || void 0 === oU ? void 0 : oU.closest;
+   return (0, VU.jsxs)("div", {
+     className: "WorldCodeAiFailedEdits",
+     children: [(0, VU.jsxs)(kU, {
+       title: qU ? "That change didn't work, so your code is the same." : 1 === yU.length ? "One part didn't work, so it's left out." : `${yU.length} parts didn't work, so they're left out.`,
+       defaultOpen: DU,
+       isElsewhere: MU,
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2928` → after: `L13487-L13510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13487-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13487-L13510) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2928)

```diff
- export type MobId = LifeformId
+ function Dh(UU) {
+   let {
+     lookups: oU,
+     words: yU,
+     defaultOpen: qU,
+     isElsewhere: RU
+   } = UU;
+   return (0, VU.jsxs)(kU, {
+     title: OT,
+     isCalm: !0,
+     isElsewhere: RU,
+     defaultOpen: qU,
+     children: [yU && (0, VU.jsx)("p", {
+       children: yU
+     }), (0, VU.jsx)("p", {
+       children: "It looks at:"
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2930` → after: `L13512-L13541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13512-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13512-L13541) · [Before (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2930)

```diff
- export type MobDbId = string
+ function Vh(UU) {
+   return UU.keyNotice ? function(UU) {
+     let {
+       notice: oU,
+       model: yU,
+       company: qU
+     } = UU;
+     switch (oU) {
+       case "badKey":
+         return `Not answered: ${qU} didn't accept your key.`;
+       case "noModel":
+         return `Not answered: ${qU} couldn't find ${yU}.`;
+       case "noCredit":
+         return `Not answered: ${qU} stopped your key for now.`;
+       case "busy":
+         return `Not answered: too many requests to ${yU}.`;
+ ... (14 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2932` → after: `L13543-L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13543-L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13543-L13545) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2932)

```diff
- export type BlockName = string
+ function Mh(UU) {
+   return `Add this to my World Code:\n\`\`\`js\n${UU.join("\n").replace(/\s*$/,"\n")}\`\`\``
+ }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2934` → after: `L13547-L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13547-L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13547-L13550) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2934)

```diff
- export type BlockId = number
+ function Zh(UU) {
+   const oU = Math.ceil(UU / 1e3);
+   return `${Math.floor(oU/60)}:${String(oU%60).padStart(2,"0")}`
+ }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2936-L2939` → after: `L13552-L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13552-L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13552-L13553) · [Before (L2936-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2936-L2939)

```diff
- export type WorldBlockChangedInfo = {
- 	cause: WorldBlockChangedCause | null
- 	/** Cause FluidFlow: the cell the fluid flows in from, so a claim can let its own water flow within it */
- 	flowFrom?: readonly [number, number, number]
+ function nh(UU) {
+   return UU.playingThrough && "writing" !== UU.phase && "screening" !== UU.phase ? "Playing your code through as each player\u2026" : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2942` → after: `L13556-L13558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13556-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13556-L13558) · [Before (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2942)

```diff
- export type WorldBlockChangedCause = "Paintball" | "FloorCreator" | "Sapling" | "StemFruit" | "MeltingIce" | "Explosion" | "AutoShape" | "FluidFlow"
+ function Th(UU, oU, yU) {
+   return UU.keyModel ? `${UU.keyModel} is answering with your key.` : UU.isSuperBot ? `${NV} is answering from your usage.` : oU - UU.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : xn(yU, UU.model)
+ }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2944-L2946` → after: `L13560-L13572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13560-L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13560-L13572) · [Before (L2944-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2944-L2946)

```diff
- export type GameChunk = {
- 	blockData: any
- 	extraInfo: PersistedExtraInfo
+ function hh(UU) {
+   let {
+     busy: oU
+   } = UU;
+   const yU = "screening" === (qU = oU.phase) ? 2 : "writing" === qU ? 1 : 0;
+   var qU, RU;
+   return (0, VU.jsx)("ol", {
+     className: "WorldCodeAiSteps",
+     children: (RU = !oU.skipsSafetyCheck, RU ? Kn : Kn.filter((UU => "Safety check" !== UU))).map(((UU, oU) => (0, VU.jsx)("li", {
+       className: DU()(oU < yU && "WorldCodeAiStep-done", oU === yU && "WorldCodeAiStep-current"),
+       children: oU < yU ? `\u2713 ${UU}` : UU
+     }, UU)))
+   })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2948-L4542` → after: `L13574-L16915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L13574-L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/107.js#L13574-L16915) · [Before (L2948-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/107.js#L2948-L4542)

```diff
- 
- export type PersistedExtraInfo = {
- 	specialBlocks: any[]
- 	entities: any[]
- 	// We allow games and plugins to store custom metadata in the chunk,
- 	// but that metadata should be:
- 	// - minimal, to avoid issues where the chunk is too large to store;
- 	// - updated infrequently, to avoid excessive writes to the DB.
- 	customMetadata: any
- }
- 
- export type StairsCorner = (_TypeOf["stairsCorners"])[number]
- 
- export type MobType = (_TypeOf["mobTypes"])[number]
- 
- export type ItemAttributes = {
- ... (1579 more removed lines; see GitHub link above)
+ const Ph = (0, qU.memo)((function(UU) {
+     var oU, RU, MU, pU, eU, sU, rU, aU, OU, JU, GU, YU;
+     let {
+       files: QU,
+       activePath: AU,
+       canEdit: HU,
+       errors: bU,
+       errorCount: xU,
+       applyFiles: NU,
+       submit: zU,
+       testRun: vU,
+       close: tU,
+       goToLine: gU,
+       target: LU,
+       chatKey: IU,
+       historyKey: BU,
+ ... (3326 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (436 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108, 262];
+ export const ids = [108];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L62` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L63) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L62)

```diff
-   39444: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => AV,
-       d: () => RV
-     });
-     var tV = PV(70),
-       pV = PV(2298),
-       fV = PV(39450),
-       IV = PV.n(fV),
-       SV = PV(5858),
-       gV = PV(2271),
-       jV = PV(1728),
-       ZV = PV(112),
-       cV = PV(124),
-       bV = PV(411),
-       kV = PV(1250),
- ... (43 more removed lines; see GitHub link above)
+     7982: (UU, oU, yU) => {
+       yU.d(oU, {
+         b: () => KU
+       });
+       var qU = yU(68),
+         RU = yU(1799),
+         DU = yU(1860),
+         VU = yU(2695),
+         kU = yU(1369),
+         MU = yU(1812),
+         ZU = yU(1695),
+         nU = yU(1721),
+         TU = yU(1350),
+         hU = yU.n(TU),
+         PU = yU(7976),
+         pU = yU(1548);
+ ... (44 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L64-L65` → after: `L65-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L65-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L65-L76) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L64-L65)

```diff
-       keyboardSettled() {
-         this.saved && (this.settled = !0, this.putBack())
+       var CU = yU(1440),
+         wU = yU(1687);
+ 
+       function KU(UU) {
+         wU.NotificationProvider.showCustomPopup({
+           body: () => (0, pU.jsx)(FU, {
+             ...UU
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L67-L70` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L78-L84) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L67-L70)

```diff
-       putBack() {
-         if (!this.saved) return;
-         if (this.touchesDown > 0) return void(this.due = !0);
-         this.due = !1;
+ 
+       function FU(UU) {
+         let {
+           schematicId: oU,
+           canOverride: yU,
+           onApprovalChanged: TU
+         } = UU;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L72-L100` → after: `L86-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L86-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L86-L98) · [Before (L72-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L72-L100)

```diff
-           x: VV,
-           y: XV,
-           viewportTop: PV,
-           viewportLeft: tV
-         } = this.saved, pV = window.visualViewport;
-         if (window.scrollX === VV && window.scrollY === XV && pV.offsetTop === PV && pV.offsetLeft === tV || window.scrollTo(VV, XV), this.settled) {
-           this.saved = null, this.settled = !1;
-           for (const VV of zV) window.removeEventListener(VV, this.countTouches, {
-             capture: !0
-           })
-         }
-       }
-     };
-     aV.c.onRelease((() => {
-       uV.keyboardSettled()
-     }));
- ... (13 more removed lines; see GitHub link above)
+           t: hU
+         } = (0, CU.J)(), {
+           userContext: PU
+         } = (0, kU.c)(), wU = (0, VU.e)(), [KU, FU] = (0, qU.useState)(null), [eU, lU] = (0, qU.useState)(null), [sU, rU] = (0, qU.useState)(!1), aU = (0, qU.useCallback)((() => {
+           lU(null), DU.b.getGameApprovalInfo(PU, oU).then((UU => {
+             wU.current && FU(UU)
+           })).catch((UU => {
+             console.error("Failed to get game approval info", UU), wU.current && lU(hU("studio:approvalLoadFailed"))
+           }))
+         }), [PU, oU, wU, hU]);
+         (0, qU.useEffect)((() => {
+           aU()
+         }), [aU]);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L102-L135` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L100-L106) · [Before (L102-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L102-L135)

```diff
-           var XV;
-           VV.target instanceof Node && null !== (XV = gV.current) && void 0 !== XV && XV.contains(VV.target) || PV(!1)
-         };
-         return document.addEventListener("pointerdown", VV, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", VV, {
-             capture: !0
-           })
-         }
-       }), [XV]), (0, tV.useEffect)((() => {
-         const VV = pV - performance.now();
-         if (!XV || VV <= 0) return;
-         const PV = setTimeout((() => {
-           fV(0)
- ... (18 more removed lines; see GitHub link above)
+           sU || (rU(!0), DU.b.setGameApproval(PU, oU, UU).then((() => {
+             null === TU || void 0 === TU || TU(), wU.current && aU()
+           })).catch((UU => {
+             console.error("Failed to set game approval", UU)
+           })).finally((() => {
+             wU.current && rU(!1)
+           })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L137-L250` → after: `L108-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L108-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L108-L186) · [Before (L137-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L137-L250)

```diff
-         pV();
-         const fV = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(pV);
-         null === fV || void 0 === fV || fV.observe(null !== (VV = tV.closest(".Chat")) && void 0 !== VV ? VV : tV);
-         const IV = (0, BV.m)(pV);
-         return () => {
-           null === fV || void 0 === fV || fV.disconnect(), IV()
-         }
-       }), [XV]);
-       const cV = pV > performance.now();
-       return (0, QV.jsxs)("div", {
-         ref: gV,
-         className: "QuickChat",
-         children: [(0, QV.jsx)("button", {
-           type: "button",
-           className: LV()("QuickChatIconWrapper SmallTextLight", {
-             Open: XV
- ... (98 more removed lines; see GitHub link above)
+         return (0, pU.jsxs)("div", {
+           className: "ApprovalInfoPopupBody",
+           children: [(0, pU.jsx)("h1", {
+             className: "ApprovalInfoPopupTitle",
+             children: hU("studio:approvalTitle")
+           }), !KU && !eU && (0, pU.jsx)("div", {
+             className: "ApprovalInfoPopupLoader",
+             children: (0, pU.jsx)(MU.b, {})
+           }), eU && (0, pU.jsx)("div", {
+             className: "ApprovalInfoPopupError",
+             children: eU
+           }), KU && (0, pU.jsxs)(pU.Fragment, {
+             children: [(0, pU.jsx)(mU, {
+               info: KU
+             }), yU && (0, pU.jsxs)("div", {
+               className: "ApprovalInfoPopupActions",
+ ... (63 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L253` → after: `L189-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L189-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L189-L247) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L253)

```diff
-         UV.current = !1, YV(!1), pX.current.blur()
+         const {
+           t: UU,
+           selectedLanguage: oU
+         } = (0, RU.J)();
+         return {
+           statusText: oU => UU(DU[oU]),
+           rowText: yU => {
+             const DU = (UU, yU) => (0, qU.wb)((0, RU.p)(oU.code, UU), 0, yU),
+               VU = (oU, yU) => null === yU ? oU : UU("studio:approvalWithMinDays", {
+                 value: oU,
+                 days: yU
+               });
+             switch (yU.kind) {
+               case "ownerAccountAge": {
+                 const oU = yU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+                 return {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L257-L258` → after: `L251-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L251-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L251-L264) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L257-L258)

```diff
-         VX.current = VV, xV(VV)
-       }
+         return null === UU.manualOverride && UU.rows.some((UU => "reportHold" === UU.kind && !UU.passed))
+       }
+     },
+     7953: (UU, oU, yU) => {
+       yU.d(oU, {
+         e: () => TU,
+         i: () => VU,
+         j: () => kU
+       });
+       yU(7946);
+       var qU = yU(68),
+         RU = yU(6252),
+         DU = yU(1548);
+       const VU = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L260-L262` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L266-L267) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L260-L262)

```diff
-       function ZX() {
-         const VV = pX.current.value;
-         pX.current.value = "", cX(VV)
+       function kU(UU, oU) {
+         return UU === oU ? UU : `${UU} (${oU})`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L266` → after: `L271-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L271-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L271-L284) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L266)

```diff
-         (0, EV.k)(VV), BV.current = 0, jX(!1)
+         const oU = [];
+         let yU = 0;
+         for (const qU of UU.matchAll(VU)) {
+           qU.index > yU && oU.push(UU.slice(yU, qU.index));
+           const [, RU, VU, MU, ZU, nU, TU] = qU;
+           void 0 !== RU ? oU.push(kU(RU, VU)) : void 0 !== MU || void 0 !== ZU ? oU.push((0, DU.jsx)("strong", {
+             children: null !== MU && void 0 !== MU ? MU : ZU
+           }, qU.index)) : void 0 !== nU ? oU.push((0, DU.jsx)("em", {
+             children: nU
+           }, qU.index)) : oU.push((0, DU.jsx)("code", {
+             children: TU
+           }, qU.index)), yU = qU.index + qU[0].length
+         }
+         return yU < UU.length && oU.push(UU.slice(yU)), oU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L270-L274` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L288-L297) · [Before (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L270-L274)

```diff
-         0 === BV.current && (oV.current = pX.current.value);
-         const PV = (0, EV.j)(BV.current + VV, XV);
-         BV.current = PV.stepsBack, pX.current.value = 0 === PV.stepsBack ? oV.current : PV.text, setTimeout((() => {
-           pX.current && pX.current.setSelectionRange(-1, -1)
-         }), 0)
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const qU = UU.map(((UU, oU) => (0, DU.jsxs)("li", {
+           children: [MU(UU.text), UU.children.length > 0 && ZU(UU.children, !1)]
+         }, oU)));
+         return oU ? (0, DU.jsx)("ol", {
+           start: yU,
+           children: qU
+         }) : (0, DU.jsx)("ul", {
+           children: qU
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L277-L279` → after: `L300-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L300-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L300-L344) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L277-L279)

```diff
-       function kX() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         hV.current && (!VV && VX.current || (hV.current.scrollTop = 1e5))
+       function nU(UU, oU) {
+         switch (UU.kind) {
+           case "heading":
+             return UU.level <= 2 ? (0, DU.jsx)("h3", {
+               children: MU(UU.text)
+             }, oU) : (0, DU.jsx)("h4", {
+               children: MU(UU.text)
+             }, oU);
+           case "paragraph":
+             return (0, DU.jsx)("p", {
+               children: MU(UU.text)
+             }, oU);
+           case "list":
+             return (0, DU.jsx)(qU.Fragment, {
+               children: ZU(UU.items, UU.ordered)
+             }, oU);
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L281-L412` → after: `L346-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L346-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L346-L411) · [Before (L281-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L281-L412)

```diff
-       return (0, SV.b)(!0, kV, "ChatComponent", !0), (0, tV.useEffect)((() => (NV = kV, () => {
-           NV = !1
-         })), [kV]), (0, jV.f)("appManagerUpdated|openEverythingMenuName", (() => {
-           (0, nV.n)() && YV(!1)
-         })), (0, tV.useEffect)((() => {
-           pX.current.addEventListener("blur", (VV => {
-             if (null === pX.current) return;
-             Array.from(document.querySelectorAll(":hover")).some((VV => VV.classList.contains("ChatInputChannel") || VV.classList.contains("ChatMsgSelectWrapper"))) || ((0, ZV.isMobile)() && UV.current && "" !== pX.current.value && IX.current(), YV(!1))
-           }));
-           const VV = VV => {
-             CV.current.contains(VV.target) || (0, sV.l)(VV.target) || YV(!1)
-           };
-           document.addEventListener("touchstart", VV, {
-             capture: !0
-           });
-           const XV = VV => {
- ... (116 more removed lines; see GitHub link above)
+ 
+       function TU(UU) {
+         let {
+           markdown: oU
+         } = UU, yU = 0;
+         return (0, DU.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, RU.w)(oU).map(((UU, oU) => {
+             if ("list" !== UU.kind || !UU.ordered) return yU = 0, nU(UU, oU);
+             const RU = yU + 1;
+             return yU += UU.items.length, (0, DU.jsx)(qU.Fragment, {
+               children: ZU(UU.items, !0, RU)
+             }, oU)
+           }))
+         })
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L414-L421` → after: `L413-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L413-L418) · [Before (L414-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L414-L421)

```diff
-           }), [VV, XV])
-         }(CV, kV && XV), (0, QV.jsx)(QV.Fragment, {
-           children: (0, QV.jsxs)("div", {
-             ref: CV,
-             className: LV()("Chat", {
-               Chatting: kV
-             }),
-             "data-camera-keeper": kV ? "" : void 0,
+           }(yU.review)), [MU, ZU] = (0, qU.useState)(""), [nU, TU] = (0, qU.useState)(null), hU = null !== yU.policyId && null !== yU.at ? RU("creatorModeration:bannerTitle", {
+             date: new Date(yU.at).toLocaleDateString(),
+             policyName: (0, YU.h)(RU, yU.policyId)
+           }) : RU("creatorModeration:bannerTitleLegacy");
+           return (0, QU.jsxs)("div", {
+             className: "ManageWarningBanner StudioTakedownBanner",
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L423-L430` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L420-L424) · [Before (L423-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L423-L430)

```diff
-               ref: hV,
-               className: LV()("ChatMessages", {
-                 HideScrollbar: !AV && !kV,
-                 NoScrolling: !(0, ZV.isMobile)() && HV
-               }),
-               children: (0, QV.jsx)(OV.e, {
-                 messages: zV,
-                 reportedPlayers: vV
+               className: "StudioTakedownBannerTitle",
+               children: hU
+             }), null !== yU.reason && (0, QU.jsx)("div", {
+               children: RU("creatorModeration:moderatorNote", {
+                 reason: yU.reason
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L432-L450` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L426-L437) · [Before (L432-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L432-L450)

```diff
-             }), (XV || PV) && !kV && (0, QV.jsxs)("div", {
-               className: "ChatIcons",
-               children: [(0, QV.jsx)("button", {
-                 type: "button",
-                 className: "ChatIconWrapper SmallTextLight",
-                 "aria-label": VV("general:chat"),
-                 ...(0, KV.f)((() => {
-                   YV(!0), fX.current.style.display = "flex", (0, ZV.isIOS)() && pX.current.focus()
-                 }), "pointerup"),
-                 children: (0, QV.jsx)(wV.e, {
-                   name: "comment-dots",
-                   className: "ChatIcon"
-                 })
-               }), XV && (0, QV.jsx)(qV, {})]
-             }), (0, QV.jsxs)("div", {
-               ref: fX,
- ... (3 more removed lines; see GitHub link above)
+             }), (0, QU.jsx)("div", {
+               children: (0, YU.d)(RU, yU.policyId)
+             }), 1 === yU.recentStrikeCount && (0, QU.jsx)("div", {
+               children: RU("creatorModeration:strikeOne")
+             }), yU.recentStrikeCount > 1 && (0, QU.jsx)("div", {
+               children: RU("creatorModeration:strikeMany", {
+                 count: yU.recentStrikeCount
+               })
+             }), "closed" === VU && (0, QU.jsx)(FU.e, {
+               className: "StudioTakedownBannerAction",
+               onClick: () => {
+                 kU("writing")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L452-L459` → after: `L439-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L439-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L439-L456) · [Before (L452-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L452-L459)

```diff
-               children: [DV && (0, QV.jsx)("button", {
-                 type: "button",
-                 className: "ChatInputChannel",
-                 style: {
-                   backgroundColor: DV.elementBgColor
-                 },
-                 onClick: VV => {
-                   EV.e.selectNextChannel(), pX.current.focus()
+               children: RU("creatorModeration:askForReview")
+             }), ("writing" === VU || "sending" === VU) && (0, QU.jsxs)("div", {
+               className: "StudioTakedownBannerReview",
+               children: [(0, QU.jsx)(GU.d, {
+                 useTextarea: !0,
+                 placeholderText: RU("creatorModeration:reviewNotePlaceholder"),
+                 maxLength: JU.K,
+                 onValueChange: ZU,
+                 stopPropagation: !0
+               }), (0, QU.jsx)(FU.e, {
+                 onClick: () => {
+                   kU("sending"), TU(null), CU.b.askForTakedownReview(DU, oU, MU.trim()).then((() => {
+                     kU("sent")
+                   })).catch((UU => {
+                     console.error("Failed to ask for a takedown review", UU);
+                     const oU = null === UU || void 0 === UU ? void 0 : UU.errorMessageForUser;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L461-L475` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L458-L459) · [Before (L461-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L461-L475)

```diff
-                 children: (0, QV.jsx)("span", {
-                   className: "SmallTextBold",
-                   children: (0, QV.jsx)(gV.b, {
-                     text: DV.elementContent
-                   })
-                 })
-               }), DV && fV && (0, QV.jsx)(MV, {}), (0, QV.jsx)("input", {
-                 className: "ChatInput",
-                 maxLength: bV.md,
-                 ref: pX,
-                 spellCheck: "false",
-                 autoComplete: "off",
-                 autoCorrect: "off",
-                 "aria-label": VV("general:chat"),
-                 placeholder: DV ? `${DV.channelName} Chat${"touchOnly"===(0,cV.c)()||fV?"":" [Tab]"}` : ""
+                 disabled: "sending" === VU || "" === MU.trim(),
+                 children: RU("creatorModeration:sendReview")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L574-L583` → after: `L469-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L469-L482) · [Before (L574-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L574-L583)

```diff
-       }), null !== zV && oV.push({
-         icon: "flag",
-         text: QV ? "general:reportGameMessage" : "general:report",
-         onClick: () => {
-           SV.j.mZ("OpenReportMenu", {
-             playerEId: null,
-             playerName: void 0,
-             WI: {
-               text: (0, IV.d)(PV.content),
-               hiddenFromReplay: PV.hiddenFromReplay
+         var HU = yU(1870),
+           bU = yU(5931),
+           xU = yU(3935);
+         const NU = ["1h", "24h", "7d", "30d"];
+         const zU = {
+             "1h": 60,
+             "24h": 1440,
+             "7d": 10080,
+             "30d": 43200
+           },
+           vU = {
+             minute: {
+               stepMinutes: 1,
+               untilMinutes: 20
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L585-L625` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L484-L486) · [Before (L585-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L585-L625)

```diff
-             serverChatMsgId: zV
-           })
-         }
-       });
-       const hV = iV && void 0 !== WV ? (0, sV.e)(DV, WV, vV) : [];
-       return (0, lV.jsxs)("div", {
-         ref: OV,
-         className: fV()("MessageWrapper", {
-           ChatMsgSelectWrapper: rV,
-           Still: FV
-         }),
-         "data-replay-hidden": PV.hiddenFromReplay ? "" : void 0,
-         onContextMenu: uV ? VV => {
-           (0, wV.e)(OV, VV, {
-             ...(0, TV.g)(rV, WV),
-             showLocation: !1,
- ... (25 more removed lines; see GitHub link above)
+             fiveMinutes: {
+               stepMinutes: 5,
+               untilMinutes: 60
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L627-L759` → after: `L488-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L488-L501) · [Before (L627-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L627-L759)

```diff
-           })), ...hV, {
-             icon: "user-plus",
-             text: "socialBar:sendFriendRequest",
-             onPointerDown: VV => {
-               (0, gV.k)(WV, "chat")
-             },
-             analyticsClick: {
-               id: "social.add_friend",
-               value: "chat"
-             },
-             show: uV && "blocked" !== DV
-           }]
-         }), (0, lV.jsx)(bV.b, {
-           text: PV.content,
-           friendBadgeFor: dV ? WV : void 0
-         }, PV.clientChatMsgId)]
- ... (117 more removed lines; see GitHub link above)
+           };
+ 
+         function tU(UU, oU) {
+           const yU = yU => UU.percentiles[oU.indexOf(yU)];
+           return {
+             count: UU.count,
+             playerCount: UU.playerCount,
+             sum: UU.sum,
+             min: UU.min,
+             max: UU.max,
+             p25: yU(.25),
+             median: yU(.5),
+             p75: yU(.75),
+             p90: yU(.9)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L762-L900` → after: `L504-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L504-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L504-L534) · [Before (L762-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L762-L900)

```diff
-       });
-     async function gV() {
-       return null !== await IV.refresh() ? IV.get() : null === IV.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await SV.ask(), IV.get())
-     }
-   },
-   39759: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => pV
-     });
-     var tV = PV(39719);
-     class pV {
-       constructor(VV, XV) {
-         this.accept = VV, this.popup = XV, this.isAsking = !1, this.closePopup = null
-       }
-       async ask() {
-         if (this.isAsking) return !1;
- ... (123 more removed lines; see GitHub link above)
+         var gU = yU(5461),
+           LU = yU(6550),
+           IU = yU(1695),
+           BU = yU(6568),
+           jU = yU(6938),
+           SU = yU(7871),
+           dU = yU(7844),
+           uU = yU(7866),
+           XU = yU(7448),
+           EU = yU(7836),
+           WU = yU(7841),
+           cU = yU(7796),
+           iU = yU(4961),
+           fU = yU(7877),
+           Uo = yU(7745),
+           oo = yU(7747);
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L902-L940` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L536-L540) · [Before (L902-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L902-L940)

```diff
-     function jV(VV) {
-       return {
-         answer: VV.get(),
-         hasPlayer: null !== VV.getPlayer()
-       }
-     }
- 
-     function ZV(VV) {
-       const [XV, PV] = (0, tV.useState)((() => jV(VV)));
-       return (0, tV.useEffect)((() => {
-         const XV = VV.subscribe((() => {
-           PV(jV(VV))
-         }));
-         return VV.refresh(), XV
-       }), [VV]), XV
-     }
- ... (23 more removed lines; see GitHub link above)
+         function Vo(UU) {
+           if (null === UU) return "";
+           if ("number" === typeof UU) return Number.isFinite(UU) ? String(UU) : "";
+           const oU = Do.test(UU) ? `'${UU}` : UU;
+           return /[",\r\n]/.test(oU) ? `"${oU.replace(/"/g,'""')}"` : oU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L942-L945` → after: `L542-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L542-L545) · [Before (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L942-L945)

```diff
-       }
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
+ 
+         function ko(UU, oU) {
+           const yU = new Date(UU).toISOString();
+           return "1d" === oU ? yU.slice(0, 10) : yU.replace(/\.\d{3}Z$/, "Z")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L947-L1228` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L547-L550) · [Before (L947-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L947-L1228)

```diff
-       }
-     }
- 
-     function SV(VV) {
-       return "boolean" === typeof VV ? VV : null
-     }
-     const gV = new IV("codeEditorLightMode", !1, SV),
-       jV = new IV("codeEditorAiHints", !0, SV),
-       ZV = new IV("codeEditorAiKeySafetyCheck", !0, SV, fV.featureFlags.isOwnTopLevelSite);
- 
-     function cV(VV) {
-       const [XV, PV] = (0, tV.useState)(VV.get);
-       return (0, tV.useEffect)((() => {
-         const XV = VV.subscribe(PV);
-         return PV(VV.get()), XV
-       }), [VV]), [XV, VV.set]
- ... (266 more removed lines; see GitHub link above)
+         const Mo = /[\\/:*?"<>|\u0000-\u001f]/g;
+ 
+         function Zo(UU) {
+           return UU.replace(Mo, "").replace(/ {2,}/g, " ").trim()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1230-L1421` → after: `L552-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L552-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L552-L577) · [Before (L1230-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L1230-L1421)

```diff
-         await FV(VV, XV)
-       }
-     }
-     async function WV(VV) {
-       if (VV.size > 64) return SV;
-       const XV = await VV.text();
-       return Array.from(XV).some((VV => {
-         const XV = VV.charCodeAt(0);
-         return XV < 9 || XV > 13 && XV < 32 || 65533 === XV
-       })) ? SV : XV
-     }
-     async function dV(VV, XV) {
-       try {
-         const {
-           dir: PV,
-           fileName: tV
- ... (176 more removed lines; see GitHub link above)
+         var no = yU(2105);
+ 
+         function To(UU) {
+           let {
+             icon: oU,
+             label: yU,
+             onClick: qU,
+             disabled: RU = !1,
+             active: DU = !1,
+             small: VU = !1
+           } = UU;
+           return (0, QU.jsx)(IU.h, {
+             tooltipInner: yU,
+             placement: "top",
+             delayShow: 0,
+             children: (0, QU.jsxs)(FU.S, {
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1423-L1510` → after: `L579-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L579-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L579-L604) · [Before (L1423-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L1423-L1510)

```diff
-           }), (0, UV.jsxs)("div", {
-             className: "WasdKeysBottomRow",
-             children: [(0, UV.jsx)(TV.d, {
-               noaAction: "left"
-             }), (0, UV.jsx)(TV.d, {
-               noaAction: "backward"
-             }), (0, UV.jsx)(TV.d, {
-               noaAction: "right"
-             })]
-           })]
-         })]
-       })
-     }
- 
-     function KV(VV) {
-       let {
- ... (72 more removed lines; see GitHub link above)
+           })
+         }
+         const ho = String.fromCharCode(65279);
+ 
+         function Po(UU) {
+           let {
+             fileNameParts: oU,
+             getTable: yU,
+             disabled: qU = !1
+           } = UU;
+           const {
+             t: RU
+           } = (0, pU.J)();
+           return (0, QU.jsx)(To, {
+             small: !0,
+             icon: "download",
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1683-L1763` → after: `L607-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L607-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L607-L614) · [Before (L1683-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L1683-L1763)

```diff
-         }, XV)))
-       })
-     }));
- 
-     function wV(VV) {
-       for (const XV of cV) {
-         if (null === XV.source || (0, SV.K)(XV.direction)) continue;
-         const PV = XV.direction - VV;
-         PV !== XV.writtenAngle && (XV.writtenAngle = PV, XV.IH.style.rotate = `${PV}rad`)
-       }
-     }
-   },
-   10536: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => aV,
-       g: () => KV,
- ... (65 more removed lines; see GitHub link above)
+         }
+         const po = {
+           hour: "2-digit",
+           minute: "2-digit",
+           hourCycle: "h23"
+         };
+ 
+         function mo(UU) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1765-L1782` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L616-L619) · [Before (L1765-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L1765-L1782)

```diff
-           "pad" === VV && (0, UV.f)(), QV.current = XV, uV.current = {
-             x: 0,
-             y: 0
-           }, aV(null), TV(VV)
-         }), [aV]),
-         hV = (0, tV.useCallback)((() => {
-           TV(null), aV(null), uV.current = {
-             x: 0,
-             y: 0
-           }
-         }), [aV]),
-         qV = (0, tV.useCallback)((VV => {
-           if (Date.now() < iV.current) return;
-           const XV = (0, jV.h)(VV),
-             PV = !!XV.holdUntilMove,
-             tV = PV ? 600 : Math.ceil(1e3 * XV.animation.animation_length / jV.d) + 200;
- ... (2 more removed lines; see GitHub link above)
+           return new Date(UU).toLocaleDateString(void 0, {
+             day: "numeric",
+             month: "short",
+             timeZone: oU ? "UTC" : void 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1784-L1908` → after: `L621-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L621-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L621-L654) · [Before (L1784-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L1784-L1908)

```diff
-         }), []);
-       (0, IV.f)("requestToggleEmoteWheel", (() => {
-         null === PV ? WV() && oV("click") : hV()
-       })), (0, IV.f)("requestEmoteWheelHoldOpen", (() => {
-         null === PV && WV() && oV((0, sV.d)() ? "hold" : "click")
-       })), (0, IV.f)("requestEmoteWheelPadOpen", (VV => {
-         null !== PV || !WV() || (0, CV.d)() || (0, lV.k)() || oV("pad", VV)
-       })), (0, IV.f)("requestEmoteRepeatLast", (() => {
-         if (null !== PV || !WV() || (0, CV.d)() || (0, lV.k)()) return;
-         const VV = zV.current;
-         null !== VV && BV.includes(VV) ? qV(VV) : oV("pad", !0)
-       }));
-       const GV = () => {
-         const VV = rV.current,
-           XV = null !== VV ? BV[VV] : null;
-         null !== XV && "pad" === PV && Date.now() < iV.current || (hV(), null !== XV && qV(XV))
- ... (109 more removed lines; see GitHub link above)
+         }
+ 
+         function Co(UU) {
+           return new Date(UU).toLocaleTimeString(void 0, po)
+         }
+         const wo = 864e5;
+ 
+         function Ko(UU, oU) {
+           return "1d" === oU ? mo(UU, !0) : `${mo(UU)}, ${Co(UU)}`
+         }
+ 
+         function Fo(UU) {
+           let {
+             point: oU,
+             label: yU,
+             formatValue: qU,
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1910-L2017` → after: `L656-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L656-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L656-L671) · [Before (L1910-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L1910-L2017)

```diff
-           }), BV.map(((VV, XV) => {
-             const PV = null !== VV,
-               tV = NV && XV === nV,
-               pV = (0, YV.z)(XV, ZV.o),
-               fV = YV.d * Math.cos(pV),
-               IV = YV.d * Math.sin(pV);
-             return (0, OV.jsx)("div", {
-               className: eV()("EmoteWheelSlotIcon", {
-                 EmoteWheelSlotIconHighlighted: tV,
-                 EmoteWheelSlotIconDisabled: !PV
-               }),
-               style: {
-                 left: `calc(50% + ${fV}rem)`,
-                 top: `calc(50% + ${IV}rem)`,
-                 backgroundImage: PV ? `url(${(0,EV.c)("emote",VV)})` : void 0
-               },
- ... (92 more removed lines; see GitHub link above)
+           }) : (0, QU.jsxs)("div", {
+             className: "StudioStatsChartTooltipSub SmallTextLight",
+             children: [yU, ": ", VU(oU.comparisonValue)]
+           })
+         }
+ 
+         function eo(UU, oU, yU) {
+           return yU ? [`${oU}: ${UU("studio:comparisonPercentile20")}`, `${oU}: ${UU("studio:comparisonPercentile50")}`, `${oU}: ${UU("studio:comparisonPercentile80")}`] : [oU]
+         }
+ 
+         function so(UU, oU) {
+           var yU, qU, RU, DU, VU, kU;
+           return oU ? [null !== (yU = null === (qU = UU.comparisonBand) || void 0 === qU ? void 0 : qU[0]) && void 0 !== yU ? yU : null, null !== (RU = UU.comparisonValue) && void 0 !== RU ? RU : null, null !== (DU = null === (VU = UU.comparisonBand) || void 0 === VU ? void 0 : V … [truncated]
+         }
+ 
+         function ro(UU) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2019-L2022` → after: `L673-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L673-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L673-L681) · [Before (L2019-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2019-L2022)

```diff
-             icon: XV,
-             text: PV,
-             onPointerDown: tV,
-             analyticsClick: pV
+             active: oU,
+             payload: yU,
+             label: qU,
+             interval: RU,
+             formatValue: DU,
+             noDataLabel: VU,
+             comparisonLabel: kU,
+             showValue: MU = !0,
+             lines: ZU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2025-L2033` → after: `L686-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L686-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L686-L709) · [Before (L2025-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2025-L2033)

```diff
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: VV => {
-               void 0 !== pV && (0, cV.reportAnalyticsClick)(pV), tV(VV), eV(!1), VV.stopPropagation()
-             },
-             children: [(0, LV.jsx)(jV.e, {
-               name: XV
-             }), (0, LV.jsx)("div", {
-               children: wV(PV)
+             className: "StudioStatsChartTooltip",
+             children: [(0, QU.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: Ko(qU, RU)
+             }), MU && (0, QU.jsx)("div", {
+               className: "StudioStatsChartTooltipValue",
+               children: null === nU.value ? VU : DU(nU.value)
+             }), null === ZU || void 0 === ZU ? void 0 : ZU.map(((UU, oU) => {
+               var yU;
+               const qU = null === (yU = nU.lineValues) || void 0 === yU ? void 0 : yU[oU];
+               return (0, QU.jsxs)("div", {
+                 className: "StudioStatsChartTooltipLine SmallTextLight",
+                 children: [(0, QU.jsx)("span", {
+                   className: "StudioStatsChartTooltipLineSwatch",
+                   style: {
+                     backgroundColor: UU.colour
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2136-L2279` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L712-L725) · [Before (L2136-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2136-L2279)

```diff
-         }), IV ? (0, ZV.jsx)(sV, {
-           task: XV,
-           close: () => {
-             XV.claimed = !0, jV(!0), SV(!1)
-           }
-         }) : null]
-       })
-     }
- 
-     function sV(VV) {
-       let {
-         task: XV,
-         close: PV
-       } = VV;
-       const [tV, fV] = (0, pV.useState)({}), [IV, SV] = (0, pV.useState)("closed");
-       (0, pV.useEffect)((() => {
- ... (128 more removed lines; see GitHub link above)
+         }
+         const ao = .6;
+ 
+         function Oo(UU, oU, yU, qU) {
+           if (!UU || 0 === yU.length || qU <= 0) return null;
+           const RU = "1d" === oU ? function(UU) {
+               const oU = new Date(UU);
+               return oU.setUTCHours(0, 0, 0, 0), oU.getTime()
+             }(UU.dateMs) : UU.dateMs,
+             DU = (RU - yU[0].dateMs) / qU;
+           return DU < 0 || DU > 1 ? null : {
+             dateMs: RU,
+             label: UU.label,
+             alignLeft: DU > ao
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2281-L2293` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L727) · [Before (L2281-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2281-L2293)

```diff
-       }), [bV, LV]), (0, EV.f)("leaderboardResponse", (VV => {
-         let {
-           category: PV,
-           timeframe: tV,
-           data: pV
-         } = VV;
-         for (let fV = 0; fV < XV; fV++)
-           if (XV[fV].value === PV) {
-             SV(XV[fV]);
-             break
-           } cV(tV), kV(pV), YV(!1)
-       }));
-       const [sV, YV] = (0, pV.useState)(!0);
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2295-L2458` → after: `L729-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L729-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L729-L740) · [Before (L2295-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2295-L2458)

```diff
-       function WV(VV) {
-         const XV = rV(jV.gameBridge.latest("players"));
-         for (let PV = 0; PV < VV.length; PV++)
-           if (VV[PV].name === XV) return VV[PV].place;
-         return null
-       }
-       const [dV, aV] = (0, pV.useState)(!1), [iV, zV] = (0, pV.useState)(null);
-       (0, pV.useEffect)((() => {
-         if (bV && !dV) {
-           const VV = WV(bV);
-           VV < (PV.lastSeenPlayerPlace || 0) && zV(PV.lastSeenPlayerPlace - VV), aV(!0)
-         }
-       }), [bV, PV, dV]), (0, pV.useEffect)((() => () => {
-         bV && (PV.lastSeenPlayerPlace = WV(bV))
-       }), [bV, PV]);
-       const uV = (0, pV.useRef)(null),
- ... (148 more removed lines; see GitHub link above)
+         function Jo(UU) {
+           let {
+             viewBox: oU,
+             text: yU,
+             alignLeft: qU
+           } = UU;
+           return void 0 === (null === oU || void 0 === oU ? void 0 : oU.x) || void 0 === oU.y ? null : (0, QU.jsx)("text", {
+             className: "StudioStatsChartMarkerLabel",
+             x: oU.x + (qU ? -5 : 5),
+             y: oU.y + 10,
+             textAnchor: qU ? "end" : "start",
+             children: yU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2470-L2516` → after: `L744-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L744-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L744-L779) · [Before (L2470-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2470-L2516)

```diff
-       function eV() {
-         cV({
-           ...tV
-         }), PV()
-       }(0, pV.useEffect)((() => {
-         TV || wV(LV())
-       }), [LV()]), (0, SV.c)(!0, TV && XV), (0, pV.useEffect)((() => {
-         XV && !TV && (console.log("CLOSE"), eV())
-       }), [XV, TV]);
-       const [sV, YV] = (0, pV.useState)(!1);
-       return (0, pV.useEffect)((() => {
-         XV && TV && !sV && YV(!0)
-       }), [XV, sV, TV]), (0, pV.useEffect)((() => {
-         !sV && tV && "tasks" !== TV && wV("tasks")
-       }), [sV, tV, TV]), (0, ZV.jsx)(ZV.Fragment, {
-         children: TV ? (0, ZV.jsx)(zV.e, {
- ... (31 more removed lines; see GitHub link above)
+         function Go(UU) {
+           const oU = new Set;
+           return UU.forEach(((yU, qU) => {
+             if (null === yU) return;
+             [UU[qU - 1], UU[qU + 1]].some((UU => void 0 !== UU && null !== UU)) || oU.add(qU)
+           })), oU
+         }
+ 
+         function Yo(UU) {
+           let {
+             swatchClassName: oU,
+             colour: yU,
+             isFill: qU,
+             label: RU,
+             pB: DU
+           } = UU;
+ ... (20 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2520-L2558` → after: `L783-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L783-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L783-L825) · [Before (L2520-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2520-L2558)

```diff
-         }) : null
-       })
-     }));
- 
-     function DV(VV) {
-       let {
-         selectedCat: XV,
-         setCategory: PV,
-         menuCategories: tV
-       } = VV;
-       return (0, ZV.jsx)("div", {
-         className: "MenuHeader",
-         children: Object.keys(tV).map((VV => tV[VV].getIsDefined() ? (0, ZV.jsx)("div", {
-           className: "MenuHeaderCategory " + (VV === XV ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
-           onClick: () => {
-             PV(VV)
- ... (23 more removed lines; see GitHub link above)
+         }
+ 
+         function Qo(UU) {
+           let {
+             seriesLabel: oU,
+             seriesColour: yU,
+             comparisonLabel: qU,
+             comparisonIsBand: RU,
+             lines: DU
+           } = UU;
+           const {
+             t: VU
+           } = (0, pU.J)();
+           return (0, QU.jsxs)("div", {
+             className: "StudioStatsChartLegend SmallTextLight",
+             children: [void 0 !== oU && void 0 !== yU && (0, QU.jsx)(Yo, {
+ ... (27 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2582-L2643` → after: `L828-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L828-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L828-L892) · [Before (L2582-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2582-L2643)

```diff
-         },
-         children: [(0, ZV.jsx)(wV.e, {
-           name: "discord",
-           kit: "brands",
-           className: "DiscordButton"
-         }), (0, ZV.jsx)(fV.d, {})]
-       })
-     }
-     var oV = PV(24),
-       hV = PV(1949),
-       qV = PV(39444),
-       GV = PV(36313),
-       JV = PV(5944),
-       NV = PV(185),
-       RV = PV(1369),
-       MV = PV(1646),
- ... (46 more removed lines; see GitHub link above)
+         }
+ 
+         function Ao(UU) {
+           let {
+             title: oU,
+             hoverInfo: yU,
+             anchorId: qU,
+             status: RU,
+             hasData: DU,
+             headerActions: kU,
+             filters: MU,
+             legend: ZU,
+             csvExport: nU,
+             footerActions: TU,
+             className: hU,
+             cardRef: PU,
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2645-L2646` → after: `L894-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L894-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L894-L908) · [Before (L2645-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2645-L2646)

```diff
-             player: PV,
-             status: tV
+             title: oU,
+             hoverInfo: yU,
+             anchorId: qU,
+             status: RU,
+             points: DU,
+             interval: VU,
+             colour: kU,
+             formatValue: MU,
+             headerActions: ZU,
+             markers: nU,
+             comparisonLabel: TU,
+             seriesLabel: hU,
+             allowDecimals: PU = !1,
+             lines: mU,
+             filters: CU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2648-L2650` → after: `L910-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L910-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L910-L966) · [Before (L2648-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2648-L2650)

```diff
-           return (0, ZV.jsx)(gX.g, {
-             zIndex: jV.length - XV,
-             player: PV,
+           const {
+             t: wU
+           } = (0, pU.J)(), KU = null !== mU && void 0 !== mU ? mU : [], FU = DU.filter((UU => null !== UU.value)).length, eU = KU.some((UU => UU.values.some((UU => null !== UU)))), lU = void 0 !== TU && DU.some((UU => null !== UU.comparisonValue && void 0 !== UU.comparisonValue)) … [truncated]
+             const yU = oU.values.map(((UU, oU) => {
+               var yU, qU;
+               return {
+                 dateMs: null !== (yU = null === (qU = DU[oU]) || void 0 === qU ? void 0 : qU.dateMs) && void 0 !== yU ? yU : 0,
+                 value: UU
+               }
+             }));
+             return Math.max(UU, (0, Ro.D)(yU, MU, PU))
+           }), (0, Ro.D)(DU, MU, PU));
+           let GU = DU;
+           KU.length > 0 && (GU = DU.map(((UU, oU) => ({
+             ...UU,
+             lineValues: KU.map((UU => {
+ ... (41 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2652-L2666` → after: `L968-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L968-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L968-L982) · [Before (L2652-L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2652-L2666)

```diff
-             onSendFriendRequest: () => {
-               bV(PV.name)
-             },
-             actions: (0, ZV.jsx)(MV.h, {
-               tooltipInner: (0, ZV.jsx)(ZV.Fragment, {
-                 children: fV("recentPlayers:addFriend")
-               }),
-               delayShow: 0,
-               hoverOnly: !0,
-               children: (0, ZV.jsx)(kV.d, {
-                 className: "FriendRequestButton",
-                 disabled: SV.includes(PV.name),
-                 ariaLabel: `${fV("recentPlayers:addFriend")} ${PV.name}`,
-                 onClick: () => {
-                   bV(PV.name)
+             hasData: FU > 0 || eU,
+             headerActions: ZU,
+             filters: CU,
+             legend: AU,
+             csvExport: HU,
+             children: (0, QU.jsx)(BU.d, {
+               width: "100%",
+               height: "100%",
+               children: (0, QU.jsxs)(jU.e, {
+                 data: GU,
+                 margin: {
+                   top: 8,
+                   right: 8,
+                   bottom: 0,
+                   left: 0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2668-L2901` → after: `L984-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L984-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L984-L1079) · [Before (L2668-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2668-L2901)

```diff
-                 children: (0, ZV.jsx)(wV.e, {
-                   name: "user-plus"
-                 })
-               })
-             })
-           }, `suggestion:${PV.name}`)
-         }))
-       })
-     }
-     var cX = PV(39662),
-       bX = PV(39666),
-       kX = PV(1379),
-       LX = PV(1780),
-       TX = PV(2682),
-       wX = PV(306),
-       nX = PV(5926);
- ... (218 more removed lines; see GitHub link above)
+                 children: [(0, QU.jsx)(SU.c, {
+                   stroke: yo.grid,
+                   strokeOpacity: .3,
+                   strokeDasharray: "3 3",
+                   vertical: !1
+                 }), (0, QU.jsx)(dU.b, {
+                   dataKey: "dateMs",
+                   type: "number",
+                   domain: ["dataMin", "dataMax"],
+                   scale: "time",
+                   tickFormatter: UU => function(UU, oU, yU) {
+                     return "1d" === oU ? mo(UU, !0) : yU > 1.5 * wo ? mo(UU) : Co(UU)
+                   }(UU, VU, OU),
+                   stroke: yo.axis,
+                   NT: {
+                     fontSize: 11
+ ... (80 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2903-L2904` → after: `L1081-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1081-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1081-L1107) · [Before (L2903-L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2903-L2904)

```diff
-                   children: IV("worldSocial:moreRequests", {
-                     count: TV.requests.length - 1
+                   activeDot: {
+                     r: 3,
+                     strokeWidth: 0
+                   },
+                   isAnimationActive: !1
+                 }, `StudioStatsChartLine-${oU}`))), lU && (0, QU.jsx)(WU.e, {
+                   type: "monotone",
+                   dataKey: "comparisonValue",
+                   stroke: yo.comparison,
+                   strokeWidth: 2,
+                   strokeDasharray: "4 4",
+                   dot: !1,
+                   activeDot: {
+                     r: 3,
+                     strokeWidth: 0
+                   },
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2906` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1109) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2906)

```diff
-                 })]
+                 }, `${UU.dateMs}-${UU.label}`)))]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2908-L2979` → after: `L1111-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1111-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1111-L1155) · [Before (L2908-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2908-L2979)

```diff
-             }), (0, ZV.jsx)("div", {
-               className: "PlayerRows",
-               children: eX.map(((VV, XV) => (0, ZV.jsx)(gX.g, {
-                 zIndex: eX.length - XV,
-                 player: VV,
-                 actions: (0, ZV.jsxs)(ZV.Fragment, {
-                   children: [(0, ZV.jsx)(MV.h, {
-                     tooltipInner: (0, ZV.jsx)(ZV.Fragment, {
-                       children: IV("general:accept")
-                     }),
-                     delayShow: 0,
-                     hoverOnly: !0,
-                     children: (0, ZV.jsx)(kV.d, {
-                       className: "FriendRequestButton",
-                       ariaLabel: `${IV("general:accept")} ${VV.name}`,
-                       analyticsClick: {
- ... (56 more removed lines; see GitHub link above)
+             })
+           })
+         }
+ 
+         function bo(UU) {
+           return Array.isArray(UU.labels) && Array.isArray(UU.values)
+         }
+         const xo = 11,
+           No = 6,
+           zo = 2,
+           vo = 30,
+           to = 6,
+           go = 18,
+           Lo = 140,
+           Io = 4,
+           Bo = {
+ ... (29 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2981-L3229` → after: `L1157-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1157-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1157-L1165) · [Before (L2981-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L2981-L3229)

```diff
-             }), kX && (0, ZV.jsx)("div", {
-               className: "WorldSocialLoading",
-               children: (0, ZV.jsx)(KV.d, {})
-             }), !kX && (0, ZV.jsxs)(ZV.Fragment, {
-               children: [(0, ZV.jsxs)("div", {
-                 className: "PlayerRows",
-                 children: [TX.map(((VV, XV) => (0, ZV.jsx)(gX.g, {
-                   zIndex: nX - XV,
-                   player: (0, gX.i)(VV, null),
-                   status: IV("worldSocial:requestSent"),
-                   rc: UX(VV)
-                 }, `request:${VV}`))), !BV && dV.map(((VV, XV) => (0, ZV.jsx)(gX.c, {
-                   zIndex: wX - XV,
-                   row: VV,
-                   rc: UX(VV.friend.name),
-                   canInvite: (0, fX.d)(gV) && "here" !== VV.place,
- ... (233 more removed lines; see GitHub link above)
+               return `${UU.slice(0,qU)}\u2026`
+             }(UU, Lo, yU))),
+             DU = Math.max(0, ...So(RU, yU));
+           return {
+             rotated: !0,
+             texts: RU,
+             xAxisHeight: Math.max(vo, No + zo + DU + Io)
+           }
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3231-L3254` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1167) · [Before (L3231-L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3231-L3254)

```diff
-     function xX(VV) {
-       return 1.3 * VV
-     }
-     var HX = PV(1991);
-     const mX = (0, pV.memo)((function(VV) {
-         let {
-           show: XV,
-           onOpen: PV,
-           onClose: tV
-         } = VV;
-         const [fV, SV] = (0, pV.useState)(null), [gV, cV] = (0, pV.useState)(""), [bV, LV] = (0, pV.useState)(0), [TV, wV] = (0, pV.useState)(null), [nV, eV] = (0, pV.useState)({
-           text: "",
-           textSize: 0
-         }), sV = (VV, XV) => TV ? (0, qX.p)(VV, XV, TV.width, TV.height) : (0, qX.i)(VV, XV), YV = VV => {
-           cV(sV(gV, VV)), LV(VV), iV.l.setItem("lastBoardTextSize", VV)
-         }, UV = () => {
- ... (8 more removed lines; see GitHub link above)
+         function Xo(UU) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3256-L3261` → after: `L1169-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1169-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1169-L1176) · [Before (L3256-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3256-L3261)

```diff
-           if (!aV.featureFlags.canSeePlayerWrittenText) return;
-           if (null === VV) return SV(null), void(XV && tV());
-           const {
-             pos: IV,
-             noticeboardSpan: gV,
-             text: jV
+           let {
+             x: qU = 0,
+             y: RU = 0,
+             index: DU = 0,
+             fill: VU,
+             layout: kU,
+             labels: MU,
+             openedIndex: ZU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3263-L3367` → after: `L1178-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1178-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1178-L1189) · [Before (L3263-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3263-L3367)

```diff
-           SV(IV), wV(gV), cV(jV);
-           const ZV = null !== (pV = null !== (fV = VV.textSize) && void 0 !== fV ? fV : iV.l.getItem("lastBoardTextSize")) && void 0 !== pV ? pV : 0;
-           LV(ZV), eV({
-             text: jV,
-             textSize: ZV
-           }), iV.l.setItem("lastBoardTextSize", ZV), PV()
-         }));
-         const CV = (0, pV.useRef)(null);
-         AX(CV, XV), (0, HX.t)(CV, {
-           kind: "sign",
-           submit: UV
-         });
-         const lV = function(VV, XV) {
-             const PV = qX.d[VV];
-             if (!XV) return PV.uiFontSize;
-             const {
- ... (89 more removed lines; see GitHub link above)
+           const nU = null !== (oU = kU.texts[DU]) && void 0 !== oU ? oU : "",
+             TU = null !== (yU = MU[DU]) && void 0 !== yU ? yU : "",
+             hU = DU === ZU ? "bold" : void 0,
+             PU = nU !== TU ? (0, QU.jsx)("title", {
+               children: TU
+             }) : null;
+           return kU.rotated ? (0, QU.jsx)("g", {
+             transform: `translate(${qU},${RU})`,
+             children: (0, QU.jsxs)("text", {
+               transform: "rotate(-90)",
+               textAnchor: "end",
+               dominantBaseline: "central",
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3369-L3370` → after: `L1191-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1191-L1193) · [Before (L3369-L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3369-L3370)

```diff
-               lineHeight: LV,
-               currText: fV
+               fontWeight: hU,
+               fill: VU,
+               children: [PU, nU]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3372-L3481` → after: `L1195-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1195-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1195-L1233) · [Before (L3372-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3372-L3481)

```diff
-           }), (0, ZV.jsx)(kV.d, {
-             onClick: gV,
-             className: "WriteOnNameTagCloseButton",
-             children: "Finish"
-           })]
-         })
-       }));
-     var XP = PV(20102);
-     const PP = (0, pV.memo)((function(VV) {
-       let {
-         show: XV,
-         onOpen: PV,
-         onClose: tV
-       } = VV;
-       const [fV, SV] = (0, pV.useState)(""), [gV, cV] = (0, pV.useState)(0), [bV, LV] = (0, pV.useState)(!1), [TV, wV] = (0, pV.useState)(["", "", "", "", "", "", "", "", "", ""]), [nV, eV] = (0, pV.useState)("Title"), [sV, YV] = (0, pV.useState)(!0), [UV, CV] = (0, pV.useState)( … [truncated]
-       (0, EV.f)("EditBook", (VV => {
- ... (94 more removed lines; see GitHub link above)
+           }) : (0, QU.jsxs)("text", {
+             x: qU,
+             y: RU,
+             dy: "0.71em",
+             textAnchor: "middle",
+             fontSize: xo,
+             fontWeight: hU,
+             fill: VU,
+             children: [PU, nU]
+           })
+         }
+ 
+         function Eo(UU) {
+           var oU, yU;
+           let {
+             points: RU,
+ ... (23 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3483-L3490` → after: `L1235-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1235-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1235-L1253) · [Before (L3483-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3483-L3490)

```diff
-           }), (0, ZV.jsx)(kV.d, {
-             disabled: 9 === gV,
-             onClick: () => {
-               WV(gV + 1)
-             },
-             className: "BookNavButton",
-             children: ">"
-           }), (0, ZV.jsx)("div", {
+           }), [mU]);
+           const CU = MU + Bo.left + Bo.right,
+             wU = CU + RU.length * go,
+             KU = Math.max(null !== (oU = null === PU || void 0 === PU ? void 0 : PU.width) && void 0 !== oU ? oU : 0, wU),
+             FU = (0, qU.useMemo)((() => RU.map((UU => UU.label))), [RU]),
+             eU = (0, qU.useMemo)((() => null === PU || null === hU.current ? null : uo(FU, KU - CU, hU.current)), [FU, PU, KU, CU]),
+             lU = (null !== (yU = null === eU || void 0 === eU ? void 0 : eU.xAxisHeight) && void 0 !== yU ? yU : vo) - vo,
+             sU = null !== PU && wU > PU.width,
+             rU = null === nU ? -1 : RU.findIndex((UU => UU.raw === nU)),
+             aU = (0, qU.useRef)(null);
+           return (0, qU.useLayoutEffect)((() => {
+             const UU = hU.current;
+             if (null === UU || !sU || -1 === rU || aU.current === TU) return;
+             aU.current = TU;
+             const oU = (KU - CU) / FU.length;
+             UU.scrollLeft = MU + Bo.left + (rU + .5) * oU - UU.clientWidth / 2
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3492-L3538` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1255-L1256) · [Before (L3492-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3492-L3538)

```diff
-               width: "2rem"
-             }
-           }), (0, ZV.jsx)(kV.d, {
-             onClick: () => {
-               YV(!sV), CV(!0)
-             },
-             className: "BookNavButton",
-             children: sV ? "Publish" : "Edit"
-           })]
-         })]
-       })
-     }));
-     var tP = PV(3759),
-       pP = PV(10404),
-       fP = PV(1669),
-       IP = PV(2288);
- ... (31 more removed lines; see GitHub link above)
+               height: `calc(var(--studio-chart-height, 14rem) + ${lU}px)`,
+               overflowX: sU ? "auto" : "hidden"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3540-L3552` → after: `L1258-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1258-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1258-L1304) · [Before (L3540-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3540-L3552)

```diff
-             ariaLabel: VV.iconOnly ? XV : void 0,
-             title: VV.iconOnly ? XV : void 0,
-             children: [VV.icon && (0, ZV.jsxs)("div", {
-               className: "ClientGameInventoryButtonIcon",
-               children: ["item" === VV.icon.kind && (0, ZV.jsx)(IP.e, {
-                 itemName: VV.icon.name,
-                 amount: 0
-               }), "image" === VV.icon.kind && (0, ZV.jsx)("img", {
-                 src: VV.icon.src,
-                 alt: "",
-                 draggable: !1
-               }), "icon" === VV.icon.kind && (0, ZV.jsx)(wV.e, {
-                 name: VV.icon.name
+             children: null !== eU && null !== PU && (0, QU.jsxs)(fU.c, {
+               width: KU,
+               height: PU.height,
+               data: RU,
+               margin: Bo,
+               barCategoryGap: "12%",
+               children: [(0, QU.jsx)(SU.c, {
+                 stroke: yo.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, QU.jsx)(dU.b, {
+                 dataKey: "label",
+                 stroke: yo.axis,
+                 interval: 0,
+                 height: eU.xAxisHeight,
+ ... (31 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3554-L3610` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1306) · [Before (L3554-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3554-L3610)

```diff
-             }), !VV.iconOnly && XV]
-           }, VV.id)
-         }))
-       })
-     }
-     var gP = PV(39210),
-       jP = PV(4351),
-       ZP = PV(36445),
-       cP = PV(39438),
-       bP = PV(39431),
-       kP = PV(1574);
-     let LP = null;
-     window.setShowInventoryAdsOverride = VV => {
-       LP = VV
-     };
-     const TP = 24e4;
- ... (41 more removed lines; see GitHub link above)
+             })
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3612-L3712` → after: `L1308-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1308-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1308-L1326) · [Before (L3612-L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3612-L3712)

```diff
-         })]
-       })
-     }
- 
-     function sP(VV) {
-       let {
-         info: XV,
-         draggedInfo: PV
-       } = VV;
-       const tV = (0, pV.useRef)(null);
-       return (0, pV.useLayoutEffect)((() => {
-         const VV = tV.current,
-           {
-             left: PV,
-             top: pV
-           } = function(VV, XV, PV, tV) {
- ... (85 more removed lines; see GitHub link above)
+         }
+ 
+         function Wo(UU) {
+           let {
+             active: oU,
+             payload: yU,
+             formatValue: qU
+           } = UU;
+           if (!oU || !yU || 0 === yU.length) return null;
+           const RU = yU[0].payload;
+           return (0, QU.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, QU.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: RU.label
+             }), (0, QU.jsx)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3714-L3769` → after: `L1328-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1328-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1328-L1340) · [Before (L3714-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3714-L3769)

```diff
-         })
-       })
-     }));
- 
-     function EP(VV) {
-       let {
-         className: XV = "",
-         fS: PV,
-         onPasskeyUpdated: tV,
-         confirmText: pV,
-         onConfirm: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, yV.F)();
-       return (0, ZV.jsxs)("div", {
- ... (40 more removed lines; see GitHub link above)
+         }
+ 
+         function co(UU) {
+           if (!(UU.target instanceof Element)) return;
+           const oU = UU.target.closest(".Dropdown-root");
+           if (!(oU instanceof HTMLElement)) return;
+           let yU = 0;
+           const qU = oU.closest(".StudioStatsChart");
+           null !== qU && (yU = qU.getBoundingClientRect().left + parseFloat(getComputedStyle(qU).paddingLeft)), oU.style.setProperty("--studio-filter-menu-max-width", oU.getBoundingClientRect().right - yU + "px")
+         }
+ 
+         function io(UU) {
+           let {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3771-L3807` → after: `L1342-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1342-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1342-L1351) · [Before (L3771-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3771-L3807)

```diff
-           }), (0, ZV.jsx)(kV.k, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               PV(OV.e.mod(XV - 1, 10))
-             },
-             children: (0, ZV.jsx)(wV.e, {
-               name: "angle-down"
-             })
-           })]
-         })
-       })
-     }
-     var FP = PV(36440),
-       KP = PV(39674),
-       rP = PV(39423);
- 
- ... (21 more removed lines; see GitHub link above)
+           } = UU;
+           return (0, QU.jsx)("div", {
+             className: "StudioStatsBarChartFilters",
+             onMouseDownCapture: co,
+             onTouchEndCapture: co,
+             children: oU
+           })
+         }
+ 
+         function fo(UU) {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3809-L3810` → after: `L1353-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1353-L1365) · [Before (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3809-L3810)

```diff
-             perks: fV,
-             options: IV
+             title: oU,
+             hoverInfo: yU,
+             anchorId: RU,
+             status: DU,
+             filters: VU,
+             data: kU,
+             colour: MU,
+             formatValue: ZU,
+             allowDecimals: nU = !1,
+             pickedValues: TU,
+             onPickedValuesChange: hU,
+             openedLabel: PU = null,
+             openedId: mU = 0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3812-L3823` → after: `L1367-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1367-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1367-L1388) · [Before (L3812-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3812-L3823)

```diff
-           if (!VV) return;
-           const SV = {
-             isEnchantable: fV.length > 0,
-             possibleEnchantments: fV,
-             options: IV.map((VV => {
-               let {
-                 level: XV,
-                 odds: PV
-               } = VV;
-               return {
-                 level: XV,
-                 possibilities: Object.fromEntries(PV.map(((VV, XV) => [`Tier ${XV+1}`, VV])))
+           const {
+             t: CU
+           } = (0, pU.J)(), [wU, KU] = (0, qU.useState)(""), FU = (0, qU.useMemo)((() => VU.map((UU => function(UU, oU) {
+             return UU.map((UU => "" === UU.label ? {
+               value: UU.value,
+               label: oU
+             } : UU))
+           }(UU, CU("general:default"))))), [VU, CU]), eU = FU.map(((UU, oU) => {
+             var yU;
+             return function(UU, oU) {
+               var yU;
+               const qU = UU.find((UU => UU.value === oU));
+               return null !== (yU = null !== qU && void 0 !== qU ? qU : UU[0]) && void 0 !== yU ? yU : null
+             }(UU, null !== (yU = TU[oU]) && void 0 !== yU ? yU : null)
+           })), lU = [];
+           for (const qU of eU) null !== qU && lU.push(qU.value);
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3825-L3835` → after: `L1390-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1390-L1392) · [Before (L3825-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3825-L3835)

```diff
-             })),
-             isAlreadyEnchanted: fV.length > 0 && void 0 !== (null === (tV = XV.attributes) || void 0 === tV || null === (pV = tV.customAttributes) || void 0 === pV ? void 0 : pV.enchantmentTier)
-           };
-           LV(SV), (VV => {
-             const XV = VV.options.map((VV => Object.entries(VV.possibilities).map((VV => {
-               let [XV, PV] = VV;
-               return {
-                 str: `${XV}: ${PV>0?PV<.01?PV.toPrecision(1):PV.toFixed(2):0}%\n`,
-                 style: {
-                   color: OV.vb[XV]
-                 }
+               if (void 0 !== yU) {
+                 if (bo(yU)) return yU;
+                 console.warn(`StudioStatsBarChart got ${oU.length} filters for data nested more deeply`)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3837-L4066` → after: `L1394-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1394-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1394-L1453) · [Before (L3837-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L3837-L4066)

```diff
-             }))));
-             wV(XV)
-           })(SV)
-         })), () => {
-           VV = !1
-         }
-       }), [XV, IV, SV]);
-       const sV = [];
-       for (let pV = 0; pV < KP.f; pV++) {
-         const VV = null === bV || void 0 === bV ? void 0 : bV.options[pV],
-           tV = !VV || VV.level > eV;
-         sV.push((0, ZV.jsx)(kV.d, {
-           className: "EnchantmentButton",
-           onPointerEnter: VV ? VV => null === PV || void 0 === PV ? void 0 : PV()(!0, {
-             name: "",
-             desc: TV[pV]
- ... (214 more removed lines; see GitHub link above)
+             }(kU, lU) : void 0,
+             rU = CU("general:default"),
+             aU = (0, qU.useMemo)((() => void 0 === sU ? [] : function(UU, oU) {
+               UU.labels.length !== UU.values.length && console.warn(`StudioStatsBarChart got ${UU.labels.length} labels for ${UU.values.length} values, drawing the shorter`);
+               const yU = Math.min(UU.labels.length, UU.values.length);
+               return UU.labels.slice(0, yU).map(((yU, qU) => ({
+                 label: "" === yU ? oU : yU,
+                 raw: yU,
+                 value: UU.values[qU]
+               }))).filter((UU => 0 !== UU.value))
+             }(sU, rU)), [sU, rU]),
+             OU = (0, qU.useMemo)((() => function(UU, oU) {
+               const yU = oU.trim().toLowerCase();
+               return "" === yU ? UU : UU.filter((UU => UU.label.toLowerCase().includes(yU)))
+             }(aU, wU)), [aU, wU]),
+             {
+ ... (44 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4068-L4075` → after: `L1455-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1455-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1455-L1467) · [Before (L4068-L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4068-L4075)

```diff
-                     }, XV)
-                   }))
-                 })]
-               }) : (0, ZV.jsx)("div", {
-                 className: "SalvageButtonText",
-                 children: (0, ZV.jsx)("div", {
-                   className: "SalvageText Error",
-                   children: gV("salvagingTable:unsalvageable")
+                     }
+                   }), (0, QU.jsx)(To, {
+                     small: !0,
+                     icon: "plus",
+                     label: yU("Zoom In"),
+                     disabled: !MU,
+                     onClick: () => {
+                       DU({
+                         points: UU,
+                         level: 2 * VU
+                       })
+                     }
+                   })]
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4077` → after: `L1469-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1469-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1469-L1519) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4077)

```diff
-               }) : (0, ZV.jsx)(ZV.Fragment, {})
+               }
+             }(OU, nU),
+             AU = void 0 === JU ? (0, Ro.D)(OU.map((UU => ({
+               dateMs: 0,
+               value: UU.value
+             }))), ZU, nU) : (0, Ro.B)(JU, ZU),
+             HU = (0, QU.jsxs)(io, {
+               children: [(0, QU.jsx)(GU.d, {
+                 className: "StudioStatsBarChartNameFilter",
+                 placeholderText: CU("Filter by name"),
+                 onValueChange: KU
+               }), FU.map(((UU, oU) => function(UU) {
+                 return UU.length > 0
+               }(UU) ? (0, QU.jsx)(iU.c, {
+                 options: UU,
+                 value: eU[oU],
+ ... (35 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4079-L4132` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1521-L1525) · [Before (L4079-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4079-L4132)

```diff
-           })]
-         })]
-       })
-     }
-     var iP = PV(230),
-       zP = PV(11060),
-       uP = PV(4137),
-       vP = PV(1982),
-       DP = PV(10418),
-       BP = PV(10410),
-       QP = PV(1975),
-       oP = PV(2375),
-       hP = PV(1682),
-       qP = PV(2502);
- 
-     function GP(VV, XV, PV) {
- ... (38 more removed lines; see GitHub link above)
+           })
+         }
+         const Uy = 48,
+           oy = 22,
+           yy = 14;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4134-L4247` → after: `L1527-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1527-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1527-L1529) · [Before (L4134-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4134-L4247)

```diff
-     function HP(VV, XV, PV) {
-       var tV, pV;
-       const fV = (0, ZP.t)(XV, VV);
-       let IV = null === (tV = XV[VV]) || void 0 === tV ? void 0 : tV.description;
-       if (PV && (null === (pV = (0, RP.h)().get(VV)) || void 0 === pV || !pV.hideIngredients)) {
-         IV ? (IV = (0, OV.Cb)(IV), IV.push({
-           str: "\n"
-         })) : IV = [], IV.push({
-           str: "\n"
-         }), IV.push({
-           str: "Can be crafted from:\n"
-         });
-         for (const VV of PV) "string" === typeof VV && (IV.push({
-           icon: VV,
-           style: {
-             fontSize: "1.5em"
- ... (98 more removed lines; see GitHub link above)
+         function qy(UU, oU) {
+           const yU = UU.filter((UU => Math.round(UU.position) === oU)).map((UU => Number.isInteger(UU.position) ? UU.key : `${UU.key} (${UU.position})`));
+           return yU.length > 0 ? yU.join("; ") : null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4249-L4302` → after: `L1531-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1531-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1531-L1539) · [Before (L4249-L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4249-L4302)

```diff
-       });
-       const cV = PV.need > 0 ? Math.min(PV.have / PV.need, 1) : 1;
-       return (0, ZV.jsxs)("div", {
-         ref: jV,
-         className: UP()("CupTile", {
-           Short: PV.missing > 0
-         }),
-         style: {
-           width: fV,
-           height: fV
-         },
-         "data-craft-ingredient": XV,
-         onPointerEnter: IV,
-         onPointerLeave: SV,
-         children: [(0, ZV.jsx)("div", {
-           className: "CupFill",
- ... (38 more removed lines; see GitHub link above)
+ 
+         function Ry(UU) {
+           const oU = new Map;
+           return null === UU || void 0 === UU || UU.points.forEach((UU => {
+             oU.set(UU.minute, UU)
+           })), oU
+         }
+ 
+         function Dy(UU) {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4304-L4357` → after: `L1541-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1541-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1541-L1589) · [Before (L4304-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4304-L4357)

```diff
-             items: PV,
-             amt: tV
-           } = VV, pV = 0;
-           const fV = [];
-           for (const IV of PV) {
-             const VV = XV(IV);
-             pV += VV, VV > 0 && fV.push(IV)
-           }
-           return 0 === fV.length && fV.push(PV[0]), {
-             shownItems: fV,
-             need: tV,
-             have: pV,
-             missing: Math.max(tV - pV, 0)
-           }
-         }))
-       }(bV, (VV => {
- ... (38 more removed lines; see GitHub link above)
+             active: oU,
+             payload: yU,
+             maxBucketMinute: qU,
+             totalSessions: RU,
+             comparisonLabel: DU,
+             clickable: VU,
+             lines: kU
+           } = UU;
+           const {
+             t: ZU
+           } = (0, pU.J)();
+           if (!oU || !yU || 0 === yU.length) return null;
+           const nU = yU[0].payload;
+           return (0, QU.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, QU.jsx)("div", {
+ ... (33 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4360-L4400` → after: `L1592-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1592-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1592-L1620) · [Before (L4360-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4360-L4400)

```diff
-       }), [UV]);
-       const vV = (VV, XV, PV) => {
-           var tV;
-           if ((0, RP.h)().has(gV)) return void(PV && clearInterval(DV.current));
-           const pV = null !== (tV = null === TV || void 0 === TV ? void 0 : TV.resultStackable) && void 0 !== tV && tV,
-             fV = JP(jV.gameBridge.latest("inventory").player),
-             {
-               qS: IV,
-               eS: SV,
-               amountAddedToSlot: ZV
-             } = jV.gameBridge.send("craftRecipe", {
-               name: gV,
-               hS: cV,
-               times: XV || VV && pV ? null : 1
-             });
-           if (IV > 0) {
- ... (25 more removed lines; see GitHub link above)
+ 
+         function Vy(UU) {
+           var oU, yU;
+           let {
+             title: RU,
+             hoverInfo: DU,
+             anchorId: VU,
+             status: kU,
+             curve: MU,
+             headerActions: ZU,
+             comparisonCurve: nU,
+             comparisonLabel: TU,
+             seriesLabel: hU,
+             onMinuteClick: PU,
+             verticalLabelFilters: mU = [],
+             verticalLabels: CU = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4402-L4419` → after: `L1622-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1622-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1622-L1632) · [Before (L4402-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4402-L4419)

```diff
-               const PV = bV.findIndex((XV => {
-                   let {
-                     items: PV
-                   } = XV;
-                   return PV.includes(VV.itemName)
-                 })),
-                 tV = null === (kV = iV.current) || void 0 === kV ? void 0 : kV.querySelector(`[data-craft-ingredient="${PV}"]`),
-                 pV = (0, ZP.f)(VV.idx);
-               tV && pV && XV.push({
-                 kind: "ingredient",
-                 itemName: VV.itemName,
-                 amount: VV.amount,
-                 eS: VV.idx,
-                 from: pV,
-                 to: (0, ZP.f)(tV),
-                 delayMs: Math.round(XV.length * cV),
- ... (2 more removed lines; see GitHub link above)
+               const qU = UU.find((UU => UU.value === oU));
+               return null !== (yU = null !== qU && void 0 !== qU ? qU : UU[0]) && void 0 !== yU ? yU : null
+             }(UU, null !== (yU = eU[oU]) && void 0 !== yU ? yU : null)
+           })), OU = [];
+           for (const qU of aU) null !== qU && OU.push(qU.value);
+           const JU = OU.length === aU.length ? function(UU, oU) {
+             let yU = UU;
+             for (const qU of oU) {
+               if (void 0 === yU) return [];
+               if (Array.isArray(yU)) return console.warn(`StudioDropoffChart got ${oU.length} filters for vertical labels nested less deeply`), [];
+               yU = yU[qU]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4421-L4429` → after: `L1634-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1634-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1634-L1645) · [Before (L4421-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4421-L4429)

```diff
-             let TV;
-             if (null !== SV && ZV > 0 && zV.current) {
-               const VV = XV.length > 0 ? XV[XV.length - 1].delayMs + .6 * LV : 0;
-               TV = {
-                 itemName: gV,
-                 amount: ZV,
-                 eS: SV,
-                 from: (0, ZP.f)(zV.current),
-                 delayMs: Math.round(VV)
+             return void 0 === yU ? [] : Array.isArray(yU) ? yU : (console.warn(`StudioDropoffChart got ${oU.length} filters for vertical labels nested more deeply`), [])
+           }(CU, OU) : [];
+           let GU;
+           rU.some((UU => UU.length > 0)) && (GU = (0, QU.jsx)(io, {
+             children: rU.map(((UU, oU) => 0 === UU.length ? null : (0, QU.jsx)(iU.c, {
+               options: UU,
+               value: aU[oU],
+               onChange: UU => {
+                 lU((yU => {
+                   const qU = [...yU];
+                   return qU[oU] = UU.value, qU
+                 }))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4431-L4468` → after: `L1647-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1647-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1647-L1848) · [Before (L4431-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4431-L4468)

```diff
-             }
-             wV(TV, VV && !pV ? SV : null, XV), gP.c.play("wood1", .5).rate(1.75)
-           }
-         },
-         DV = (0, pV.useRef)(null);
-       (0, pV.useEffect)((() => () => {
-         clearInterval(DV.current)
-       }), []);
-       const BV = (VV, XV) => {
-           vV(VV, !1, !1), clearInterval(DV.current), XV && (DV.current = setTimeout((() => {
-             DV.current = setInterval((() => {
-               vV(VV, !1, !0)
-             }), XV.intervalMs)
-           }), XV.initialDelayMs))
-         },
-         QV = () => {
- ... (22 more removed lines; see GitHub link above)
+             }, oU)))
+           }));
+           let YU = null !== ZU && void 0 !== ZU ? ZU : GU;
+           void 0 !== ZU && void 0 !== GU && (YU = (0, QU.jsxs)(QU.Fragment, {
+             children: [ZU, GU]
+           }));
+           const AU = yo.dropoff,
+             HU = wU.reduce(((UU, oU) => {
+               var yU, qU;
+               return Math.max(UU, null !== (yU = null === (qU = oU.curve) || void 0 === qU ? void 0 : qU.maxBucketMinute) && void 0 !== yU ? yU : 0)
+             }), null !== (oU = null === MU || void 0 === MU ? void 0 : MU.maxBucketMinute) && void 0 !== oU ? oU : 0),
+             bU = function(UU, oU, yU, qU) {
+               if ([UU, ...yU.map((UU => UU.curve))].every((UU => null === UU))) return [];
+               const RU = new Map;
+               null === oU || void 0 === oU || oU.survivalPercents.forEach(((UU, oU) => {
+                 RU.set(oU, UU)
+ ... (186 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4470-L4479` → after: `L1850-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1850-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1850-L1859) · [Before (L4470-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4470-L4479)

```diff
-       });
-       const [NV, RV] = (0, pV.useState)(0), [MV, AV] = (0, pV.useState)(null);
-       (0, pV.useEffect)((() => {
-         if (!0 === SV) {
-           RV(0);
-           const VV = setInterval((() => {
-             RV((VV => VV + 1))
-           }), 1e3);
-           return () => {
-             clearInterval(VV)
+ 
+         function ky(UU, oU) {
+           return "customGamePercentiles" === UU.type || "customGamePercentiles" === oU.type ? UU.type === oU.type : UU.gameAnalyticsId === oU.gameAnalyticsId
+         }
+ 
+         function My(UU) {
+           return {
+             p20: null,
+             p50: UU,
+             p80: null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4482-L4517` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1862-L1865) · [Before (L4482-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4482-L4517)

```diff
-         return () => {}
-       }), [SV]);
-       const xV = null === TV || void 0 === TV ? void 0 : TV.ingredientsCraftedFrom,
-         HV = (0, pV.useRef)(nV);
-       (0, pV.useEffect)((() => {
-         HV.current = nV
-       }), [nV]);
-       const mV = !(null === CV || void 0 === CV || !CV.hideIngredients);
-       (0, pV.useEffect)((() => {
-         var VV, XV;
-         if (!MV) return;
-         if (mV) return AV(null), void(null === (XV = HV.current) || void 0 === XV || XV.call(HV, !1));
-         const PV = MV[NV % MV.length];
-         null === (VV = HV.current) || void 0 === VV || VV.call(HV, !0, HP(PV, EV, null === xV || void 0 === xV ? void 0 : xV[PV]))
-       }), [MV, NV, EV, xV, mV]);
-       const VX = !!CV,
- ... (20 more removed lines; see GitHub link above)
+         const Zy = {
+             p20: null,
+             p50: null,
+             p80: null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4519-L4548` → after: `L1867-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1867-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1867-L1879) · [Before (L4519-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4519-L4548)

```diff
-           children: rV.map(((VV, XV) => {
-             const PV = VV.shownItems[NV % VV.shownItems.length];
-             return (0, ZV.jsx)(Xt, {
-               idx: XV,
-               status: VV,
-               shownItem: PV,
-               dim: WV,
-               onHoverStart: () => {
-                 AV(VV.shownItems)
-               },
-               onHoverEnd: () => {
-                 AV(null), null === nV || void 0 === nV || nV(!1)
-               },
-               onPadBack: sV
-             }, XV)
-           }))
- ... (14 more removed lines; see GitHub link above)
+           ny = 864e5;
+ 
+         function Ty(UU) {
+           const oU = (0, Ro.J)(UU.rankingWindow),
+             yU = UU.sessionDurationHistogram ? (0, Ro.S)(UU.sessionDurationHistogram.sessionCounts, UU.sessionDurationHistogram.maxBucketMinute) : null;
+           return {
+             endDay: UU.endDay,
+             kind: "game",
+             points: (0, Ro.T)(UU).map(hy),
+             ranking: {
+               avgDailyPlays: My(oU.avgDailyPlays),
+               avgSessionMs: My(oU.avgSessionMs),
+               sessionsPerPlayer: My(oU.sessionsPerPlayer)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4550-L4574` → after: `L1881-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1881-L1883) · [Before (L4550-L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4550-L4574)

```diff
-             onPointerUp: QV,
-             onPointerLeave: QV,
-             disabled: oV,
-             children: [YV && GV && !oV && !qV && (0, ZV.jsx)(oP.c, {
-               className: "CraftShortcutGlyph",
-               glyph: GV
-             }), (0, ZV.jsx)("div", {
-               ref: zV,
-               className: "DoCraftItem",
-               onPointerEnter: () => {
-                 XX.current = !0, null === nV || void 0 === nV || nV(!0, HP(gV, EV))
-               },
-               onPointerLeave: () => {
-                 XX.current = !1, null === nV || void 0 === nV || nV(!1)
-               },
-               children: (0, ZV.jsx)(IP.e, {
- ... (9 more removed lines; see GitHub link above)
+             dropoffCurve: null === yU ? null : {
+               maxBucketMinute: yU.maxBucketMinute,
+               survivalPercents: yU.points.map((UU => My(UU.percent)))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4576-L4731` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1885-L1886) · [Before (L4576-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4576-L4731)

```diff
-             disabled: oV,
-             children: [(0, ZV.jsx)("span", {
-               className: "CraftAllLabel",
-               children: OV("general:craftAll")
-             }), KV > 0 && (0, ZV.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", NP(KV)]
-             })]
-           })]
-         })]
-       })
-     }
- 
-     function tt(VV) {
-       let {
-         selectedIdx: XV,
- ... (140 more removed lines; see GitHub link above)
+             scope: null
+           }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4733-L4742` → after: `L1888-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1888-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1888-L1896) · [Before (L4733-L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4733-L4742)

```diff
-         VV.sort(((VV, XV) => VV.rank - XV.rank)), BV = VV.map((VV => {
-           let {
-             item: XV
-           } = VV;
-           return XV
-         }))
-       } else {
-         if (DV && DV.size > 0) {
-           const VV = dV.recipes.filter((VV => !VV.listed && DV.has(mP(VV))));
-           BV = BV.concat(VV)
+ 
+         function hy(UU) {
+           return {
+             dateMs: UU.dateMs,
+             plays: My(UU.plays),
+             uniquePlayers: My(UU.uniquePlayers),
+             avgSessionMs: My(UU.avgSessionMs),
+             sessionsPerPlayer: My(UU.sessionsPerPlayer)
+           }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4744-L4786` → after: `L1898-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1898-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1898-L1909) · [Before (L4744-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4744-L4786)

```diff
-         BV = (0, RP.l)(BV, zV, uV, vV), DV && (BV = (0, RP.k)(BV, DV, mP))
-       }
-       const oV = VV => BV.find((XV => mP(XV) === VV)),
-         hV = `${cV}|${LV}`,
-         [qV, GV] = (0, pV.useState)(null),
-         JV = (null === qV || void 0 === qV ? void 0 : qV.context) === hV ? qV.key : null,
-         NV = gV ? mP(gV) : null,
-         RV = null !== (PV = null !== (tV = oV(NV)) && void 0 !== tV ? tV : oV(JV)) && void 0 !== PV ? PV : BV[0],
-         MV = RV ? mP(RV) : null,
-         AV = RV ? {
-           name: RV.name,
-           hS: RV.hS
-         } : null;
-       fV && WV({
-         station: KV,
-         recipe: AV
- ... (27 more removed lines; see GitHub link above)
+ 
+         function Py(UU) {
+           const oU = UU.plays.data.length,
+             yU = Date.parse(`${UU.endDay}T00:00:00Z`),
+             qU = UU.plays.data.map(((qU, RU) => ({
+               dateMs: yU - (oU - 1 - RU) * ny,
+               plays: qU,
+               uniquePlayers: UU.uniquePlayers.data[RU],
+               avgSessionMs: UU.sessionMs.data[RU],
+               sessionsPerPlayer: UU.rankingWindow.sessionsPerPlayer
+             }))),
+             RU = UU.dropoffCurve;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4788-L4789` → after: `L1911-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1911-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1911-L1917) · [Before (L4788-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4788-L4789)

```diff
-             choose: () => {
-               SV(XV), (0, pP.n)(UV.current)
+             endDay: UU.endDay,
+             kind: "percentiles",
+             points: qU,
+             ranking: {
+               avgDailyPlays: UU.rankingWindow.dailyPlays,
+               avgSessionMs: UU.rankingWindow.sessionMs,
+               sessionsPerPlayer: UU.rankingWindow.sessionsPerPlayer
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4791-L4801` → after: `L1919-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1919-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1919-L1921) · [Before (L4791-L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4791-L4801)

```diff
-             craft: () => {
-               var VV, PV;
-               return SV(XV), mP(XV) !== mP(RV) ? (XX.current = {
-                 key: mP(XV),
-                 Zg: !0,
-                 afterRender: PX.current
-               }, !0) : null !== (VV = null === (PV = VX()) || void 0 === PV ? void 0 : PV.press("primary")) && void 0 !== VV && VV
-             },
-             stopCraft: () => {
-               var VV, XV;
-               XX.current ? XX.current.Zg = !1 : null === (VV = VX()) || void 0 === VV || null === (XV = VV.release) || void 0 === XV || XV.call(VV)
+             dropoffCurve: null === RU ? null : {
+               maxBucketMinute: RU.maxBucketMinute,
+               survivalPercents: RU.survivalPercents
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4803-L4804` → after: `L1923-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1923-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1923-L1957) · [Before (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4803-L4804)

```diff
-             refuse: () => {
-               mP(XV) !== mP(RV) && SV(XV), OV((VV => VV + 1))
+             scope: UU.scope
+           }
+         }
+ 
+         function py(UU) {
+           const oU = (0, Ro.c)(UU.ccu.data.length, UU);
+           return UU.ccu.data.map(((UU, yU) => ({
+             dateMs: oU[yU],
+             band: UU
+           })))
+         }
+ 
+         function my(UU) {
+           const oU = (0, Ro.c)(UU.ccu.data.length, UU);
+           return UU.ccu.data.map(((UU, yU) => ({
+             dateMs: oU[yU],
+ ... (19 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4911-L4994` → after: `L1987-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1987-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L1987-L2013) · [Before (L4911-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4911-L4994)

```diff
-       }
-       type(VV) {
-         this.pending = VV, clearTimeout(this.timer), this.Zg || this.defers() ? this.Zg || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
-       }
-       getTyped(VV) {
-         var XV;
-         return null !== (XV = this.pending) && void 0 !== XV ? XV : VV
-       }
-       isHeld() {
-         return this.Zg
-       }
-       setHeld(VV) {
-         this.Zg = VV, VV || this.flush()
-       }
-     }
- 
- ... (68 more removed lines; see GitHub link above)
+ 
+         function ly(UU, oU) {
+           const {
+             p20: yU,
+             p50: qU,
+             p80: RU
+           } = oU;
+           return null === UU || null === yU || null === qU || null === RU ? null : UU >= RU ? "topFifth" : UU >= qU ? "aboveMedian" : UU >= yU ? "belowMedian" : "bottomFifth"
+         }
+         const sy = {
+             currentPlayers: "studio-current-players",
+             playersOverTime: "studio-players-over-time",
+             ranks: "studio-ranks",
+             rankingMetrics: "studio-ranking-metrics",
+             historicalMetrics: "studio-historical-metrics",
+             totalPlays: "studio-total-plays",
+ ... (11 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4996-L5060` → after: `L2015-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2015-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2015-L2151) · [Before (L4996-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L4996-L5060)

```diff
-           children: [(0, ZV.jsx)("div", {
-             className: "CreativeCategoryIcon",
-             children: (0, ZV.jsx)(Tt, {
-               category: PV
-             })
-           }), (0, ZV.jsx)("span", {
-             children: fV(Lt(PV))
-           }), (0, ZV.jsx)(wV.e, {
-             name: IV ? "caret-up" : "caret-down"
-           })]
-         }), IV && (0, ZV.jsx)("div", {
-           className: "CreativeCategoryDropdownMenu",
-           children: XV.map((VV => (0, ZV.jsxs)("div", {
-             className: UP()("CreativeCategoryDropdownOption", {
-               Selected: PV === VV
-             }),
- ... (49 more removed lines; see GitHub link above)
+           ry = [{
+             key: "currentPlayers",
+             tab: "metrics",
+             anchorId: sy.currentPlayers,
+             label: "Current Players",
+             labelKey: "studio:sectionCurrentPlayers",
+             icon: "user-group",
+             shows: "players on at once on the last day listed, on average and at the busiest",
+             needs: "daily"
+           }, {
+             key: "playersOverTime",
+             tab: "metrics",
+             anchorId: sy.playersOverTime,
+             label: "Players Over Time",
+             labelKey: "studio:chartCcu",
+             icon: "user-friends",
+ ... (121 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L5062-L5088` → after: `L2153-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2153-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2153-L2156) · [Before (L5062-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L5062-L5088)

```diff
-       function dV(VV) {
-         kV(VV), XV.current.scrollTop = 0
-       }
-       const aV = [null, ...lV],
-         {
-           isTouchScreen: iV
-         } = (0, oV.k)(["isTouchScreen"]),
-         zV = !iV,
-         uV = (0, pV.useRef)(null),
-         [vV, DV] = (0, pV.useState)(0);
-       (0, pV.useEffect)((() => {
-         const VV = uV.current;
-         if (!VV) return;
-         const XV = new ResizeObserver((VV => {
-           DV(VV[0].contentRect.height)
-         }));
- ... (11 more removed lines; see GitHub link above)
+         function Oy(UU) {
+           return UU.replace(/\{\{days\}\}/g, "#").toLowerCase().replace(/\d+/g, "#").split(/[^a-z#]+/).filter((UU => "" !== UU)).map((UU => UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU)).join("")
+         }
+         const Jy = new Map(ry.map((UU => [Oy(UU.label), UU])));
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L5090-L5116` → after: `L2158-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2158-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2158-L2186) · [Before (L5090-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L5090-L5116)

```diff
-       function qV() {
-         BV.current = null
-       }
-       const GV = (0, pV.useRef)({
-         creativeSearchVal: SV,
-         setCreativeSearchVal: cV
-       });
-       GV.current = {
-         creativeSearchVal: SV,
-         setCreativeSearchVal: cV
-       };
-       const [JV] = (0, pV.useState)((() => new bt((VV => {
-         GV.current.setCreativeSearchVal(VV)
-       }), 250, fP.i))), NV = VV => {
-         var PV;
-         null === (PV = XV.current) || void 0 === PV || PV.classList.toggle("CreativeItemSlotsStale", VV)
- ... (11 more removed lines; see GitHub link above)
+         function Gy(UU) {
+           var oU;
+           return null !== (oU = ry.find((oU => oU.key === UU))) && void 0 !== oU ? oU : null
+         }
+ 
+         function Yy(UU) {
+           var oU;
+           return null !== (oU = Jy.get(Oy(UU))) && void 0 !== oU ? oU : null
+         }
+ 
+         function Qy(UU, oU) {
+           return UU.label.replace("{{days}}", String(oU))
+         }
+         const Ay = /^[.,;:!?]+/,
+           Hy = /(?:^|\s)(?:and|or|with|to|for|of|in|on|by|at|from|than|the|a|an|your)$/i;
+ 
+ ... (13 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L5118-L5188` → after: `L2188-L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2188-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2188-L2218) · [Before (L5118-L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L5118-L5188)

```diff
-           onEnter: JV.flush,
-           blurOnEnter: !0
-         }),
-         MV = (0, ZV.jsxs)("div", {
-           className: "CreateItemSlotsScrollable",
-           children: [iV && (0, ZV.jsxs)("div", {
-             className: "CreativeScrollButtons",
-             children: [(0, ZV.jsx)("div", {
-               className: "CreativeScrollButton Up",
-               onPointerDown: () => {
-                 hV("up")
-               },
-               onPointerLeave: qV,
-               onPointerUp: qV,
-               children: (0, ZV.jsx)(wV.e, {
-                 name: "arrow-up"
- ... (55 more removed lines; see GitHub link above)
+           Ly = 7;
+ 
+         function Iy(UU) {
+           let {
+             title: oU,
+             id: yU,
+             children: qU
+           } = UU;
+           return (0, QU.jsxs)("section", {
+             id: yU,
+             className: "StudioMetricsSection",
+             children: [(0, QU.jsx)("h2", {
+               className: "StudioMetricsSectionTitle",
+               children: oU
+             }), qU]
+           })
+ ... (15 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L5190-L5198` → after: `L2220-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2220-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2220-L2229) · [Before (L5190-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L5190-L5198)

```diff
-           }, null !== VV && void 0 !== VV ? VV : "all")))
-         }), (0, ZV.jsxs)("div", {
-           className: "CreativeItemSlotsMain",
-           children: [(0, ZV.jsxs)("div", {
-             className: "CreativeItemSlotsSearchRow",
-             children: [RV, !zV && (0, ZV.jsx)(nt, {
-               categories: aV,
-               selectedCategory: OV,
-               onSelect: dV
+           }) : (0, QU.jsxs)("div", {
+             className: VU()("StudioMetricCardChange", {
+               StudioMetricCardChangeUp: "up" === oU.value.direction,
+               StudioMetricCardChangeDown: "down" === oU.value.direction
+             }),
+             children: [(0, QU.jsx)(eU.c, {
+               name: "up" === oU.value.direction ? "caret-up" : "caret-down"
+             }), yU("studio:metricChangeVsPrevious", {
+               percent: oU.value.percent,
+               days: oU.comparisonDays
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L5309-L5318` → after: `L2232-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2232-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2232-L2259) · [Before (L5309-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L5309-L5318)

```diff
-         }), (0, ZV.jsx)(EP, {
-           className: "IronChestPasskeyEditor",
-           fS: SV,
-           onPasskeyUpdated: gV,
-           confirmText: "ironChest:changePasskey",
-           onConfirm: () => {
-             jV.gameBridge.send("changeIronChestPasskey", {
-               pos: [...XV],
-               fS: [...SV]
-             }), IV([...SV])
+         }
+         const jy = {
+           topFifth: "studio:comparisonPlacementTopFifth",
+           aboveMedian: "studio:comparisonPlacementAboveMedian",
+           belowMedian: "studio:comparisonPlacementBelowMedian",
+           bottomFifth: "studio:comparisonPlacementBottomFifth"
+         };
+ 
+         function Sy(UU) {
+           let {
+             comparison: oU
+           } = UU;
+           const {
+             t: yU
+           } = (0, pU.J)();
+           if (null === oU.formattedValue) return (0, QU.jsx)("div", {
+ ... (12 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L5320-L5396` → after: `L2261-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2261-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2261-L2280) · [Before (L5320-L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L5320-L5396)

```diff
-         })]
-       })
-     }
- 
-     function Kt(VV, XV) {
-       return "Iron" === VV.type && VV.ironChest.ownerDbId === XV
-     }
- 
-     function rt(VV) {
-       let {
-         variation: XV,
-         canCraft: PV,
-         show: tV,
-         creativeMounted: pV,
-         specialItemRef: fV,
-         draggedInfo: IV,
- ... (61 more removed lines; see GitHub link above)
+           const RU = oU.change;
+           if (null === RU || "unchanged" === RU.direction) return (0, QU.jsx)("div", {
+             className: "StudioMetricCardComparison",
+             children: yU("studio:metricVsComparison", {
+               label: oU.label,
+               value: oU.formattedValue
+             })
+           });
+           const DU = "up" === RU.direction;
+           return (0, QU.jsxs)("div", {
+             className: VU()("StudioMetricCardComparison", {
+               StudioMetricCardComparisonAhead: DU,
+               StudioMetricCardComparisonBehind: !DU
+             }),
+             children: [(0, QU.jsx)(eU.c, {
+               name: DU ? "caret-up" : "caret-down"
+ ... (4 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6195-L6408` → after: `L2284-L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2284-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2284-L2311) · [Before (L6195-L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6195-L6408)

```diff
-       };
-       (0, FV.c)("inventoryDropRequested", (VV => {
-         PV && JV !== bP.h && fX(JV, VV)
-       }));
-       const IX = (VV, XV) => {
-         let PV = XV;
-         if (XV === bP.h) {
-           if (!hV.current) return;
-           PV = hV.current.idx
-         }
-         const tV = HV(VV, PV);
-         if (tV && QV.current && (QV.current.idx === PV ? QV.current.idx = VV : QV.current.idx === VV && (QV.current.idx = PV)), tV && XV === bP.h) {
-           const VV = (0, ZP.i)(jV.gameBridge.latest("inventory"), PV);
-           hV.current = VV ? {
-             idx: PV,
-             name: VV.name,
- ... (198 more removed lines; see GitHub link above)
+ 
+         function dy(UU) {
+           let {
+             icon: oU,
+             iconImage: yU,
+             className: qU,
+             label: RU,
+             value: DU,
+             hoverInfo: kU,
+             change: MU,
+             comparison: ZU,
+             isPlaceholder: nU = !1
+           } = UU;
+           return (0, QU.jsxs)("div", {
+             className: VU()("StudioMetricCard", qU, {
+               StudioMetricCardPlaceholder: nU
+ ... (12 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6410-L6465` → after: `L2313-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2313-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2313-L2324) · [Before (L6410-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6410-L6465)

```diff
-                 className: "InvenBody",
-                 children: [(0, ZV.jsx)(rt, {
-                   variation: SV,
-                   canCraft: iV,
-                   show: PV,
-                   creativeMounted: YV,
-                   specialItemRef: hV,
-                   draggedInfo: QV.current,
-                   getSetHovering: XX,
-                   getPointerDownForIdx: mV,
-                   getPointerUpForIdx: VX,
-                   enchantingTablePosition: kX,
-                   enchantingTableBlockName: TX,
-                   selectedCraftable: cX,
-                   dispatchSelectedCraftable: VV => {
-                     bX(SV, VV)
- ... (40 more removed lines; see GitHub link above)
+                 className: "StudioMetricCardText",
+                 children: [(0, QU.jsxs)("div", {
+                   className: "StudioMetricCardLabel SmallTextLight",
+                   children: [RU, (0, QU.jsx)(IU.e, {
+                     hoverInfo: kU,
+                     placement: "top"
+                   })]
+                 }), (0, QU.jsx)("div", {
+                   className: "StudioMetricCardValue",
+                   children: DU
+                 }), void 0 !== MU && (0, QU.jsx)(By, {
+                   change: MU
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6478-L6528` → after: `L2328-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2328-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2328-L2356) · [Before (L6478-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6478-L6528)

```diff
-           })]
-         })]
-       })
-     }));
-     var pp = PV(1712),
-       fp = PV(146);
-     const Ip = (0, pV.memo)((function(VV) {
-       let {
-         show: XV,
-         onOpen: PV,
-         onClose: tV
-       } = VV;
-       const fV = (0, pV.useRef)(0),
-         SV = () => (0, pp.l)() && !(0, pp.s)() && fV.current <= 2;
-       XV = SV() && XV;
-       const gV = () => {
- ... (35 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function uy(UU) {
+           var oU, yU, RU, DU, VU, kU, nU, TU, hU, PU, CU, wU;
+           let {
+             game: KU,
+             comparisonSelection: lU,
+             comparisonStats: sU
+           } = UU;
+           const {
+             t: rU
+           } = (0, pU.J)(), {
+             userContext: aU,
+             isUserContextUpdating: OU
+           } = (0, mU.c)(), JU = (0, qU.useContext)(xy), [GU, YU] = (0, qU.useState)({
+ ... (13 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6530-L6537` → after: `L2358-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2358-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2358-L2361) · [Before (L6530-L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6530-L6537)

```diff
-             }), (0, ZV.jsx)(kV.I, {
-               className: "CantCtrlCrouchButtonWrapper",
-               onClick: () => {
-                 gV()
-               },
-               children: (0, ZV.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Nevermind"
+             })).catch((oU => {
+               console.error("Failed to load studio game stats", oU), UU || YU({
+                 status: "error",
+                 message: oU.errorMessageForUser ? rU(oU.errorMessageForUser, oU.errorMessageTranslationParams) : rU("studio:failedToLoadStats")
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6539-L6570` → after: `L2363-L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2363-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2363-L2397) · [Before (L6539-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6539-L6570)

```diff
-             })]
-           })]
-         })
-       })
-     }));
-     var Sp = PV(4170),
-       gp = PV(4192),
-       jp = PV(1634),
-       Zp = PV(5422),
-       cp = PV(1639),
-       bp = PV(4215),
-       kp = PV(5431),
-       Lp = PV(5433);
- 
-     function Tp(VV, XV) {
-       return (0, bp.i)(!0, VV, XV) ? () => {
- ... (16 more removed lines; see GitHub link above)
+             })), () => {
+               UU = !0
+             }
+           }), [OU, KU.gameAnalyticsId, tU, aU, rU]), (0, qU.useEffect)((() => {
+             if (OU) return;
+             let UU = !1;
+             return HU({
+               status: "loading"
+             }), LU.d.getGameCcu(aU, KU.gameAnalyticsId, zU).then((oU => {
+               UU || HU({
+                 status: "loaded",
+                 ccuStats: oU
+               })
+             })).catch((oU => {
+               console.error("Failed to load studio game ccu", oU), UU || HU({
+                 status: "error"
+ ... (19 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6572-L6586` → after: `L2399-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2399-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2399-L2445) · [Before (L6572-L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6572-L6586)

```diff
-               });
-               return (0, ZV.jsx)(cp.i, {
-                 title: pV ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
-                 textOpts: {
-                   title: {
-                     playerName: VV
-                   }
-                 },
-                 secondary: pV ? PV("ignore") : void 0,
-                 confirm: PV("block"),
-                 cancel: {
-                   text: "socialBar:notNow",
-                   onClick: XV
-                 },
-                 destructive: !0
+               }), [RU, ZU, oU, yU]), {
+                 ccuStatus: DU,
+                 ccuPoints: kU
+               }
+             }(lU, zU),
+             jU = "loaded" === GU.status ? GU.stats : null,
+             SU = (0, qU.useMemo)((() => jU ? (0, Ro.T)(jU) : []), [jU]),
+             dU = sU.data,
+             uU = (0, qU.useMemo)((() => {
+               const UU = (0, Ro.F)(SU, bU);
+               return {
+                 plays: wy((0, Ro.O)(UU, "plays"), Ky(dU, bU, "plays")),
+                 sessionsPerPlayer: wy((0, Ro.O)(UU, "sessionsPerPlayer"), Ky(dU, bU, "sessionsPerPlayer")),
+                 avgSessionMs: wy((0, Ro.O)(UU, "avgSessionMs"), Ky(dU, bU, "avgSessionMs"))
+               }
+             }), [SU, bU, dU]),
+ ... (31 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6589-L6966` → after: `L2455-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2455-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2455-L2467) · [Before (L6589-L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6589-L6966)

```diff
-             disableExitButton: !0,
-             unlockPointerKey: "exclusionAfterReport"
-           })
-         }(VV)
-       } : null
-     }
-     PV(4184);
-     const wp = (0, pV.memo)((function(VV) {
-       let {
-         show: XV,
-         onOpen: PV,
-         onClose: tV
-       } = VV;
-       const [fV, SV] = (0, pV.useState)(""), [gV, cV] = (0, pV.useState)(""), [bV, kV] = (0, pV.useState)(null), [LV, TV] = (0, pV.useState)(null), wV = (0, FV.h)("hiddenPlayerNames"), nV = {
-         kind: "worldCodeLine",
-         onSubmit: (VV, XV) => {
- ... (362 more removed lines; see GitHub link above)
+             mo = "customGamePercentiles" === lU.type ? rU("studio:comparisonCustomGamePercentiles") : lU.name,
+             Co = null === dU ? void 0 : mo;
+           let wo = Co;
+           void 0 !== Co && "percentiles" === (null === dU || void 0 === dU ? void 0 : dU.kind) && (wo = rU("studio:comparisonCurrentWindow", {
+             label: mo,
+             days: no
+           }));
+           const Ko = (UU, oU, yU) => {
+               if (null !== oU && null !== oU.p50) return {
+                 label: mo,
+                 formattedValue: yU(oU.p50),
+                 placement: ly(UU, oU),
+                 change: (0, Ro.y)(UU, oU.p50)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6968-L6999` → after: `L2469-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2469-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2469-L2475) · [Before (L6968-L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L6968-L6999)

```diff
-               const fV = tV % 60;
-               pV += Math.floor(tV / 60).toString().padStart(2, "0"), pV += ":", pV += fV.toString().padStart(2, "0"), BV.current.textContent = pV
-             }
-           };
-           VV();
-           const XV = setInterval(VV, 250);
-           return () => {
-             clearInterval(XV)
-           }
-         }), [qV, QV]), (0, EV.f)("showPetUi", (VV => {
-           let {
-             mobType: XV,
-             mobSettings: PV
-           } = VV;
-           vV.current = {
-             mobType: XV,
- ... (16 more removed lines; see GitHub link above)
+             },
+             Fo = (UU, oU) => {
+               var yU, qU;
+               return Ko(null !== (yU = null === fU || void 0 === fU ? void 0 : fU[UU]) && void 0 !== yU ? yU : null, null !== (qU = null === dU || void 0 === dU ? void 0 : dU.ranking[UU]) && void 0 !== qU ? qU : null, oU)
+             };
+           return (0, QU.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7001-L7003` → after: `L2477-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2477-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2477-L2506) · [Before (L7001-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7001-L7003)

```diff
-               className: "PetUIContainer",
-               children: [(0, ZV.jsxs)("div", {
-                 className: "PetUILeftSideContainer",
+               className: "StudioMetricsTabBody",
+               children: [(0, QU.jsx)(Iy, {
+                 title: rU("studio:sectionCurrentPlayers"),
+                 id: sy.currentPlayers,
+                 children: (0, QU.jsx)("div", {
+                   className: "StudioMetricsCharts",
+                   children: (0, QU.jsx)(Ho, {
+                     title: rU("studio:chartCcu"),
+                     anchorId: sy.playersOverTime,
+                     hoverInfo: rU("studio:chartCcuInfo"),
+                     status: Vo,
+                     points: XU,
+                     interval: "1m",
+                     colour: yo.ccu,
+                     formatValue: Ro.l,
+                     markers: oo,
+ ... (14 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7005-L7006` → after: `L2508-L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2508-L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2508-L2513) · [Before (L7005-L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7005-L7006)

```diff
-                   className: "PetUITitle",
-                   children: null !== (SV = null === (gV = vV.current) || void 0 === gV ? void 0 : gV.mobSettings.name) && void 0 !== SV ? SV : "Your Pet"
+                   className: "StudioMetricsBanner",
+                   children: (0, QU.jsx)("div", {
+                     children: rU("studio:rankingMetricsBanner", {
+                       range: Mo
+                     })
+                   })
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7008-L7009` → after: `L2515-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2515-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2515-L2536) · [Before (L7008-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7008-L7009)

```diff
-                   className: "PetUICanvasContainer",
-                   ref: oV
+                   className: "StudioMetricsGrid",
+                   children: KU.ranks.map((UU => {
+                     let {
+                       rankCategory: oU,
+                       rank: yU
+                     } = UU;
+                     const qU = function(UU, oU) {
+                         return "bloxd" === UU ? oU("studio:rankCategoryAllGames") : "playerSchematic" === UU ? oU("studio:rankCategoryCustomGames") : (0, ZU.pb)(UU)
+                       }(oU, rU),
+                       RU = null === yU ? void 0 : Ny.b[yU];
+                     return (0, QU.jsx)(dy, {
+                       icon: "trophy",
+                       iconImage: RU,
+                       className: void 0 !== RU ? `StudioMetricCardTopRank StudioMetricCardTopRank${yU}` : void 0,
+                       label: qU,
+                       value: null !== yU ? `#${(0,MU.J)(yU)}` : rU("studio:unranked"),
+ ... (6 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7011-L7041` → after: `L2538-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2538-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2538-L2574) · [Before (L7011-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7011-L7041)

```diff
-               }), (0, ZV.jsxs)("div", {
-                 className: "PetUIInformation",
-                 children: [!(0, Ct.K)(null === (jV = vV.current) || void 0 === jV ? void 0 : jV.mobSettings.petInfo.friendshipPoints) && (0, ZV.jsxs)("div", {
-                   className: "PetUIFriendshipPoints",
-                   children: [(0, ZV.jsx)("div", {
-                     className: "PetUIFriendshipPointsTitle",
-                     children: zV("mobAiPlugin:friendshipTitle")
-                   }), (0, ZV.jsx)("div", {
-                     className: "PetUIFriendshipHearts",
-                     children: Fp.e.getIconsFromFriendshipPoints(null !== (cV = vV.current.mobSettings.petInfo.friendshipPoints) && void 0 !== cV ? cV : 0).map(((VV, XV) => (0, ZV.jsx)("div", {
-                       className: "PetUIFriendshipHeart",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: VV,
-                         amount: 1
-                       })
-                     }, XV)))
- ... (15 more removed lines; see GitHub link above)
+               }), (0, QU.jsx)(Iy, {
+                 title: rU("studio:sectionRankingMetrics", {
+                   days: ko
+                 }),
+                 id: sy.rankingMetrics,
+                 children: (0, QU.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, QU.jsx)(dy, {
+                     icon: "joystick",
+                     label: rU("studio:metricAvgDailyPlays"),
+                     value: fU && null !== fU.avgDailyPlays ? (0, MU.J)(Math.round(fU.avgDailyPlays)) : "-",
+                     hoverInfo: rU("studio:metricAvgDailyPlaysInfo", {
+                       range: Mo
+                     }),
+                     change: po("avgDailyPlays"),
+                     comparison: Fo("avgDailyPlays", (UU => (0, MU.J)(Math.round(UU)))),
+ ... (21 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7043-L7047` → after: `L2576-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2576-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2576-L2594) · [Before (L7043-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7043-L7047)

```diff
-                 }), (0, ZV.jsxs)("div", {
-                   className: "PetUIHungry",
-                   children: [(0, ZV.jsx)("div", {
-                     className: "PetUIHungryTitle",
-                     children: zV("mobAiPlugin:hungerTitle")
+                 })
+               }), (0, QU.jsxs)(Iy, {
+                 title: rU("studio:sectionHistoricalMetrics"),
+                 id: sy.historicalMetrics,
+                 children: [(0, QU.jsx)("div", {
+                   className: "StudioMetricsRangeTabs",
+                   children: zy.map((UU => (0, QU.jsx)(FU.S, {
+                     active: bU === UU,
+                     onClick: () => {
+                       xU(UU)
+                     },
+                     children: rU("studio:lastNDays", {
+                       days: UU
+                     })
+                   }, UU)))
+                 }), "error" === GU.status && (0, QU.jsxs)("div", {
+ ... (3 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7049-L7066` → after: `L2596-L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2596-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2596-L2601) · [Before (L7049-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7049-L7066)

```diff
-                     className: "PetUIHungryCurrent",
-                     children: Fp.e.hungerLevelIcons[DV.current].map(((VV, XV) => (0, ZV.jsx)("div", {
-                       className: "PetUIHungryIcon",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: VV,
-                         amount: 1
-                       })
-                     }, XV)))
-                   }), (0, ZV.jsxs)("div", {
-                     className: "PetUIHungryLevel",
-                     children: [zV(Fp.e.hungerLevelTranslations[DV.current].translationKey), DV.current !== Fp.e.MobHungerLevel.Starving && !(0, Ct.K)(null === (bV = vV.current) || void 0 === bV ? void 0 : bV.mobSettings.petInfo.lastFedAt) && (0, ZV.jsxs)("div", {
-                       className: "PetUIHungryNext",
-                       children: [zV("mobAiPlugin:nextFeedIn", {
-                         state: zV(Fp.e.hungerLevelTranslations[DV.current + 1].translationKey)
-                       }), ":", " ", (0, ZV.jsx)("span", {
-                         ref: BV
- ... (2 more removed lines; see GitHub link above)
+                     children: GU.message
+                   }), (0, QU.jsx)(FU.e, {
+                     onClick: () => {
+                       IU((UU => UU + 1))
+                     },
+                     children: rU("general:tryAgain")
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7068-L7077` → after: `L2603-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2603-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2603-L2632) · [Before (L7068-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7068-L7077)

```diff
-                 }), (0, ZV.jsx)(MV.h, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, ZV.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: zV("mobAiPlugin:healthTooltip")
-                   }),
-                   children: (0, ZV.jsxs)("div", {
-                     className: UP()("PetUIQuickStatsItem", {
-                       Disabled: (0, Ct.K)(GV) || (0, Ct.K)(JV)
+                 }), (0, QU.jsxs)("div", {
+                   className: "StudioMetricsCharts",
+                   children: [(0, QU.jsx)(Ho, {
+                     title: rU("studio:metricTotalPlays"),
+                     hoverInfo: rU("studio:chartPlaysInfo"),
+                     anchorId: sy.totalPlays,
+                     status: qo,
+                     points: uU.plays,
+                     interval: "1d",
+                     colour: yo.plays,
+                     formatValue: MU.J,
+                     markers: oo,
+                     seriesLabel: KU.name,
+                     comparisonLabel: Co
+                   }), (0, QU.jsx)(Ho, {
+                     title: rU("studio:metricAvgSession"),
+ ... (14 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7079-L7093` → after: `L2634-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2634-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2634-L2654) · [Before (L7079-L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7079-L7093)

```diff
-                     children: [(0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: "Health",
-                         amount: 1
-                       })
-                     }), (0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (0, Ct.K)(GV) || (0, Ct.K)(JV) ? "" : (0, ZV.jsxs)(ZV.Fragment, {
-                         children: [Math.ceil(GV), (0, ZV.jsxs)("span", {
-                           className: "PetUIQuickStatsValueMax",
-                           children: ["/", Math.ceil(JV)]
-                         })]
-                       })
-                     })]
+                     anchorId: sy.sessionsPerPlayer,
+                     status: qo,
+                     points: uU.sessionsPerPlayer,
+                     interval: "1d",
+                     colour: yo.sessionsPerPlayer,
+                     formatValue: gU.g,
+                     allowDecimals: !0,
+                     markers: oo,
+                     seriesLabel: KU.name,
+                     comparisonLabel: wo
+                   })]
+                 })]
+               }), (0, QU.jsxs)(Iy, {
+                 title: rU("studio:sectionSessionDropoff"),
+                 id: sy.sessionDropoff,
+                 children: [(0, QU.jsx)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7095-L7104` → after: `L2656-L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2656-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2656-L2661) · [Before (L7095-L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7095-L7104)

```diff
-                 }), (0, ZV.jsx)(MV.h, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, ZV.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: zV("mobAiPlugin:attackDamageTooltip")
-                   }),
-                   children: (0, ZV.jsxs)("div", {
-                     className: UP()("PetUIQuickStatsItem", {
-                       Disabled: (0, Ct.K)(null === (kV = vV.current) || void 0 === kV ? void 0 : kV.mobSettings.attackDamage) || vV.current.mobSettings.attackDamage <= 0
+                 }), (0, QU.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, QU.jsx)(dy, {
+                     icon: "door-open",
+                     label: rU("studio:metricStayedSessions", {
+                       minutes: Ro.k
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7106-L7126` → after: `L2663-L2666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2663-L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2663-L2666) · [Before (L7106-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7106-L7126)

```diff
-                     children: [(0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: "Iron Sword",
-                         amount: 1
-                       })
-                     }), (0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (null === (LV = vV.current) || void 0 === LV ? void 0 : LV.mobSettings.attackDamage) || ""
-                     })]
-                   })
-                 }), (0, ZV.jsx)(MV.h, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, ZV.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
- ... (5 more removed lines; see GitHub link above)
+                     value: null === To ? "-" : (0, Ro.p)(To),
+                     hoverInfo: rU("studio:metricStayedSessionsInfo", {
+                       minutes: Ro.k,
+                       range: Zo
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7128-L7148` → after: `L2668-L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2668-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2668-L2675) · [Before (L7128-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7128-L7148)

```diff
-                     children: [(0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: "Stone Crossbow",
-                         amount: 1
-                       })
-                     }), (0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (null === (nV = vV.current) || void 0 === nV ? void 0 : nV.mobSettings.secondaryAttackDamage) || ""
-                     })]
-                   })
-                 }), (0, ZV.jsx)(MV.h, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, ZV.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
- ... (5 more removed lines; see GitHub link above)
+                     comparison: Ko(To, null !== (nU = null === iU || void 0 === iU ? void 0 : iU.percentStayedSessions) && void 0 !== nU ? nU : null, Ro.p),
+                     isPlaceholder: null === To
+                   }), (0, QU.jsx)(dy, {
+                     icon: "hourglass",
+                     label: rU("studio:metricMedianSession"),
+                     value: null === cU ? "-" : (0, Ro.w)(cU.medianMinute, null !== (TU = null === WU || void 0 === WU ? void 0 : WU.maxBucketMinute) && void 0 !== TU ? TU : 0),
+                     hoverInfo: rU("studio:metricMedianSessionInfo", {
+                       range: Zo
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7150-L7170` → after: `L2677-L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2677-L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2677-L2685) · [Before (L7150-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7150-L7170)

```diff
-                     children: [(0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: "Speed",
-                         amount: 1
-                       })
-                     }), (0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: null !== (sV = null === (YV = vV.current) || void 0 === YV || null === (UV = YV.mobSettings.baseRunningSpeed) || void 0 === UV ? void 0 : UV.toFixed(2)) && void 0 !== sV ? sV : ""
-                     })]
-                   })
-                 }), (0, ZV.jsx)(MV.h, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, ZV.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
- ... (5 more removed lines; see GitHub link above)
+                     comparison: Ko(null !== (hU = null === cU || void 0 === cU ? void 0 : cU.medianMinute) && void 0 !== hU ? hU : null, My(null !== (PU = null === iU || void 0 === iU ? void 0 : iU.medianMinute) && void 0 !== PU ? PU : null), (UU => {
+                       var oU, yU;
+                       return (0, Ro.w)(UU, null !== (oU = null === dU || void 0 === dU || null === (yU = dU.dropoffCurve) || void 0 === yU ? void 0 : yU.maxBucketMinute) && void 0 !== oU ? oU : 0)
+                     })),
+                     isPlaceholder: null === cU
+                   }), (0, QU.jsx)(dy, {
+                     icon: "fire",
+                     label: rU("studio:metricLongSessions", {
+                       minutes: Ro.g
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7172-L7309` → after: `L2687-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2687-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2687-L2693) · [Before (L7172-L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7172-L7309)

```diff
-                     children: [(0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, ZV.jsx)(IP.e, {
-                         itemName: "Saddle",
-                         amount: 1
-                       })
-                     }), (0, ZV.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: "Saddled" === (null === (lV = vV.current) || void 0 === lV ? void 0 : lV.mobSettings.metaInfo) ? (0, ZV.jsx)(wV.e, {
-                         name: "check"
-                       }) : ""
-                     })]
-                   })
-                 }), !(0, Ct.K)(null === (OV = vV.current) || void 0 === OV ? void 0 : OV.mobSettings.tameInfo) && (0, ZV.jsxs)(ZV.Fragment, {
-                   children: [(0, ZV.jsxs)("div", {
-                     className: "PetUIFood",
- ... (122 more removed lines; see GitHub link above)
+                     value: null === ho ? "-" : (0, Ro.p)(ho),
+                     hoverInfo: rU("studio:metricLongSessionsInfo", {
+                       minutes: Ro.g,
+                       range: Zo
+                     }),
+                     comparison: Ko(ho, null !== (CU = null === iU || void 0 === iU ? void 0 : iU.percentLongSessions) && void 0 !== CU ? CU : null, Ro.p),
+                     isPlaceholder: null === ho
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7466-L7486` → after: `L2716-L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2716-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2716-L2741) · [Before (L7466-L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7466-L7486)

```diff
-         const pV = [];
-         VV.includes(XV) && pV.push({
-           kind: "file",
-           path: XV,
-           name: Ap(XV),
-           depth: 0
-         });
-         const fV = (VV, XV) => {
-           const tV = [...VV.folders.entries()].sort(((VV, XV) => {
-             let [PV] = VV, [tV] = XV;
-             return PV.localeCompare(tV)
-           }));
-           for (const [IV, SV] of tV) {
-             const VV = PV.has(IV);
-             pV.push({
-               kind: "folder",
- ... (5 more removed lines; see GitHub link above)
+         const Xy = "_bloxd",
+           Ey = {
+             eventsPerPlayerPerMinute: 20,
+             positionsPerPlayerPerMinute: 120,
+             maxEventTypeLength: 64,
+             maxEventValueLength: 128,
+             maxGameCategoryIdLength: 128,
+             maxGameCategories: 20,
+             maxEventTypesPerCategory: 20,
+             maxEventValuesPerType: 50,
+             maxGameDistinctPositions: 1e5,
+             maxRoomDistinctPositions: 2e4
+           };
+ 
+         function Wy(UU) {
+           const oU = 6e4 * UU.bucketMinutes,
+ ... (10 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7488-L7574` → after: `L2743-L2766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2743-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2743-L2766) · [Before (L7488-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7488-L7574)

```diff
-           VV.files.sort(((VV, XV) => VV.localeCompare(XV)));
-           for (const PV of VV.files) pV.push({
-             kind: "file",
-             path: PV,
-             name: Ap(PV),
-             depth: XV
-           })
-         };
-         return fV(tV, 0), pV
-       }(EV, lV, OV);
-       (0, pV.useEffect)((() => {
-         FV((VV => {
-           const XV = new Set(VV);
-           let PV = !1;
-           for (const pV of Mp(tV)) PV = XV.delete(pV) || PV;
-           return PV ? XV : VV
- ... (71 more removed lines; see GitHub link above)
+           return yU
+         }
+ 
+         function cy(UU) {
+           const oU = 6e4 * UU.bucketMinutes,
+             yU = Math.round(zU[UU.period] / UU.bucketMinutes);
+           return Array.from({
+             length: yU
+           }, ((qU, RU) => ({
+             minuteMs: UU.eventCountEndBucketMs - (yU - 1 - RU) * oU,
+             eventCount: 0
+           })))
+         }
+ 
+         function iy(UU, oU) {
+           let {
+ ... (8 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7576-L7647` → after: `L2768-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2768-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2768-L2809) · [Before (L7576-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7576-L7647)

```diff
-             },
-             confirmText: "general:delete",
-             destructive: !0,
-             cancelText: "general:cancel",
-             middleScreenPopupContainerClassName: yp.c
-           }).getResult().then((XV => {
-             !0 === XV && eV(VV)
-           }))
-         };
-       return (0, ZV.jsxs)("div", {
-         className: "CodeEditorFileTree",
-         children: [(0, ZV.jsxs)("div", {
-           className: "FileTreeHeader",
-           children: [(0, ZV.jsx)("span", {
-             children: "Files"
-           }), fV && !rV && (0, ZV.jsx)(kV.o, {
- ... (56 more removed lines; see GitHub link above)
+             })),
+             DU = Object.keys(UU),
+             VU = [...new Set(Object.values(UU).flatMap((UU => Object.keys(UU))))].filter((UU => UU !== yU)),
+             kU = Object.fromEntries(Object.entries(UU).map((UU => {
+               let [yU, qU] = UU;
+               return [yU, Object.fromEntries(Object.entries(qU).map((UU => {
+                 let [yU, qU] = UU;
+                 const RU = Object.entries(qU).sort(((UU, oU) => {
+                   let [yU] = UU, [qU] = oU;
+                   return yU.localeCompare(qU)
+                 }));
+                 return [yU, {
+                   labels: RU.map((UU => {
+                     let [oU] = UU;
+                     return oU
+                   })),
+ ... (26 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7649-L7660` → after: `L2811-L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2811-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2811-L2813) · [Before (L7649-L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7649-L7660)

```diff
-             })]
-           }), Object.keys(YV).sort().map((VV => (0, ZV.jsx)(Pf, {
-             path: VV,
-             isActive: !1,
-             canRename: !1,
-             canDelete: !1,
-             onSelect: UV
-           }, VV))), SV.length > 0 && (0, ZV.jsxs)(ZV.Fragment, {
-             children: [(0, ZV.jsx)("div", {
-               className: "FileTreeHeader Secondary",
-               children: (0, ZV.jsx)("span", {
-                 children: "Plugins"
+             })).catch((UU => {
+               console.error(RU, UU), oU || VU({
+                 status: "error"
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7662-L7667` → after: `L2815-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2815-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2815-L2884) · [Before (L7662-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7662-L7667)

```diff
-             }), SV.map((VV => {
-               var XV;
-               const PV = Jp.f[VV],
-                 tV = Object.keys(null !== (XV = null === PV || void 0 === PV ? void 0 : PV.files) && void 0 !== XV ? XV : {
-                   "index.ts": ""
-                 }).sort(((VV, XV) => "index.ts" === VV ? -1 : "index.ts" === XV ? 1 : VV.localeCompare(XV)));
+             })), () => {
+               oU = !0
+             }
+           }), [yU, ...oU]), DU
+         }
+ 
+         function Uq() {
+           for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+           return oU.some((UU => "error" === UU.status)) ? "error" : oU.some((UU => "loading" === UU.status)) ? "loading" : "ready"
+         }
+         const oq = .8;
+ 
+         function yq(UU, oU) {
+           return UU > oU ? "reached" : UU >= oU * oq ? "near" : null
+         }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7669-L7681` → after: `L2886-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2886-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2886-L2889) · [Before (L7669-L7681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7669-L7681)

```diff
-                 children: [(0, ZV.jsx)("div", {
-                   className: "FileTreePluginName",
-                   children: (0, Qp.s)(VV)
-                 }), tV.map((XV => (0, ZV.jsx)(Pf, {
-                   path: XV,
-                   nested: !0,
-                   isActive: gV === VV && jV === XV,
-                   canRename: !1,
-                   onSelect: () => {
-                     bV(VV, XV)
-                   },
-                   canDelete: !1
-                 }, XV)))]
+                 className: VU()("StudioMetricsBanner", RU ? "StudioMetricsBannerError" : "StudioMetricsBannerWarning"),
+                 children: [(0, QU.jsx)(eU.c, {
+                   name: "triangle-exclamation"
+                 }), yU(`studioAnalyticsLimits:${oU}${RU?"Reached":"Near"}`)]
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7683-L7789` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2891) · [Before (L7683-L7789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7683-L7789)

```diff
-             }))]
-           })]
-         }), (0, ZV.jsx)("div", {
-           className: "FileTreeFooter",
-           children: (0, ZV.jsx)(kV.d, {
-             className: "FileTreeFooterButton",
-             onClick: sV,
-             children: CV(IV ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
-           })
-         })]
-       })
-     }));
- 
-     function Hp(VV) {
-       return VV > 0 ? {
-         className: "Indented",
- ... (91 more removed lines; see GitHub link above)
+             }))
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7824-L7878` → after: `L2894-L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2894-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2894-L2897) · [Before (L7824-L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7824-L7878)

```diff
-       });
-       const kV = Hp(tV);
-       return (0, ZV.jsxs)("div", {
-         className: UP()("FileTreeItem", kV.className, {
-           Active: pV,
-           Nested: cV
-         }),
-         style: kV.style,
-         children: [(0, ZV.jsx)(mp, {
-           depth: tV
-         }), (0, ZV.jsx)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           title: PV === XV ? void 0 : XV,
-           onClick: () => {
-             IV(XV)
- ... (39 more removed lines; see GitHub link above)
+         const Dq = "All Game Categories",
+           Vq = 120,
+           kq = 200,
+           Mq = 500;
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7880-L8055` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2899-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2899-L2900) · [Before (L7880-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L7880-L8055)

```diff
-     function Sf(VV, XV) {
-       var PV;
-       const tV = {
-           ...VV
-         },
-         pV = (0, Qp.b)(XV),
-         fV = (0, Qp.b)(tV);
-       if (Dp.k in tV && Dp.l in tV) {
-         const VV = null !== pV && void 0 !== pV ? pV : Dp.l,
-           PV = VV === Dp.k ? Dp.l : Dp.k;
-         var IV;
-         if (!(VV in tV)) tV[VV] = null !== (IV = XV[VV]) && void 0 !== IV ? IV : "";
-         return delete tV[PV], tV
-       }
-       var SV;
-       return pV && !(pV in tV) ? (fV || (tV[pV] = null !== (SV = XV[pV]) && void 0 !== SV ? SV : ""), tV) : (fV || pV || (tV[Dp.k] = null !== (PV = tV[Dp.k]) && void 0 !== PV ? PV : "", delete tV[Dp.l]), tV)
- ... (160 more removed lines; see GitHub link above)
+         function Zq(UU) {
+           return JSON.stringify([UU.game_category_id, UU.event_type, UU.event_value])
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8057-L8069` → after: `L2902-L2920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2902-L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2902-L2920) · [Before (L8057-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8057-L8069)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, pf.w)(this.handle))
-           } catch (VV) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", VV)
-           } finally {
-             this.recheckingDisk = !1
+ 
+         function nq(UU, oU) {
+           const yU = new Map,
+             qU = new Map;
+           UU.forEach((UU => {
+             yU.set(UU, 0), qU.set(UU, [])
+           })), oU.forEach((UU => {
+             var oU, RU;
+             yU.set(UU.toKey, (null !== (oU = yU.get(UU.toKey)) && void 0 !== oU ? oU : 0) + 1), null === (RU = qU.get(UU.fromKey)) || void 0 === RU || RU.push(UU.toKey)
+           }));
+           const RU = UU.filter((UU => 0 === yU.get(UU))),
+             DU = [];
+           for (let kU = 0; kU < RU.length; kU++) {
+             var VU;
+             const UU = RU[kU];
+             DU.push(UU), null === (VU = qU.get(UU)) || void 0 === VU || VU.forEach((UU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8072-L8115` → after: `L2924-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2924-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2924-L2930) · [Before (L8072-L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8072-L8115)

```diff
-       }
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, pf.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const XV = this.bridge.getLobbyFiles(),
-               PV = await (0, pf.w)(this.handle);
-             for (const VV of Object.keys(XV).filter(Rp.b)) {
-               if (PV[VV] === pf.i) return void this.bridge.setMessage(`Move ${VV} outside the linked folder before syncing its placeholder.`, "warning");
-               PV[VV] = Rp.f
-             }
-             if (ff(PV, XV)) {
-               for (const VV of Object.keys(XV).filter(Rp.b)) await (0, pf.L)(this.handle, VV, Rp.f);
-               return this.lastSynced = {
- ... (28 more removed lines; see GitHub link above)
+ 
+         function Tq(UU) {
+           let oU = 3735928559,
+             yU = 1103547991;
+           for (let qU = 0; qU < UU.length; qU++) {
+             const RU = UU.charCodeAt(qU);
+             oU = Math.imul(oU ^ RU, 2654435761), yU = Math.imul(yU ^ RU, 1597334677)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8118-L8195` → after: `L2934-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2934-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2934-L2942) · [Before (L8118-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8118-L8195)

```diff
-       }
-       async promptReconcile(VV) {
-         return await new Promise((XV => {
-           const PV = [{
-               choice: "local",
-               Button: kV.d,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: kV.d,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: kV.d,
- ... (62 more removed lines; see GitHub link above)
+         var hq = yU(1687),
+           Pq = yU(5675),
+           pq = yU(1782),
+           mq = yU(4972),
+           Cq = yU(7908),
+           wq = yU(7911);
+ 
+         function Kq(UU) {
+           return Zq(UU)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8197-L8214` → after: `L2944-L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2944-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2944-L2946) · [Before (L8197-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8197-L8214)

```diff
-       }
-       async onDiskFilesChanged(VV) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const XV = this.bridge.getLobbyFiles();
-         let PV = Sf(VV, this.lastSynced);
-         for (const fV in XV)
-           if ((0, Rp.b)(fV) && PV[fV] === pf.i) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const tV = Object.keys(PV).filter((VV => (0, Rp.b)(VV) && !(VV in XV)));
-         tV.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const fV of Object.keys(XV).filter(Rp.b))(fV in PV || tV.length > 0 || !(fV in this.lastSynced)) && (PV[fV] = Rp.f);
-         if (!ff(PV, VV)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(VV, PV), PV = Sf(await (0, pf.w)(this.handle), this.lastSynced)
-           } finally {
- ... (2 more removed lines; see GitHub link above)
+ 
+         function Fq(UU, oU) {
+           return Kq(UU) === Kq(oU)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8216-L8228` → after: `L2948-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2948-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2948-L2953) · [Before (L8216-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8216-L8228)

```diff
-         if (!ff(PV, this.lastSynced)) {
-           this.applying = !0;
-           try {
-             const VV = If(this.lastSynced, PV);
-             if (await this.pushDiskDeltaToLobby(PV, XV), null !== this.lastLobbySeen)
-               for (const PV of [...VV.creates, ...VV.updates, ...VV.deletes])(0, Rp.b)(PV) || (PV in XV ? this.lastLobbySeen[PV] = XV[PV] : delete this.lastLobbySeen[PV]);
-             this.lastSynced = {
-               ...PV
-             }
-           } catch (pV) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", pV), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
+ 
+         function eq(UU) {
+           return {
+             game_category_id: UU.game_category_id,
+             event_type: UU.event_type,
+             event_value: UU.event_value
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8231-L8235` → after: `L2956-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2956-L2958) · [Before (L8231-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8231-L8235)

```diff
-       }
-       async persistEntryRepair(VV, XV) {
-         if (this.handle) {
-           for (const PV of Object.keys(VV)) PV in XV || await (0, pf.y)(this.handle, PV);
-           for (const [PV, tV] of Object.entries(XV)) VV[PV] !== tV && await (0, pf.L)(this.handle, PV, tV)
+ 
+         function lq(UU) {
+           return "" === UU.event_value ? UU.event_type : `${UU.event_type}: ${UU.event_value}`
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8237-L8273` → after: `L2960-L2963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2960-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2960-L2963) · [Before (L8237-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8237-L8273)

```diff
-       }
-       async applyRemoteTreeToDisk(VV) {
-         if (!this.handle) return;
-         const XV = this.lastLobbySeen;
-         if (null === XV) return void(this.lastLobbySeen = {
-           ...VV
-         });
-         const PV = Object.keys(VV).filter((PV => XV[PV] !== VV[PV])),
-           tV = Object.keys(XV).filter((XV => !(XV in VV)));
-         if (0 !== PV.length || 0 !== tV.length) {
-           this.applying = !0;
-           try {
-             for (const XV of [...tV, ...PV]) try {
-               if (XV in VV) await (0, pf.L)(this.handle, XV, VV[XV]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [XV]: VV[XV]
- ... (21 more removed lines; see GitHub link above)
+ 
+         function sq(UU) {
+           var oU;
+           return null !== (oU = UU.alias) && void 0 !== oU ? oU : lq(UU)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8275-L8305` → after: `L2965-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2965-L2967) · [Before (L8275-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8275-L8305)

```diff
-       }
-       async renameLobbyEntryIfSwitched(VV, XV) {
-         const PV = function(VV, XV) {
-           const PV = (0, Qp.b)(VV),
-             tV = (0, Qp.b)(XV);
-           return PV && tV && PV !== tV ? {
-             from: PV,
-             to: tV
-           } : null
-         }(VV, XV);
-         return !!PV && (this.bridge.renameFile(PV.from, PV.to), await this.bridge.waitForLobbyPath(PV.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(VV) {
-         var XV;
-         const PV = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), VV);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function rq(UU, oU) {
+           return null === nq(UU, oU)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8307-L8388` → after: `L2969-L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2969-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2969-L2972) · [Before (L8307-L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8307-L8388)

```diff
-         const IV = this.bridge.getLobbyFiles();
-         for (const jV of Object.keys(VV))(0, Rp.b)(jV) || IV[jV] !== VV[jV] && await jf(this.bridge, jV, VV[jV]);
-         const SV = this.bridge.getLobbyFiles(),
-           gV = PV in SV ? PV : null !== (XV = (0, Qp.b)(SV)) && void 0 !== XV ? XV : Dp.k;
-         await this.bridge.ensureJoined(gV)
-       }
-       async pushDiskDeltaToLobby(VV, XV) {
-         const PV = this.bridge.getActivePath(),
-           tV = await this.renameLobbyEntryIfSwitched(XV, VV) ? this.bridge.getLobbyFiles() : XV,
-           pV = If(this.lastSynced, VV),
-           fV = gf(pV.deletes, tV).filter((VV => VV in tV));
-         for (const IV of pV.creates)(0, Rp.b)(IV) || (IV in this.bridge.getLobbyFiles() || (this.bridge.createFile(IV, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(IV, !0)), await jf(this.bridge, IV, VV[IV]));
-         for (const IV of fV)(0, Rp.b)(IV) ? await this.bridge.deleteSchematic(IV) : (this.bridge.deleteFile(IV), await this.bridge.waitForLobbyPath(IV, !1));
-         for (const IV of pV.updates)(0, Rp.b)(IV) || await jf(this.bridge, IV, VV[IV]);
- ... (66 more removed lines; see GitHub link above)
+         const aq = {
+             name: {
+               fontSize: 12,
+               fontWeight: 700
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8390-L8448` → after: `L2974-L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2974-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2974-L2980) · [Before (L8390-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8390-L8448)

```diff
-             children: "Retry preview"
-           })]
-         })]
-       })
-     }
-     var nf = PV(4945);
- 
-     function ef(VV) {
-       var XV;
-       let {
-         initialPath: PV,
-         onChanged: tV,
-         onClose: fV
-       } = VV;
-       const IV = "" === PV,
-         [SV, gV] = (0, pV.useState)(null),
- ... (43 more removed lines; see GitHub link above)
+             detail: {
+               fontSize: 11,
+               fontWeight: 400
+             },
+             value: {
+               fontSize: 11,
+               fontWeight: 400
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8450-L8452` → after: `L2982-L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2982-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L2982-L3037) · [Before (L8450-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8450-L8452)

```diff
-           } finally {
-             EV.current = !1, OV.current && YV(!1)
-           }
+           },
+           Oq = 3,
+           Jq = 10,
+           Gq = 8,
+           Yq = 64,
+           Qq = 200,
+           Aq = 11,
+           Hq = 700,
+           bq = 6,
+           xq = 18,
+           Nq = 3,
+           zq = 2,
+           vq = 14,
+           tq = 3,
+           gq = 8,
+           Lq = 2 * tq + 2,
+ ... (40 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8454-L8522` → after: `L3039-L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3039-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3039-L3264) · [Before (L8454-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8454-L8522)

```diff
-       }
-       return (0, ZV.jsxs)("div", {
-         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
-         children: [(0, ZV.jsx)("div", {
-           className: "PromptGenericPopupTitle SmallTextBold",
-           children: IV ? "New schematic" : bV ? "Rename schematic" : "Schematic"
-         }), UV && (0, ZV.jsx)("div", {
-           className: "InputGenericPopupError SmallTextLight",
-           role: "alert",
-           children: UV
-         }), !SV && !UV && (0, ZV.jsx)("div", {
-           className: "SmallTextLight",
-           children: "Loading schematic\u2026"
-         }), (0, ZV.jsxs)("fieldset", {
-           disabled: aV,
-           children: [IV || bV ? (0, ZV.jsxs)("label", {
- ... (53 more removed lines; see GitHub link above)
+ 
+         function Xq(UU) {
+           if (0 === UU.length) return 0;
+           return UU.reduce(((UU, oU) => UU + oU), 0) + Lq * (UU.length - 1)
+         }
+ 
+         function Eq(UU, oU, yU, qU) {
+           const RU = (UU + yU) / 2;
+           return ` C ${RU} ${oU} ${RU} ${qU} ${yU} ${qU}`
+         }
+ 
+         function Wq(UU) {
+           const {
+             tipX: oU,
+             tipY: yU
+           } = UU, qU = oU - gq, RU = UU.strokeWidth / 2 + tq;
+ ... (210 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8524-L8565` → after: `L3266-L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3266-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3266-L3340) · [Before (L8524-L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8524-L8565)

```diff
-               })]
-             }) : (0, ZV.jsxs)("div", {
-               className: "InputGenericPopupButtons",
-               children: [(0, ZV.jsx)(kV.d, {
-                 className: "InputGenericPopupButton",
-                 disabled: aV || !dV,
-                 onClick: () => {
-                   (0, nf.g)(lV.current)
-                 },
-                 children: "Upload Schematic"
-               }), (0, ZV.jsx)(kV.d, {
-                 className: "InputGenericPopupButton",
-                 disabled: aV || !dV,
-                 onClick: () => {
-                   !async function() {
-                     if (wV(!0), CV(""), !nV) try {
- ... (26 more removed lines; see GitHub link above)
+               }));
+               const pU = TU.centreX - TU.width / 2,
+                 CU = OU[oU];
+               return PU.push({
+                 x1: TU.centreX - rU(TU.centreX) - gq,
+                 x2: pU - gq + .5,
+                 y: CU
+               }), {
+                 edge: VU,
+                 fromKey: MU,
+                 toKey: ZU,
+                 strokeWidth: kU[oU],
+                 runs: PU,
+                 tipX: pU,
+                 tipY: CU,
+                 labelText: mU[oU],
+ ... (59 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8567-L8569` → after: `L3342-L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3342-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3342-L3343) · [Before (L8567-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8567-L8569)

```diff
-                     action: "upload",
-                     path: tV,
-                     base64: String(pV.result).split(",")[1]
+                     kind: "edge",
+                     edgeIndex: oU
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8571-L8622` → after: `L3345-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3345-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3345-L3359) · [Before (L8571-L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8571-L8622)

```diff
-                 }, pV.onerror = () => {
-                   console.error("Could not read schematic file", pV.error), OV.current && (YV(!1), CV("Could not read the selected file."))
-                 }, pV.readAsDataURL(PV)
-               }
-             })]
-           }) : FV ? (0, ZV.jsxs)(ZV.Fragment, {
-             children: [!bV && (0, ZV.jsx)(wf, {
-               path: PV,
-               revision: SV.revision
-             }), !bV && (0, ZV.jsxs)("p", {
-               className: "SchematicDetails SmallTextLight",
-               children: [Math.ceil(FV.byteSize / 1024), " KB \xb7 ", FV.dimensions.join(" \xd7 "), " blocks"]
-             }), (0, ZV.jsx)("div", {
-               className: "InputGenericPopupButtons",
-               children: bV ? (0, ZV.jsxs)(ZV.Fragment, {
-                 children: [(0, ZV.jsx)(kV.d, {
- ... (36 more removed lines; see GitHub link above)
+                 },
+                 onPointerLeave: nU,
+                 children: [void 0 !== UU.edge.tooltip && (0, QU.jsx)("title", {
+                   children: UU.edge.tooltip
+                 }), (0, QU.jsx)("path", {
+                   className: "StudioEventGraphEdgeLine",
+                   d: RU,
+                   strokeWidth: UU.strokeWidth
+                 }), (0, QU.jsx)("polygon", {
+                   className: "StudioEventGraphEdgeArrow",
+                   points: Wq(UU)
+                 }), (0, QU.jsx)("path", {
+                   className: "StudioEventGraphEdgeHitArea",
+                   d: RU,
+                   strokeWidth: Math.max(UU.strokeWidth, 10)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8624-L8862` → after: `L3361-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3361-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3361-L3367) · [Before (L8624-L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8624-L8862)

```diff
-               })
-             })]
-           }) : SV && (0, ZV.jsx)("div", {
-             className: "SmallTextLight",
-             children: "This schematic is no longer in the project."
-           })]
-         })]
-       })
-     }
- 
-     function sf(VV) {
-       if ("string" !== typeof VV) return null;
-       try {
-         const XV = JSON.parse(VV);
-         return (0, Qp.i)(null === XV || void 0 === XV ? void 0 : XV.worldCodeEngine) && "boolean" === typeof XV.engineLocked && function(VV) {
-           if (null === VV) return !0;
- ... (223 more removed lines; see GitHub link above)
+               }, `StudioEventGraphEdge-${UU.fromKey}-${UU.toKey}`)
+             })), oU.edges.map(((UU, oU) => (0, QU.jsxs)("g", {
+               "data-edge-index": oU,
+               className: VU()("StudioEventGraphEdgeLabel", {
+                 StudioEventGraphEdgeLabelHighlighted: TU(UU, oU),
+                 StudioEventGraphEdgeLabelDimmed: null !== qU && !TU(UU, oU),
+                 StudioEventGraphEdgeLabelPending: !0 === UU.edge.isPending
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8864-L8865` → after: `L3369-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3369-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3369-L3373) · [Before (L8864-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8864-L8865)

```diff
-               onClick: () => {
-                 IV() || pV(VV)
+               onPointerEnter: () => {
+                 ZU({
+                   kind: "edge",
+                   edgeIndex: oU
+                 })
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8867-L8874` → after: `L3375-L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3375-L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3375-L3390) · [Before (L8867-L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8867-L8874)

```diff
-               children: [fV && (0, ZV.jsx)(wV.e, {
-                 name: "grip-dots-vertical",
-                 className: "PanelTabGrip"
-               }), (0, ZV.jsx)(wV.e, {
-                 name: jV ? "pause" : yf[VV]
-               }), (0, ZV.jsx)("span", {
-                 className: "PanelTabTitle",
-                 children: jV ? SV("codeEditorPanels:worldPaused") : XV
+               onPointerLeave: nU,
+               children: [void 0 !== UU.edge.tooltip && (0, QU.jsx)("title", {
+                 children: UU.edge.tooltip
+               }), (0, QU.jsx)("rect", {
+                 x: UU.labelCentreX - UU.labelWidth / 2,
+                 y: UU.labelCentreY - UU.labelHeight / 2,
+                 width: UU.labelWidth,
+                 height: UU.labelHeight
+               }), (0, QU.jsx)("text", {
+                 x: UU.labelCentreX,
+                 y: UU.labelCentreY,
+                 fontSize: Aq,
+                 fontWeight: Hq,
+                 textAnchor: "middle",
+                 dominantBaseline: "central",
+                 children: UU.labelText
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8876-L8880` → after: `L3392-L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3392-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3392-L3394) · [Before (L8876-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8876-L8880)

```diff
-             }), gV && (0, ZV.jsx)("button", {
-               type: "button",
-               className: "PanelTabClose",
-               "aria-label": SV("codeEditorPanels:closeTab", {
-                 panel: XV
+             }, `StudioEventGraphEdgeLabel-${UU.fromKey}-${UU.toKey}`))), null !== DU && (0, QU.jsx)("path", {
+               className: VU()("StudioEventGraphEdgeDraft", {
+                 StudioEventGraphEdgeDraftInvalid: null !== kU && !MU
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8882-L8968` → after: `L3396-L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3396-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3396-L3405) · [Before (L8882-L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8882-L8968)

```diff
-               onClick: gV,
-               children: (0, ZV.jsx)(wV.e, {
-                 name: "xmark"
-               })
-             })]
-           }, VV)
-         }))
-       })
-     }
-     const Hf = [
-         ["worldView", "max(18rem, 40%)"],
-         ["docs", "40%"],
-         ["ai", "max(18rem, 36%)"],
-         ["chat", "max(16rem, 24%)"]
-       ],
-       mf = ["ai", "docs"];
- ... (71 more removed lines; see GitHub link above)
+               d: DU
+             }), oU.nodes.map((UU => (0, QU.jsxs)("g", {
+               "data-node-key": UU.key,
+               className: VU()("StudioEventGraphNode", {
+                 StudioEventGraphNodeDraftSource: RU === UU.key,
+                 StudioEventGraphNodeHighlighted: hU(UU),
+                 StudioEventGraphNodeDropTarget: kU === UU && MU,
+                 StudioEventGraphNodeDropTargetInvalid: kU === UU && !MU,
+                 StudioEventGraphNodePending: !0 === UU.node.isPending,
+                 StudioEventGraphNodeOpened: !0 === UU.node.isOpened
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8970-L9162` → after: `L3407-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3407-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3407-L3431) · [Before (L8970-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L8970-L9162)

```diff
-               children: (0, ZV.jsxs)("div", {
-                 className: "CodeEditorPanelGroup",
-                 "data-group-front": SV,
-                 children: [TV && (0, ZV.jsx)(xf, {
-                   ids: VV.ids,
-                   front: SV,
-                   closers: IV,
-                   activate: bV,
-                   onPress: gV ? jV : void 0,
-                   consumeClick: cV
-                 }), (0, ZV.jsx)("div", {
-                   className: "CodeEditorPanelGroupBody",
-                   children: VV.ids.map((VV => (0, ZV.jsx)(XI, {
-                     id: VV,
-                     host: fV(VV),
-                     front: VV === SV
- ... (177 more removed lines; see GitHub link above)
+               onPointerEnter: () => {
+                 ZU({
+                   kind: "node",
+                   key: UU.key
+                 })
+               },
+               onPointerLeave: nU,
+               children: [void 0 !== UU.node.tooltip && (0, QU.jsx)("title", {
+                 children: UU.node.tooltip
+               }), (0, QU.jsx)("rect", {
+                 x: UU.centreX - UU.width / 2,
+                 y: UU.centreY - UU.height / 2,
+                 width: UU.width,
+                 height: UU.height
+               }), UU.textLines.map(((oU, yU) => (0, QU.jsx)("text", {
+                 className: iq[oU.kind],
+ ... (9 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9169-L9339` → after: `L3435-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3435-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3435-L3438) · [Before (L9169-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9169-L9339)

```diff
-     function bI(VV, XV, PV) {
-       var tV, pV;
-       return null !== (tV = null !== (pV = VV.find((VV => Math.abs(XV - VV.x) <= 20 && Math.abs(PV - VV.y) <= 20))) && void 0 !== pV ? pV : VV.find((VV => "tab" === VV.kind && (VV => {
-         let {
-           left: tV,
-           top: pV,
-           width: fV,
-           height: IV
-         } = VV;
-         return XV >= tV && XV <= tV + fV && PV >= pV && PV <= pV + IV
-       })(VV.preview)))) && void 0 !== tV ? tV : null
-     }
-     const kI = {
-       left: {
-         name: "arrow-left"
-       },
- ... (155 more removed lines; see GitHub link above)
+         function UR(UU) {
+           let {
+             isFullscreen: oU,
+             onClick: yU
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9341-L9359` → after: `L3440-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3440-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3440-L3463) · [Before (L9341-L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9341-L9359)

```diff
-         let cV = null;
-         gV.current = !1;
-         const bV = XV => {
-             if (XV.pointerId === pV) {
-               if (!cV) {
-                 if (Math.hypot(XV.clientX - jV, XV.clientY - ZV) < 6) return;
-                 const {
-                   layout: PV,
-                   shown: pV
-                 } = IV.current, fV = sI(tV);
-                 cV = {
-                   id: VV,
-                   x: 0,
-                   y: 0,
-                   main: fV.main,
-                   code: fV.code,
- ... (3 more removed lines; see GitHub link above)
+           const {
+             t: qU
+           } = (0, pU.J)();
+           return (0, pq.h)() ? (0, QU.jsx)(To, {
+             icon: oU ? "compress" : "expand",
+             label: qU(oU ? "Exit Fullscreen" : "Fullscreen"),
+             onClick: yU
+           }) : null
+         }
+ 
+         function oR(UU, oU, yU) {
+           return UU + (oU - UU) * yU
+         }
+ 
+         function yR(UU, oU, yU) {
+           const qU = oU.nodes.map((oU => {
+ ... (8 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9361` → after: `L3465-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3465-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3465-L3515) · [Before (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9361)

```diff
-               XV.preventDefault(), cV = {
+             })),
+             RU = UU => JSON.stringify([UU.fromKey, UU.toKey]),
+             DU = new Map(UU.edges.map((UU => [RU(UU), UU]))),
+             VU = oU.edges.map((qU => {
+               var VU;
+               const kU = null !== (VU = DU.get(RU(qU))) && void 0 !== VU ? VU : function(UU, oU, yU) {
+                   var qU, RU;
+                   const DU = oU.nodesByKey.get(UU.fromKey),
+                     VU = oU.nodesByKey.get(UU.toKey),
+                     kU = null !== (qU = yU.nodesByKey.get(UU.fromKey)) && void 0 !== qU ? qU : DU,
+                     MU = null !== (RU = yU.nodesByKey.get(UU.toKey)) && void 0 !== RU ? RU : VU,
+                     ZU = kU.centreX + kU.width / 2,
+                     nU = kU.centreY + UU.runs[0].y - DU.centreY,
+                     TU = MU.centreX - MU.width / 2,
+                     hU = MU.centreY + UU.tipY - VU.centreY;
+                   return {
+ ... (35 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9363-L9450` → after: `L3517-L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3517-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3517-L3540) · [Before (L9363-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9363-L9450)

```diff
-                 x: XV.clientX,
-                 y: XV.clientY,
-                 target: bI(cV.guides, XV.clientX, XV.clientY)
-               }, fV(cV)
-             }
-           },
-           kV = XV => {
-             if (XV.pointerId !== pV) return;
-             const PV = cV && bI(cV.guides, XV.clientX, XV.clientY);
-             wV(), TV(), PV && IV.current.onDrop(VV, PV.place, PV.keepsCodeRoom)
-           },
-           LV = VV => {
-             VV.pointerId === pV && nV()
-           },
-           TV = () => {
-             setTimeout((() => {
- ... (72 more removed lines; see GitHub link above)
+                 strokeWidth: oR(kU.strokeWidth, qU.strokeWidth, yU),
+                 runs: qU.runs.map(((UU, oU) => {
+                   const qU = MU[oU];
+                   return {
+                     x1: oR(qU.x1, UU.x1, yU),
+                     x2: oR(qU.x2, UU.x2, yU),
+                     y: oR(qU.y, UU.y, yU)
+                   }
+                 })),
+                 tipX: oR(kU.tipX, qU.tipX, yU),
+                 tipY: oR(kU.tipY, qU.tipY, yU),
+                 labelCentreX: oR(kU.labelCentreX, qU.labelCentreX, yU),
+                 labelCentreY: oR(kU.labelCentreY, qU.labelCentreY, yU),
+                 labelWidth: oR(kU.labelWidth, qU.labelWidth, yU),
+                 labelHeight: oR(kU.labelHeight, qU.labelHeight, yU)
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9452-L9531` → after: `L3542-L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3542-L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3542-L3548) · [Before (L9452-L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9452-L9531)

```diff
-       }(kV.values())), (0, pV.useLayoutEffect)((() => {
-         var VV;
-         LV.current = SV, null === (VV = TV.current) || void 0 === VV || VV.call(TV), TV.current = null
-       }), [SV]);
-       const [wV, nV] = (0, pV.useState)(null);
-       (0, pV.useEffect)((() => {
-         if (!wV) return;
-         const VV = setTimeout((() => {
-           nV(null)
-         }), 5e3);
-         return () => {
-           clearTimeout(VV)
-         }
-       }), [wV]);
-       const eV = (0, pV.useCallback)(((VV, XV) => {
-           nV({
- ... (64 more removed lines; see GitHub link above)
+         const qR = 12,
+           RR = 4,
+           DR = 500;
+ 
+         function VR(UU, oU, yU, qU, RU) {
+           const DU = Math.min(RR, Math.max(RU, UU.scale * oU)),
+             VU = DU / UU.scale;
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9533-L9536` → after: `L3550-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3550-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3550-L3552) · [Before (L9533-L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9533-L9536)

```diff
-             left: PV("left"),
-             right: tV ? `min(${PV("right")}, calc(70% - ${PV("left")}))` : PV("right"),
-             top: VI(XV("top")),
-             bottom: VI(XV("bottom"))
+             x: yU - (yU - UU.x) * VU,
+             y: qU - (qU - UU.y) * VU,
+             scale: DU
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9538-L9652` → after: `L3554-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3554-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3554-L3559) · [Before (L9538-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9538-L9652)

```diff
-         }(WV),
-         iV = VV => WV[VV].length > 0 && (0, ZV.jsx)(PI, {
-           dock: VV,
-           groups: WV[VV],
-           groupKey: dV,
-           size: aV[VV],
-           hostFor: EV,
-           closers: rV,
-           worldExpanded: PV,
-           movable: jV,
-           onPress: UV,
-           consumeClick: CV,
-           activate: Af,
-           hint: wV
-         });
-       return (0, ZV.jsxs)(ZV.Fragment, {
- ... (99 more removed lines; see GitHub link above)
+         }
+ 
+         function kR(UU, oU) {
+           return {
+             x: (UU.x - oU.x) / oU.scale,
+             y: (UU.y - oU.y) / oU.scale
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9654-L9765` → after: `L3561-L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3561-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3561-L3606) · [Before (L9654-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9654-L9765)

```diff
-         }), tV && (0, ZV.jsx)(OI, {
-           label: fV("codeEditorAiHints:toggle"),
-           hint: fV("codeEditorAiHints:toggleHint"),
-           checked: tV.shown,
-           onChange: tV.setShown
-         }), tV && gV && (0, ZV.jsx)(OI, {
-           label: fV("aiHelperSafetyCheck:toggle"),
-           hint: fV("aiHelperSafetyCheck:toggleHint"),
-           checked: !0 === SV,
-           onChange: Kf.f
-         }), tV && Ff.f.canChange && (0, ZV.jsx)(OI, {
-           label: fV("codeEditorAiKeySafetyCheck:toggle"),
-           hint: fV("codeEditorAiKeySafetyCheck:toggleHint"),
-           checked: IV,
-           onChange: Kf.c
-         }), (0, ZV.jsx)(FI, {}), pV && (0, ZV.jsxs)("div", {
- ... (96 more removed lines; see GitHub link above)
+         }
+ 
+         function MR(UU, oU) {
+           const [yU, RU] = (0, qU.useState)(null), [DU, VU] = (0, qU.useState)(null), [kU, MU] = (0, qU.useState)(1), ZU = (0, qU.useRef)(null), nU = (0, qU.useRef)({
+             layout: null,
+             view: null
+           });
+           (0, qU.useLayoutEffect)((() => {
+             const oU = nU.current,
+               yU = ZU.current;
+             if (ZU.current = null, null === oU.layout || null === oU.view || null === UU || ! function(UU, oU) {
+                 return oU.nodes.some((oU => UU.nodesByKey.has(oU.key)))
+               }(oU.layout, UU)) return RU(null), void VU(null);
+             const qU = null === yU ? void 0 : oU.layout.nodesByKey.get(yU),
+               DU = null === yU ? void 0 : UU.nodesByKey.get(yU);
+             let kU = oU.view;
+ ... (30 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9767-L9787` → after: `L3608-L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3608-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3608-L3611) · [Before (L9767-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9767-L9787)

```diff
-             }),
-             unlockPointerKey: "winterGameJam",
-             middleScreenPopupContainerClassName: yp.c
-           })
-         }({
-           onPublish: () => {
-             fV.current("Holiday")
-           }
-         })
-       };
-       return (0, pV.useEffect)((() => {
-         const VV = () => {
-           !0 === iV.l.getItem(iI) || zI.some((VV => null !== (0, WI.q)(VV))) || jp.NotificationProvider.hasPopup() || IV()
-         };
-         let XV = setTimeout(VV, 0);
-         const PV = () => {
- ... (5 more removed lines; see GitHub link above)
+             }(UU, oU.width, oU.height),
+             hU = null !== yU && void 0 !== yU ? yU : TU,
+             PU = null === TU ? .01 : Math.min(TU.scale, 1) / 2,
+             pU = (mU = kU) < .5 ? 4 * mU * mU * mU : 1 - (-2 * mU + 2) ** 3 / 2;
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9789-L9892` → after: `L3613-L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3613-L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3613-L3624) · [Before (L9789-L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9789-L9892)

```diff
-           clearTimeout(XV), pV(), fV(), null === (VV = tV.current) || void 0 === VV || VV.tearDownNotification()
-         }
-       }), []), (0, ZV.jsxs)(kV.d, {
-         className: "CodeEditorButton WinterGameJamButton",
-         ariaLabel: PV("winterGameJam:button"),
-         onClick: IV,
-         children: [(0, ZV.jsx)(wV.e, {
-           name: "snowflake"
-         }), (0, ZV.jsx)("span", {
-           className: "WinterGameJamButtonLabel",
-           children: PV("winterGameJam:button")
-         })]
-       })
-     }
-     var vI = PV(124),
-       DI = PV(39457),
- ... (88 more removed lines; see GitHub link above)
+           const CU = (0, qU.useMemo)((() => null === UU || null === DU ? UU : yR(DU.from, UU, pU)), [UU, DU, pU]),
+             wU = null !== hU && null !== DU ? function(UU, oU, yU) {
+               return {
+                 x: oR(UU.x, oU.x, yU),
+                 y: oR(UU.y, oU.y, yU),
+                 scale: oR(UU.scale, oU.scale, yU)
+               }
+             }(DU.fromView, hU, pU) : hU;
+           return (0, qU.useLayoutEffect)((() => {
+             nU.current = {
+               layout: CU,
+               view: wU
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9894-L9904` → after: `L3626-L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3626-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3626-L3634) · [Before (L9894-L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9894-L9904)

```diff
-           },
-           maxLength: OV.md,
-           rows: 1,
-           placeholder: IV ? PV("touchOnly" === (0, vI.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
-             channel: IV.channelName
-           }) : PV("codeEditorChat:placeholder"),
-           before: IV && (0, ZV.jsx)("button", {
-             type: "button",
-             className: "CodeEditorChatChannel",
-             style: {
-               backgroundColor: IV.elementBgColor
+           })), {
+             view: hU,
+             minScale: PU,
+             isFitted: null === yU,
+             drawnLayout: CU,
+             drawnView: wU,
+             moveView: RU,
+             fitView: () => {
+               RU(null)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9906-L9907` → after: `L3636-L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3636-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3636-L3637) · [Before (L9906-L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9906-L9907)

```diff
-             onClick: () => {
-               BI.e.selectNextChannel(), XV.current.focus()
+             zoomAboutCentre: UU => {
+               null !== hU && RU(VR(hU, UU, oU.width / 2, oU.height / 2, PU))
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9909-L10209` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3639) · [Before (L9909-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L9909-L10209)

```diff
-             children: (0, ZV.jsx)(lV.b, {
-               text: IV.elementContent
-             })
-           }),
-           onKeyDown: VV => {
-             const XV = SV === jV.current.text;
-             if ("ArrowUp" !== VV.key && "ArrowDown" !== VV.key || !XV && "" !== SV) "Tab" === VV.key && !VV.shiftKey && IV && (VV.preventDefault(), BI.e.selectNextChannel());
-             else {
-               VV.preventDefault();
-               const PV = XV ? jV.current.stepsBack : 0;
-               jV.current = (0, BI.j)(PV + ("ArrowUp" === VV.key ? 1 : -1)), gV(jV.current.text)
-             }
-           }
-         })]
-       })
-     }
- ... (285 more removed lines; see GitHub link above)
+             editAnchorKey: ZU
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10212-L10458` → after: `L3642-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3642-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3642-L3643) · [Before (L10212-L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10212-L10458)

```diff
-       }(), rV = (0, gV.k)("hideCoordinates"), WV = (0, FV.h)("localPlayerAlive"), dV = !WV || eV;
-       (0, pV.useEffect)((() => {
-         WV || nV()
-       }), [WV, nV]), (0, pV.useEffect)((() => {
-         !dV && fV && PV || UV(!1)
-       }), [dV, fV, PV, UV]);
-       const aV = KV.on ? kV.k : kV.d,
-         iV = YV ? kV.k : kV.d;
-       return (0, ZV.jsxs)("div", {
-         className: "WorldPanel",
-         children: [(0, ZV.jsxs)("div", {
-           className: "WorldPanelHeader",
-           "data-panel-drag": !0,
-           children: [(0, ZV.jsx)("span", {
-             className: "WorldPanelTitle",
-             children: IV("codeEditorWorld:title")
- ... (231 more removed lines; see GitHub link above)
+         const ZR = .002,
+           nR = 4;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10461-L10479` → after: `L3646-L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3646-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3646-L3680) · [Before (L10461-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10461-L10479)

```diff
-           YV(VV), clearTimeout(rX.current), rX.current = setTimeout((() => {
-             YV({
-               message: null,
-               type: null
-             })
-           }), 3e3)
-         }
-         const sP = (0, pV.useCallback)((function() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             XP.current && PP.current && (jV.gameBridge.send("sendCodeCollab", {
-               Xf: Bp.c.Leave,
-               Pf: (0, Bp.A)(PP.current),
-               FZ: !!VV || null
-             }), XP.current = !1, PP.current = null), QX(null)
-           }), []),
-           YP = (0, pV.useCallback)((VV => {
- ... (3 more removed lines; see GitHub link above)
+           var oU;
+           let {
+             layout: yU,
+             viewState: RU,
+             svgElement: DU,
+             isEditing: VU,
+             onAddEdge: kU,
+             onRemoveEdge: MU,
+             onRemoveNode: ZU
+           } = UU;
+           const {
+             view: nU,
+             minScale: TU,
+             drawnLayout: hU,
+             drawnView: PU,
+             moveView: pU,
+ ... (19 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10481-L10511` → after: `L3682-L3685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3682-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3682-L3685) · [Before (L10481-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10481-L10511)

```diff
-             PP.current = XV, yX(VV), bV.current = "", jV.gameBridge.send("sendCodeCollab", {
-               Xf: Bp.c.Join,
-               Pf: (0, Bp.A)(XV)
-             }), XP.current = !0
-           }), []),
-           CP = (0, pV.useCallback)((VV => {
-             var XV;
-             const PV = null === (XV = wP.current) || void 0 === XV ? void 0 : XV.collabState;
-             return PV && "lobby" === PV.docKey.kind && PV.docKey.path === VV && tP.current === VV ? Promise.resolve({
-               doc: PV.doc,
-               version: PV.version,
-               clientID: PV.clientID,
-               docKey: PV.docKey,
-               httpConfig: PV.httpConfig
-             }) : new Promise(((XV, PV) => {
-               const tV = setTimeout((() => {
- ... (15 more removed lines; see GitHub link above)
+             return DU.addEventListener("wheel", UU, {
+               passive: !1
+             }), () => {
+               DU.removeEventListener("wheel", UU)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10513-L10524` → after: `L3687-L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3687-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3687-L3692) · [Before (L10513-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10513-L10524)

```diff
-           }), []),
-           EP = (0, pV.useCallback)((VV => {
-             const XV = gP.current,
-               PV = Dp.k in XV && Dp.l in XV;
-             if (!(0, Qp.h)(VV) || PV) {
-               if (tP.current === VV) {
-                 var tV;
-                 const pV = PV && (0, Qp.h)(VV) ? VV === Dp.k ? Dp.l : Dp.k : null !== (tV = (0, Qp.b)(XV)) && void 0 !== tV ? tV : Dp.k;
-                 ZP.current = {
-                   fromPath: VV,
-                   toPath: pV
-                 }, yX(pV)
+           }), [DU, pU]);
+           const HU = UU => {
+               const oU = UU.currentTarget.getBoundingClientRect();
+               return {
+                 x: UU.clientX - oU.left,
+                 y: UU.clientY - oU.top
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10526-L10559` → after: `L3694-L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3694-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3694-L3695) · [Before (L10526-L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10526-L10559)

```diff
-               jV.gameBridge.send("sendCodeCollab", {
-                 Xf: Bp.c.DeleteFile,
-                 Pf: (0, Bp.A)({
-                   kind: "lobby",
-                   path: tP.current
-                 }),
-                 KZ: VV
-               })
-             }
-           }), []),
-           OP = (0, pV.useCallback)((VV => {
-             RV.current = null, HX(null), VP(null), !cV || VV === tP.current && XP.current || (sP(!0), YP(VV))
-           }), [cV, sP, YP]),
-           FP = (0, pV.useCallback)(((VV, XV) => {
-             const PV = Jp.f[VV],
-               tV = PV && XV in PV.files ? XV : "index.ts";
- ... (18 more removed lines; see GitHub link above)
+             },
+             bU = null === hU || null === eU ? null : function(UU, oU, yU) {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10561-L10598` → after: `L3697-L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3697-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3697-L3711) · [Before (L10561-L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10561-L10598)

```diff
-               OP(null !== (IV = (0, Qp.b)(VV)) && void 0 !== IV ? IV : Dp.k)
-             }
-             null === (XV = TP.current) || void 0 === XV || XV.onLobbyFilesChanged({
-               ...pV,
-               ...(0, Rp.e)(RX.current.assets)
-             })
-           }), [OP]),
-           rP = (0, pV.useCallback)((() => bS(tP.current).then((async VV => {
-             if (!XP.current || !VV.files) return null;
-             KP(VV.files);
-             const XV = await Lf({
-               action: "state"
-             });
-             return MX(XV), {
-               ...VV.files,
-               ...(0, Rp.e)(XV.assets)
- ... (22 more removed lines; see GitHub link above)
+               return null !== (qU = UU.nodes.find((UU => Math.abs(oU - UU.centreX) <= UU.width / 2 && Math.abs(yU - UU.centreY) <= UU.height / 2))) && void 0 !== qU ? qU : null
+             }(hU, eU.toX, eU.toY),
+             xU = null !== bU && bU.key !== (null === eU || void 0 === eU ? void 0 : eU.fromKey) ? bU : null,
+             NU = null !== yU && null !== eU && null !== xU && function(UU, oU, yU) {
+               return oU !== yU && (!UU.edges.some((UU => UU.fromKey === oU && UU.toKey === yU)) && !rq(UU.nodes.map((UU => UU.key)), [...UU.edges, {
+                 fromKey: oU,
+                 toKey: yU
+               }]))
+             }(yU, eU.fromKey, xU.key);
+           let zU = null;
+           const vU = null === eU || null === hU || void 0 === hU ? void 0 : hU.nodesByKey.get(eU.fromKey);
+           if (null !== eU && void 0 !== vU) {
+             const UU = vU.centreX + vU.width / 2,
+               oU = vU.centreY;
+             zU = `M ${UU} ${oU}${Eq(UU,oU,NU&&null!==xU?xU.centreX-xU.width/2:eU.toX,NU&&null!==xU?xU.centreY:eU.toY)}`
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10600-L10639` → after: `L3713-L3717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3713-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3713-L3717) · [Before (L10600-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10600-L10639)

```diff
-         }), [tV, cV, MX]);
-         const dP = (0, pV.useCallback)((function() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             PP.current && jV.gameBridge.send("sendCodeCollab", {
-               Xf: Bp.c.Submit,
-               Pf: (0, Bp.A)(PP.current),
-               ...VV ? {
-                 Sf: "keepOpen"
-               } : {}
-             })
-           }), []),
-           aP = function() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             "exportButton" === sX && ((0, WI.f)("exportButton"), FX.current = !0), (0, ip.j)(VV), KX.current = !0, WP()
-           },
-           iP = (0, pV.useCallback)((() => {
- ... (24 more removed lines; see GitHub link above)
+           const tU = (UU, oU) => {
+             var qU, RU;
+             sU.current.delete(UU.pointerId);
+             const DU = (null === (qU = aU.current) || void 0 === qU ? void 0 : qU.pointerId) === UU.pointerId ? null === yU || void 0 === yU ? void 0 : yU.nodesByKey.get(aU.current.key) : void 0;
+             if ((null === (RU = aU.current) || void 0 === RU ? void 0 : RU.pointerId) === UU.pointerId && (aU.current = null), oU && void 0 !== DU && null !== yU && (mU.current = function(UU, oU) {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10641-L10691` → after: `L3719-L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3719-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3719-L3725) · [Before (L10641-L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10641-L10691)

```diff
-                 const PV = (0, Qp.n)(gP.current, tP.current),
-                   tV = Math.min(qX.A, Math.max(0, qX.E - PV)),
-                   pV = VV.slice(0, tV);
-                 return bV.current = pV, hX((VV => ({
-                   ...VV,
-                   [tP.current]: pV
-                 }))), void(null === (XV = TP.current) || void 0 === XV || XV.onDocTextChanged(tP.current, pV))
-               }
-               bV.current = VV, cX(VV)
-             }
-           }), [nX, cV]);
-         (0, EV.f)("EditLobbyCode", (VV => {
-           var XV;
-           aV.featureFlags.canSeePlayerWrittenText && cV && (sP(), nV(VV), bV.current = "", hX({
-             [Dp.k]: ""
-           }), uX(null), yX(Dp.k), HX(null), VP(null), jP.current = null, ZP.current = null, null === (XV = TP.current) || void 0 === XV || XV.stopContinuousSync(), fV(), YP(Dp.k))
- ... (35 more removed lines; see GitHub link above)
+                 const qU = UU.edges.find((UU => UU.toKey === oU));
+                 if (void 0 !== qU) return qU.fromKey;
+                 const RU = UU.edges.find((UU => UU.fromKey === oU));
+                 return null !== (yU = null === RU || void 0 === RU ? void 0 : RU.toKey) && void 0 !== yU ? yU : null
+               }(yU, DU.key), null === ZU || void 0 === ZU || ZU(eq(DU.node))), null !== eU && eU.pointerId === UU.pointerId) {
+               const UU = null === yU || void 0 === yU ? void 0 : yU.nodesByKey.get(eU.fromKey);
+               return oU && NU && void 0 !== UU && null !== xU && (mU.current = UU.key, null === kU || void 0 === kU || kU(eq(UU.node), eq(xU.node))), void lU(null)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10693-L10719` → after: `L3727-L3796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3727-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3727-L3796) · [Before (L10693-L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10693-L10719)

```diff
-             return
-           }
-           if (VV.type === Bp.d.EngineSettings && cV) return void uX(sf(VV.engineSettings));
-           const pV = VV.type === Bp.d.Joined ? (0, Bp.l)(VV.docKey) : null,
-             fV = cV && "lobby" === (null === (XV = PP.current) || void 0 === XV ? void 0 : XV.kind) && (0, Qp.h)(PP.current.path) && "lobby" === (null === pV || void 0 === pV ? void 0 : pV.kind) && (0, Qp.h)(pV.path);
-           if (!PV || VV.docKey === PV || fV)
-             if (VV.type !== Bp.d.ForceClose) {
-               if (tV)
-                 if (VV.type === Bp.d.Joined) {
-                   var IV;
-                   const ZV = JSON.parse(VV.peers),
-                     kV = VV.existingCursors ? JSON.parse(VV.existingCursors) : [],
-                     wV = (0, Gp.f)(),
-                     nV = kf(),
-                     {
-                       gsUrl: eV,
- ... (11 more removed lines; see GitHub link above)
+             const VU = rU.current;
+             null !== VU && VU.pointerId === UU.pointerId && (rU.current = null, oU && (mU.current = Kq(VU.from), null === MU || void 0 === MU || MU(eq(VU.from), eq(VU.to)))), 0 === sU.current.size && FU(!1)
+           };
+           return {
+             hover: CU,
+             isPanning: KU,
+             edgeDraftFromKey: null !== (oU = null === eU || void 0 === eU ? void 0 : eU.fromKey) && void 0 !== oU ? oU : null,
+             draftTarget: xU,
+             isDraftTargetValid: NU,
+             draftPath: zU,
+             canAddEdges: OU,
+             canRemoveEdges: JU,
+             canRemoveNodes: GU,
+             cancelGesture: YU,
+             onItemPointerEnter: UU => {
+               KU || wU(UU)
+ ... (54 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10721-L10751` → after: `L3798-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3798-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3798-L3805) · [Before (L10721-L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10721-L10751)

```diff
- 
-                   function EV(XV) {
-                     var PV, tV;
-                     if (!XP.current) return;
-                     const pV = null !== (PV = XV.code) && void 0 !== PV ? PV : "",
-                       fV = null !== (tV = XV.collabVersion) && void 0 !== tV ? tV : 0;
-                     bV.current = pV, cV || cX(pV), cV && XV.files ? hX(XV.files) : cV && hX((VV => ({
-                       ...VV,
-                       [tP.current]: pV
-                     })));
-                     const IV = {
-                       doc: pV,
-                       version: fV,
-                       clientID: wV,
-                       docKey: lV,
-                       peers: ZV,
- ... (15 more removed lines; see GitHub link above)
+                   else if (2 === qU.size) {
+                     const yU = Array.from(qU.entries()).find((oU => {
+                       let [yU] = oU;
+                       return yU !== UU.pointerId
+                     }));
+                     if (void 0 !== yU) {
+                       const [, UU] = yU, qU = Math.hypot(RU.x - UU.x, RU.y - UU.y), DU = Math.hypot(oU.x - UU.x, oU.y - UU.y);
+                       qU > 0 && pU(VR(nU, DU / qU, UU.x, UU.y, TU))
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10753-L10780` → after: `L3807-L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3807-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3807-L3818) · [Before (L10753-L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10753-L10780)

```diff
-                     XV.canSeeCode ? (clearTimeout(rX.current), YV({
-                       message: null,
-                       type: null
-                     })) : function(VV) {
-                       clearTimeout(rX.current), YV(VV)
-                     }(TS);
-                     const gV = RV.current;
-                     RV.current = null, cV && gV && XV.files && gV in XV.files && gV !== tP.current && OP(gV)
-                   }
-                   cV ? bS(tP.current).then(EV).catch((VV => {
-                     console.error("[CodeCollab] Failed to fetch lobby code via HTTP", VV), sP()
-                   })) : (0, vp.postJsonWithMetricsCookiesAndJsonResponse)(`${eV}/code/get-code-block`, zp.ik["get-code-block"].toBuffer({
-                     gameNameWithVariation: sV,
-                     lobbyName: UV,
-                     pos: TV
-                   }), {
- ... (12 more removed lines; see GitHub link above)
+                   }
+                   qU.set(UU.pointerId, oU)
+                 }
+               },
+               onPointerUp: UU => {
+                 tU(UU, !0)
+               },
+               onPointerCancel: UU => {
+                 tU(UU, !1)
+               },
+               onPointerLeave: () => {
+                 0 === sU.current.size && wU(null)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10823-L11107` → after: `L3822-L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3822-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3822-L3825) · [Before (L10823-L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L10823-L11107)

```diff
-         }), [tV, nX, cV]), (0, pV.useEffect)((() => {
-           if (tV) return () => {
-             FX.current ? FX.current = !1 : (0, WI.D)()
-           }
-         }), [tV]), (0, pV.useEffect)((() => {
-           (0, WI.J)("exportButton", !!eX)
-         }), [eX]);
-         const {
-           t: QP
-         } = (0, yV.F)(), oP = !VX && IX > gX, hP = oP ? kV.I : kV.x, qP = (0, pV.useCallback)(((VV, XV) => {
-           LV.j.mZ("CodeEditorGoToLine", {
-             path: VV,
-             line: XV
-           }), OP(VV)
-         }), [OP]), GP = (0, pV.useCallback)((VV => {
-           nP.current = VV
- ... (269 more removed lines; see GitHub link above)
+         }
+         const hR = 1.4;
+ 
+         function PR(UU) {
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11109` → after: `L3827-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3827-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3827-L3841) · [Before (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11109)

```diff
-             content: XV
+             title: oU,
+             hoverInfo: yU,
+             status: RU,
+             graph: DU,
+             headerActions: kU,
+             filters: MU,
+             onAddEdge: ZU,
+             onRemoveEdge: nU,
+             onRemoveNode: TU,
+             emptyMessage: hU,
+             emptyEditingMessage: PU = hU,
+             editFilters: mU,
+             onExport: CU,
+             onImport: wU,
+             csvExport: KU
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11111-L11146` → after: `L3843-L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3843-L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3843-L3871) · [Before (L11111-L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11111-L11146)

```diff
-           if (!cV && null === bX.current) return;
-           const PV = Array.isArray(XV) ? XV : [XV],
-             tV = PV.some((VV => {
-               var XV;
-               return (null === VV || void 0 === VV || null === (XV = VV.style) || void 0 === XV ? void 0 : XV.color) === OV.L.redUiText
-             })),
-             pV = PV.map((VV => {
-               var XV;
-               const PV = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.str) && void 0 !== XV ? XV : VV;
-               return "string" === typeof PV ? PV : ""
-             })).join("");
-           tV && /world code|error/i.test(pV) && (fX((VV => [...VV, pV].slice(-10))), SX((VV => VV + 1)), (0, fS.g)(pV))
-         })), (0, pV.useEffect)((() => {
-           if (!tV || !cV || !kP) return;
-           let VV = !1;
-           return (async (XV, PV) => {
- ... (20 more removed lines; see GitHub link above)
+           const {
+             t: FU
+           } = (0, pU.J)(), lU = (0, qU.useMemo)((() => null === DU || 0 === DU.nodes.length ? null : cq(DU)), [DU]), [sU, rU] = (0, qU.useState)(null), [aU, OU] = (0, qU.useState)(null), [JU, GU] = (0, qU.useState)({
+             width: 0,
+             height: 0
+           }), [YU, AU] = (0, qU.useState)(!1), [HU, bU] = (0, qU.useState)(null), xU = (0, qU.useRef)(null), NU = (0, pq.A)(), zU = MR(lU, JU), {
+             drawnLayout: vU,
+             drawnView: tU
+           } = zU, gU = TR({
+             layout: lU,
+             viewState: zU,
+             svgElement: aU,
+             isEditing: YU,
+             onAddEdge: ZU,
+             onRemoveEdge: nU,
+             onRemoveNode: TU
+ ... (13 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11149-L11198` → after: `L3877-L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3877-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3877-L3886) · [Before (L11149-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11149-L11198)

```diff
-           }), [kP, QP]),
-           nt = (0, pV.useCallback)((async () => {
-             TP.current && await TP.current.unlinkFolder()
-           }), []),
-           et = (0, pV.useCallback)((() => {
-             kP ? cP ? nt() : wt() : jp.NotificationProvider.showAlertPopup({
-               title: "codeEditor:directorySyncUnsupported",
-               subtitle: "codeEditor:directorySyncUnsupportedBody",
-               confirmText: "general:ok",
-               middleScreenPopupContainerClassName: yp.c
-             })
-           }), [kP, cP, wt, nt]),
-           st = {
-             chat: BV && JV,
-             worldView: "hidden" !== It,
-             docs: vV,
- ... (34 more removed lines; see GitHub link above)
+           }), [sU]);
+           const BU = void 0 !== hU && null !== DU && 0 === DU.nodes.length,
+             jU = void 0 !== ZU || void 0 !== nU || void 0 !== TU || void 0 !== mU,
+             SU = jU && (0, QU.jsx)(To, {
+               icon: "pen",
+               label: FU("Edit Graph"),
+               active: YU,
+               onClick: () => {
+                 AU(!YU), gU.cancelGesture()
+               }
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11200-L11257` → after: `L3888-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3888-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3888-L3915) · [Before (L11200-L11257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11200-L11257)

```diff
-             children: (0, ZV.jsx)(jS, {
-               target: LX,
-               chatKey: `${vX.gameNameWithVariation}/${vX.lobbyName}/aiHelper`,
-               historyKey: `${vX.gameNameWithVariation}/${vX.lobbyName}/${LX.key}`,
-               files: LX.codeBlock ? AP : oX,
-               activePath: LX.codeBlock ? pS.e : AX,
-               canEdit: !!nX && (LX.codeBlock ? !!eV.current : !xX),
-               isLoaded: null !== BX,
-               errors: pX,
-               errorCount: IX,
-               applyFiles: LX.codeBlock ? RP : NP,
-               submit: xP,
-               testRun: HP,
-               close: mP,
-               goToLine: LX.codeBlock ? yP : qP,
-               openWorldCode: LX.codeBlock ? Xt : void 0,
- ... (42 more removed lines; see GitHub link above)
+             dU = (0, QU.jsxs)(QU.Fragment, {
+               children: [void 0 !== CU && (0, QU.jsx)(To, {
+                 icon: "download",
+                 label: FU("Download Flow"),
+                 disabled: null === DU || 0 === DU.nodes.length,
+                 onClick: CU
+               }), void 0 !== wU && (0, QU.jsxs)(QU.Fragment, {
+                 children: [(0, QU.jsx)("input", {
+                   ref: xU,
+                   type: "file",
+                   accept: ".json,application/json",
+                   hidden: !0,
+                   onChange: UU => {
+                     var oU;
+                     const yU = UU.currentTarget,
+                       qU = null === (oU = yU.files) || void 0 === oU ? void 0 : oU[0];
+ ... (12 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11261-L11289` → after: `L3919-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3919-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3919-L3925) · [Before (L11261-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11261-L11289)

```diff
-             enabled: !!nX && cV
-           }), (0, ZV.jsx)("div", {
-             className: "CodeEditorTitle",
-             children: cV ? "World Code" : "Code Block"
-           }), (0, ZV.jsxs)("div", {
-             className: "CodeEditorTopBar",
-             children: [(0, ZV.jsxs)("div", {
-               className: "CodeEditorTopLeft",
-               children: [(0, ZV.jsx)(MV.h, {
-                 tooltipInner: QP(eX ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
-                 delayShow: eX ? void 0 : 0,
-                 hideTooltip: "exportButton" === sX,
-                 children: (0, ZV.jsx)(rI.h, {
-                   tutorial: "welcome",
-                   step: "exportButton",
-                   text: QP("codeEditor:tutorialExport"),
- ... (13 more removed lines; see GitHub link above)
+             uU = null !== lU && (0, QU.jsxs)(QU.Fragment, {
+               children: [(0, QU.jsx)(To, {
+                 icon: "minus",
+                 label: FU("Zoom Out"),
+                 onClick: () => {
+                   zU.zoomAboutCentre(1 / hR)
+                 }
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11291-L11337` → after: `L3927-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3927-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3927-L3936) · [Before (L11291-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11291-L11337)

```diff
-                 uc: It,
-                 setWorld: St,
-                 toggleWorld: gt,
-                 aiShown: ct,
-                 closeAi: mP
-               })]
-             }), (0, ZV.jsxs)("div", {
-               className: "CodeEditorTopRight",
-               children: [nX && (0, ZV.jsx)(MV.h, {
-                 tooltipInner: QP("codeEditor:helpTooltip"),
-                 hideTooltip: "helpButton" === sX,
-                 children: (0, ZV.jsx)(rI.h, {
-                   tutorial: "welcome",
-                   step: "helpButton",
-                   text: QP("codeEditor:tutorialHelpButton"),
-                   placement: "bottom",
- ... (31 more removed lines; see GitHub link above)
+                 icon: "plus",
+                 label: FU("Zoom In"),
+                 onClick: () => {
+                   zU.zoomAboutCentre(hR)
+                 }
+               }), (0, QU.jsx)(To, {
+                 icon: "eye",
+                 label: FU("Reset View"),
+                 active: zU.isFitted,
+                 onClick: zU.fitView
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11340-L11345` → after: `L3958-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3958-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3958-L3960) · [Before (L11340-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11340-L11345)

```diff
-           }), (0, ZV.jsx)(qp, {
-             peers: null !== (XV = null === BX || void 0 === BX ? void 0 : BX.peers) && void 0 !== XV ? XV : []
-           }), (0, ZV.jsxs)("div", {
-             className: UP()("CodeEditorMainArea", {
-               WorldCovers: lt && "expanded" === It,
-               WorldCoversWhenNarrow: lt && "shown" === It
+           })), (0, QU.jsx)(Ao, {
+             className: VU()("StudioEventGraph", {
+               StudioEventGraphFullscreen: NU.isFullscreen
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11347-L11435` → after: `L3962-L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3962-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3962-L3983) · [Before (L11347-L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11347-L11435)

```diff
-             children: [(0, ZV.jsxs)(lI, {
-               panels: {
-                 chat: st.chat && {
-                   content: (0, ZV.jsx)(oI, {
-                     inputRef: qV
-                   }),
-                   close: Zt
-                 },
-                 worldView: st.worldView && {
-                   content: Kt,
-                   close: jt
-                 },
-                 docs: st.docs && {
-                   content: rt,
-                   close: tt ? void 0 : DP
-                 },
- ... (73 more removed lines; see GitHub link above)
+             cardRef: NU.ref,
+             title: oU,
+             hoverInfo: yU,
+             status: RU,
+             hasData: null !== lU || BU,
+             headerActions: EU,
+             filters: cU,
+             csvExport: KU,
+             children: (0, QU.jsxs)("div", {
+               className: "StudioEventGraphViewport",
+               ref: rU,
+               children: [BU && (0, QU.jsx)("div", {
+                 className: "StudioEventGraphEmptyMessage SmallTextLight",
+                 children: YU ? PU : hU
+               }), null !== vU && null !== tU && (0, QU.jsx)("svg", {
+                 ref: OU,
+ ... (6 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11438-L11461` → after: `L3987-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3987-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L3987-L3995) · [Before (L11438-L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11438-L11461)

```diff
-                   isLobbyCode: cV,
-                   code: BX ? BX.doc : bV.current,
-                   files: cV ? oX : void 0,
-                   activePath: cV ? AX : void 0,
-                   pluginName: xX,
-                   pluginFile: mX,
-                   pluginSource: xX && mX ? null === (PV = Jp.f[xX]) || void 0 === PV ? void 0 : PV.files[mX] : void 0,
-                   onChange: uP,
-                   canEditCode: nX,
-                   setTemporaryMessage: eP,
-                   close: WP,
-                   showTooltips: rV,
-                   lightMode: dV,
-                   collabState: BX,
-                   setActiveDocReplacer: GP,
-                   showAiHints: wX && zV,
- ... (8 more removed lines; see GitHub link above)
+                   layout: vU,
+                   view: tU,
+                   hover: LU,
+                   edgeDraftFromKey: gU.edgeDraftFromKey,
+                   draftPath: gU.draftPath,
+                   draftTarget: gU.draftTarget,
+                   isDraftTargetValid: gU.isDraftTargetValid,
+                   onItemPointerEnter: gU.onItemPointerEnter,
+                   onItemPointerLeave: gU.onItemPointerLeave
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11712-L11947` → after: `L4000-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4000-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4000-L4003) · [Before (L11712-L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11712-L11947)

```diff
-         }), []),
-         kV = (0, pV.useRef)(null);
-       return (0, pV.useEffect)((() => {
-         if (XV) {
-           var VV;
-           (0, Up.t)(Up.c, {
-             keepsMovement: YS(XV)
-           }), kV.current = sS.has(XV) ? null !== (VV = oV.b.get("openEverythingMenuName")) && void 0 !== VV ? VV : kV.current : null, oV.b.set({
-             openEverythingMenuName: null
-           })
-         } else {
-           const VV = kV.current;
-           kV.current = null, null !== VV && null === oV.b.get("openEverythingMenuName") && oV.b.set({
-             openEverythingMenuName: VV
-           }), fV.current = null, (0, Up.p)(Up.c)
-         }
- ... (220 more removed lines; see GitHub link above)
+         }
+         const pR = {
+           nodes: [],
+           edges: []
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11949-L12089` → after: `L4005-L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4005-L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4005-L4019) · [Before (L11949-L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L11949-L12089)

```diff
-         const SV = null !== PV;
-         (0, pV.useEffect)((() => {
-           if (SV) return (0, WV.h)()
-         }), [SV]), (0, pV.useEffect)((() => {
-           if (!SV) return;
-           const VV = new Map,
-             XV = new Map,
-             PV = PV => {
-               if (fV.current.covered) return;
-               const pV = dV();
-               for (const jV of Array.from(PV.changedTouches)) {
-                 const PV = (IV = pV, SV = jV.clientX, gV = jV.clientY, SV >= IV.left && SV <= IV.right && gV >= IV.top && gV <= IV.bottom);
-                 XV.set(jV.identifier, {
-                   x: jV.clientX,
-                   onStick: PV
-                 }), "break" !== fV.current.step || PV || VV.set(jV.identifier, setTimeout((() => {
- ... (125 more removed lines; see GitHub link above)
+ 
+         function mR(UU, oU) {
+           return UU.nodes.length < Vq && !CR(oU) && !UU.nodes.some((UU => Fq(UU, oU)))
+         }
+ 
+         function CR(UU) {
+           return [UU.game_category_id, UU.event_type, UU.event_value].some((UU => UU.length > Mq))
+         }
+ 
+         function wR(UU, oU) {
+           let yU = UU;
+           return oU.forEach((UU => {
+             mR(yU, UU) && (yU = {
+               ...yU,
+               nodes: [...yU.nodes, UU]
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12091-L12153` → after: `L4021-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4021-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4021-L4032) · [Before (L12091-L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12091-L12153)

```diff
-           }), (0, ZV.jsxs)("div", {
-             className: "StarterGoalsText",
-             children: [(0, ZV.jsx)("div", {
-               children: PV(SV.textKey)
-             }), (0, ZV.jsx)("div", {
-               className: "StarterGoalsHint",
-               children: PV(SV.hintKey)
-             })]
-           })]
-         }, SV.textKey)]
-       })
-     }
-     var vV = PV(1646),
-       DV = PV(1596);
-     const BV = (0, pV.memo)((function() {
-       return (0, KV.b)(), (0, ZV.jsx)(QV, {})
- ... (47 more removed lines; see GitHub link above)
+           })), yU
+         }
+ 
+         function KR(UU) {
+           return UU.nodes.filter((oU => !UU.edges.some((UU => Fq(UU.from, oU) || Fq(UU.to, oU)))))
+         }
+ 
+         function FR(UU) {
+           const oU = KR(UU);
+           return {
+             ...UU,
+             nodes: UU.nodes.filter((UU => !oU.includes(UU)))
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12156-L12219` → after: `L4035-L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4035-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4035-L4047) · [Before (L12156-L12219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12156-L12219)

```diff
-         return fV ? (0, ZV.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...XV
-           },
-           children: [(0, ZV.jsx)("div", {
-             className: "LeftSide",
-             style: PV,
-             children: (0, ZV.jsx)(DV.e, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, ZV.jsx)("div", {
-             className: "RightSide",
-             style: tV,
-             children: (0, ZV.jsx)("div", {
- ... (48 more removed lines; see GitHub link above)
+ 
+         function eR(UU) {
+           if ("object" !== typeof UU || null === UU) return null;
+           const {
+             game_category_id: oU,
+             event_type: yU,
+             event_value: qU
+           } = UU;
+           return "string" !== typeof oU || "string" !== typeof yU || "string" !== typeof qU ? null : {
+             game_category_id: oU,
+             event_type: yU,
+             event_value: qU
+           }
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12221-L12429` → after: `L4049-L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4049-L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4049-L4099) · [Before (L12221-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12221-L12429)

```diff
-       }), [XV, tV, VV])
-     }
-     var RV = PV(1682);
-     const MV = (0, RV.l)((VV => VV.PadSneakChip));
- 
-     function AV(VV) {
-       const [XV, PV, tV] = function(VV) {
-         const XV = parseInt(VV.substring(1), 16),
-           PV = (XV >> 16) / 255,
-           tV = (XV >> 8 & 255) / 255,
-           pV = (255 & XV) / 255,
-           fV = Math.max(PV, tV, pV),
-           IV = Math.min(PV, tV, pV),
-           SV = (fV + IV) / 2,
-           gV = fV - IV;
-         if (0 === gV) return [0, 0, SV];
- ... (193 more removed lines; see GitHub link above)
+ 
+         function lR(UU, oU) {
+           const yU = UU => ({
+             shape: null,
+             error: UU
+           });
+           let qU;
+           try {
+             qU = JSON.parse(UU)
+           } catch {
+             return yU(oU("This file isn't an event flow layout: it isn't valid JSON."))
+           }
+           const {
+             nodes: RU,
+             edges: DU
+           } = "object" === typeof qU && null !== qU ? qU : {};
+ ... (35 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12431-L12433` → after: `L4101-L4111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4101-L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4101-L4111) · [Before (L12431-L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12431-L12433)

```diff
-           }));
-         return document.addEventListener("visibilitychange", tV), window.addEventListener("blur", pV), window.addEventListener("resize", IV), () => {
-           SV(), document.removeEventListener("visibilitychange", tV), window.removeEventListener("blur", pV), window.removeEventListener("resize", IV)
+           }
+           return VU.length > Vq || MU.length > kq ? yU(oU("studioEventFlow:importTooLarge", {
+             maxNodes: Vq,
+             maxEdges: kq
+           })) : rq(Array.from(kU), ZU) ? yU(oU("This file isn't an event flow layout: its arrows lead round in a loop.")) : {
+             shape: {
+               nodes: VU,
+               edges: MU
+             },
+             error: null
+           }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12435-L12456` → after: `L4113-L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4113-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4113-L4125) · [Before (L12435-L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12435-L12456)

```diff
-       }), [VV]), (0, hV.c)("localPlayerAliveSet", (() => {
-         tV.current && PV.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function YX(VV, XV) {
-       const PV = (0, pV.useRef)(null),
-         tV = (0, pV.useRef)(XV);
-       return tV.current = XV, (0, pV.useEffect)((() => {
-         if (!VV) return;
-         const {
-           create: XV,
-           elementRef: pV,
-           ringRef: fV,
- ... (6 more removed lines; see GitHub link above)
+         const sR = {
+           sketchError: .02,
+           minPlayers: 10,
+           minDominance: .85,
+           minLeadDeviations: 3,
+           maxTieShare: .5,
+           minWeight: .05,
+           minShareOfStrongest: .1,
+           minSharedSuccessorShare: .8,
+           nextNameMinDominance: .6,
+           nextNameMinLeadDeviations: 1,
+           similarNameMinDominance: .75,
+           similarNameMinLeadDeviations: 2
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12458-L12471` → after: `L4127-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4127-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4127-L4138) · [Before (L12458-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12458-L12471)

```diff
-         let gV = null;
-         const jV = XV({
-           onPhase: (VV, XV) => {
-             const PV = pV.current;
-             if (null !== PV) {
-               for (const [XV, tV] of Object.entries(SV)) PV.classList.toggle(tV, XV === VV);
-               if ("charging" === VV) gV = wX(fV.current);
-               else if ("idle" === VV) {
-                 var IV;
-                 null === (IV = gV) || void 0 === IV || IV.cancel(), gV = null
-               }
-               var jV, ZV;
-               if ("armed" === VV && "charging" === XV && tV.current.onArmed(), "ready" === VV && jX.g.play("lockReady"), "locked" === VV) jX.g.play("lockLocked"), null === (jV = (ZV = tV.current).onLocked) || void 0 === jV || jV.call(ZV);
-               "locked" === XV && tV.current.onUnlocked()
+ 
+         function rR(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sR;
+           const qU = UU.totals.length,
+             RU = UU.totals.map((UU => Math.max(0, UU))),
+             DU = [];
+           for (let eU = 0; eU < qU; eU++) {
+             DU.push([]);
+             for (let oU = 0; oU < qU; oU++) {
+               const qU = (JR(UU.both, eU, oU) + JR(UU.both, oU, eU)) / 2;
+               DU[eU].push(Math.round(Math.min(qU, Math.min(RU[eU], RU[oU]) * (1 + yU.sketchError))))
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12474-L12728` → after: `L4141-L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4141-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4141-L4168) · [Before (L12474-L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12474-L12728)

```diff
-         });
-         return PV.current = jV, () => {
-           jV.cancel(), PV.current = null
-         }
-       }), [VV]), sX(VV, (VV => {
-         const XV = PV.current;
-         if (null === XV) return;
-         const {
-           keptBehindMovementPanels: pV,
-           resizeEnds: fV
-         } = tV.current;
-         "unlock" === VV.cause && VV.keepsMovement && pV || "resize" === VV.cause && !(fV && VV.widthChanged) ? XV.suspendArming() : XV.suspend()
-       })), PV
-     }
-     var UX = PV(1750);
-     const CX = "data-joystick-tap";
- ... (239 more removed lines; see GitHub link above)
+           const VU = (oU, yU) => Math.min(JR(UU.before, oU, yU), DU[oU][yU]),
+             kU = RU.map((UU => UU >= yU.minPlayers)),
+             MU = (UU, oU) => {
+               const qU = DU[UU][oU],
+                 RU = Math.max(0, qU - VU(oU, UU)),
+                 kU = Math.max(0, qU - VU(UU, oU)),
+                 MU = Math.max(0, VU(UU, oU) + VU(oU, UU) - qU);
+               return RU + kU < yU.minPlayers || MU > yU.maxTieShare * Math.max(qU, 1) ? null : {
+                 pairPlayers: qU,
+                 strictlyBefore: RU,
+                 strictlyAfter: kU
+               }
+             },
+             ZU = (UU, yU) => {
+               const qU = oU[UU],
+                 RU = oU[yU];
+ ... (12 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12730-L12731` → after: `L4170-L4192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4170-L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4170-L4192) · [Before (L12730-L12731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12730-L12731)

```diff
-             onUnlocked: () => {
-               SV(), tV()
+             nU = [];
+           for (let eU = 0; eU < qU; eU++)
+             for (let UU = 0; UU < qU; UU++) {
+               if (eU === UU || !kU[eU] || !kU[UU]) continue;
+               const oU = MU(eU, UU);
+               if (null === oU) continue;
+               const {
+                 pairPlayers: qU,
+                 strictlyBefore: DU,
+                 strictlyAfter: VU
+               } = oU, TU = DU + VU, hU = ZU(eU, UU), {
+                 minDominance: PU,
+                 minLeadDeviations: pU
+               } = OR(hU, yU), mU = DU / TU;
+               if (mU < PU || DU - VU < pU * Math.sqrt(TU) + 3 * yU.sketchError * qU) continue;
+               const CU = DU / Math.min(RU[eU], RU[UU]);
+ ... (7 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12733-L12739` → after: `L4194-L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4194-L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4194-L4218) · [Before (L12733-L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12733-L12739)

```diff
-           });
-         return (0, pV.useEffect)((() => SV), []), gV
-       }(fV, jV, wV, (() => {
-         NV(), JV()
-       }), (() => {
-         vV(), null === eV.current && uV.current.suspend()
-       }));
+           nU.sort(((UU, oU) => Number("next" === oU.nameLink) - Number("next" === UU.nameLink) || Math.round(200 * oU.dominance) - Math.round(200 * UU.dominance) || oU.weight - UU.weight || UU.from - oU.from || UU.to - oU.to));
+           const TU = [],
+             hU = Array.from({
+               length: qU
+             }, (() => new Set));
+           for (const eU of nU) GR(hU, eU.to, eU.from) || (TU.push(eU), hU[eU.from].add(eU.to));
+           const PU = new Array(qU).fill(0),
+             pU = new Array(qU).fill(0);
+           for (const eU of TU) PU[eU.from] = Math.max(PU[eU.from], eU.weight), pU[eU.to] = Math.max(pU[eU.to], eU.weight);
+           const mU = TU.filter((UU => "next" === UU.nameLink || UU.weight >= yU.minShareOfStrongest * PU[UU.from] || UU.weight >= yU.minShareOfStrongest * pU[UU.to])),
+             CU = Array.from({
+               length: qU
+             }, (() => new Set)),
+             wU = [];
+           for (const eU of mU) CU[eU.from].add(eU.to), wU.push([eU.from, eU.to]);
+           let KU = YR(CU, MU, yU);
+ ... (9 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12741-L12744` → after: `L4220-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4220-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4220-L4227) · [Before (L12741-L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12741-L12744)

```diff
-       function vV() {
-         const VV = jV.current.getBoundingClientRect();
-         eV.current = IX(nV.current, VV, 80, SX(`.TouchInventoryKey, .TouchSprintKey, ${rX.e}`)), sV.current = null !== eV.current && gX(UV.current, eV.current)
-       }
+         function aR(UU) {
+           const oU = ("" === UU.event_value ? UU.event_type : `${UU.event_type}_${UU.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
+             yU = oU.lastIndexOf("_");
+           return yU <= 0 || yU === oU.length - 1 ? null : {
+             start: oU.slice(0, yU),
+             last: oU.slice(yU + 1)
+           }
+         }
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12746-L12753` → after: `L4229-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4229-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4229-L4239) · [Before (L12746-L12753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12746-L12753)

```diff
-       function BV() {
-         const {
-           innerWidth: VV,
-           innerHeight: XV
-         } = window, PV = (0, rX.J)(iV, VV, XV, (0, rX.L)(OV, VV, XV), KV.current);
-         return {
-           left: PV[3],
-           bottom: PV[2]
+         function OR(UU, oU) {
+           return "next" === UU ? {
+             minDominance: oU.nextNameMinDominance,
+             minLeadDeviations: oU.nextNameMinLeadDeviations
+           } : "similar" === UU ? {
+             minDominance: oU.similarNameMinDominance,
+             minLeadDeviations: oU.similarNameMinLeadDeviations
+           } : {
+             minDominance: oU.minDominance,
+             minLeadDeviations: oU.minLeadDeviations
+           }
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12757-L12764` → after: `L4242-L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4242-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4242-L4244) · [Before (L12757-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12757-L12764)

```diff
-       function QV() {
-         const {
-           innerWidth: VV,
-           innerHeight: XV
-         } = window, PV = BV(), tV = FV * VV / 100 + PV.left, pV = SV.current.offsetHeight || XV, fV = ((0, FX.e)(VV, XV) ? DX.d : DX.b) + PV.bottom;
-         return {
-           x: Math.min(VV - zV, Math.max(zV, tV + DX.e + WV * VV)),
-           y: Math.min(pV - zV, Math.max(zV, pV - fV + dV * pV))
+         function JR(UU, oU, yU) {
+           var qU, RU;
+           return Math.max(0, null !== (qU = null === (RU = UU[oU]) || void 0 === RU ? void 0 : RU[yU]) && void 0 !== qU ? qU : 0)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12768-L12770` → after: `L4247-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4247-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4247-L4258) · [Before (L12768-L12770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12768-L12770)

```diff
-       function oV(VV) {
-         jV.current.style.transform = `translate(${VV.x-zV}px, ${VV.y-zV}px)`
-       }
+         function GR(UU, oU, yU) {
+           const qU = new Set([oU]),
+             RU = [oU];
+           for (; RU.length > 0;) {
+             const oU = RU.pop();
+             if (oU === yU) return !0;
+             UU[oU].forEach((UU => {
+               qU.has(UU) || (qU.add(UU), RU.push(UU))
+             }))
+           }
+           return !1
+         }
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12772-L12775` → after: `L4260-L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4260-L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4260-L4296) · [Before (L12772-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12772-L12775)

```diff
-       function hV(VV) {
-         const XV = jV.current;
-         XV.classList.add("Resting"), XV.classList.toggle("Returning", VV), XV.style.display = "fixed_hidden" === PV ? "none" : "block", oV(QV())
-       }
+         function YR(UU, oU, yU) {
+           const qU = UU.map(((oU, yU) => function(UU, oU) {
+               const yU = new Set,
+                 qU = [oU];
+               for (; qU.length > 0;) UU[qU.pop()].forEach((UU => {
+                 yU.has(UU) || (yU.add(UU), qU.push(UU))
+               }));
+               return yU
+             }(UU, yU))),
+             RU = UU.map((UU => {
+               const oU = Array.from(UU);
+               return new Set(oU.filter((UU => !oU.some((oU => oU !== UU && qU[oU].has(UU))))))
+             }));
+           let DU = null;
+           for (let VU = 0; VU < UU.length; VU++) {
+             const kU = RU[VU];
+ ... (21 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12777-L12787` → after: `L4298-L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4298-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4298-L4335) · [Before (L12777-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12777-L12787)

```diff
-       function qV() {
-         var VV;
-         if (null !== (VV = uV.current) && void 0 !== VV && VV.locked) {
-           const VV = jV.current;
-           VV.classList.remove("Resting", "Returning"), VV.style.display = "block", oV(QV())
-         } else hV(!1)
-       }
-       const GV = (0, pV.useRef)({
-         rehomeFixed: qV,
-         release: RV
-       });
+         function QR(UU, oU, yU) {
+           const qU = oU.nodes.map(eq),
+             RU = oU.edges.map((UU => ({
+               from: eq(UU.from),
+               to: eq(UU.to)
+             }))),
+             DU = qU.map(Zq),
+             VU = function(UU, oU) {
+               const yU = new Map;
+               UU.forEach((UU => {
+                 yU.set(UU, [])
+               })), oU.forEach((UU => {
+                 var oU;
+                 null === (oU = yU.get(UU.toKey)) || void 0 === oU || oU.push(UU.fromKey)
+               }));
+               const qU = new Map;
+ ... (22 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12789-L12794` → after: `L4337-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4337-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4337-L4352) · [Before (L12789-L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12789-L12794)

```diff
-       function JV() {
-         EV ? hV("fixed_shown" === PV) : "floating" === PV && (jV.current.style.display = "none"), XV({
-           x: 0,
-           y: 0
-         })
-       }
+         function AR(UU, oU) {
+           const yU = new Map;
+           return oU.nodes.forEach((oU => {
+             const qU = UU.resultKeys[oU.nodeIndex];
+             void 0 !== qU && yU.set(qU, {
+               playerCount: oU.playerCount,
+               relativeError: oU.relativeError,
+               medianFirstPlaytimeMs: oU.medianFirstPlaytimeMs,
+               incomingEdges: new Map(oU.incomingEdges.map((oU => [UU.nodeKeys[oU.fromNodeIndex], {
+                 playerCount: oU.playerCount,
+                 relativeError: oU.relativeError,
+                 medianDeltaMs: oU.medianDeltaMs
+               }])))
+             })
+           })), yU
+         }
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12796-L12798` → after: `L4354-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4354-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4354-L4360) · [Before (L12796-L12798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12796-L12798)

```diff
-       function NV() {
-         kV.current = null, bV.current = null, cV.current.style.transform = "translate(-50%, -50%)"
-       }
+         function HR(UU, oU) {
+           const yU = new Set(UU.resultKeys);
+           return Array.from(oU.keys()).every((UU => yU.has(UU))) ? oU : new Map(Array.from(oU).filter((UU => {
+             let [oU] = UU;
+             return yU.has(oU)
+           })))
+         }
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12800-L12807` → after: `L4362-L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4362-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4362-L4376) · [Before (L12800-L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12800-L12807)

```diff
-       function RV(VV) {
-         NV();
-         const PV = uV.current;
-         VV && null !== PV && void 0 !== PV && PV.lift() ? XV({
-           x: 0,
-           y: -PV.lockedSpeed
-         }) : (null === PV || void 0 === PV || PV.cancel(), JV())
-       }
+         function bR(UU, oU, yU) {
+           const qU = new Map;
+           return UU.nodeKeys.forEach(((RU, DU) => {
+             const VU = oU.get(UU.resultKeys[DU]);
+             if (void 0 !== VU) return void qU.set(RU, {
+               ...VU,
+               isStale: !1
+             });
+             const kU = yU.get(RU);
+             void 0 !== kU && qU.set(RU, {
+               ...kU,
+               isStale: !0
+             })
+           })), qU
+         }
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12809-L12815` → after: `L4378-L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4378-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4378-L4382) · [Before (L12809-L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12809-L12815)

```diff
-       function MV(VV) {
-         var XV;
-         if (null === (XV = uV.current) || void 0 === XV || XV.startTouch(), "pinned" === PV) {
-           const VV = jV.current.getBoundingClientRect();
-           bV.current = {
-             x: VV.left + VV.width / 2,
-             y: VV.top + VV.height / 2
+         function xR(UU) {
+           const oU = new Set(UU.nodes.map((UU => UU.game_category_id)));
+           return UU => {
+             const yU = lq(UU);
+             return oU.size > 1 ? `${UU.game_category_id} / ${yU}` : yU
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12833-L12856` → after: `L4386-L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4386-L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4386-L4389) · [Before (L12833-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12833-L12856)

```diff
-       function AV(VV) {
-         const PV = TV.slidFrom(Array.from(VV.touches));
-         PV && null === kV.current && (kV.current = PV.identifier, MV(PV));
-         const pV = Array.from(VV.touches).find((VV => VV.identifier === kV.current));
-         if (null === bV.current || null === kV.current || (0, fX.K)(pV)) return;
-         const fV = uV.current,
-           IV = pV.clientX - bV.current.x,
-           SV = pV.clientY - bV.current.y,
-           gV = Math.hypot(IV, SV),
-           jV = gV > 0 ? Math.min(1, zV / gV) : 0,
-           ZV = IV * jV,
-           LV = SV * jV,
-           wV = Math.hypot(ZV, LV) / zV,
-           nV = tV && wV > 0 ? tV(wV) / wV : 1;
-         cV.current.style.transform = `translate(calc(-50% + ${ZV}px), calc(-50% + ${LV}px))`;
-         const YV = ZV / zV,
- ... (8 more removed lines; see GitHub link above)
+         function NR(UU, oU) {
+           const yU = UU => {
+             const yU = oU.get(Zq(UU));
+             return void 0 === yU || yU.isStale ? null : yU
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12858-L12859` → after: `L4391-L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4391-L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4391-L4398) · [Before (L12858-L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12858-L12859)

```diff
-           const VV = sV.current;
-           sV.current = gX(pV, eV.current), sV.current !== VV && fV.target(sV.current)
+           return UU.edges.map((UU => {
+             var oU, qU;
+             return {
+               edge: UU,
+               fromCounts: yU(UU.from),
+               edgeCounts: null !== (oU = null === (qU = yU(UU.to)) || void 0 === qU ? void 0 : qU.incomingEdges.get(Zq(UU.from))) && void 0 !== oU ? oU : null
+             }
+           }))
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12861-L12868` → after: `L4400-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4400-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4400-L4408) · [Before (L12861-L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12861-L12868)

```diff
-       }
-       return GV.current = {
-         rehomeFixed: qV,
-         release: RV
-       }, (0, pV.useLayoutEffect)((() => {
-         if (!EV) return;
-         const VV = () => {
-           KV.current = (0, rX.S)(document)
+         const zR = 300;
+ 
+         function vR(UU, oU) {
+           return "" === UU ? oU("general:default") : UU === Xy ? oU("studioBloxdCategory:label") : UU
+         }
+         const tR = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12870-L12948` → after: `L4410-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4410-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4410-L4422) · [Before (L12870-L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12870-L12948)

```diff
-         VV(), null === kV.current && GV.current.rehomeFixed();
-         const XV = new ResizeObserver((() => {
-           VV(), null === kV.current && GV.current.rehomeFixed()
-         }));
-         XV.observe(SV.current);
-         const PV = jV.current;
-         return () => {
-           XV.disconnect(), PV.classList.remove("Resting", "Returning"), null === kV.current && (PV.style.display = "", PV.style.transform = "")
-         }
-       }), [EV, PV, OV, WV, dV, zV, iV]), (0, pV.useEffect)((() => {
-         const VV = (VV, XV) => void 0 === XV || null === XV || Array.from(VV.touches).some((VV => VV.identifier === XV)) ? null : {
-             lifted: "touchend" === VV.type && Array.from(VV.changedTouches).some((VV => VV.identifier === XV))
-           },
-           XV = XV => {
-             const PV = VV(XV, kV.current);
-             PV && GV.current.release(PV.lifted);
- ... (63 more removed lines; see GitHub link above)
+ 
+         function gR(UU, oU) {
+           const yU = (UU, oU) => null !== oU && Object.hasOwn(UU, oU) ? oU : Object.keys(UU).sort()[0];
+           if (null === UU) return null;
+           const qU = yU(UU, oU.gameCategory);
+           if (void 0 === qU) return null;
+           const RU = yU(UU[qU], oU.eventType);
+           if (void 0 === RU) return null;
+           const DU = yU(UU[qU][RU], oU.eventValue);
+           return void 0 === DU ? null : {
+             gameCategory: qU,
+             eventType: RU,
+             eventValue: DU
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12950-L13024` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4424) · [Before (L12950-L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L12950-L13024)

```diff
-           const PV = XV.find((VV => null === lX(VV.target)));
-           PV && null === kV.current && (kV.current = PV.identifier, MV(PV), AV(VV))
-         },
-         onTouchMove: AV,
-         children: [(0, ZV.jsx)("div", {
-           ref: gV,
-           className: "JoystickTouchLayer"
-         }), (0, ZV.jsxs)("div", {
-           ref: jV,
-           className: "Joystick",
-           style: {
-             width: 2 * zV + "px",
-             height: 2 * zV + "px",
-             transform: "pinned" === PV ? "translate(4vw, calc(50vh - 50%))" : void 0
-           },
-           children: [(0, ZV.jsx)("div", {
- ... (59 more removed lines; see GitHub link above)
+         }
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13026-L13051` → after: `L4426-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4426-L4430) · [Before (L13026-L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13026-L13051)

```diff
-     function qX(VV) {
-       return function(VV, XV) {
-         const {
-           deadZone: PV,
-           creepEnd: tV,
-           fullSpeedAt: pV,
-           creepMin: fV,
-           creepMax: IV
-         } = VV;
-         if (XV < PV) return 0;
-         if (XV < tV) {
-           const VV = (XV - PV) / (tV - PV);
-           return fV + (IV - fV) * VV * VV
-         }
-         return XV < pV ? IV + (1 - IV) * (XV - tV) / (pV - tV) : 1
-       }(hX[QX.d.mobile_walk_curve_v1], VV)
- ... (10 more removed lines; see GitHub link above)
+         function LR(UU, oU) {
+           return null === UU ? [] : Object.keys(UU).sort().map((UU => ({
+             value: UU,
+             label: oU(UU)
+           })))
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13061-L13072` → after: `L4433-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4433-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4433-L4439) · [Before (L13061-L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13061-L13072)

```diff
-     function NX(VV) {
-       let {
-         pressesOnPointerDown: XV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const PV = (0, pV.useRef)(VV);
-       PV.current = VV;
-       const tV = (0, pV.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: XV,
-         release: () => {
-           PV.current()
+         function IR(UU, oU, yU, qU) {
+           var RU;
+           const DU = UU.find((UU => UU.value === oU));
+           return void 0 !== DU ? DU : yU && null !== oU ? {
+             value: oU,
+             label: qU(oU)
+           } : null !== (RU = UU[0]) && void 0 !== RU ? RU : null
```
