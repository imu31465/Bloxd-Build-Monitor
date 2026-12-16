# Changed — Bundle Modifications Report (Part 004 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `4 / 80` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 100. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L17892-L17943` → after: `L1715-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L1715-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/117.js#L1715-L1723) · [Before (L17892-L17943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/117.js#L17892-L17943)

```diff
-         continue
-       }
-       const DD = UD.at(-1);
-       DD ? DD.blocks.push(pD) : sD.push(pD)
-     }
-     const uD = DD => {
-       for (;
-         "rule" === (null === (JD = DD.at(-1)) || void 0 === JD ? void 0 : JD.kind);) {
-         var JD;
-         DD.pop()
-       }
-     };
-     uD(sD);
-     for (const pD of UD) uD(pD.blocks);
-     return {
-       title: kD,
- ... (36 more removed lines; see GitHub link above)
+       iI.exports.PARAMS_CONTAINS.push([iI.exports.CLASS_REFERENCE, LI, XI]), iI.contains = iI.contains.concat([PI, wI, kI, XI]), DI(iI, "shebang", II.SHEBANG()), DI(iI, "use_strict", {
+         className: "meta",
+         relevance: 10,
+         Ax: /^\s*['"]use strict['"]/
+       });
+       return iI.contains.find((II => "func.def" === II.label)).relevance = 0, Object.assign(iI, {
+         name: "TypeScript",
+         aliases: ["ts", "tsx", "mts", "cts"]
+       }), iI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L32410` → after: `L4-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/118.js#L4-L116) · [Before (L4-L32410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/118.js#L4-L32410)

```diff
-     9334: (DD, JD, FD) => {
-       FD.d(JD, {
-         b: () => LD
-       });
-       var kD = FD(66),
-         sD = FD(1862),
-         UD = FD(1927),
-         xD = FD(3016),
-         dD = FD(1385),
-         uD = FD(1875),
-         pD = FD(1761),
-         zD = FD(1788),
-         jD = FD(1319),
-         tD = FD.n(jD),
-         eD = FD(9325),
-         yD = FD(1349);
- ... (32391 more removed lines; see GitHub link above)
+   7788: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => DI
+     });
+     const pI = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       rI = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       mI = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       EI = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       gI = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       wI = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var MI = iI(7791),
+       uI = iI(7798);
+     const xI = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       kI = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function eI(II) {
+ ... (97 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L4585` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/119.js#L4-L5) · [Before (L4-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/119.js#L4-L4585)

```diff
-   7511: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => kD
-     });
-     const kD = String.raw`export interface GameApi {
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
- ... (4566 more removed lines; see GitHub link above)
+   7791: II => {
+     II.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L1297` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/120.js#L4-L5) · [Before (L4-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/120.js#L4-L1297)

```diff
-   7589: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => rD,
-       f: () => GD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(1447),
-       dD = FD(7598),
-       uD = FD(2677),
-       pD = FD(4150),
-       zD = FD(7600),
-       jD = FD(1349);
-     const tD = new WeakMap;
-     let eD = 0;
- ... (1278 more removed lines; see GitHub link above)
+   7798: II => {
+     II.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L2)

```diff
- export const ids = [121];
+ export const ids = [121, 728];
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   42215: (DD, JD, FD) => {
+   56474: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L6-L7)

```diff
-       e: () => sD,
-       g: () => kD
+       d: () => eI,
+       g: () => kI,
+       i: () => xI,
+       j: () => MI,
+       m: () => EI,
+       o: () => uI,
+       p: () => gI
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9-L14` → after: `L14-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L14-L25) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L9-L14)

```diff
-     const kD = 3,
-       sD = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     var pI = iI(66),
+       rI = iI(56442),
+       mI = iI(56449);
+     const EI = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new rI.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (II => {
+           this.setStatus(II)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = II => (this.listeners.add(II), () => {
+           this.listeners.delete(II)
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L16-L22` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L27-L34) · [Before (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L16-L22)

```diff
-   },
-   42221: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => UD,
-       h: () => sD
-     });
-     let kD = () => null;
+       setStatus(II) {
+         this.status = II;
+         for (const JI of this.listeners) JI()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L24-L25` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L36-L40) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L24-L25)

```diff
-     function sD(DD) {
-       kD = DD
+     function gI() {
+       const [II, JI] = (0, pI.useState)(EI.getStatus);
+       return (0, pI.useEffect)((() => (JI(EI.getStatus()), EI.subscribe((() => {
+         JI(EI.getStatus())
+       })))), []), II
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L29` → after: `L44-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L44-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L44-L91) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L29)

```diff
-       return kD(DD, JD)
+       const iI = (0, mI.K)(II.resetsAt, JI);
+       return null === iI ? "" : ` ${iI}.`
+     }
+ 
+     function MI(II) {
+       var JI;
+       let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (II.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,mI.e)((null!==(JI=II.availableFrom)&&void 0!==JI?JI:iI)-iI)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${wI(II,iI)}`;
+         case "ok":
+         case "unavailable":
+ ... (32 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L32` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L94) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L32)

```diff
-   7532: (DD, JD, FD) => {
+   56425: (II, JI, iI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L34-L42` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L96-L99) · [Before (L34-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L34-L42)

```diff
-       C: () => VD,
-       E: () => BD,
-       F: () => xD,
-       I: () => dD,
-       M: () => cD,
-       e: () => ID,
-       h: () => SD,
-       j: () => TD,
-       k: () => bD,
+       c: () => DI,
+       g: () => XI,
+       i: () => cI,
+       l: () => ZI,
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L44-L47` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L101-L104) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L44-L47)

```diff
-       o: () => nD,
-       p: () => LD,
-       t: () => fD,
-       x: () => CD,
+       q: () => qI,
+       r: () => KI,
+       u: () => LI,
+       v: () => PI,
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L50-L54` → after: `L107-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L107-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L107-L146) · [Before (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L50-L54)

```diff
-     var kD = FD(7537);
-     const sD = {
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
+     iI(1592);
+     var pI = iI(56387);
+     iI(56433);
+     const rI = 6e4;
+     new class {
+       constructor() {
+         this.calls = new Map, this.fullUntil = new Map
+       }
+       record(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(II, [...this.recent(II, JI), JI])
+       }
+       markFull(II) {
+         var JI;
+         let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L59` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L150) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L59)

```diff
-       UD = null !== DD && void 0 !== DD ? DD : sD
+       return II > 36e5
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L62-L63` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L153-L156) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L62-L63)

```diff
-     function dD() {
-       return UD
+     function EI(II, JI) {
+       var iI;
+       const pI = null === (iI = II.headers.get(JI)) || void 0 === iI ? void 0 : iI.trim();
+       return void 0 !== pI && /^\d+$/.test(pI) ? Number(pI) : null
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L76-L78` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L160-L162) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L76-L78)

```diff
-       return uD.add(DD), () => {
-         uD.delete(DD)
-       }
+       var JI;
+       const iI = null !== (JI = EI(II, "retry-after")) && void 0 !== JI ? JI : EI(II, "ratelimit-reset");
+       return null === iI ? null : 1e3 * iI
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L82-L85` → after: `L166-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L166-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L166-L199) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L82-L85)

```diff
-       for (const kD of uD) try {
-         kD(DD)
-       } catch (FD) {
-         JD(FD)
+       return `${function(II){var JI;if("string"===typeof II)return II;if(429!==II.status)return`http-${II.status}`;if(mI(null!==(JI=gI(II))&&void 0!==JI?JI:0))return"yearly-limit";const iI=EI(II,"retry-after");return null===iI?"busy":`busy-ra${iI}`}(JI)}__${II.replace(/[^A-Za-z0- … [truncated]
+     }
+     new class {
+       constructor(II) {
+         this.loadReporter = II, this.reportedCodes = new Set
+       }
+       qx(II, JI) {
+         const iI = wI(II, JI);
+         "undefined" === typeof window || this.reportedCodes.has(iI) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(iI), this.loadReporter().then((JI => {
+           let {
+             reportCappedWasmFailure: pI
+           } = JI;
+           pI("ai_helper_failed", `World Code AI: ${II} failed`, iI)
+         })).catch((II => {
+           console.error("World Code AI: couldn't report a failure", II)
+         })))
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L90-L91` → after: `L204-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L204-L217) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L90-L91)

```diff
-       return pD.add(DD), () => {
-         pD.delete(DD)
+       switch (II) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L96-L102` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L222-L227) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L96-L102)

```diff
-       const FD = zD < 0 ? 0 : DD - zD;
-       zD = DD;
-       for (const sD of pD) try {
-         sD(FD)
-       } catch (kD) {
-         JD(kD)
-       }
+       var iI, pI, rI, mI, EI;
+       const gI = II[null !== (iI = JI.index) && void 0 !== iI ? iI : 0] ??= {
+         name: "",
+         args: ""
+       };
+       gI.name += null !== (pI = null === (rI = JI.function) || void 0 === rI ? void 0 : rI.name) && void 0 !== pI ? pI : "", gI.args += null !== (mI = null === (EI = JI.function) || void 0 === EI ? void 0 : EI.arguments) && void 0 !== mI ? mI : ""
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L106-L107` → after: `L231-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L231-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L231-L276) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L106-L107)

```diff
-       return jD.add(DD), () => {
-         jD.delete(DD)
+       return "mcp" === II ? "simple" : II
+     }
+ 
+     function qI(II, JI, iI, pI) {
+       let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return hI(II, JI, iI, HI(pI), rI).answer
+     }
+ 
+     function hI(II, JI, iI, rI, mI) {
+       const EI = iI.flatMap((II => {
+         const JI = (0, kI.i)(II.name, II.args);
+         return null === JI ? [] : [(0, eI.g)((0, pI.c)(rI), JI.name, JI.args)]
+       }));
+       let gI = !1;
+       return 0 !== EI.length || 0 !== (0, kI.l)(II, rI).length || II.includes("```") || (EI.push(...mI ? [] : (0, kI.b)(JI, rI, MI.v)), gI = EI.length > 0), {
+         answer: [II, ...EI].join("\n\n").trim(),
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L112-L113` → after: `L281-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L281-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L281-L311) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L112-L113)

```diff
-       return tD.add(DD), () => {
-         tD.delete(DD)
+       return II.map((II => ({
+         type: "function",
+         function: {
+           name: II.name,
+           description: II.description,
+           parameters: II.inputSchema
+         }
+       })))
+     }
+ 
+     function yI(II, JI, iI, pI, rI) {
+       var mI;
+       let EI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         gI = JI;
+       var wI;
+       II.nativeTools && EI && (gI = null !== (wI = function(II) {
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L119` → after: `L316-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L316-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L316-L333) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L119)

```diff
-       qD += DD
+       const JI = II.trim();
+       return JI.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(JI) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(JI) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+     }
+   },
+   56433: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => uI
+     });
+     var pI = iI(56445),
+       rI = iI(56442);
+     const mI = 15e3,
+       EI = pI.c;
+     let gI = [],
+       wI = 0,
+       MI = null;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L124` → after: `L348-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L348-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L348-L396) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L124)

```diff
-       return qD = 0, DD
+       if (wI = 0, 0 !== II.length || 0 !== JI) try {
+         await (0, rI.postToGameServer)("/ai-helper/usage", {
+           calls: II,
+           pastes: JI
+         })
+       } catch {}
+     }
+   },
+   56442: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       ServerBotStatusRequest: () => mI,
+       postToGameServer: () => rI
+     });
+     var pI = iI(19);
+     async function rI(II, JI, pI) {
+       const [{
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L128-L130` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L449) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L128-L130)

```diff
-       return hD.add(DD), () => {
-         hD.delete(DD)
-       }
+       return MI[null !== II && void 0 !== II ? II : "ovh"]
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L134-L135` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L455-L459) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L134-L135)

```diff
-       return rD.add(DD), () => {
-         rD.delete(DD)
+       if ("deepseek" !== II) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(kI)
+       } catch {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L140` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L464-L466) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L140)

```diff
-       eD = 0, yD = 0, zD = -1
+       try {
+         window.localStorage.setItem(kI, "1")
+       } catch {}
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L143-L147` → after: `L469-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L469-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L469-L474) · [Before (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L143-L147)

```diff
-     function bD(DD, JD) {
-       if ("paced" === DD) return yD += JD, null;
-       if ("drawn" !== DD && "skipped" !== DD) return null;
-       const FD = JD + yD;
-       return yD = 0, FD
+     function DI() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(xI)
+       } catch {
+         return !1
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L149-L165` → after: `L476-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L476-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L476-L495) · [Before (L149-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L149-L165)

```diff
- 
-     function TD(DD, JD, FD, sD) {
-       const UD = (0, kD.h)(JD),
-         xD = DD > 0 ? performance.now() : 0;
-       for (let kD = 0; kD < DD; kD++)
-         for (const DD of hD) try {
-           DD()
-         } catch (dD) {
-           sD(dD)
-         }
-       if (DD > 0 && ID(performance.now() - xD), null !== FD) {
-         for (const DD of jD) try {
-           DD(FD)
-         } catch (dD) {
-           sD(dD)
-         }
- ... (1 more removed lines; see GitHub link above)
+     const LI = new class {
+       constructor() {
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new gI.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", wI, (II => {
+           this.setStatus(II)
+         }), (() => {
+           this.update({
+             status: null
+           })
+         })), this.getState = () => this.state, this.subscribe = II => (this.listeners.add(II), () => {
+           this.listeners.delete(II)
+         }), this.state = {
+           picked: DI(),
+           status: null,
+           canBuySuperRank: null,
+           holdsSuperGems: null
+         }, mI.s.subscribe((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L167-L174` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L497-L499) · [Before (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L167-L174)

```diff
-       if ("drawn" === JD) {
-         const DD = eD;
-         eD = 0;
-         for (const JD of tD) try {
-           JD(DD)
-         } catch (dD) {
-           sD(dD)
-         }
+       isAnswering() {
+         var II;
+         return this.state.picked && "ok" === (null === (II = this.state.status) || void 0 === II ? void 0 : II.availability)
```

#### 28. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L176-L179` → after: `L501-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L501-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L501-L658) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L176-L179)

```diff
-       for (const kD of rD) try {
-         kD(DD, UD)
-       } catch (dD) {
-         sD(dD)
+       Le() {
+         mI.s.select(null), this.update({
+           picked: !0
+         })
+       }
+       unpick() {
+         this.update({
+           picked: !1
+         })
+       }
+       setStatus(II) {
+         const JI = this.state.picked && yI(II, this.state) && eI(II.provider);
+         this.update({
+           status: II,
+           picked: JI
+         })
+ ... (142 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L183` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L667) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L183)

```diff
-   7559: (DD, JD, FD) => {
+   56360: (II, JI, iI) => {
```

#### 30. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L189-L467` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L676-L680) · [Before (L189-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L189-L467)

```diff
-       k: () => dD
-     });
-     const kD = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
-         F5: 7,
-         F8: 8,
-         F9: 9,
-         Digit0: 10,
-         Digit1: 11,
-         Digit2: 12,
-         Digit3: 13,
- ... (263 more removed lines; see GitHub link above)
+       m: () => HI,
+       q: () => LI,
+       s: () => XI,
+       u: () => uI,
+       y: () => qI
```

#### 31. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L469-L471` → after: `L682-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L682-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L682-L685) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L469-L471)

```diff
-     var kD = FD(4121),
-       sD = FD(4129);
-     const UD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var pI = iI(56242),
+       rI = iI.n(pI);
+     const mI = 10,
+       EI = 7;
```

#### 32. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L473-L474` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L687-L688) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L473-L474)

```diff
-     function xD(DD) {
-       return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !UD.has(DD.type))
+     function gI(II, JI) {
+       return rI().isCallExpression(II) && rI().isPropertyAccessExpression(II.expression) && "api" === II.expression.expression.getText(JI)
```

#### 33. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L478-L498` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L692) · [Before (L478-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L478-L498)

```diff
-       let JD = null;
-       const FD = FD => {
-           const sD = xD(FD);
-           sD !== JD && (JD = sD, DD(kD.j.UiCapture, kD.w.Keyboard, 0, 0, sD ? kD.w.Keyboard : 0))
-         },
-         sD = DD => {
-           FD(DD.target)
-         },
-         UD = DD => {
-           FD(DD.relatedTarget)
-         },
-         dD = () => {
-           FD(document.activeElement)
-         },
-         uD = {
-           capture: !0,
- ... (5 more removed lines; see GitHub link above)
+       return (null !== II && void 0 !== II && II.isUnion() ? II.types : II ? [II] : []).filter((II => II.isStringLiteral())).map((II => II.value))
```

#### 34. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L504-L508` → after: `L697-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L697-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L697-L702) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L504-L508)

```diff
-       let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       uD.set(kD, (null !== (FD = uD.get(kD)) && void 0 !== FD ? FD : 0) & ~DD | JD & DD);
-       let UD = 0;
-       for (const sD of uD.values()) UD |= sD;
-       return (0, sD.v)(DD, UD & DD)
+       const pI = II.getPropertiesOfType(II.getNonNullableType(JI)),
+         rI = null !== (iI = pI.find((II => "color" === II.name))) && void 0 !== iI ? iI : pI[0];
+       if (!rI) return;
+       const mI = II.typeToString(II.getNonNullableType(II.getTypeOfSymbol(rI))),
+         EI = "color" === rI.name ? '"red"' : mI.includes("number") ? "1" : "boolean" === mI ? "true" : '"..."';
+       return `{ ${rI.name}: ${EI} }`
```

#### 35. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L510-L518` → after: `L704-L17972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L704-L17972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/121.js#L704-L17972) · [Before (L510-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/121.js#L510-L518)

```diff
-   },
-   12805: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => sD,
-       f: () => UD
-     });
-     var kD = FD(12728);
-     const sD = "Air",
-       UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+ 
+     function uI(II) {
+       const JI = II.replace(/\s+/g, " ");
+       return JI.length > 40 ? `${JI.slice(0,37)}...` : JI
+     }
+ 
+     function xI(II) {
+       return II.isUnion() ? II.types.every((II => 0 !== (II.flags & rI().TypeFlags.Object))) : 0 !== (II.flags & rI().TypeFlags.Object)
+     }
+ 
+     function kI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const pI = II.getNonNullableType(JI);
+       if (pI.isUnion()) {
+         const JI = [...new Set(pI.types.map((JI => kI(II, JI, iI))))];
+         return JI.length > EI ? `${JI.slice(0,EI).join(" or ")} or ...` : JI.join(" or ")
+ ... (17253 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L2)

```diff
- export const ids = [122, 123];
+ export const ids = [122];
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L728` → after: `L4-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L4-L186) · [Before (L4-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L4-L728)

```diff
-   7546: (DD, JD, FD) => {
-     FD.d(JD, {
-       $: () => jD,
-       $b: () => bD,
-       A: () => cD,
-       Bb: () => OD,
-       D: () => ID,
-       E: () => xD,
-       F: () => dD,
-       Fb: () => PD,
-       Ib: () => oD,
-       J: () => kD,
-       Kb: () => MD,
-       M: () => UD,
-       Mb: () => RD,
-       Q: () => nD,
- ... (709 more removed lines; see GitHub link above)
+     9689: (II, JI, iI) => {
+       iI.d(JI, {
+         c: () => qI
+       });
+       var pI = iI(66),
+         rI = iI(2008),
+         mI = iI(2066),
+         EI = iI(3028),
+         gI = iI(1481),
+         wI = iI(2021),
+         MI = iI(1868),
+         uI = iI(1908),
+         xI = iI(1427),
+         kI = iI.n(xI),
+         eI = iI(9680),
+         PI = iI(1453);
+ ... (167 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L730-L769` → after: `L188-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L188-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L188-L223) · [Before (L730-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L730-L769)

```diff
-     function yD(DD) {
-       return (DD.nametagsHidden ? qD.NametagsHidden : 0) | (DD.crouchToggle ? qD.CrouchToggle : 0) | (DD.bhopDisabled ? qD.BhopDisabled : 0) | (DD.disableBobbing ? qD.DisableBobbing : 0) | (DD.ezTowering ? qD.EzTowering | qD.EzTowerJump : 0) | (DD.ezBridging ? qD.EzBridging : 0)  … [truncated]
-     }
-     const hD = {
-         Flags: 0,
-         PhysicsVersion: 1,
-         InbuiltOverwritten: 2,
-         AltComplete: 3,
-         ProbeUsedProp: 4
-       },
-       rD = {
-         Ready: 1,
-         SendFnReplaced: 2,
-         Butto: 4,
-         IdentityChanged: 32,
-         CheckFuncHit: 128,
- ... (24 more removed lines; see GitHub link above)
+       function kI(II) {
+         let {
+           game: JI
+         } = II;
+         const iI = (0, wI.is99NightsCrazyGamesBundle)() ? "large" : "small",
+           pI = (0, MI.e)(JI, iI),
+           kI = (0, gI.c)(pI),
+           eI = void 0 !== kI.blurhash;
+         return (0, xI.jsxs)("div", {
+           className: "SchematicImageContainer",
+           children: [kI.isLoading && !eI && (0, xI.jsx)(EI.d, {
+             loaderType: "Secondary"
+           }), !kI.failed && (null !== kI.src || eI) && (0, xI.jsx)("div", {
+             className: rI()("SchematicImage", uI.g, {
+               SchematicImageFadeIn: kI.fadeIn && !eI
+             }),
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L771-L819` → after: `L225-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L225-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L225-L230) · [Before (L771-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L771-L819)

```diff
-         off: 0,
-         lit: eD.CellLight,
-         all: eD.CellLight | eD.CellLightUnlit
-       } [DD.cellLight];
-       return (DD.showFog ? eD.ShowFog : 0) | (DD.lighting ? eD.Lighting : 0) | (DD.chunkFade ? eD.ChunkFade : 0) | JD
-     }
-     const nD = {
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       qD = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
- ... (33 more removed lines; see GitHub link above)
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L822-L868` → after: `L233-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L233-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L233-L705) · [Before (L822-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L822-L868)

```diff
-     function KD(DD, JD) {
-       return (DD | JD << 8) >>> 0
-     }
- 
-     function ED(DD) {
-       return 255 & DD
-     }
- 
-     function YD(DD) {
-       return DD >>> 8
-     }
- 
-     function MD(DD) {
-       return DD + 3 & -4
-     }
-     const ND = 16777216,
- ... (31 more removed lines; see GitHub link above)
+       function EI() {
+         const {
+           t: II,
+           selectedLanguage: JI
+         } = (0, rI.D)();
+         return {
+           statusText: JI => II(mI[JI]),
+           rowText: iI => {
+             const mI = (II, iI) => (0, pI.hb)((0, rI.m)(JI.code, II), 0, iI),
+               EI = (JI, iI) => null === iI ? JI : II("studio:approvalWithMinDays", {
+                 value: JI,
+                 days: iI
+               });
+             switch (iI.kind) {
+               case "ownerAccountAge": {
+                 const JI = iI.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (457 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L870-L973` → after: `L707-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L707-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L707-L751) · [Before (L870-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L870-L973)

```diff
-     function QD(DD) {
-       return DD === OD.WorldgenSeed || DD === OD.Generate
-     }
-     const XD = 4,
-       wD = 99,
-       WD = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       AD = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
- ... (88 more removed lines; see GitHub link above)
+       function uI(II, JI) {
+         switch (II.kind) {
+           case "heading":
+             return II.level <= 2 ? (0, mI.jsx)("h3", {
+               children: wI(II.text)
+             }, JI) : (0, mI.jsx)("h4", {
+               children: wI(II.text)
+             }, JI);
+           case "paragraph":
+             return (0, mI.jsx)("p", {
+               children: wI(II.text)
+             }, JI);
+           case "list":
+             return (0, mI.jsx)(pI.Fragment, {
+               children: MI(II.items, II.ordered)
+             }, JI);
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L975-L997` → after: `L753-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L753-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L753-L767) · [Before (L975-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L975-L997)

```diff
-     }
-   },
-   7537: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD,
-       e: () => UD,
-       h: () => sD
-     });
-     var kD = FD(7543);
- 
-     function sD(DD) {
-       return "none" !== DD
-     }
- 
-     function UD(DD, JD) {
-       if (!DD) return "none";
- ... (7 more removed lines; see GitHub link above)
+ 
+       function xI(II) {
+         let {
+           markdown: JI
+         } = II, iI = 0;
+         return (0, mI.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, rI.C)(JI).map(((II, JI) => {
+             if ("list" !== II.kind || !II.ordered) return iI = 0, uI(II, JI);
+             const rI = iI + 1;
+             return iI += II.items.length, (0, mI.jsx)(pI.Fragment, {
+               children: MI(II.items, !0, rI)
+             }, JI)
+           }))
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L999-L1007` → after: `L769-L32410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L769-L32410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/122.js#L769-L32410) · [Before (L999-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/122.js#L999-L1007)

```diff
-     }
- 
-     function xD(DD) {
-       return "drawn" === DD
-     }
-   }
- };
- Object.freeze(modules);
- for (const DD in modules) Object.freeze(modules[DD]);
+     },
+     7984: (II, JI, iI) => {
+         iI.r(JI), iI.d(JI, {
+           default: () => Ua
+         });
+         var pI = iI(66),
+           rI = iI(2089),
+           mI = iI(1427),
+           EI = iI.n(mI),
+           gI = iI(1395),
+           wI = iI(441),
+           MI = iI(453),
+           uI = iI(792),
+           xI = iI(468),
+           kI = iI(2114),
+           eI = iI(1390),
+ ... (31626 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L55` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/123.js#L4-L6) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/123.js#L4-L55)

```diff
-   7546: (DD, JD, FD) => {
-     FD.d(JD, {
-       $: () => jD,
-       $b: () => bD,
-       A: () => cD,
-       Bb: () => OD,
-       D: () => ID,
-       E: () => xD,
-       F: () => dD,
-       Fb: () => PD,
-       Ib: () => oD,
-       J: () => kD,
-       Kb: () => MD,
-       M: () => UD,
-       Mb: () => RD,
-       Q: () => nD,
- ... (36 more removed lines; see GitHub link above)
+   7820: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => pI
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L57-L598` → after: `L8-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L8-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/123.js#L8-L4594) · [Before (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/123.js#L57-L598)

```diff
-     const kD = 32,
-       sD = 33.333333333333336,
-       UD = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (526 more removed lines; see GitHub link above)
+     const pI = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4571 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [123, 124];
+ export const ids = [124];
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L26030` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4-L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L4-L26030)

```diff
-   44881: (DD, JD, FD) => {
-     var kD = {
-       "./67/67_Atlas.png": 30467,
-       "./67/67_Model.glb": 37055,
-       "./67/67_Reconstructed.glb": 37058,
-       "./67/variations/0_67_default.png": 30474,
-       "./Armour Collector/Armour Collector_Atlas.png": 30482,
-       "./Armour Collector/Armour Collector_Model.glb": 37062,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 37070,
-       "./Armour Collector/variations/0_armour collector_default.png": 30490,
-       "./Bear/BearSaddle_Atlas.png": 30499,
-       "./Bear/Bear_Atlas.png": 30505,
-       "./Bear/Bear_Model.glb": 37079,
-       "./Bear/variations/0_bear_default.png": 30514,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30520,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 37084,
- ... (26011 more removed lines; see GitHub link above)
+   7900: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26033-L26218` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L7) · [Before (L26033-L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26033-L26218)

```diff
-       f: () => sD,
-       h: () => UD,
-       i: () => kD
-     });
-     const kD = 1 / 1200;
-     let sD = function(DD) {
-         return DD[DD.Rotation = 0] = "Rotation", DD[DD.Position = 1] = "Position", DD[DD.Scale = 2] = "Scale", DD
-       }({}),
-       UD = function(DD) {
-         return DD[DD.Once = 0] = "Once", DD[DD.Loop = 1] = "Loop", DD[DD.Hold = 2] = "Hold", DD
-       }({}),
-       xD = function(DD) {
-         return DD[DD.Warning = 0] = "Warning", DD[DD.Error = 1] = "Error", DD
-       }({})
-   },
-   45163: (DD, JD, FD) => {
- ... (170 more removed lines; see GitHub link above)
+       e: () => XI
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26220-L26301` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L9-L19) · [Before (L26220-L26301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26220-L26301)

```diff
-     var kD = FD(719),
-       sD = FD(715),
-       UD = FD(42754),
-       xD = FD(45141),
-       dD = FD(45147);
-     class uD extends Error {}
- 
-     function pD(DD) {
-       return {
-         constant: DD,
-         input: -1
-       }
-     }
- 
-     function zD(DD, JD) {
-       return void 0 === DD ? 0 : eD(DD, 0, .001, 1e3, JD)
- ... (66 more removed lines; see GitHub link above)
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(1566),
+       gI = iI(7909),
+       wI = iI(2640),
+       MI = iI(4376),
+       uI = iI(7915),
+       xI = iI(1453);
+     const kI = new WeakMap;
+     let eI = 0;
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26304-L26564` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L22-L23) · [Before (L26304-L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26304-L26564)

```diff
-       if (DD.length > SD) return null;
-       try {
-         const JD = JSON.parse(DD);
-         return (0, dD.j)(JD) && "string" === typeof JD.target ? JD.target : null
-       } catch {
-         return null
-       }
-     }
-     class CD {
-       constructor(DD, JD) {
-         this.source = DD, this.options = JD, this.inputIndexByName = new Map;
-         for (const [FD, kD] of LD.f) this.inputIndexByName.set(FD, kD)
-       }
-       compile(DD) {
-         const JD = yD(DD, "the file");
-         if (hD(JD, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), JD.format_version !== xD.d) throw new uD(`format_version must be "${xD.d}"`);
- ... (245 more removed lines; see GitHub link above)
+       let JI = kI.get(II);
+       return void 0 === JI && (JI = eI++, kI.set(II, JI)), JI
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26579-L26594` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L27-L35) · [Before (L26579-L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26579-L26594)

```diff
-       return function(DD) {
-         return MD.has(DD)
-       }(DD) ? YD : ED
-     }
-     const HD = new Map([...ND].map((DD => [DD.toLowerCase(), DD])));
- 
-     function oD(DD, JD) {
-       const FD = "builtIn" === JD,
-         kD = FD ? aD : ND,
-         sD = [],
-         UD = (DD, JD) => {
-           sD.push({
-             severity: BD.d.Error,
-             source: DD,
-             message: JD
-           })
+       let {
+         piece: JI
+       } = II;
+       return "space" === JI.kind ? (0, xI.jsx)(xI.Fragment, {
+         children: JI.text
+       }) : (0, xI.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${JI.delayMs}ms`
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26596-L26672` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L37-L38) · [Before (L26596-L26672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26596-L26672)

```diff
-         xD = Object.keys(DD);
-       let dD = 0;
-       for (const hD of xD) dD += hD.length + ("string" === typeof DD[hD] ? DD[hD].length : 0);
-       if (!FD && (xD.length > bD || dD > TD)) return UD("animations", `${xD.length} files and ${dD} characters, over the ${bD} file or ${TD} character limit`), {
-         pool: new rD.d([]),
-         bindings: new Map,
-         targetClips: new Map,
-         diagnostics: sD
-       };
-       const uD = [],
-         pD = new Map,
-         zD = new Map;
-       for (const hD of xD.sort()) {
-         var jD;
-         const JD = DD[hD],
-           sD = null === (jD = iD.exec(hD)) || void 0 === jD ? void 0 : jD[1];
- ... (61 more removed lines; see GitHub link above)
+         children: (0, xI.jsx)(gI.e, {
+           text: "icon" === JI.kind ? `[[${JI.icon}]]` : JI.text
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26674-L26707` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L40) · [Before (L26674-L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26674-L26707)

```diff
-       }
-       if (void 0 === sD) return {
-         binding: null,
-         diagnostics: []
-       };
-       const xD = JD.bindings.get(FD);
-       if (void 0 === xD) return {
-         binding: null,
-         diagnostics: [lD(sD.file, `${FD} has no built-in animation to play these clips: add a binding for it`)]
-       };
-       const dD = ID(xD.text, `${sD.file} in the built-in ${FD} animation`, {
-         stateNames: kD,
-         pools: [sD.pool, JD.pool]
-       });
-       if (null === dD.binding) return dD;
-       const uD = [...(0, VD.h)(dD.binding)];
- ... (18 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26710-L26715` → after: `L43-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L43-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L43-L66) · [Before (L26710-L26715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26710-L26715)

```diff
-     function lD(DD, JD) {
-       return {
-         severity: BD.d.Warning,
-         source: DD,
-         message: JD
-       }
+     function LI(II) {
+       let {
+         display: JI
+       } = II;
+       const {
+         selectedLanguage: iI
+       } = (0, EI.D)(), pI = (0, mI.useMemo)((() => (0, uI.c)((0, uI.e)(JI).plan.pieces)), [JI, iI.code]);
+       return (0, xI.jsxs)("div", {
+         className: rI()("Dialogue", {
+           DialogueAnimateIn: !1 !== JI.animateIn
+         }),
+         children: [JI.speakerName && (0, xI.jsx)(wI.c, {
+           text: JI.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, xI.jsx)("p", {
+           className: "DialogueLine",
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26718` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L82) · [Before (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26718)

```diff
-   45169: (DD, JD, FD) => {
+   7909: (II, JI, iI) => {
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26720-L26722` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L84) · [Before (L26720-L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26720-L26722)

```diff
-       d: () => sD,
-       h: () => xD,
-       l: () => UD
+       e: () => gI
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26724-L26767` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L86-L89) · [Before (L26724-L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26724-L26767)

```diff
-     var kD = FD(45152);
-     class sD {
-       constructor(DD, JD) {
-         this.binding = DD, this.rig = JD, this.boneIndicesByClip = new Map, this.layerMasks = void 0, this.actionMasks = void 0, this.diagnostics = [], this.missing = new Set, this.animatesRig = !1, this.layerMasks = DD.layers.map((DD => {
-           for (const JD of dD(DD)) this.boneIndices(JD);
-           return this.mask(DD.bones, `layer "${DD.name}"`)
-         }));
-         const FD = new Map;
-         for (const kD of DD.actions.values()) this.boneIndices(kD.clip.clip), FD.set(kD.name, this.mask(kD.bones, `action "${kD.name}"`));
-         this.actionMasks = FD
-       }
-       get missingBones() {
-         return this.missing
-       }
-       get animatesAnyBone() {
-         return this.animatesRig
- ... (28 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(453),
+       mI = iI(2821),
+       EI = iI(1453);
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26770-L26798` → after: `L92-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L92-L116) · [Before (L26770-L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26770-L26798)

```diff
-       const JD = new Set,
-         FD = (DD, FD) => {
-           const kD = null === FD ? null : new Set(FD.map((DD => DD.toLowerCase())));
-           for (const sD of DD.bones) {
-             const DD = sD.name.toLowerCase();
-             (null === kD || kD.has(DD)) && JD.add(DD)
-           }
-         };
-       for (const kD of DD.layers)
-         for (const DD of dD(kD)) FD(DD, kD.bones);
-       for (const kD of DD.actions.values()) FD(kD.clip.clip, kD.bones);
-       return JD
-     }
- 
-     function* xD(DD) {
-       for (const JD of DD.layers) yield* uD(JD);
- ... (13 more removed lines; see GitHub link above)
+       let {
+         text: JI
+       } = II;
+       const iI = [];
+       let gI = "";
+       return (0, rI.Jc)(JI).forEach(((II, JI) => {
+         if ("string" === typeof II || !(0, mI.f)(II.icon)) return void(gI += "string" === typeof II ? II : II.icon);
+         const rI = Math.max(0, gI.trimEnd().search(/\S{1,12}$/));
+         iI.push((0, EI.jsxs)(pI.Fragment, {
+           children: [gI.slice(0, rI), (0, EI.jsxs)("span", {
+             className: "InlineIconTextGlue",
+             children: [gI.slice(rI), (0, EI.jsx)("span", {
+               className: "InlineIconTextIcon",
+               role: "img",
+               "aria-label": II.icon,
+               children: (0, EI.jsx)(mI.e, {
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26801` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L119) · [Before (L26801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26801)

```diff
-   45178: (DD, JD, FD) => {
+   7822: (II, JI, iI) => {
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26803` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L121-L122) · [Before (L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26803)

```diff
-       d: () => dD
+       d: () => HI,
+       c: () => XI
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26805-L26839` → after: `L124-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L124-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L124-L158) · [Before (L26805-L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26805-L26839)

```diff
-     var kD = FD(45187),
-       sD = FD(45152),
-       UD = FD(44831),
-       xD = FD(45159);
-     class dD {
-       constructor(DD, JD, FD) {
-         this.clip = DD, this.boneNames = void 0, this.rotations = void 0, this.positions = void 0, this.scales = void 0, this.bones = void 0, this.rests = void 0, this.restEuler = void 0, this.trigs = void 0, this.runtime = void 0, this.sample = new Float64Array(3), this.rotation … [truncated]
-         const kD = [],
-           sD = [];
-         for (const UD of DD.bones) {
-           const JD = FD(UD.name);
-           null !== JD ? (kD.push(UD), sD.push(JD)) : console.warn(`${DD.id} animates ${UD.name}, which the model has no node for`)
-         }
-         this.bones = kD, this.rests = sD, this.boneNames = kD.map((DD => DD.name)), this.rotations = new Float64Array(4 * kD.length), this.positions = new Float64Array(3 * kD.length), this.scales = new Float64Array(3 * kD.length), this.restEuler = new Float64Array(3 * kD.length), … [truncated]
-         const dD = this.sample;
-         for (let xD = 0; xD < sD.length; xD++) {
- ... (19 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(2002),
+       mI = iI(2640),
+       EI = iI(7830),
+       gI = iI(1453);
+     const wI = (0, pI.memo)((function(II) {
+       let {
+         initialParameters: JI
+       } = II;
+       const iI = (0, pI.useRef)(null),
+         rI = (0, pI.useRef)(null),
+         wI = (0, pI.useRef)(0),
+         MI = (0, pI.useRef)(null),
+         uI = JI.description,
+         xI = JI.Bi,
+         {
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26841-L26861` → after: `L160-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L160-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L160-L207) · [Before (L26841-L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26841-L26861)

```diff
-       }
-       pose(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         if (DD === this.posedAt && JD === this.posedWeight) return;
-         this.posedAt = DD, this.posedWeight = JD;
-         const {
-           clip: FD,
-           runtime: dD,
-           sample: uD,
-           rotation: pD,
-           restEuler: zD,
-           rotations: jD,
-           positions: tD,
-           scales: eD,
-           rests: yD
-         } = this, hD = (0, kD.i)(FD, DD);
- ... (5 more removed lines; see GitHub link above)
+       }), [PI]), (0, gI.jsx)(gI.Fragment, {
+         children: (0, gI.jsxs)("div", {
+           className: "QTEProgressBarWrapper",
+           style: {
+             ...null !== kI && {
+               "--scale": kI
+             },
+             ...null !== eI && {
+               "--rotation": `${eI}deg`
+             }
+           },
+           children: [(0, gI.jsx)("progress", {
+             id: "catch",
+             max: 100,
+             className: "QTEProgressBar",
+             ref: iI
+ ... (32 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26863-L26872` → after: `L209-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L209-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L209-L224) · [Before (L26863-L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26863-L26872)

```diff
-             position: FD,
-             scale: xD
-           } = this.bones[sD], BD = 3 * sD;
-           if (null !== DD && (GD ? uD.fill(0) : (0, kD.k)(DD, hD, rD, dD, uD), (0, UD.g)(zD[BD] + JD * uD[0], zD[BD + 1] + JD * uD[1], zD[BD + 2] + JD * uD[2], this.trigs[sD], pD), jD.set(pD, 4 * sD)), null !== FD) {
-             const {
-               position: DD
-             } = yD[sD];
-             GD ? uD.fill(0) : (0, kD.k)(FD, hD, rD, dD, uD);
-             const UD = .0625 * JD;
-             tD[BD] = DD.x + uD[0] * UD, tD[BD + 1] = DD.y + uD[1] * UD, tD[BD + 2] = DD.z + uD[2] * UD
+             rp: LI
+           } = null !== JI && void 0 !== JI ? JI : {},
+           XI = (0, EI.h)();
+         return (0, pI.useEffect)((() => {
+           const II = XI.onFrame((() => {
+             var II, JI;
+             const pI = XI.getState();
+             if (!pI.isActive || !rI.current) return;
+             const mI = pI.state,
+               EI = null !== (II = mI.timeRemaining) && void 0 !== II ? II : 0,
+               gI = null !== (JI = mI.Jp) && void 0 !== JI ? JI : 1,
+               MI = xI * (1 - EI / gI);
+             rI.current.style.strokeDashoffset = `${MI}`, iI.current && (iI.current.style.opacity = EI > 0 ? "1" : "0"), wI.current && eI && (wI.current.textContent = `${(EI/1e3).toFixed(1)}s`)
+           }));
+           return () => {
+             II()
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26874-L26878` → after: `L226-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L226-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L226-L306) · [Before (L26874-L26878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26874-L26878)

```diff
-           if (null !== xD) {
-             const {
-               scale: DD
-             } = yD[sD];
-             GD ? uD.fill(1) : (0, kD.k)(xD, hD, rD, dD, uD), eD[BD] = DD.x * (1 + JD * (uD[0] - 1)), eD[BD + 1] = DD.y * (1 + JD * (uD[1] - 1)), eD[BD + 2] = DD.z * (1 + JD * (uD[2] - 1))
+         }), [XI, eI]), (0, gI.jsxs)("div", {
+           className: "QTETimedClick",
+           ref: iI,
+           style: {
+             ...null !== PI && {
+               "--scale": PI
+             },
+             ...null !== DI && {
+               "--rotation": `${DI}deg`
+             }
+           },
+           children: [(0, gI.jsxs)("div", {
+             className: "QTETimedClickCircleContainer",
+             children: [(0, gI.jsxs)("svg", {
+               className: "QTETimedClickCircularProgress",
+               viewBox: "0 0 200 200",
+ ... (65 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26880` → after: `L308-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L308-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L308-L530) · [Before (L26880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26880)

```diff
-         }
+         }), [kI]), (0, gI.jsxs)("div", {
+           className: "QTEGravityBar",
+           children: [(0, gI.jsx)("div", {
+             className: "QTEGravityBarDescription",
+             children: (0, gI.jsx)(mI.c, {
+               text: uI
+             })
+           }), (0, gI.jsx)("progress", {
+             max: 100,
+             className: "QTEGravityBarProgress",
+             ref: wI
+           }), (0, gI.jsxs)("div", {
+             className: "QTEGravityBarTrack",
+             children: [(0, gI.jsx)("div", {
+               className: "QTEGravityBarCatchZone",
+               ref: iI
+ ... (207 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26884` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L551) · [Before (L26884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26884)

```diff
-   45147: (DD, JD, FD) => {
+   7830: (II, JI, iI) => {
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26888-L26892` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L554) · [Before (L26888-L26892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26888-L26892)

```diff
-       g: () => fD,
-       j: () => qD,
-       k: () => BD,
-       m: () => rD,
-       q: () => GD
+       h: () => wI
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26894-L26898` → after: `L556-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L556-L563) · [Before (L26894-L26898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26894-L26898)

```diff
-     var kD = FD(45152),
-       sD = FD(45159);
-     const UD = /^-?\d+(\.\d+f?)?$/,
-       xD = "{([",
-       dD = "})]";
+     var pI = iI(66),
+       rI = iI(1689),
+       mI = iI(7835);
+     const EI = {
+         getState: () => mI.d.getCurrentState(),
+         onFrame: rI.N
+       },
+       gI = (0, pI.createContext)(EI);
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26900-L26926` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L565-L566) · [Before (L26900-L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26900-L26926)

```diff
-     function uD(DD) {
-       return "" === DD || "0" === DD || DD.length > sD.c ? DD : UD.test(DD) ? (-parseFloat(DD)).toString() : function(DD, JD) {
-         if (DD.includes("return ")) return function(DD, JD) {
-           let FD = "",
-             kD = 0,
-             sD = 0;
-           for (;;) {
-             const UD = DD.indexOf("return ", sD);
-             if (-1 === UD) break;
-             const xD = UD + 7,
-               dD = zD(DD, xD);
-             if (-1 !== dD) {
-               if (FD += DD.substring(kD, xD) + JD(DD.substring(xD, dD)), kD = dD, dD === DD.length) break;
-               sD = dD + 1
-             } else sD = jD(DD, xD) + 1
-           }
- ... (11 more removed lines; see GitHub link above)
+     function wI() {
+       return (0, pI.useContext)(gI)
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26930-L26967` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L596-L598) · [Before (L26930-L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26930-L26967)

```diff
-       let JD, FD = !0,
-         kD = 0,
-         sD = "";
-       for (const UD of DD) {
-         if (0 === kD) {
-           let DD, kD = !0;
-           if ("-" === UD && "*" !== JD && "/" !== JD) {
-             FD || JD || (sD += "+"), FD = !1;
-             continue
-           }
-           if (" " === UD || "\n" === UD) kD = !1;
-           else {
-             if ("+" === UD && "*" !== JD && "/" !== JD) {
-               sD += "-", FD = !1;
-               continue
-             }
- ... (22 more removed lines; see GitHub link above)
+       let JI = 2166136261;
+       for (let iI = 0; iI < II.length; iI++) JI ^= II.charCodeAt(iI), JI = Math.imul(JI, 16777619);
+       return (JI >>> 0) / 4294967295 * 2 - 1
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L26971-L26998` → after: `L602-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L602-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L602-L611) · [Before (L26971-L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L26971-L26998)

```diff
-       return "\n" === DD || "\r" === DD || "\u2028" === DD || "\u2029" === DD
-     }
-     class eD extends Error {}
-     const yD = 3600,
-       hD = /^(\d+(\.\d*)?|\.\d+)$/;
- 
-     function rD(DD, JD) {
-       const FD = hD.test(DD) ? Number(DD) : NaN;
-       if (!(FD >= 0 && FD <= yD)) throw new eD(`${JD}: keyframe time "${DD}" must be a number of seconds from 0 to ${yD}`);
-       return FD
-     }
- 
-     function GD(DD, JD) {
-       const FD = DD.lerp_mode;
-       if (void 0 === FD || "linear" === FD) return !1;
-       if ("catmullrom" === FD) return !0;
- ... (12 more removed lines; see GitHub link above)
+       var JI;
+       if (hI.test(II)) return 1;
+       const iI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         pI = iI.replace(/[^0-9]/g, "");
+       if (pI.length > 0 && !/\p{L}/u.test(iI)) return Math.min(pI.length, 4);
+       const rI = null !== (JI = iI.match(KI)) && void 0 !== JI ? JI : [];
+       if (0 === rI.length) {
+         var mI, EI;
+         const II = null !== (mI = null === (EI = iI.match(/\p{L}/gu)) || void 0 === EI ? void 0 : EI.length) && void 0 !== mI ? mI : 0;
+         return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), eI)
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27000` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L613-L615) · [Before (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27000)

```diff
-       return [LD(DD, JD, FD)]
+       const gI = iI.replace(/[^\p{L}]/gu, ""),
+         wI = rI.length > 1 && "e" === rI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
+       return Math.min(rI.length - (wI ? 1 : 0), eI)
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27003-L27024` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L618-L619) · [Before (L27003-L27024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27003-L27024)

```diff
-     function LD(DD, JD, FD) {
-       if ("number" === typeof DD || "string" === typeof DD) return [DD, DD, DD];
-       if (Array.isArray(DD)) return function(DD, JD) {
-         switch (JD) {
-           case kD.f.Position:
-             return [SD(DD[0]), DD[1], DD[2]];
-           case kD.f.Rotation:
-             return [SD(DD[0]), SD(DD[1]), DD[2]];
-           case kD.f.Scale:
-             return DD
-         }
-       }(function(DD, JD) {
-         for (const FD of DD)
-           if ("number" !== typeof FD && "string" !== typeof FD) throw new eD(`${JD}: vector elements must be numbers or Molang strings`);
-         if (1 === DD.length) {
-           const JD = DD[0];
- ... (6 more removed lines; see GitHub link above)
+     function nI(II) {
+       return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27028` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L623-L624) · [Before (L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27028)

```diff
-       return "number" === typeof DD ? 0 === DD ? 0 : -DD : uD(DD)
+       const JI = II.replace(/[^\p{L}]/gu, "");
+       return JI.length >= 2 && JI === JI.toUpperCase() && JI !== JI.toLowerCase()
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27031-L27036` → after: `L627-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L627-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L627-L719) · [Before (L27031-L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27031-L27036)

```diff
-     function fD(DD) {
-       let JD = !1;
-       for (let sD = 0; sD < DD.length; sD++) {
-         const UD = DD[sD],
-           xD = DD[sD + 1];
-         void 0 !== xD && 2 === xD.dataPoints.length && (FD = UD.dataPoints[UD.dataPoints.length - 1], kD = xD.dataPoints[0], String(FD[0]) === String(kD[0]) && String(FD[1]) === String(kD[1]) && String(FD[2]) === String(kD[2])) ? (xD.dataPoints.splice(0, 1), nD(UD), JD = !0) : vo … [truncated]
+     function FI(II, JI) {
+       var iI;
+       const eI = JI && (0, pI.i)(JI),
+         PI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.syllableMs) && void 0 !== iI ? iI : pI.c,
+         qI = function(II) {
+           const JI = [];
+           for (const pI of (0, rI.Jc)(II))
+             if ("string" === typeof pI)
+               for (const II of pI.split(/(\s+)/)) {
+                 if ("" === II) continue;
+                 if (/^\s+$/.test(II)) {
+                   JI.push({
+                     kind: "space",
+                     text: II
+                   });
+                   continue
+ ... (77 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27038` → after: `L721-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L721-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L721-L729) · [Before (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27038)

```diff
-       var FD, kD
+     }
+     var NI = iI(1566),
+       AI = iI(1612),
+       VI = iI(2687);
+ 
+     function bI(II) {
+       if ("string" === typeof II) return II;
+       const JI = AI.i.get().getCurrentLanguageCode();
+       return (0, NI.s)(JI, II.translationKey, (0, NI.o)(II.params, VI.b.shown))
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27042` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L733-L738) · [Before (L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27042)

```diff
-       DD.step = !0, DD.catmullRom = !1
+       const JI = void 0 === II.voice ? null : (0, pI.k)(II.voice),
+         iI = JI && (0, pI.i)(JI);
+       return {
+         plan: FI(bI(II.line), iI),
+         synth: iI
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27046` → after: `L742-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L742-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L742-L748) · [Before (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27046)

```diff
-       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
+       const JI = [];
+       let iI = [];
+       for (const [rI, mI] of II.entries()) {
+         var pI;
+         "space" === mI.kind && (" " !== mI.text || "icon" !== (null === (pI = II[rI + 1]) || void 0 === pI ? void 0 : pI.kind)) ? (iI.length > 0 && JI.push(iI), JI.push([mI]), iI = []) : iI.push(mI)
+       }
+       return iI.length > 0 && JI.push(iI), JI
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27049` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L751) · [Before (L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27049)

```diff
-   45129: (DD, JD, FD) => {
+   7835: (II, JI, iI) => {
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27051` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L753-L754) · [Before (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27051)

```diff
-       b: () => xF
+       d: () => hI,
+       h: () => XI
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27053-L27267` → after: `L756-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L756-L767) · [Before (L27053-L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27053-L27267)

```diff
-     const kD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
-       sD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
-       UD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
-       xD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
-       dD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
-       uD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
-       pD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
-       zD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
-       jD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
-       tD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Camel","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hi … [truncated]
-       eD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
-       yD = JSON.parse('{"format_version":"1.8.0","animations":{"animation.car.front_roll":{"loop":true,"animation_length":1,"bones":{"FrontLeftWheel":{"rotation":["q.anim_time * 360",0,0]},"FrontRightWheel":{"rotation":["q.anim_time * 360",0,0]}}},"animation.car.back_roll":{"loop … [truncated]
-       hD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cave Golem","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.336,"offset":11.92,"min":41.28,"max":64.16,"rise":12,"fall":12},"armsFree":{"from":"aimi … [truncated]
-       rD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"City Mini","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpeed","mi … [truncated]
-       GD = JSON.parse('{"format_version":"1.8.0","animations":{"animation.cosmetic.furry_kitsune_tails":{"loop":true,"animation_length":2,"bones":{"KitsuneTail":{"rotation":{"0.0":{"post":[0,22.5,0],"lerp_mode":"catmullrom"},"1.0":{"post":[0,-22.5,0],"lerp_mode":"catmullrom"},"2. … [truncated]
-       BD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cow","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hit_ … [truncated]
- ... (199 more removed lines; see GitHub link above)
+     var pI = iI(1813),
+       rI = iI(19);
+     var mI = iI(468);
+     var EI = iI(784);
+     var gI = iI(4343),
+       wI = iI(7844),
+       MI = iI(7869),
+       uI = iI(7724);
+     class xI {
+       constructor(II, JI, iI, pI, rI, mI) {
+         this.id = II, this.type = JI, this.parameters = iI, this.tearDownNotification = pI, this.onDonePromise = rI, this.resolveRequest = mI
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27269-L27286` → after: `L769-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L769-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L769-L821) · [Before (L27269-L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27269-L27286)

```diff
-   },
-   45159: (DD, JD, FD) => {
-     function kD(DD, JD, FD) {
-       if ("+" !== DD && "-" !== DD && "*" !== DD && "/" !== DD) return null;
-       const kD = JD.evaluate,
-         sD = FD.evaluate,
-         UD = FD.constant;
-       if (null !== UD) {
-         if ("/" === DD) return 0 === UD ? () => 0 : DD => kD(DD) / UD;
-         if (void 0 !== JD.query) {
-           const FD = JD.query;
-           switch (DD) {
-             case "+":
-               return DD => DD.queries[FD] + UD;
-             case "-":
-               return DD => DD.queries[FD] - UD
- ... (2 more removed lines; see GitHub link above)
+     const kI = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class eI {
+       constructor(II, JI, iI, pI, rI, mI) {
+         this.id = II, this.type = JI, this.parameters = iI, this.resolveRequest = pI, this.onDonePromise = rI, this.tearDownNotification = mI, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
+         const EI = XI[JI];
+         if (!EI) throw console.error(`No QTE implementation registered for type: ${JI}`), new Error(`No QTE implementation registered for type: ${JI}`);
+         this.implementation = new EI(iI, (II => {
+           this.isCompleted = !0, this.resolveRequest(II)
+         }), this.tearDownNotification), this.setupInputHandlers()
+       }
+       setupInputHandlers() {
+         this.mouseSub = rI.p.subscribe("QTEMouseState", (II => {
+           let {
+             isDown: JI
+           } = II;
+           this.isCompleted || this.implementation.handleMouseInput(JI)
+ ... (37 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27288-L27294` → after: `L823-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L823-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L823-L840) · [Before (L27288-L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27288-L27294)

```diff
-         if (void 0 !== JD.variable) {
-           const FD = JD.variable;
-           switch (DD) {
-             case "+":
-               return DD => DD.variables[FD] + UD;
-             case "-":
-               return DD => DD.variables[FD] - UD
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.Ui, this.zi && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
+         }
+         complete(II) {
+           this.isCompleted = !0, this.resolveRequest(II)
+         }
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               progress: this.progress,
+               clickCount: this.clickCount
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27298-L27302` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L843-L844) · [Before (L27298-L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27298-L27302)

```diff
-         switch (DD) {
-           case "+":
-             return DD => kD(DD) + UD;
-           case "-":
-             return DD => kD(DD) - UD
+         tearDown() {
+           this.tearDownNotification()
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27304-L27314` → after: `L846-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L846-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L846-L850) · [Before (L27304-L27314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27304-L27314)

```diff
-         return DD => kD(DD) * UD
-       }
-       const xD = JD.constant;
-       if (null !== xD) {
-         switch (DD) {
-           case "+":
-             return DD => xD + sD(DD);
-           case "-":
-             return DD => xD - sD(DD);
-           case "*":
-             return DD => xD * sD(DD)
+       },
+       timedClick: class {
+         constructor(II, JI, iI) {
+           var pI;
+           this.resolveRequest = JI, this.tearDownNotification = iI, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = II, this.timeWindowMs = null !== (pI = this.parameters.Jp) && void … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27316-L27318` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L852-L854) · [Before (L27316-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27316-L27318)

```diff
-         return DD => {
-           const JD = sD(DD);
-           return 0 === JD ? 0 : xD / JD
+         handleMouseInput(II) {
+           if (!II || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27320-L27328` → after: `L856-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L856-L858) · [Before (L27320-L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27320-L27328)

```diff
-       }
-       if ("/" === DD) return null;
-       if (void 0 !== FD.variable) {
-         const JD = FD.variable;
-         switch (DD) {
-           case "+":
-             return DD => kD(DD) + DD.variables[JD];
-           case "-":
-             return DD => kD(DD) - DD.variables[JD]
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27330-L27338` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L860-L861) · [Before (L27330-L27338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27330-L27338)

```diff
-         return DD => kD(DD) * DD.variables[JD]
-       }
-       if (void 0 !== FD.query) {
-         const JD = FD.query;
-         switch (DD) {
-           case "+":
-             return DD => kD(DD) + DD.queries[JD];
-           case "-":
-             return DD => kD(DD) - DD.queries[JD]
+         complete(II) {
+           this.isCompleted = !0, this.resolveRequest(II)
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27340-L27355` → after: `L863-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L863-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L863-L874) · [Before (L27340-L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27340-L27355)

```diff
-         return DD => kD(DD) * DD.queries[JD]
-       }
-       return null
-     }
-     FD.d(JD, {
-       c: () => MD,
-       g: () => YD,
-       i: () => vD,
-       k: () => RD
-     });
-     var sD = FD(44831);
-     const UD = DD => {
-         if (DD < 1 / 2.75) return 7.5625 * DD * DD;
-         if (DD < 2 / 2.75) {
-           const JD = DD - 1.5 / 2.75;
-           return 7.5625 * JD * JD + .75
+         getState() {
+           const II = Date.now() - this.startTime,
+             JI = Math.max(0, this.timeWindowMs - II);
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               timeRemaining: JI,
+               Jp: this.timeWindowMs
+             },
+             isActive: !0
+           }
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27357-L27359` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L876-L877) · [Before (L27357-L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27357-L27359)

```diff
-         if (DD < 2.5 / 2.75) {
-           const JD = DD - 2.25 / 2.75;
-           return 7.5625 * JD * JD + .9375
+         tearDown() {
+           this.tearDownNotification()
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27364-L27411` → after: `L880-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L880-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L880-L888) · [Before (L27364-L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27364-L27411)

```diff
-       xD = DD => DD < .5 ? .5 * (DD => 1 - UD(1 - DD))(2 * DD) : .5 * UD(2 * DD - 1) + .5,
-       dD = 1.70158,
-       uD = (DD, JD) => {
-         const FD = 1 - JD,
-           kD = FD / (2 * Math.PI) * Math.asin(1);
-         return Math.sin((DD - kD) * (2 * Math.PI) / FD)
-       },
-       pD = {
-         in_sine: DD => 1 - Math.cos(DD * (Math.PI / 2)),
-         out_sine: DD => Math.sin(DD * (Math.PI / 2)),
-         in_out_sine: DD => -.5 * (Math.cos(Math.PI * DD) - 1),
-         in_quad: DD => DD * DD,
-         out_quad: DD => DD * (2 - DD),
-         in_out_quad: DD => DD < .5 ? 2 * DD * DD : (4 - 2 * DD) * DD - 1,
-         in_cubic: DD => DD * DD * DD,
-         out_cubic: DD => (DD - 1) * (DD - 1) * (DD - 1) + 1,
- ... (32 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(II, JI, iI) {
+           var pI;
+           this.resolveRequest = JI, this.tearDownNotification = iI, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const rI = II;
+           this.parameters = {
+             ...rI,
+             Ep: mI.d.clamp(rI.Ep, .05, 1)
+           }, this.progress = null !== (pI = rI.Qi) && void 0 !== pI ? pI : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27413-L27511` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L890-L891) · [Before (L27413-L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27413-L27511)

```diff
-       },
-       zD = DD => ((DD + 180) % 360 + 180) % 360,
-       jD = DD => ({
-         arity: 1,
-         apply: JD => DD(JD)
-       }),
-       tD = DD => ({
-         arity: 2,
-         apply: (JD, FD) => DD(JD, FD)
-       }),
-       eD = DD => ({
-         arity: 3,
-         apply: DD
-       }),
-       yD = DD => ({
-         arity: 1,
- ... (83 more removed lines; see GitHub link above)
+         handleMouseInput(II) {
+           this.isMouseDown = II
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27513-L27515` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L893-L894) · [Before (L27513-L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27513-L27515)

```diff
-         return DD => {
-           const kD = FD(DD);
-           return 0 === kD ? 0 : JD(DD) / kD
+         handleTick(II) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(II))
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27517-L27569` → after: `L896-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L896-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L896-L936) · [Before (L27517-L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27517-L27569)

```diff
-       },
-       nD = new Set(["&&", "||", "==", "!=", "<=", ">=", "<", ">", "!", "+", "-", "*", "/", "?", ":", "(", ")", ",", ";"]),
-       qD = new Map([
-         ["??", "the null-coalescing operator '??' is not supported"],
-         ["->", "the arrow operator '->' is not supported"],
-         ["=", "assignment is not supported"],
-         ["{", "statement blocks are not supported"],
-         ["}", "statement blocks are not supported"],
-         ["[", "arrays are not supported"],
-         ["]", "arrays are not supported"],
-         ["'", "strings are not supported"],
-         ['"', "strings are not supported"],
-         ["%", "the '%' operator is not supported; use math.mod"]
-       ]),
-       ID = new Map([
-         ["this", "'this' is not supported"],
- ... (37 more removed lines; see GitHub link above)
+         updateMover() {
+           this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
+           const II = Math.sign(this.moverTarget - this.moverPosition);
+           this.moverPosition += II * this.parameters.gp * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+         }
+         pickNewMoverTarget() {
+           this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         randomNumTicksUntilDirectionChange() {
+           const II = mI.d.clamp(1 - .7 * this.parameters.wp, 0, 1.4);
+           return Math.floor(60 * II + 40 * Math.random())
+         }
+         updateCatchZone() {
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Mp : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = mI.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const II = this.parameters.Ep / 2,
+             JI = II,
+ ... (25 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27571-L27580` → after: `L938-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L938-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L938-L964) · [Before (L27571-L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27571-L27580)

```diff
-           const sD = mD(CD, DD, FD);
-           if (null !== sD) {
-             const kD = FD + sD[0].length;
-             if (kD < DD.length && VD.test(DD[kD])) throw new iD(`malformed number '${DD.slice(FD,kD+1)}'`, FD);
-             JD.push({
-               kind: TD.Number,
-               text: sD[1],
-               offset: FD
-             }), FD = kD;
-             continue
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       precisionBar: class {
+         constructor(II, JI, iI) {
+           var pI, rI, EI, gI, wI;
+           this.resolveRequest = JI, this.tearDownNotification = iI, this.startTime = void 0, this.speed = void 0, this.Pp = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const MI = II;
+           this.parameters = {
+             ...MI,
+             speed: null !== (pI = MI.speed) && void 0 !== pI ? pI : .5,
+             Pp: mI.d.clamp(MI.Pp, .05, 1),
+             label: null !== (rI = MI.label) && void 0 !== rI ? rI : [{
+               str: "Click when the marker is within the green zone."
+ ... (11 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27582-L27589` → after: `L966-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L966-L984) · [Before (L27582-L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27582-L27589)

```diff
-           const UD = mD(ZD, DD, FD);
-           if (null !== UD) {
-             JD.push({
-               kind: TD.Identifier,
-               text: UD[0].toLowerCase(),
-               offset: FD
-             }), FD += UD[0].length;
-             continue
+         }
+         handleTick() {
+           this.isCompleted || this.updateMarkerPosition()
+         }
+         updateMarkerPosition() {
+           const II = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
+           this.markerPosition = II <= .5 ? 2 * II : 2 - 2 * II
+         }
+         complete(II) {
+           this.isCompleted = !0, this.resolveRequest(II)
+         }
+         getState() {
+           return this.updateMarkerPosition(), {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27601-L27605` → after: `L987-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L987-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L987-L989) · [Before (L27601-L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27601-L27605)

```diff
-         return JD.push({
-           kind: TD.End,
-           text: "",
-           offset: DD.length
-         }), JD
+         tearDown() {
+           this.tearDownNotification()
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27607-L27673` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L991-L993) · [Before (L27607-L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27607-L27673)

```diff
-       ED = DD => DD.kind === TD.End ? "end of expression" : `'${DD.text}'`;
-     let YD = function(DD) {
-       return DD[DD.AnimTime = 0] = "AnimTime", DD[DD.LifeTime = 1] = "LifeTime", DD[DD.DeltaTime = 2] = "DeltaTime", DD[DD.GroundSpeed = 3] = "GroundSpeed", DD[DD.ModifiedDistanceMoved = 4] = "ModifiedDistanceMoved", DD[DD.ModifiedMoveSpeed = 5] = "ModifiedMoveSpeed", DD[DD.Verti … [truncated]
-     }({});
-     const MD = 1024,
-       ND = new Map([
-         ["anim_time", YD.AnimTime],
-         ["life_time", YD.LifeTime],
-         ["delta_time", YD.DeltaTime],
-         ["ground_speed", YD.GroundSpeed],
-         ["modified_distance_moved", YD.ModifiedDistanceMoved],
-         ["modified_move_speed", YD.ModifiedMoveSpeed],
-         ["vertical_speed", YD.VerticalSpeed],
-         ["is_on_ground", YD.IsOnGround],
-         ["is_in_water", YD.IsInWater],
-         ["is_moving", YD.IsMoving]
- ... (51 more removed lines; see GitHub link above)
+       rhythmClick: class {
+         constructor(II, JI, iI) {
+           this.resolveRequest = JI, this.tearDownNotification = iI, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = II, this.shrinkStartT … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27675-L27691` → after: `L995-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L995-L1001) · [Before (L27675-L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27675-L27691)

```diff
-       }
-       parseUnary() {
-         const DD = this.peek();
-         if (DD.kind !== TD.Operator || "-" !== DD.text && "+" !== DD.text && "!" !== DD.text) return this.parsePrimary();
-         this.index++, this.enterNesting();
-         const JD = this.parseUnary();
-         this.depth--;
-         const FD = JD.evaluate;
-         return "-" === DD.text ? this.compositeNode([JD], (DD => 0 - FD(DD))) : "+" === DD.text ? this.compositeNode([JD], (DD => 0 + FD(DD))) : this.compositeNode([JD], (DD => 0 === FD(DD) ? 1 : 0))
-       }
-       parsePrimary() {
-         const DD = this.peek();
-         if (this.index++, DD.kind === TD.Number) return this.constantNode(Number.parseFloat(DD.text));
-         if (DD.kind === TD.Identifier) return this.parseIdentifier(DD);
-         if ("(" === DD.text) {
-           const DD = this.parseExpression();
- ... (1 more removed lines; see GitHub link above)
+         handleMouseInput(II) {
+           if (!II || this.isCompleted) return;
+           const JI = this.getOuterCircleProgress();
+           if (JI <= this.parameters.Hp && JI >= -this.parameters.Hp) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Lp) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
```

#### 55. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27693-L27726` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1003-L1004) · [Before (L27693-L27726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27693-L27726)

```diff
-         throw new iD(`expected an expression but found ${ED(DD)}`, DD.offset)
-       }
-       parseIdentifier(DD) {
-         var JD;
-         const FD = ID.get(DD.text);
-         if (void 0 !== FD) throw new iD(FD, DD.offset);
-         if ("true" === DD.text || "false" === DD.text) return this.constantNode("true" === DD.text ? 1 : 0);
-         const kD = DD.text.indexOf(".");
-         if (-1 === kD) throw new iD(`unknown identifier '${DD.text}'`, DD.offset);
-         const sD = DD.text.slice(0, kD),
-           UD = DD.text.slice(kD + 1);
-         switch (sD) {
-           case "query":
-           case "q": {
-             const JD = ND.get(UD);
-             if (void 0 === JD) throw new iD(`unknown query '${DD.text}'`, DD.offset);
- ... (18 more removed lines; see GitHub link above)
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, EI.G)(this.parameters.qp) && this.misses > this.parameters.qp ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 56. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27728-L27741` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1006-L1008) · [Before (L27728-L27741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27728-L27741)

```diff
-         throw new iD(null !== (JD = cD.get(sD)) && void 0 !== JD ? JD : `unknown identifier '${DD.text}'`, DD.offset)
-       }
-       parseMath(DD, JD) {
-         if ("pi" === DD) return this.constantNode(Math.PI);
-         if (DD.startsWith("random") || DD.startsWith("die_roll")) throw new iD(`'${JD.text}' is non-deterministic and not supported`, JD.offset);
-         const FD = GD.get(DD);
-         if (void 0 === FD) throw new iD(`unknown function '${JD.text}'`, JD.offset);
-         this.expect("(");
-         const kD = [];
-         if (!this.accept(")")) {
-           do {
-             kD.push(this.parseExpression())
-           } while (this.accept(","));
-           this.expect(")")
+         handleTick() {
+           if (this.isCompleted) return;
+           this.getOuterCircleProgress() < -this.parameters.Hp && this.handleMiss()
```

#### 57. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27743-L27750` → after: `L1010-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1010-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1010-L1027) · [Before (L27743-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27743-L27750)

```diff
-         if (kD.length !== FD.arity) throw new iD(`'${JD.text}' takes ${FD.arity} argument(s) but was given ${kD.length}`, JD.offset);
-         const {
-           apply: sD
-         } = FD, [UD, xD, dD] = kD.map((DD => DD.evaluate));
-         if (kD.some((DD => null === DD.constant)))
-           for (let pD = 1; pD < (null !== (uD = FD.cost) && void 0 !== uD ? uD : 1); pD++) {
-             var uD;
-             this.countNode()
+         getOuterCircleProgress() {
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Xp
+         }
+         complete(II) {
+           this.isCompleted = !0, this.resolveRequest(II)
+         }
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               Lp: this.parameters.Lp,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27762-L27785` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1030-L1031) · [Before (L27762-L27785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27762-L27785)

```diff
-       }
-       leafNode(DD) {
-         return this.countNode(), DD
-       }
-       compositeNode(DD, JD) {
-         return DD.every((DD => null !== DD.constant)) ? (this.countNode(), RD(JD(aD))) : this.dynamicNode(JD)
-       }
-       countNode() {
-         if (this.nodeCount++, this.nodeCount > 512) throw new iD("expression has more than 512 nodes", this.peek().offset)
-       }
-       enterNesting() {
-         if (this.depth++, this.depth > 64) throw new iD("expression is nested deeper than 64 levels", this.peek().offset)
-       }
-       peek() {
-         return this.tokens[Math.min(this.index, this.tokens.length - 1)]
-       }
- ... (8 more removed lines; see GitHub link above)
+         tearDown() {
+           this.tearDownNotification()
```

#### 59. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27788-L27791` → after: `L1034-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1034-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1034-L1041) · [Before (L27788-L27791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27788-L27791)

```diff
-       expectEnd() {
-         const DD = this.peek();
-         if (DD.kind !== TD.End) throw new iD(`unexpected ${ED(DD)}`, DD.offset)
-       }
+     };
+ 
+     function HI() {
+       (0, uI.i)(gI.t.Qte, LI ? gI.t.Qte : 0), LI ? rI.p.Mx("qteStateUpdated", LI.getState()) : rI.p.Mx("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 60. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27795-L27796` → after: `L1044-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1044-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1044-L1049) · [Before (L27795-L27796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27795-L27796)

```diff
-       constructor(DD, JD, FD, kD) {
-         this.root = DD, this.readsClock = JD, this.readsAnimTime = FD, this.cost = kD, this.constant = null
+       constructor(II, JI) {
+         this.resultPromise = II, this.tearDownQTE = JI
+       }
+       static create(II, JI, iI) {
+         const pI = Promise.race([II, JI]);
+         return new qI(pI, iI)
```

#### 61. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27798-L27799` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1051-L1052) · [Before (L27798-L27799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27798-L27799)

```diff
-       evaluate(DD) {
-         return oD(this.root(DD))
+       async getResult() {
+         return await this.resultPromise
```

#### 62. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27802-L27814` → after: `L1055-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1055-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1055-L1080) · [Before (L27802-L27814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27802-L27814)

```diff
- 
-     function vD(DD, JD) {
-       try {
-         if (DD.length > MD) throw new iD(`expression is longer than ${MD} characters`, MD);
-         if ("" === DD.trim()) return {
-           ok: !0,
-           value: RD(0)
-         };
-         const FD = new HD(KD(DD), JD.variableSlots),
-           kD = FD.parseProgram();
-         return {
-           ok: !0,
-           value: null === kD.constant ? new gD(kD.evaluate, FD.readsClock, FD.readsAnimTime, FD.nodes) : RD(oD(kD.constant))
+     class hI {
+       static queueQTE(II, JI, iI) {
+         let pI, rI;
+         const mI = new Promise((II => {
+             pI = II
+           })),
+           EI = new Promise((II => {
+             rI = () => {
+               II("qteTornDown")
+             }
+           })),
+           gI = Promise.race([mI, EI]).then((() => {})),
+           wI = new xI(II, JI, iI, rI, gI, pI);
+         return DI.set(II, wI), PI.enqueue(wI), LI || this.processNextQTE(), qI.create(mI, EI, rI)
+       }
+       static async processNextQTE() {
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27816-L27821` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1082) · [Before (L27816-L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27816-L27821)

```diff
-       } catch (FD) {
-         if (FD instanceof iD) return {
-           ok: !1,
-           error: `${FD.message} at offset ${FD.offset}`
-         };
-         throw FD
+         LI === JI && (LI.cleanup(), LI = null, HI()), await this.processNextQTE()
```

#### 64. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27823-L27854` → after: `L1084-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1084-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1084-L1094) · [Before (L27823-L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27823-L27854)

```diff
-     }
-   },
-   45291: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => rD,
-       e: () => xD,
-       f: () => jD,
-       j: () => uD,
-       m: () => tD,
-       p: () => hD,
-       s: () => yD
-     });
-     var kD = FD(870),
-       sD = FD(12684),
-       UD = FD(45299);
- 
- ... (16 more removed lines; see GitHub link above)
+       static cancelQTE(II) {
+         if (LI && LI.id === II) return LI.tearDown(), LI = null, HI(), void this.processNextQTE();
+         const JI = DI.get(II);
+         JI && (DI.delete(II), JI.tearDownNotification())
+       }
+       static getCurrentState() {
+         return LI ? LI.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 65. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27858-L27886` → after: `L1097-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1097-L1100) · [Before (L27858-L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27858-L27886)

```diff
-       return !1
-     }
-     const pD = .15,
-       zD = .95,
-       jD = .35;
- 
-     function tD(DD) {
-       const JD = sD.h[DD];
-       return !!JD && (!(DD in UD.f) && (JD.model ? "Slab" === JD.model : !JD.twoDBlockItem))
-     }
- 
-     function eD(DD, JD, FD) {
-       const kD = JD - DD;
-       if (kD <= 0) return zD;
-       const sD = Math.min(1, Math.max(0, (FD - DD) / kD));
-       return pD + (zD - pD) * sD
- ... (13 more removed lines; see GitHub link above)
+       static reset() {
+         LI && (LI.tearDown(), LI = null), DI.forEach(((II, JI) => {
+           this.cancelQTE(JI)
+         })), PI.emptyQueue(), DI.clear(), HI()
```

#### 66. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27892` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1104) · [Before (L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27892)

```diff
-   45640: (DD, JD, FD) => {
+   7886: (II, JI, iI) => {
```

#### 67. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27894-L27916` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1106) · [Before (L27894-L27916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27894-L27916)

```diff
-       return void 0 !== DD && null !== DD && DD > 0 ? DD : void 0
-     }
- 
-     function sD(DD, JD) {
-       var FD, sD;
-       const UD = DD.msPerRound,
-         xD = kD(JD.fireRate),
-         dD = void 0 === xD ? void 0 : 60 / xD * 1e3,
-         uD = null !== dD && void 0 !== dD ? dD : UD,
-         pD = kD(JD.fireRateWithHeldTouch),
-         zD = void 0 === pD ? uD : 60 / pD * 1e3,
-         jD = kD(JD.cadenceMs),
-         tD = null !== (FD = null !== (sD = null !== jD && void 0 !== jD ? jD : dD) && void 0 !== sD ? sD : DD.cadenceMs) && void 0 !== FD ? FD : UD,
-         eD = void 0 !== (yD = JD.equipDelay) && null !== yD && yD >= 0 ? yD : void 0;
-       var yD;
-       const hD = JD => null !== eD && void 0 !== eD ? eD : JD || void 0 !== jD ? void 0 : DD.equipDelay;
- ... (7 more removed lines; see GitHub link above)
+       return `#${[0,1,2].map((JI=>Math.round(Math.min(255,Math.max(0,II[JI]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 68. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27919-L27920` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1109-L1110) · [Before (L27919-L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27919-L27920)

```diff
-     function UD(DD, JD) {
-       return JD ? DD.touchMs : DD.mouseMs
+     function rI(II) {
+       return [parseInt(II.slice(1, 3), 16), parseInt(II.slice(3, 5), 16), parseInt(II.slice(5, 7), 16)]
```

#### 69. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27923-L27969` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1113-L1115) · [Before (L27923-L27969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27923-L27969)

```diff
-       c: () => uD,
-       g: () => dD,
-       j: () => pD,
-       n: () => xD,
-       r: () => zD,
-       t: () => jD,
-       u: () => UD,
-       v: () => sD
-     });
-     const xD = 1e3 / FD(870).g.clientTicksPerSecond / 2,
-       dD = 70,
-       uD = 50,
-       pD = 1.2;
-     class zD {
-       constructor(DD) {
-         this.catchUpMs = DD, this.next = 0, this.restart = !0
- ... (31 more removed lines; see GitHub link above)
+       b: () => rI,
+       c: () => pI
+     })
```

#### 70. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27971` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1117) · [Before (L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27971)

```diff
-   9250: (DD, JD, FD) => {
+   7921: (II, JI, iI) => {
```

#### 71. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27975` → after: `L1122-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1122-L1123) · [Before (L27975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27975)

```diff
-       h: () => tD
+       i: () => wI,
+       k: () => EI
```

#### 72. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27977` → after: `L1125-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1125-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1125-L1264) · [Before (L27977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27977)

```diff
-     var kD = FD(9259);
+     const pI = ["sine", "triangle", "square", "sawtooth"],
+       rI = 55,
+       mI = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27979-L27980` → after: `L1266-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1266-L1267) · [Before (L27979-L27980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27979-L27980)

```diff
-     function sD(DD, JD) {
-       return DD && JD === kD.s.DEFAULT
+     function EI(II) {
+       return "string" !== typeof II ? II : Object.hasOwn(mI, II) ? mI[II] : null
```

#### 74. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27982-L27994` → after: `L1269-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1269-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1269-L1271) · [Before (L27982-L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27982-L27994)

```diff
-     const UD = 150,
-       xD = 1.6,
-       dD = 65,
-       uD = 500,
-       pD = .6,
-       zD = .5;
-     class jD {
-       constructor() {
-         this.Dx = 0, this.Jx = 0, this.yVelocity = 0
-       }
-       reset() {
-         this.Dx = 0, this.Jx = 0, this.yVelocity = 0
-       }
+ 
+     function gI(II, JI, iI) {
+       return Math.min(iI, Math.max(JI, II))
```

#### 75. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27997-L28002` → after: `L1274-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1274-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/124.js#L1274-L1296) · [Before (L27997-L28002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/124.js#L27997-L28002)

```diff
-     function tD(DD, JD, FD, kD) {
-       let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
-       DD.Dx = JD ? Math.min(DD.Dx + xD / UD * sD, xD) : 0, 0 === FD ? DD.Jx = 0 : kD ? DD.Jx = sD : DD.Jx += sD;
-       const jD = Math.min(DD.Jx, UD) / UD,
-         tD = (dD + jD * uD) * FD;
-       return DD.yVelocity *= Math.pow(pD, sD), Math.abs(DD.yVelocity) < zD && (DD.yVelocity = 0), tD
+     function wI(II) {
+       const JI = gI(II.durationMs, 10, 500),
+         iI = gI(II.attackMs, 0, JI),
+         {
+           intonation: rI
+         } = II;
+       return {
+         waveform: pI.includes(II.waveform) ? II.waveform : "sine",
+         pitchHz: gI(II.pitchHz, 20, 4e3),
+         glideSemitones: gI(II.glideSemitones, -24, 24),
+         durationMs: JI,
+         attackMs: iI,
+         releaseMs: gI(II.releaseMs, 0, JI - iI),
+         lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
+         volume: gI(II.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125];
+ export const ids = [125, 126];
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L42` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L4-L42)

```diff
-   11944: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => dD,
-       h: () => UD,
-       l: () => xD,
-       n: () => uD
-     });
-     var kD = FD(2742);
- 
-     function sD() {
-       var DD, JD;
-       return null !== (DD = null === (JD = kD.e.get("_spectatorHud")) || void 0 === JD ? void 0 : JD.watchingId) && void 0 !== DD ? DD : null
-     }
- 
-     function UD() {
-       return null !== sD()
- ... (23 more removed lines; see GitHub link above)
+   7864: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L45-L46` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L8-L29) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L45-L46)

```diff
-       C: () => cD,
-       c: () => pD,
+       Db: () => SI,
+       Eb: () => sI,
+       F: () => gI,
+       H: () => pI,
+       Hb: () => XI,
+       I: () => mI,
+       Jb: () => HI,
+       Kb: () => VI,
+       L: () => KI,
+       M: () => IJ,
+       Nb: () => AI,
+       Ob: () => tI,
+       Q: () => kI,
+       Qb: () => RI,
+       S: () => eI,
+       Ub: () => TI,
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L48-L50` → after: `L31-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L31-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L31-L43) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L48-L50)

```diff
-       g: () => SD,
-       h: () => LD,
-       k: () => nD,
+       e: () => qI,
+       ec: () => NI,
+       fb: () => MI,
+       gb: () => LI,
+       i: () => zI,
+       ib: () => DI,
+       ic: () => UI,
+       kb: () => bI,
+       kc: () => rI,
+       lb: () => GI,
+       lc: () => BI,
+       m: () => ZI,
+       mb: () => jI,
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L52-L53` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L45-L49) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L52-L53)

```diff
-       r: () => rD,
-       u: () => yD,
+       o: () => PI,
+       qb: () => WI,
+       rb: () => oI,
+       s: () => CI,
+       ub: () => QI,
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L55` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L51-L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L55)

```diff
-       x: () => ID
+       vb: () => YI,
+       w: () => nI,
+       xb: () => dI,
+       z: () => cI,
+       zb: () => fI
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L57-L141` → after: `L57-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L57-L598) · [Before (L57-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L57-L141)

```diff
-     var kD = FD(1815),
-       sD = FD(42227),
-       UD = FD(22);
-     const xD = "clientGameCraftableMarksChanged",
-       dD = "clientGameCraftableLocksChanged",
-       uD = "clientGameCraftableOrderChanged",
-       pD = "selectCraftable";
-     let zD = new Set,
-       jD = new Map,
-       tD = new Map;
- 
-     function eD() {
-       return zD
-     }
- 
-     function yD(DD) {
- ... (69 more removed lines; see GitHub link above)
+     const pI = 32,
+       rI = 33.333333333333336,
+       mI = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (526 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L143` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L600) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L143)

```diff
-   41976: (DD, JD, FD) => {
+   7856: (II, JI, iI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L145` → after: `L602-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L602-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L602-L656) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L145)

```diff
-       b: () => xD,
+       $: () => qI,
+       $d: () => aI,
+       Ad: () => pI.ec,
+       Ae: () => wI,
+       B: () => EI,
+       Bc: () => mJ,
+       C: () => WI,
+       Cb: () => JJ,
+       De: () => fI,
+       E: () => LJ,
+       Eb: () => vI,
+       Ed: () => pI.kc,
+       Ee: () => qJ,
+       F: () => zI,
+       Fc: () => pI.kb,
+       Fd: () => mI,
+ ... (39 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L148-L264` → after: `L664-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L664-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L664-L668) · [Before (L148-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L148-L264)

```diff
-       l: () => dD,
-       n: () => pD,
-       o: () => tD
-     });
-     var kD = FD(41981);
-     const sD = "data-camera-fade",
-       UD = "data-catches-game-presses",
-       xD = "data-camera-fade-layer";
- 
-     function dD(DD) {
-       return DD instanceof Element && DD.hasAttribute(UD)
-     }
-     let uD = null;
- 
-     function pD(DD) {
-       uD = DD
- ... (101 more removed lines; see GitHub link above)
+       hb: () => pI.I,
+       hd: () => pI.Eb,
+       he: () => MJ,
+       ic: () => KI,
+       ie: () => HJ,
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L266` → after: `L670-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L670-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L670-L678) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L266)

```diff
-       l: () => dD,
+       jc: () => wJ,
+       jd: () => BI,
+       kd: () => pI.Kb,
+       lb: () => TI,
+       le: () => ZI,
+       m: () => CI,
+       md: () => pI.Nb,
+       nc: () => hI,
+       nd: () => pI.Ob,
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L268-L269` → after: `L680-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L680-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L680-L687) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L268-L269)

```diff
-       p: () => hD,
-       q: () => pD,
+       ob: () => gJ,
+       od: () => pI.Ub,
+       pe: () => UI,
+       qc: () => PJ,
+       rd: () => pI.Yb,
+       re: () => oI,
+       s: () => pI.i,
+       sb: () => uI,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L271` → after: `L689-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L689-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L689-L699) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L271)

```diff
-       u: () => zD
+       te: () => jI,
+       ub: () => pI.L,
+       uc: () => rI.i,
+       vd: () => pI.ac,
+       wd: () => kI,
+       x: () => AI,
+       xe: () => GI,
+       yb: () => OI,
+       yc: () => HI,
+       yd: () => FI,
+       zd: () => pI.bc
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L273-L276` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L701-L705) · [Before (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L273-L276)

```diff
-     const kD = Math.PI / 2 - .001,
-       sD = .0066 * Math.PI / 180,
-       UD = 2 * Math.PI,
-       xD = 1e-9;
+     var pI = iI(7864),
+       rI = iI(4343);
+     const mI = Math.round(1e3 / pI.kc),
+       EI = 4,
+       gI = 2;
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L278-L284` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L707-L708) · [Before (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L278-L284)

```diff
-     function dD(DD, JD) {
-       JD.heading = DD.heading, JD.pitch = DD.pitch
-     }
- 
-     function uD(DD, JD) {
-       const FD = JD - DD;
-       return FD - UD * Math.floor((FD + Math.PI) / UD)
+     function wI() {
+       return crypto.getRandomValues(new Uint32Array(gI))
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L288-L294` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L731) · [Before (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L288-L294)

```diff
-       if (!Number.isFinite(DD)) return DD;
-       const JD = DD - UD * Math.floor(DD / UD);
-       return JD < UD ? JD : 0
-     }
- 
-     function zD(DD, JD) {
-       return DD + uD(DD, JD)
+       return (II.nametagsHidden ? yI.NametagsHidden : 0) | (II.crouchToggle ? yI.CrouchToggle : 0) | (II.bhopDisabled ? yI.BhopDisabled : 0) | (II.disableBobbing ? yI.DisableBobbing : 0) | (II.ezTowering ? yI.EzTowering | yI.EzTowerJump : 0) | (II.ezBridging ? yI.EzBridging : 0)  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L298-L308` → after: `L770-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L770-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L770-L775) · [Before (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L298-L308)

```diff
-       return Math.max(-kD, Math.min(kD, DD))
-     }
- 
-     function tD(DD, JD, FD) {
-       const kD = Math.cos(JD);
-       return FD[0] = kD * Math.sin(DD), FD[1] = -Math.sin(JD), FD[2] = kD * Math.cos(DD), FD
-     }
- 
-     function eD(DD, JD, FD, kD) {
-       const sD = Math.sqrt(DD * DD + FD * FD);
-       return sD < xD && Math.abs(JD) < xD || (sD >= xD && (kD.heading = Math.atan2(DD, FD)), kD.pitch = jD(Math.atan2(-JD, sD) + 0)), kD
+       const JI = {
+         off: 0,
+         lit: eI.CellLight,
+         all: eI.CellLight | eI.CellLightUnlit
+       } [II.cellLight];
+       return (II.showFog ? eI.ShowFog : 0) | (II.lighting ? eI.Lighting : 0) | (II.chunkFade ? eI.ChunkFade : 0) | JI
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L312-L335` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L823) · [Before (L312-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L312-L335)

```diff
-       return eD(DD[0], DD[1], DD[2], JD)
-     }
- 
-     function hD(DD, JD, FD) {
-       return eD(JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2], FD)
-     }
-   },
-   42436: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => tD,
-       e: () => pD,
-       f: () => jD,
-       g: () => zD
-     });
-     var kD = FD(42161);
-     const sD = -10 * Math.PI / 180,
- ... (8 more removed lines; see GitHub link above)
+       return (II | JI << 8) >>> 0
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L339-L451` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L827) · [Before (L339-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L339-L451)

```diff
-       DD.dragHeading = dD, DD.dragPitch = uD, dD = 0, uD = 0
-     }
- 
-     function jD() {
-       dD = 0, uD = 0
-     }
-     class tD {
-       constructor() {
-         this.yaw = 0, this.pitch = 0, this.framePitch = 0
-       }
-       update(DD) {
-         var JD, FD;
-         const sD = null !== (JD = DD.dragHeading) && void 0 !== JD ? JD : 0,
-           UD = null !== (FD = DD.dragPitch) && void 0 !== FD ? FD : 0;
-         if (this.framePitch = 0, !Number.isFinite(sD) || !Number.isFinite(UD) || 0 === sD && 0 === UD) return;
-         this.yaw = (0, kD.t)(0, this.yaw + sD);
- ... (97 more removed lines; see GitHub link above)
+       return 255 & II
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L455-L466` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L831) · [Before (L455-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L455-L466)

```diff
-       switch (DD) {
-         case "linear":
-           return kD;
-         case "easeIn":
-           return sD;
-         case "easeOut":
-           return UD;
-         case "easeInOut":
-           return xD;
-         default:
-           return DD
-       }
+       return II >>> 8
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L498-L503` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L835) · [Before (L498-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L498-L503)

```diff
-       zD = DD
-     }
- 
-     function tD() {
-       const DD = zD;
-       return zD = null, DD
+       return II + 3 & -4
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L507-L592` → after: `L871-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L871-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L871-L955) · [Before (L507-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L507-L592)

```diff
-       return "refetchCode" === DD || DD === kD.f || DD === kD.e || "devDownloadJson" === DD || DD.startsWith("Plugin")
-     }
- 
-     function yD(DD, JD) {
-       if ("refetchCode" !== DD)
-         if (DD !== kD.f)
-           if (DD !== kD.e)
-             if ("Plugin|WorldBuilder|WorldLinked" !== DD)
-               if ("Plugin|MobAiPlugin|ShowPetUi" !== DD)
-                 if (DD !== dD.e)
-                   if (DD !== sD)
-                     if (DD !== xD.g) Promise.all([FD.e(153), FD.e(149), FD.e(144)]).then((() => FD(55812))).then((FD => {
-                       let {
-                         runClientGameMessage: kD
-                       } = FD;
-                       kD(DD, JD)
- ... (70 more removed lines; see GitHub link above)
+       return II === QI.WorldgenSeed || II === QI.Generate
+     }
+     const lI = 4,
+       vI = 99,
+       zI = {
+         PAIRS_MAX: 16,
+         FIXED_WORDS: 2,
+         PAIR_WORDS: 2,
+         WORDS_MAX: 34
+       },
+       BI = {
+         BYTES: 12,
+         WEBGPU: 1,
+         GL: 2,
+         WEBGPU_LOSSES_MAX: 2,
+         LOST: 0,
+ ... (69 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L595-L599` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L958-L960) · [Before (L595-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L595-L599)

```diff
-       let {
-         action: JD,
-         flags: FD
-       } = DD;
-       return "mid-fire" === JD && 0 !== (FD & kD.b.AltLeftClick)
+       for (const [JI, iI] of Object.entries(pI.n))
+         if (iI === II) return JI;
+       return `Unknown${II}`
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L604-L605` → after: `L964-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L964-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L964-L973) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L604-L605)

```diff
-       return xD.add(DD), () => {
-         xD.delete(DD)
+       return {
+         status: II[pI.I.Status],
+         lastError: II[pI.I.LastError],
+         lastErrorDetail: II[pI.I.LastErrorDetail],
+         errorCount: II[pI.I.ErrorCount],
+         frameIndex: II[pI.I.FrameIndex],
+         tickIndex: II[pI.I.TickIndex],
+         renderPending: II[pI.I.RenderPending],
+         firstView: II[pI.I.FirstView],
+         chunksCancelled: II[pI.I.ChunksCancelled]
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L622` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L977) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L622)

```diff
-   42108: (DD, JD, FD) => {
+   7850: (II, JI, iI) => {
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L624` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L979) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L624)

```diff
-       e: () => eD,
+       d: () => EI,
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L626-L628` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L981) · [Before (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L626-L628)

```diff
-       j: () => hD,
-       m: () => SD,
-       o: () => jD
+       j: () => rI
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L630-L656` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L983) · [Before (L630-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L630-L656)

```diff
-     var kD = FD(18),
-       sD = FD(4121),
-       UD = FD(4129),
-       xD = FD(4132),
-       dD = FD(4261),
-       uD = FD(22);
-     let pD = !1;
-     const zD = [0, 0];
- 
-     function jD(DD, JD) {
-       if (pD = 0 !== DD || 0 !== JD, (0, xD.e)() && pD) return !1;
-       const FD = (0, UD.s)(sD.j.Joystick, 0, DD, JD, 0);
-       return FD && (zD[0] = DD, zD[1] = JD), FD
-     }
- 
-     function tD() {
- ... (11 more removed lines; see GitHub link above)
+     var pI = iI(7856);
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L659-L680` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L986) · [Before (L659-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L659-L680)

```diff
-       return DD.classList.contains("TouchKeyHit") && rD() ? null : DD.firstElementChild
-     }
- 
-     function hD(DD) {
-       return DD.classList.contains("TouchKeyHit") && !DD.classList.contains("CanvasZone") ? {
-         whole: !rD(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: GD(yD(DD))
-       }
-     }
- 
-     function rD() {
-       return document.documentElement.classList.contains(dD.m)
-     }
- ... (6 more removed lines; see GitHub link above)
+       return "none" !== II
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L684-L692` → after: `L990-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L990-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L990-L997) · [Before (L684-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L684-L692)

```diff
-       const FD = DD => Math.min(65535, Math.round(4 * DD));
-       return (FD(DD) | FD(JD) << 16) >>> 0
-     }
- 
-     function LD(DD) {
-       return {
-         x: DD.left + DD.width / 2,
-         y: DD.top + DD.height / 2,
-         radius: Math.min(DD.width, DD.height) / 2
+       if (!II) return "none";
+       switch (JI) {
+         case pI.T.Drawn:
+           return "drawn";
+         case pI.T.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L772` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/125.js#L1002) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/125.js#L772)

```diff
-       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
+       return "drawn" === II
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   43960: (DD, JD, FD) => {
+   7864: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L7` → after: `L31-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L31-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/126.js#L31-L55) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/126.js#L7)

```diff
-       e: () => xD
+       e: () => qI,
+       ec: () => NI,
+       fb: () => MI,
+       gb: () => LI,
+       i: () => zI,
+       ib: () => DI,
+       ic: () => UI,
+       kb: () => bI,
+       kc: () => rI,
+       lb: () => GI,
+       lc: () => BI,
+       m: () => ZI,
+       mb: () => jI,
+       n: () => vI,
+       o: () => PI,
+       qb: () => WI,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L276` → after: `L57-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/126.js#L57-L598) · [Before (L9-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/126.js#L9-L276)

```diff
-     var kD = FD(22);
-     let sD = !1;
- 
-     function UD() {
-       return sD
-     }
- 
-     function xD(DD) {
-       sD !== DD && (sD = DD, kD.h.zj("replayViewer|videoExportChanged"))
-     }
-   },
-   39050: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => dD,
-       e: () => UD,
-       g: () => sD
- ... (252 more removed lines; see GitHub link above)
+     const pI = 32,
+       rI = 33.333333333333336,
+       mI = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (526 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L2)

```diff
- export const ids = [127, 310];
+ export const ids = [126, 127];
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L11` → after: `L4-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L4-L511) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L4-L11)

```diff
-   41378: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       f: () => xD
-     });
-     var kD = FD(6030);
-     let sD = null,
-       UD = null;
+   45304: (II, JI, iI) => {
+     var pI = {
+       "./67/67_Atlas.png": 30886,
+       "./67/67_Model.glb": 37298,
+       "./67/67_Reconstructed.glb": 37303,
+       "./67/variations/0_67_default.png": 30888,
+       "./Armour Collector/Armour Collector_Atlas.png": 30894,
+       "./Armour Collector/Armour Collector_Model.glb": 37308,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 37317,
+       "./Armour Collector/variations/0_armour collector_default.png": 30896,
+       "./Bear/BearSaddle_Atlas.png": 30902,
+       "./Bear/Bear_Atlas.png": 30910,
+       "./Bear/Bear_Model.glb": 37322,
+       "./Bear/variations/0_bear_default.png": 30914,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30922,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 37330,
+ ... (492 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13-L31` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L513-L515) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L13-L31)

```diff
-     function xD() {
-       return UD ??= FD.e(306).then((() => FD(41180))).then((DD => {
-         let {
-           ITEM_SPRITES: JD,
-           ITEM_SPRITES_WITHOUT_FILE: FD,
-           ITEM_FILES_WITHOUT_SPRITE: UD
-         } = DD;
-         sD = function(DD, JD, FD) {
-           const sD = new Set,
-             UD = (0, kD.q)(JD);
-           let xD = 0;
-           for (const [kD, dD] of DD.entries()) kD === UD[xD] ? xD++ : sD.add(dD);
-           if ("" !== FD)
-             for (const dD of FD.split(kD.l)) sD.add(dD);
-           return sD
-         }(JD.split(kD.l), FD, UD)
- ... (3 more removed lines; see GitHub link above)
+     function rI(II) {
+       var JI = mI(II);
+       return iI(JI)
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L35-L36` → after: `L519-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L519-L523) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L35-L36)

```diff
-       var JD, FD;
-       return null !== (JD = null === (FD = sD) || void 0 === FD ? void 0 : FD.has(DD)) && void 0 !== JD && JD
+       if (!iI.o(pI, II)) {
+         var JI = new Error("Cannot find module '" + II + "'");
+         throw JI.code = "MODULE_NOT_FOUND", JI
+       }
+       return pI[II]
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L39-L44` → after: `L529-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L529-L531) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L39-L44)

```diff
-   41267: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => nD,
-       c: () => ZD,
-       e: () => VD,
-       i: () => bD
+   45988: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => mI
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L46-L104` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L533-L534) · [Before (L46-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L46-L104)

```diff
-     var kD = FD(41276),
-       sD = FD(9838),
-       UD = FD(9929),
-       xD = FD(41285),
-       dD = FD(41287),
-       uD = FD(41293),
-       pD = FD(10280),
-       zD = FD(10415),
-       jD = FD(41299),
-       tD = FD(10605),
-       eD = FD(9711),
-       yD = FD(10872),
-       hD = FD(41306),
-       rD = FD(41312),
-       GD = FD(10898),
-       BD = FD(41316),
- ... (43 more removed lines; see GitHub link above)
+     var pI = iI(45991),
+       rI = iI.n(pI);
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L107-L109` → after: `L537-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L537-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L537-L561) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L107-L109)

```diff
-       if (DD !== cD) {
-         cD = DD;
-         for (const DD of CD) DD()
+       var JI = [],
+         iI = [],
+         pI = null;
+ 
+       function mI(iI, rI) {
+         var mI = pI[iI],
+           gI = pI[rI];
+         mI && gI && (function(II, JI, iI, pI) {
+           if (II.YpI) return JI.YpI ? function(II, JI) {
+             var iI = (II[3] - II[0]) / 2,
+               pI = (JI[3] - JI[0]) / 2,
+               rI = II[0] + iI - (JI[0] + pI),
+               mI = II[2] + iI - (JI[2] + pI),
+               EI = iI + pI;
+             return rI * rI + mI * mI <= EI * EI
+           }(iI, pI) : EI(iI, pI);
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L111` → after: `L563-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L563-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L563-L593) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L111)

```diff
-     }
+       return {
+         name: "collideEntities",
+         order: 70,
+         state: {
+           YpI: !1,
+           LO: 1,
+           rY: 1,
+           callback: null,
+           fT: 0,
+           aT: 0
+         },
+         mC: null,
+         QV: null,
+         system: function(EI, gI) {
+           for (var wI = II.nC, MI = 0; MI < gI.length; MI++) {
+             var uI = gI[MI].ZrI,
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L113-L116` → after: `L595-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L595-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L595-L602) · [Before (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L113-L116)

```diff
-     function VD(DD) {
-       var JD;
-       return "string" === typeof DD && cD && null !== (JD = ID.get(DD.toLowerCase())) && void 0 !== JD ? JD : null
-     }
+       function EI(II, JI) {
+         var iI = (II[3] - II[0]) / 2,
+           pI = II[0] + iI,
+           rI = II[2] + iI,
+           mI = gI(pI, JI[0], JI[3]) - pI,
+           EI = gI(rI, JI[2], JI[5]) - rI;
+         return mI * mI + EI * EI <= iI * iI
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L119-L120` → after: `L611-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L611-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L611-L627) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L119-L120)

```diff
-       return CD.add(DD), () => {
-         CD.delete(DD)
+       return {
+         name: "collideTerrain",
+         order: 0,
+         state: {
+           callback: null
+         },
+         mC: function(JI, iI) {
+           var pI = II.entities;
+           pI.jrI(JI) && (pI.orI(JI).body.VP = function(iI) {
+             var pI = II.nC.frI(JI).callback;
+             pI && pI(iI, JI)
+           })
+         },
+         QV: function(JI, iI) {
+           var pI = II.entities;
+           pI.jrI(JI) && (pI.orI(JI).body.VP = null)
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L124-L130` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L634) · [Before (L124-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L124-L130)

```diff
-   41253: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => sD,
-       c: () => xD
-     });
-     var kD = FD(10987);
- 
+   46065: (II, JI, iI) => {
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L134-L136` → after: `L637-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L637-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L637-L646) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L134-L136)

```diff
-         width: JD,
-         height: FD,
-         path: "string" === typeof kD ? kD : kD.join(" ")
+         name: "srI",
+         order: 99,
+         state: {
+           VZ: 1.5
+         },
+         mC: null,
+         QV: null,
+         system: function(JI, iI) {
+           for (var pI = II.camera.jB, mI = 0; mI < iI.length; mI++) rI(iI[mI], pI, II)
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L143-L145` → after: `L650-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L650-L657) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L143-L145)

```diff
-     function xD(DD) {
-       var JD;
-       return null !== (JD = UD.get(DD)) && void 0 !== JD ? JD : null
+     function rI(II, JI, iI) {
+       if (iI.nC.trI(II.ZrI)) {
+         var pI = iI.nC.x_(II.ZrI).mesh;
+         if (pI.metadata) {
+           var rI = JI < II.VZ;
+           iI.ox.hpI(pI, !rI)
+         }
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L148-L153` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L663-L665) · [Before (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L148-L153)

```diff
-   41343: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD,
-       g: () => uD,
-       k: () => dD,
-       n: () => pD
+   46060: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => mI
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L155-L166` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L667-L668) · [Before (L155-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L155-L166)

```diff
-     var kD = FD(2724);
-     let sD = null,
-       UD = 0;
-     const xD = new Set;
- 
-     function dD() {
-       return sD
-     }
- 
-     function uD() {
-       return UD
-     }
+     var pI = iI(485),
+       rI = iI.n(pI);
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L169-L171` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L671-L673) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L169-L171)

```diff
-       sD = DD, UD++, (0, kD.d)();
-       for (const JD of xD) JD()
-     }
+       let JI = 0;
+       const iI = rI().create(),
+         pI = rI().create();
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L173-L174` → after: `L675-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L675-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L675-L720) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L173-L174)

```diff
-     function zD(DD) {
-       xD.add(DD)
+       function mI(EI, gI) {
+         if (EI.SrI === JI) return;
+         EI.SrI = JI;
+         const wI = II.nC.TrI(EI.Hk);
+         wI && mI(wI, gI);
+         const MI = II.nC.zB(EI.ZrI),
+           uI = II.nC.zB(EI.Hk);
+         if (uI)
+           if (EI.lpI ? EI.lpI(iI, gI, EI.offset) : rI().copy(iI, EI.offset), gI) rI().add(MI.p_, uI.p_, iI);
+           else {
+             const JI = MI.TP || II.TP;
+             for (let II = 0; II < 3; II++) pI[II] = uI.position[II] - JI[II] + iI[II];
+             II.nC.OrI(EI.ZrI, pI)
+           }
+         else EI.drI || (EI.arI && EI.arI(EI.ZrI), II.nC.qrI(EI.ZrI, II.nC.names.JC))
+       }
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L177-L180` → after: `L723-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L723-L725) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L177-L180)

```diff
-   41371: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       g: () => dD
+   46067: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => qI
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L182-L184` → after: `L727-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L727-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L727-L735) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L182-L184)

```diff
-     var kD = FD(41378);
-     let sD = null,
-       UD = null;
+     var pI = iI(485),
+       rI = iI.n(pI),
+       mI = iI(45554),
+       EI = iI(45438),
+       gI = iI(45557),
+       wI = iI(45470),
+       MI = iI(45925);
+     const uI = new Map,
+       xI = new Float32Array(3);
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L187-L189` → after: `L738-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L738-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L738-L745) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L187-L189)

```diff
-       return sD ??= FD.e(87).then((() => FD(45808))).catch((DD => {
-         throw sD = null, DD
-       })), sD
+       return {
+         levels: (0, gI.d)(),
+         frame: -1,
+         x: NaN,
+         y: NaN,
+         z: NaN,
+         version: -1
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L192-L198` → after: `L748-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L748-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L748-L753) · [Before (L192-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L192-L198)

```diff
-     function dD() {
-       return UD ??= Promise.all([xD(), (0, kD.f)()]).then((DD => {
-         let [JD] = DD;
-         return JD
-       }), (DD => {
-         throw UD = null, DD
-       })), UD
+     function eI(II) {
+       let JI = uI.get(II);
+       return JI || (JI = {
+         atEntityPos: kI(),
+         atMeshCentre: kI()
+       }, uI.set(II, JI)), JI
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L227-L228` → after: `L756-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L756-L759) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L227-L228)

```diff
-     function hD(DD) {
-       return "object" !== typeof DD || null === DD || Array.isArray(DD) ? void 0 : DD
+     function PI(II, JI, iI) {
+       JI.frame = (0, wI.e)();
+       const pI = (0, MI.d)();
+       JI.version === pI && JI.x === iI[0] && JI.y === iI[1] && JI.z === iI[2] || (JI.levels.set((0, mI.h)(II, iI)), JI.x = iI[0], JI.y = iI[1], JI.z = iI[2], JI.version = pI)
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L233` → after: `L763-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L763-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L763-L770) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L233)

```diff
-       return "string" === typeof DD ? (0, uD.p)(DD, JD) : JD
+       const iI = eI(JI).atMeshCentre;
+       if (iI.frame !== (0, wI.e)()) {
+         var pI;
+         const rI = II.nC.wZ(JI),
+           mI = null === (pI = II.nC.x_(JI)) || void 0 === pI ? void 0 : pI.offset;
+         mI ? (xI[0] = rI[0] + mI[0], xI[1] = rI[1] + mI[1], xI[2] = rI[2] + mI[2], PI(II, iI, xI)) : PI(II, iI, rI)
+       }
+       return iI.levels
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L236-L237` → after: `L774-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L774-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L774-L780) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L236-L237)

```diff
-     function BD(DD) {
-       return GD(DD.width, zD)
+     function XI(II, JI) {
+       const iI = JI.oiI || JI;
+       void 0 === iI.rrI?.aLightLevels && (iI.wrI("aLightLevels", 4), iI.rrI.aLightLevels = (0, mI.n)());
+       const {
+         rrI: pI
+       } = JI;
+       !pI || void 0 !== pI.aLightLevels && null !== pI.aLightLevels && pI.aLightLevels !== iI.rrI?.aLightLevels || (pI.aLightLevels = (0, mI.n)()), II.ox.vrI && iI.material && II.ox.vrI(iI.material)
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L241-L243` → after: `L784-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L784-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L784-L786) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L241-L243)

```diff
-       var FD;
-       const kD = null !== (FD = DD.applyTo) && void 0 !== FD ? FD : "both";
-       return "both" === kD || kD === JD
+       const iI = (0, mI.j)(JI);
+       for (const pI of iI) XI(II, pI);
+       return iI
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L324-L345` → after: `L791-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L791-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L791-L843) · [Before (L324-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L324-L345)

```diff
-         width: wD,
-         height: WD,
-         draw: DD => {
-           const JD = [];
-           if (DD.fillStyle = ED, DD.fillRect(FJ, kJ, JJ, HD.height), (0, uD.n)(bD, (wD - AD) / 2 + uD.d.HORIZONTAL_PADDING / 2, kJ, HD.height, DD, FD, JD), KD) {
-             const kD = kJ + HD.height;
-             DD.fillStyle = YD, DD.fillRect(FJ, kD, JJ, oD.height), (0, uD.n)(KD, (wD - DJ) / 2 + uD.d.HORIZONTAL_PADDING / 2, kD, oD.height, DD, FD, JD)
-           }
-           let kD = null;
-           if (null !== RD) {
-             const JD = WD - PD - lD;
-             null !== MD && void 0 !== MD && MD.backgroundColour && (DD.fillStyle = MD.backgroundColour, DD.fillRect(FJ, JD, JJ, PD)), DD.fillStyle = function(DD, JD) {
-               const FD = null === DD || void 0 === DD ? void 0 : DD.foregroundColour;
-               if ("string" === typeof FD) return FD;
-               const kD = [...Array.isArray(FD) && FD.length > 0 ? FD : tD].sort(((DD, JD) => DD.healthFraction - JD.healthFraction)),
-                 sD = kD.find((DD => JD <= DD.healthFraction));
- ... (6 more removed lines; see GitHub link above)
+         name: "mesh",
+         order: 100,
+         state: {
+           kU: null,
+           aU: null,
+           mesh: null,
+           offset: null,
+           JmI: null,
+           QG: !1,
+           imI: !0,
+           h_: !0,
+           pmI: null,
+           rmI: null,
+           mmI: -1
+         },
+         mC: function(JI, iI) {
+ ... (37 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L396-L405` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L850-L856) · [Before (L396-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L396-L405)

```diff
-   41248: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       f: () => SD,
-       i: () => hD,
-       j: () => qD,
-       m: () => nD,
-       n: () => fD,
-       p: () => jD,
-       r: () => eD
+   45975: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       PhysicsState: () => mI,
+       default: () => EI,
+       setFloatingYValue: () => MI,
+       umI: () => wI,
+       xmI: () => uI
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L407-L423` → after: `L858-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L858-L863) · [Before (L407-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L407-L423)

```diff
-     var kD = FD(702),
-       sD = FD(414),
-       UD = FD(2852),
-       xD = FD(41253);
-     const dD = {
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         LINE_SPACING: 8,
-         EFFECT_ICON_SIZE: 70
-       },
-       uD = 41;
- 
-     function pD(DD) {
- ... (1 more removed lines; see GitHub link above)
+     var pI = iI(485),
+       rI = iI.n(pI);
+     class mI {
+       constructor() {
+         this.body = null, this.rJ = null, this.lk = null
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L427` → after: `L867-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L867-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L867-L894) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L427)

```diff
-       return "object" === typeof DD && null !== DD
+       return {
+         name: "physics",
+         order: 40,
+         state: new mI,
+         mC: function(JI, iI) {
+           iI.lk = II, iI.rJ = null, iI.body = II.physics.oP(), wI(iI, II.nC.zB(iI.ZrI))
+         },
+         QV: function(JI, iI) {
+           if (II.nC.hasPosition(iI.ZrI)) {
+             var pI = II.nC.zB(iI.ZrI);
+             uI(iI, pI), xI(iI, pI, 0, !1)
+           }
+           II.physics.fP(iI.body)
+         },
+         system: function(JI, iI) {
+           for (var pI = 0; pI < iI.length; pI++) {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L431-L436` → after: `L899-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L899-L901) · [Before (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L431-L436)

```diff
-       const FD = "number" === typeof DD ? DD : "string" === typeof DD ? Number(DD.replace("px", "")) : NaN;
-       return Number.isFinite(FD) && FD > 0 ? FD : JD
-     }
- 
-     function tD(DD) {
-       return zD(DD) ? DD : void 0
+       var iI = II.body.HP,
+         pI = JI.WrI;
+       rI().copy(iI.base, pI), rI().set(iI.vec, JI.width, JI.height, JI.width), rI().add(iI.max, iI.base, iI.vec), MI(II, JI, II.rJ)
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L439-L441` → after: `L904-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L904-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L904-L907) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L439-L441)

```diff
-     function eD(DD) {
-       const JD = "number" === typeof DD ? kD.y[DD] : DD;
-       return "string" === typeof JD && Object.hasOwn(kD.j, JD) ? kD.j[JD] : void 0
+     function MI(II, JI, iI) {
+       II.rJ = iI;
+       const pI = JI.TP ?? II.lk.TP;
+       II.body.PmI = null !== iI ? iI - pI[1] : null
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L445` → after: `L911-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L911-L914) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L445)

```diff
-       return "string" === typeof DD ? DD : zD(DD) ? "string" === typeof DD.translationKey ? JD.translate(DD.translationKey, DD.params).map((DD => "string" === typeof DD ? DD : DD.icon)).join("") : "string" === typeof DD.entityName ? JD.shownPlayerName(DD.entityName) : "" : void 0 … [truncated]
+       var iI = II.body.HP.base,
+         pI = JI.width / 2,
+         rI = JI.nrI;
+       rI[0] = iI[0] + pI, rI[1] = iI[1], rI[2] = iI[2] + pI
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L449-L504` → after: `L918-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L918-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L918-L931) · [Before (L449-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L449-L504)

```diff
-       if (!Array.isArray(DD)) return [];
-       const UD = [];
-       for (const pD of DD) {
-         var xD, uD;
-         if (zD(pD) && "chatTag" in pD) {
-           UD.push({
-             kind: "rank",
-             rank: pD
-           });
-           continue
-         }
-         if (zD(pD) && "icon" in pD && !("mainRGB" in pD)) {
-           const DD = tD(pD.style);
-           UD.push({
-             kind: "icon",
-             icon: String(pD.icon),
- ... (40 more removed lines; see GitHub link above)
+       var mI = II.body.xL;
+       rI().qe(gI, JI.nrI, mI, iI), pI && rI().lerp(gI, JI.p_, gI, .3), rI().copy(JI.p_, gI)
+     }
+   },
+   45967: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       PositionState: () => rI,
+       default: () => mI,
+       DmI: () => EI
+     });
+     const pI = iI(485);
+     class rI {
+       constructor() {
+         this.position = null, this.width = .8, this.height = .8, this.nrI = null, this.p_ = null, this.WrI = null, this.TP = null
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L510-L516` → after: `L936-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L936-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L936-L954) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L510-L516)

```diff
-       return void 0 !== DD && "rank" !== DD.kind
-     }
- 
-     function GD(DD, JD) {
-       const FD = rD(DD),
-         kD = rD(JD);
-       return void 0 === DD && !kD || !FD && void 0 === JD ? 0 : FD !== kD ? .5 * dD.HORIZONTAL_PADDING : 0
+       return {
+         name: "position",
+         order: 41,
+         state: new rI,
+         mC: function(JI, iI) {
+           var rI = [0, 0, 0];
+           iI.position && pI.copy(rI, iI.position), iI.position = rI, iI.nrI = pI.create(), iI.p_ = pI.create(), iI.WrI = new Float32Array(6), II.xpI(iI.position, null, iI.nrI), pI.copy(iI.p_, iI.nrI), EI(iI)
+         },
+         QV: null,
+         system: function(JI, iI) {
+           for (var pI = 0; pI < iI.length; pI++) {
+             var rI = iI[pI],
+               mI = rI.TP ?? II.TP,
+               gI = rI.position,
+               wI = rI.nrI;
+             gI[0] = wI[0] + mI[0], gI[1] = wI[1] + mI[1], gI[2] = wI[2] + mI[2], EI(rI)
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L520-L527` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L958-L961) · [Before (L520-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L520-L527)

```diff
-       return "rank" === DD.kind ? dD.DEFAULT_FONT_SIZE : DD.size
-     }
- 
-     function LD(DD, JD, FD) {
-       return "icon" === DD.kind ? DD.size : "rank" === DD.kind ? DD.rank.icon === kD.m ? UD.b + dD.HORIZONTAL_PADDING : function(DD, JD) {
-         const FD = JD.rankIcon(DD.rank.icon);
-         return FD ? uD * (FD.width / FD.height) : uD
-       }(DD, FD) + dD.HORIZONTAL_PADDING : (FD.glyphsShown(DD.text), JD.font = pD(DD.size), JD.measureText(DD.text).width)
+       var JI = II.width / 2,
+         iI = II.nrI,
+         pI = II.WrI;
+       pI[0] = iI[0] - JI, pI[1] = iI[1], pI[2] = iI[2] - JI, pI[3] = iI[0] + JI, pI[4] = iI[1] + II.height, pI[5] = iI[2] + JI
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L529-L546` → after: `L963-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L963-L966) · [Before (L529-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L529-L546)

```diff
- 
-     function SD(DD, JD, FD) {
-       if (0 === DD.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let kD = 0;
-       for (const xD of DD) kD = Math.max(kD, BD(xD));
-       const sD = [];
-       let UD = GD(void 0, DD[0]);
-       for (let xD = 0; xD < DD.length; xD++) {
-         const kD = UD;
-         UD += LD(DD[xD], JD, FD), UD += GD(DD[xD], DD[xD + 1]), sD.push({
-           x: kD,
-           width: UD - kD
- ... (2 more removed lines; see GitHub link above)
+   },
+   45984: (II, JI, iI) => {
+     function pI(II) {
+       var JI = "LmI";
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L548-L558` → after: `L968-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L968-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L968-L980) · [Before (L548-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L548-L558)

```diff
-         width: UD,
-         height: kD + dD.VERTICAL_PADDING,
-         sizes: sD
-       }
-     }
- 
-     function fD(DD, JD, FD, kD, sD, UD, xD) {
-       JD += GD(void 0, DD[0]);
-       for (let dD = 0; dD < DD.length; dD++) {
-         const uD = nD(DD[dD], JD, FD, kD, sD, UD, xD);
-         JD += 0 === uD ? 0 : uD + GD(DD[dD], DD[dD + 1])
+         name: JI,
+         order: 99,
+         state: {
+           time: 100.1
+         },
+         mC: null,
+         QV: null,
+         system: function(iI, pI) {
+           for (var rI = 0; rI < pI.length; rI++) {
+             var mI = pI[rI];
+             mI.time -= iI, mI.time < 0 && II.nC.qrI(mI.ZrI, JI)
+           }
+         }
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L561-L577` → after: `L983-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L983-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L983-L1009) · [Before (L561-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L561-L577)

```diff
- 
-     function nD(DD, JD, FD, sD, zD, jD, tD, eD) {
-       var yD;
-       if ("icon" === DD.kind) {
-         const kD = (0, xD.c)(DD.icon);
-         var hD;
-         if (kD) return function(DD, JD, FD, kD, sD, UD) {
-           const xD = kD / Math.max(DD.width, DD.height);
-           ID(UD, new Path2D(DD.path), JD + (kD - DD.width * xD) / 2, FD + (kD - DD.height * xD) / 2, xD, sD, "black")
-         }(kD, JD, FD + dD.VERTICAL_PADDING / 2, DD.size, null !== (hD = DD.colour) && void 0 !== hD ? hD : "white", zD), DD.size;
-         const sD = jD.iconImage(DD.icon);
-         return sD && tD.push({
-           image: sD,
-           x: JD,
-           y: FD + dD.VERTICAL_PADDING / 2,
-           size: DD.size
- ... (1 more removed lines; see GitHub link above)
+     iI.r(JI), iI.d(JI, {
+       default: () => pI
+     })
+   },
+   45532: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => BI,
+       e: () => UI,
+       h: () => lI,
+       i: () => QI,
+       k: () => vI,
+       l: () => uJ,
+       o: () => zI,
+       r: () => IJ
+     });
+     iI(485), iI(45539);
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L579-L582` → after: `L1011-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1011-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L1011-L1209) · [Before (L579-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L579-L582)

```diff
-       if ("rank" === DD.kind) {
-         const xD = null !== eD && void 0 !== eD ? eD : LD(DD, zD, jD);
-         return function(DD, JD, FD, sD, xD, dD, pD) {
-           var zD, jD;
+       get size() {
+         return this.pending.length
+       }
+       add(II) {
+         this.pending.push(II)
+       }
+       flush() {
+         const II = this.pending;
+         let JI = 0;
+         try {
+           for (; JI < II.length;) II[JI++].flushQueued()
+         } finally {
+           JI < II.length && II.copyWithin(0, JI), II.length -= JI
+         }
+       }
+       clear() {
+ ... (183 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L584` → after: `L1211-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1211-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L1211-L1254) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L584)

```diff
-             rank: tD
+             meshVariation: JI
+           } = II;
+           JI.unregisterThinInstance(pI), delete this.idToMetadata[pI]
+         }
+       }
+       clear() {
+         this.nextId = 0;
+         for (const II in this.meshVariations) {
+           this.meshVariations[II].clear()
+         }
+         for (const II in this.idToMetadata) delete this.idToMetadata[II]
+       }
+       has(II) {
+         return void 0 !== this.idToMetadata[II]
+       }
+       count() {
+ ... (28 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L586-L587` → after: `L1256-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1256-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L1256-L1335) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L586-L587)

```diff
-           if (tD.icon === kD.m) return void(0, UD.g)(dD, JD, FD, sD, xD, ((DD, JD, FD, kD, sD, UD) => {
-             ID(dD, DD, JD, FD, kD, sD, UD)
+         for (const EI in this.tempBuffers) this.tempBuffers[EI].set(rI.get(II, EI));
+         rI.unregisterThinInstance(II);
+         const mI = this.meshVariations[JI];
+         mI.registerThinInstance(II);
+         for (const EI in this.tempBuffers) mI.set(II, EI, this.tempBuffers[EI]);
+         iI.meshVariation = mI, pI && this.Iy(II, !0)
+       }
+       hasMeshVariationBeenConfigured(II) {
+         return II in this.meshVariations
+       }
+       getEnabled(II) {
+         const JI = this.idToMetadata[II];
+         if (void 0 === JI) throw new Error(`ThinInstanceMesh.getEnabled: ${II} not found`);
+         const {
+           meshVariation: iI
+         } = JI;
+ ... (64 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L589-L608` → after: `L1337-L27006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1337-L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L1337-L27006) · [Before (L589-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L589-L608)

```diff
-           dD.fillStyle = tD.mainRGB, dD.fillRect(JD, FD, sD, xD);
-           const eD = pD.rankIcon(tD.icon);
-           if (!eD) return;
-           const yD = uD / eD.height,
-             hD = JD + (sD - eD.width * yD) / 2,
-             rD = FD + (xD - uD) / 2;
-           ID(dD, new Path2D(eD.path), hD, rD, yD, (null === (zD = tD.nameTag) || void 0 === zD ? void 0 : zD.iconRGB) || "white", (null === (jD = tD.nameTag) || void 0 === jD ? void 0 : jD.iconShadowRGB) || "black")
-         }(DD, JD, FD, xD, sD, zD, jD), xD
-       }
-       if (0 === DD.text.length) return 0;
-       const rD = pD(DD.size);
-       zD.font = rD;
-       const GD = null !== eD && void 0 !== eD ? eD : zD.measureText(DD.text).width;
-       return function(DD, JD, FD, kD, sD, UD) {
-         const xD = dD.TEXT_SHADOW_WIDTH;
-         UD.font = kD, UD.fillStyle = "black";
- ... (4 more removed lines; see GitHub link above)
+         this.mesh.y_.addOnce((() => {
+           var II, JI;
+           null === xI || void 0 === xI || xI.siI.remove(null !== kI && void 0 !== kI ? kI : null), this.releaseSlots(), null === (II = this.interleavedBuffer) || void 0 === II || II.dispose(), null === (JI = this.hmI) || void 0 === JI || JI.release(), (0, wI.h)(this.batch)
+         })), this.baseOffsets[KI] = 0;
+         for (const {
+             name: wI,
+             offset: eI
+           }
+           of this.batch.kinds) this.baseOffsets[wI] = eI;
+         this.bindArrays(), this.arena ? this.moveToArena() : this.createInterleavedBuffer(), this.mesh.erI = this.batch.enabled, this.enqueue()
+       }
+       get numEnabled() {
+         return this.batch.enabled
+       }
+       createInterleavedBuffer() {
+         var II;
+ ... (25654 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L612-L616` → after: `L27010-L27038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27010-L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27010-L27038) · [Before (L612-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L612-L616)

```diff
-       for (const {
-           image: FD,
-           x: kD,
-           y: sD,
-           size: UD
+       const iI = II.lerp_mode;
+       if (void 0 === iI || "linear" === iI) return !1;
+       if ("catmullrom" === iI) return !0;
+       throw new eI(`${JI}: lerp_mode ${JSON.stringify(iI)} is not supported (linear or catmullrom)`)
+     }
+ 
+     function HI(II, JI, iI) {
+       if (yI(II)) {
+         const pI = II.pre,
+           rI = II.post,
+           mI = [];
+         pI && mI.push(qI(pI, JI, iI));
+         const EI = Array.isArray(pI) && Array.isArray(rI) && pI.length === rI.length && pI.every(((II, JI) => II === rI[JI]));
+         if (rI && !EI && mI.push(qI(rI, JI, iI)), 0 === mI.length) throw new eI(`${iI}: a keyframe needs "post" and optionally "pre"`);
+         return mI
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L618` → after: `L27040-L27050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27040-L27050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27040-L27050) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L618)

```diff
-         of DD) JD.imageSmoothingEnabled = !1, JD.drawImage(FD, kD, sD, UD, UD)
+       }(function(II, JI) {
+         for (const iI of II)
+           if ("number" !== typeof iI && "string" !== typeof iI) throw new eI(`${JI}: vector elements must be numbers or Molang strings`);
+         if (1 === II.length) {
+           const JI = II[0];
+           return [JI, JI, JI]
+         }
+         if (3 !== II.length) throw new eI(`${JI}: vectors must have 1 or 3 elements`);
+         return II
+       }(II, iI), JI);
+       throw new eI(`${iI}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L621-L625` → after: `L27053-L27054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27053-L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27053-L27054) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L621-L625)

```diff
-     function ID(DD, JD, FD, kD, sD, UD, xD) {
-       const uD = dD.TEXT_SHADOW_WIDTH;
-       for (const dD of [-1, 1])
-         for (const UD of [-1, 1]) cD(DD, JD, FD + uD * dD, kD + uD * UD, sD, xD);
-       cD(DD, JD, FD, kD, sD, UD)
+     function hI(II) {
+       return "number" === typeof II ? 0 === II ? 0 : -II : wI(II)
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L628-L629` → after: `L27057-L27072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27057-L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27057-L27072) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L628-L629)

```diff
-     function cD(DD, JD, FD, kD, sD, UD) {
-       DD.save(), DD.translate(FD, kD), DD.scale(sD, sD), DD.fillStyle = UD, DD.fill(JD), DD.restore()
+     function ZI(II) {
+       let JI = !1;
+       for (let rI = 0; rI < II.length; rI++) {
+         const mI = II[rI],
+           EI = II[rI + 1];
+         void 0 !== EI && 2 === EI.dataPoints.length && (iI = mI.dataPoints[mI.dataPoints.length - 1], pI = EI.dataPoints[0], String(iI[0]) === String(pI[0]) && String(iI[1]) === String(pI[1]) && String(iI[2]) === String(pI[2])) ? (EI.dataPoints.splice(0, 1), KI(mI), JI = !0) : vo … [truncated]
+       }
+       var iI, pI
+     }
+ 
+     function KI(II) {
+       II.step = !0, II.catmullRom = !1
+     }
+ 
+     function yI(II) {
+       return "object" === typeof II && null !== II && !Array.isArray(II)
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L632` → after: `L27075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27075) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L632)

```diff
-   41337: (DD, JD, FD) => {
+   45609: (II, JI, iI) => {
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L634-L666` → after: `L27077-L27183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27077-L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27077-L27183) · [Before (L634-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L634-L666)

```diff
-       b: () => JJ,
-       f: () => dJ,
-       g: () => XD,
-       k: () => WD,
-       m: () => AD,
-       o: () => DJ,
-       s: () => zJ,
-       u: () => wD,
-       v: () => OD
-     });
-     var kD = FD(7582),
-       sD = FD(41385),
-       UD = FD(38742),
-       xD = FD(6027),
-       dD = FD(6025),
-       uD = FD(1810),
- ... (17 more removed lines; see GitHub link above)
+       e: () => gi
+     });
+     const pI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
+       rI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       mI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
+       EI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       gI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
+       wI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       MI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
+       uI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
+       xI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       kI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Camel","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hi … [truncated]
+       eI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       PI = JSON.parse('{"format_version":"1.8.0","animations":{"animation.car.front_roll":{"loop":true,"animation_length":1,"bones":{"FrontLeftWheel":{"rotation":["q.anim_time * 360",0,0]},"FrontRightWheel":{"rotation":["q.anim_time * 360",0,0]}}},"animation.car.back_roll":{"loop … [truncated]
+       DI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cave Golem","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.336,"offset":11.92,"min":41.28,"max":64.16,"rise":12,"fall":12},"armsFree":{"from":"aimi … [truncated]
+       LI = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"City Mini","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpeed","mi … [truncated]
+ ... (91 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L668-L671` → after: `L27185-L27290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27185-L27290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27185-L27290) · [Before (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L668-L671)

```diff
-         latin: LD(GD),
-         rest: LD(BD)
-       },
-       fD = new RegExp(`[${SD.rest.map((DD=>{let[JD,FD]=DD;return`\\u{${JD.toString(16)}}-\\u{${FD.toString(16)}}`})).join("")}]`, "u");
+       "67.binding.json": JSON.stringify(pI),
+       "Amphibious Buggy.binding.json": JSON.stringify(rI),
+       "Armored Car.binding.json": JSON.stringify(mI),
+       "Armour Collector.binding.json": JSON.stringify(EI),
+       "Bear.binding.json": JSON.stringify(gI),
+       "Black Kart.binding.json": JSON.stringify(wI),
+       "Blue Kart.binding.json": JSON.stringify(MI),
+       "Bobino Musculino.binding.json": JSON.stringify(uI),
+       "Brown Kart.binding.json": JSON.stringify(xI),
+       "Camel.binding.json": JSON.stringify(kI),
+       "Capitano Explovissimo.binding.json": JSON.stringify(eI),
+       "Car.animation.json": JSON.stringify(PI),
+       "Cave Golem.binding.json": JSON.stringify(DI),
+       "City Mini.binding.json": JSON.stringify(LI),
+       "Cosmetics.animation.json": JSON.stringify(XI),
+       "Cow.binding.json": JSON.stringify(HI),
+ ... (90 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L673-L675` → after: `L27292-L27366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27292-L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27292-L27366) · [Before (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L673-L675)

```diff
-     function nD(DD) {
-       return JD => {
-         console.warn(`[bloxd-wasm-client] the text font's ${DD} file did not load`, JD)
+     function gi() {
+       return Ei ??= (0, ri.k)(mi, "builtIn"), Ei
+     }
+   },
+   45646: (II, JI, iI) => {
+     function pI(II, JI, iI) {
+       if ("+" !== II && "-" !== II && "*" !== II && "/" !== II) return null;
+       const pI = JI.evaluate,
+         rI = iI.evaluate,
+         mI = iI.constant;
+       if (null !== mI) {
+         if ("/" === II) return 0 === mI ? () => 0 : II => pI(II) / mI;
+         if (void 0 !== JI.query) {
+           const iI = JI.query;
+           switch (II) {
+             case "+":
+ ... (59 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L678-L708` → after: `L27370-L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27370-L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27370-L27396) · [Before (L678-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L678-L708)

```diff
-     const qD = ["latin", "rest"];
-     const ID = new Set,
-       cD = new Set;
-     let CD = !1;
-     var ZD = FD(41371),
-       VD = FD(11316),
-       bD = FD(10688),
-       TD = FD(10885),
-       iD = FD(11017),
-       mD = FD(11148),
-       KD = FD(11162),
-       ED = FD(11178),
-       YD = FD(41253);
-     const MD = {
-         youtube: VD.d,
-         "person-military-pointing": bD.f,
- ... (15 more removed lines; see GitHub link above)
+     iI.d(JI, {
+       e: () => fI,
+       i: () => oI,
+       m: () => OI,
+       q: () => SI
+     });
+     var rI = iI(45257);
+     const mI = II => {
+         if (II < 1 / 2.75) return 7.5625 * II * II;
+         if (II < 2 / 2.75) {
+           const JI = II - 1.5 / 2.75;
+           return 7.5625 * JI * JI + .75
+         }
+         if (II < 2.5 / 2.75) {
+           const JI = II - 2.25 / 2.75;
+           return 7.5625 * JI * JI + .9375
+ ... (11 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L710-L721` → after: `L27398-L27585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27398-L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27398-L27585) · [Before (L710-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L710-L721)

```diff
-         translate: DD => [DD],
-         keyBindingText: DD => DD,
-         socialBadge: () => null,
-         hiddenNames: {},
-         loadsFontRest: !1
-       };
-     let vD = null,
-       PD = 0,
-       lD = "none";
- 
-     function OD() {
-       return PD
+         in_sine: II => 1 - Math.cos(II * (Math.PI / 2)),
+         out_sine: II => Math.sin(II * (Math.PI / 2)),
+         in_out_sine: II => -.5 * (Math.cos(Math.PI * II) - 1),
+         in_quad: II => II * II,
+         out_quad: II => II * (2 - II),
+         in_out_quad: II => II < .5 ? 2 * II * II : (4 - 2 * II) * II - 1,
+         in_cubic: II => II * II * II,
+         out_cubic: II => (II - 1) * (II - 1) * (II - 1) + 1,
+         in_out_cubic: II => II < .5 ? 4 * II * II * II : (II - 1) * (2 * II - 2) * (2 * II - 2) + 1,
+         in_quart: II => II * II * II * II,
+         out_quart: II => 1 - (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_out_quart: II => II < .5 ? 8 * II * II * II * II : 1 - 8 * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_quint: II => II * II * II * II * II,
+         out_quint: II => 1 + (II - 1) * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_out_quint: II => II < .5 ? 16 * II * II * II * II * II : 1 + 16 * (II - 1) * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_expo: II => 0 === II ? 0 : 2 ** (10 * (II - 1)),
+ ... (172 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L723` → after: `L27587-L27653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27587-L27653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27587-L27653) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L723)

```diff
-     const QD = new Set;
+     const WI = (II, JI, iI) => (II.lastIndex = iI, II.exec(JI)),
+       GI = II => {
+         const JI = [];
+         let iI = 0;
+         for (; iI < II.length;) {
+           const pI = II[iI];
+           if (AI.test(pI)) {
+             iI++;
+             continue
+           }
+           const rI = WI(CI, II, iI);
+           if (null !== rI) {
+             const pI = iI + rI[0].length;
+             if (pI < II.length && NI.test(II[pI])) throw new bI(`malformed number '${II.slice(iI,pI+1)}'`, iI);
+             JI.push({
+               kind: VI.Number,
+ ... (51 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L726-L727` → after: `L27656-L27661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27656-L27661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27656-L27661) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L726-L727)

```diff
-       return QD.add(DD), () => {
-         QD.delete(DD)
+       return {
+         constant: II,
+         readsClock: !1,
+         readsAnimTime: !1,
+         cost: 0,
+         evaluate: () => II
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L730-L744` → after: `L27664-L27666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27664-L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27664-L27666) · [Before (L730-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L730-L744)

```diff
- 
-     function wD() {
-       PD++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (ID.clear(), cD.clear(), CD = !1, lD = "all") : "none" === lD && (lD = "notBoards");
-       for (const DD of QD) DD()
-     }(0, tD.i)((() => {
-       wD(!1)
-     })), (0, uD.o)((() => {
-       (function() {
-         const DD = aD;
-         return aD = !1, DD
-       })() && wD(!1)
-     }));
-     const WD = new class {
-       constructor(DD) {
-         this.loaded = DD, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
+     class TI {
+       constructor(II, JI) {
+         this.tokens = II, this.variableSlots = JI, this.index = 0, this.depth = 0, this.nodeCount = 0, this.readsClock = !1, this.readsAnimTime = !1
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L746-L759` → after: `L27668-L27699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27668-L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27668-L27699) · [Before (L746-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L746-L759)

```diff
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(rD, `url(${(0,hD.i)()}) format("woff2")`, {
-             unicodeRange: GD
-           }).load().then((DD => {
-             document.fonts.add(DD), this.land("latin")
-           }), nD("Latin"));
-           const DD = new FontFace(rD, `url(${(0,hD.m)()}) format("woff2")`, {
-             unicodeRange: BD,
-             display: "swap"
-           });
-           document.fonts.add(DD), DD.loaded.then((() => {
-             this.land("rest")
-           }), nD("rest")), this.rest = DD, this.restWanted && DD.load()
+       get nodes() {
+         return this.nodeCount
+       }
+       parseProgram() {
+         const II = this.parseExpression();
+         if (this.accept(";") && this.peek().kind !== VI.End) throw new bI("multiple statements are not supported", this.peek().offset);
+         return this.expectEnd(), II
+       }
+       parseExpression() {
+         this.enterNesting();
+         const II = this.parseBinary(1);
+         if (!this.accept("?")) return this.depth--, II;
+         const JI = this.parseBinary(1);
+         if ("?" === this.peek().text) throw new bI("put a ?: inside the true branch of another ?: in parentheses", this.peek().offset);
+         const iI = this.accept(":") ? this.parseExpression() : this.constantNode(0);
+         if (this.depth--, null !== II.constant) return HI(II.constant) ? JI : iI;
+ ... (16 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L763-L764` → after: `L27702-L27709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27702-L27709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27702-L27709) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L763-L764)

```diff
-       land(DD) {
-         this.landed.add(DD), this.loaded(DD)
+       parseUnary() {
+         const II = this.peek();
+         if (II.kind !== VI.Operator || "-" !== II.text && "+" !== II.text && "!" !== II.text) return this.parsePrimary();
+         this.index++, this.enterNesting();
+         const JI = this.parseUnary();
+         this.depth--;
+         const iI = JI.evaluate;
+         return "-" === II.text ? this.compositeNode([JI], (II => 0 - iI(II))) : "+" === II.text ? this.compositeNode([JI], (II => 0 + iI(II))) : this.compositeNode([JI], (II => 0 === iI(II) ? 1 : 0))
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L766-L767` → after: `L27711-L27719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27711-L27719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27711-L27719) · [Before (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L766-L767)

```diff
-       drawsWithout(DD, JD) {
-         return !this.landed.has(DD) && ("latin" === DD || fD.test(JD) || JD.includes("\\u"))
+       parsePrimary() {
+         const II = this.peek();
+         if (this.index++, II.kind === VI.Number) return this.constantNode(Number.parseFloat(II.text));
+         if (II.kind === VI.Identifier) return this.parseIdentifier(II);
+         if ("(" === II.text) {
+           const II = this.parseExpression();
+           return this.expect(")"), II
+         }
+         throw new bI(`expected an expression but found ${jI(II)}`, II.offset)
```

#### 59. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L769` → after: `L27721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27721) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L769)

```diff
-       loadRest() {
+       parseIdentifier(II) {
```

#### 60. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L771` → after: `L27723-L27754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27723-L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27723-L27754) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L771)

```diff
-         this.restWanted || (this.restWanted = !0, null === (DD = this.rest) || void 0 === DD || DD.load())
+         const iI = cI.get(II.text);
+         if (void 0 !== iI) throw new bI(iI, II.offset);
+         if ("true" === II.text || "false" === II.text) return this.constantNode("true" === II.text ? 1 : 0);
+         const pI = II.text.indexOf(".");
+         if (-1 === pI) throw new bI(`unknown identifier '${II.text}'`, II.offset);
+         const rI = II.text.slice(0, pI),
+           mI = II.text.slice(pI + 1);
+         switch (rI) {
+           case "query":
+           case "q": {
+             const JI = sI.get(mI);
+             if (void 0 === JI) throw new bI(`unknown query '${II.text}'`, II.offset);
+             return JI !== oI.LifeTime && JI !== oI.DeltaTime || (this.readsClock = !0), JI === oI.AnimTime && (this.readsAnimTime = !0), this.leafNode({
+               constant: null,
+               query: JI,
+               evaluate: II => II.queries[JI]
+ ... (16 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L773-L776` → after: `L27756-L27778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27756-L27778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27756-L27778) · [Before (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L773-L776)

```diff
-       async untilLoadedFor(DD) {
-         await this.load(), this.loadFor(DD), await document.fonts.load(`16px '${rD}'`, DD).catch((JD => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", DD, JD)
-         }))
+       parseMath(II, JI) {
+         if ("pi" === II) return this.constantNode(Math.PI);
+         if (II.startsWith("random") || II.startsWith("die_roll")) throw new bI(`'${JI.text}' is non-deterministic and not supported`, JI.offset);
+         const iI = XI.get(II);
+         if (void 0 === iI) throw new bI(`unknown function '${JI.text}'`, JI.offset);
+         this.expect("(");
+         const pI = [];
+         if (!this.accept(")")) {
+           do {
+             pI.push(this.parseExpression())
+           } while (this.accept(","));
+           this.expect(")")
+         }
+         if (pI.length !== iI.arity) throw new bI(`'${JI.text}' takes ${iI.arity} argument(s) but was given ${pI.length}`, JI.offset);
+         const {
+           apply: rI
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L778-L779` → after: `L27780-L27781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27780-L27781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27780-L27781) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L778-L779)

```diff
-       loadFor(DD) {
-         !this.restWanted && fD.test(DD) && this.loadRest()
+       constantNode(II) {
+         return this.countNode(), SI(II)
```

#### 63. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L781-L785` → after: `L27783-L27827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27783-L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27783-L27827) · [Before (L781-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L781-L785)

```diff
-     }((DD => {
-       wD(function(DD) {
-         return ID.has(DD)
-       }(DD))
-     }));
+       dynamicNode(II) {
+         return this.countNode(), {
+           constant: null,
+           evaluate: II
+         }
+       }
+       leafNode(II) {
+         return this.countNode(), II
+       }
+       compositeNode(II, JI) {
+         return II.every((II => null !== II.constant)) ? (this.countNode(), SI(JI(tI))) : this.dynamicNode(JI)
+       }
+       countNode() {
+         if (this.nodeCount++, this.nodeCount > 512) throw new bI("expression has more than 512 nodes", this.peek().offset)
+       }
+       enterNesting() {
+ ... (29 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L787-L788` → after: `L27829-L27848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27829-L27848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27829-L27848) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L787-L788)

```diff
-     function AD(DD) {
-       Object.assign(gD, DD), gD.loadsFontRest && WD.loadRest(), wD(!1)
+     function OI(II, JI) {
+       try {
+         if (II.length > fI) throw new bI(`expression is longer than ${fI} characters`, fI);
+         if ("" === II.trim()) return {
+           ok: !0,
+           value: SI(0)
+         };
+         const iI = new TI(GI(II), JI.variableSlots),
+           pI = iI.parseProgram();
+         return {
+           ok: !0,
+           value: null === pI.constant ? new aI(pI.evaluate, iI.readsClock, iI.readsAnimTime, iI.nodes) : SI(dI(pI.constant))
+         }
+       } catch (iI) {
+         if (iI instanceof bI) return {
+           ok: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L791-L802` → after: `L27865-L27884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27865-L27884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27865-L27884) · [Before (L791-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L791-L802)

```diff
-     function DJ(DD) {
-       if (DD === vD) return;
-       const JD = vD;
-       vD = DD,
-         function(DD) {
-           if (CD) return !0;
-           const JD = DD.flatMap((DD => null === DD ? [] : [(0, yD.Dc)(DD)]));
-           for (const FD of cD)
-             for (const DD of JD)
-               if (FD.includes(DD)) return !0;
-           return !1
-         }([JD, DD]) && wD()
+     function EI(II, JI) {
+       return null !== JI && void 0 !== JI ? JI : II ? 0 : pI.g.ezBridgeGrowMs
+     }
+     const gI = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function wI(II, JI, iI, pI, rI) {
+       for (const [mI, EI, wI] of gI) {
+         if (rI) {
+           const II = JI + .5 + .5 * mI,
+             iI = pI + .5 + .5 * wI;
+           if (mI * (rI[0] - II) + wI * (rI[2] - iI) <= 0) continue
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L806-L807` → after: `L27891-L27892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27891-L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27891-L27892) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L806-L807)

```diff
-       if ("none" === lD || null === DD) return;
-       DD(HD, "all" === lD ? 0 : oD, new Uint8Array(0)) && (lD = "none")
+       const JI = rI.e[II];
+       return !!JI && (!(II in mI.e) && (JI.model ? "Slab" === JI.model : !JI.twoDBlockItem))
```

#### 67. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L813-L854` → after: `L27896-L27899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27896-L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27896-L27899) · [Before (L813-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L813-L854)

```diff
-       var kD;
-       const sD = FD ? `${DD}#${FD.join(",")}` : DD,
-         UD = FJ.get(sD);
-       if (UD) return UD.image;
-       const xD = {
-         image: null !== (kD = kJ.get(sD)) && void 0 !== kD ? kD : null
-       };
-       return FJ.set(sD, xD), JD().then((async DD => {
-         if (null === DD) return null;
-         const JD = new Image;
-         JD.crossOrigin = "anonymous", JD.src = DD, await JD.decode();
-         const kD = await createImageBitmap(JD);
-         if (!FD) return kD;
-         try {
-           return function(DD, JD) {
-             let [FD, kD, sD] = JD;
- ... (26 more removed lines; see GitHub link above)
+       const pI = JI - II;
+       if (pI <= 0) return uI;
+       const rI = Math.min(1, Math.max(0, (iI - II) / pI));
+       return MI + (uI - MI) * rI
```

#### 68. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L857-L861` → after: `L27902-L27904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27902-L27904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27902-L27904) · [Before (L857-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L857-L861)

```diff
-     function uJ(DD) {
-       return UJ.has(DD) ? sJ(`icon:${DD}`, (async () => {
-         var JD, FD;
-         return null !== (JD = null === (FD = (0, eD.k)()) || void 0 === FD ? void 0 : FD.textureUrl(DD)) && void 0 !== JD ? JD : (await (0, ZD.c)()).ingameIconUrl(DD)
-       })) : null
+     function PI(II, JI, iI) {
+       const pI = eI(II.startedAtMs, II.endsAtMs, iI);
+       return eI(JI.startedAtMs, JI.endsAtMs, iI) >= pI ? JI : II
```

#### 69. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L863-L919` → after: `L27906-L27912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27906-L27912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27906-L27912) · [Before (L863-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L863-L919)

```diff
-     let pJ = "unasked";
-     const zJ = {
-       get canSeeRealPlayerNames() {
-         return zD.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return zD.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return vD
-       },
-       shownPlayerName: DD => (0, jD.f)(DD, gD.hiddenNames),
-       translate: (DD, JD) => {
-         const FD = "object" === typeof JD && null !== JD ? JD : void 0;
-         return gD.translate(DD, (0, jD.h)(FD, gD.hiddenNames))
-       },
- ... (41 more removed lines; see GitHub link above)
+ 
+     function DI(II, JI, iI) {
+       let pI = 1 / 0;
+       for (let rI = 0; rI < 3; rI++) {
+         if (0 === JI[rI]) continue;
+         const mI = JI[rI] > 0 ? iI[rI] + 1 : iI[rI];
+         pI = Math.min(pI, (mI - II[rI]) / JI[rI])
```

#### 70. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L923-L925` → after: `L27918-L27920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27918-L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27918-L27920) · [Before (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L923-L925)

```diff
-   41351: (DD, JD, FD) => {
-     function kD() {
-       return FD(41357)
+   46118: (II, JI, iI) => {
+     function pI(II) {
+       return void 0 !== II && null !== II && II > 0 ? II : void 0
```

#### 71. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L928-L929` → after: `L27923-L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27923-L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27923-L27942) · [Before (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L928-L929)

```diff
-     function sD() {
-       return FD(41363)
+     function rI(II, JI) {
+       var iI, rI;
+       const mI = II.msPerRound,
+         EI = pI(JI.fireRate),
+         gI = void 0 === EI ? void 0 : 60 / EI * 1e3,
+         wI = null !== gI && void 0 !== gI ? gI : mI,
+         MI = pI(JI.fireRateWithHeldTouch),
+         uI = void 0 === MI ? wI : 60 / MI * 1e3,
+         xI = pI(JI.cadenceMs),
+         kI = null !== (iI = null !== (rI = null !== xI && void 0 !== xI ? xI : gI) && void 0 !== rI ? rI : II.cadenceMs) && void 0 !== iI ? iI : mI,
+         eI = void 0 !== (PI = JI.equipDelay) && null !== PI && PI >= 0 ? PI : void 0;
+       var PI;
+       const DI = JI => null !== eI && void 0 !== eI ? eI : JI || void 0 !== xI ? void 0 : II.equipDelay;
+       return {
+         mouseMs: wI,
+         touchMs: uI,
+ ... (4 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L932-L933` → after: `L27945-L27946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27945-L27946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27945-L27946) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L932-L933)

```diff
-     function UD(DD) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
+     function mI(II, JI) {
+       return JI ? II.touchMs : II.mouseMs
```

#### 73. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L936-L948` → after: `L27949-L27984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27949-L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27949-L27984) · [Before (L936-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L936-L948)

```diff
-       e: () => UD,
-       i: () => kD,
-       m: () => sD
-     })
-   },
-   41385: (DD, JD, FD) => {
-     function kD(DD) {
-       let JD = UD[DD];
-       const FD = DD.split(" ");
-       if (FD.splice(FD.length - 2, 2), FD.length > 0) {
-         const DD = FD.join(" "),
-           kD = sD[DD];
-         kD && (JD = kD)
+       A: () => rI,
+       d: () => wI,
+       h: () => gI,
+       l: () => MI,
+       p: () => EI,
+       s: () => uI,
+       t: () => xI,
+       x: () => mI
+     });
+     const EI = 1e3 / iI(955).g.clientTicksPerSecond / 2,
+       gI = 70,
+       wI = 50,
+       MI = 1.2;
+     class uI {
+       constructor(II) {
+         this.catchUpMs = II, this.next = 0, this.restart = !0
+ ... (20 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L953-L954` → after: `L27999-L28001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27999-L28001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L27999-L28001) · [Before (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L953-L954)

```diff
-       e: () => UD,
-       h: () => kD
+       b: () => xI,
+       d: () => rI,
+       g: () => kI
```

#### 75. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L956-L979` → after: `L28003-L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R28003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L28003-L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L28003-L28019) · [Before (L956-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L956-L979)

```diff
-     const sD = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
- ... (8 more removed lines; see GitHub link above)
+     var pI = iI(9606);
+ 
+     function rI(II, JI) {
+       return II && JI === pI.o.DEFAULT
+     }
+     const mI = 150,
+       EI = 1.6,
+       gI = 65,
+       wI = 500,
+       MI = .6,
+       uI = .5;
+     class xI {
+       constructor() {
+         this.Ar = 0, this.Vr = 0, this.yVelocity = 0
+       }
+       reset() {
+ ... (1 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L982` → after: `L28031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L28031) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L982)

```diff
-   7582: (DD, JD, FD) => {
+   45711: (II, JI, iI) => {
```

#### 77. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L984` → after: `L28033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R28033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L28033) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L984)

```diff
-       b: () => kD
+       d: () => pI
```

#### 78. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L986-L989` → after: `L28035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R28035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L28035) · [Before (L986-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L986-L989)

```diff
-     const kD = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
-   },
-   41357: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+     const pI = ["Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5"]
```

#### 79. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L991-L992` → after: `L28037-L28039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R28037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L28037-L28039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/127.js#L28037-L28039) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/127.js#L991-L992)

```diff
-   41363: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   38956: () => {},
+   46094: II => {
+     II.exports = "data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRvJw+uoAA0KIAAACPE9TLzITxQuEAAABeAAAAGBjbWFwwhPxPQAAGngAAEKmY3Z0ICkQEMoAAGwEAAAAqGZwZ21iLwN/AABdIAAADgxnYXNwAAAAEAADQoAAAAAIZ2x5ZnEZfskAAIWYAAJ5xmhlYWQdrwaIAAAA/AAAADZoaGVhAnQGnQAAATQAAAAkaG10eK3Lsr4AAAHYAAAYnmxvY2EG+iY0A … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   7600: (DD, JD, FD) => {
+   12286: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L7` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L7-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L7)

```diff
-       g: () => mD
+       f: () => mI,
+       j: () => EI,
+       k: () => wI
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L9-L28` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L11) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L9-L28)

```diff
-     var kD = FD(7608),
-       sD = FD(414);
-     const UD = 120,
-       xD = 260,
-       dD = 1.15,
-       uD = 1.2,
-       pD = 2,
-       zD = 1.08,
-       jD = .8,
-       tD = .95,
-       eD = 8,
-       yD = "[\"')\\]\u300d\u300f\uff09]*",
-       hD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yD}$`),
-       rD = new RegExp(`[?\uff1f]${yD}$`),
-       GD = new RegExp(`[!\uff01]${yD}$`),
-       BD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var pI = iI(2706);
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L30-L33` → after: `L13-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L13-L19) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L30-L33)

```diff
-     function qD(DD) {
-       let JD = 2166136261;
-       for (let FD = 0; FD < DD.length; FD++) JD ^= DD.charCodeAt(FD), JD = Math.imul(JD, 16777619);
-       return (JD >>> 0) / 4294967295 * 2 - 1
+     function rI() {
+       var II, JI;
+       return null !== (II = null === (JI = pI.d.get("_spectatorHud")) || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null
+     }
+ 
+     function mI() {
+       return null !== rI()
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L37-L46` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L23-L24) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L37-L46)

```diff
-       var JD;
-       if (SD.test(DD)) return 1;
-       const FD = DD.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         kD = FD.replace(/[^0-9]/g, "");
-       if (kD.length > 0 && !/\p{L}/u.test(FD)) return Math.min(kD.length, 4);
-       const sD = null !== (JD = FD.match(nD)) && void 0 !== JD ? JD : [];
-       if (0 === sD.length) {
-         var UD, xD;
-         const DD = null !== (UD = null === (xD = FD.match(/\p{L}/gu)) || void 0 === xD ? void 0 : xD.length) && void 0 !== UD ? UD : 0;
-         return 0 === DD ? 0 : Math.min(Math.max(1, Math.round(DD / 2.5)), eD)
+       return function() {
+         mI() || II(...arguments)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L53-L54` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L28-L31) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L53-L54)

```diff
-     function cD(DD) {
-       return DD.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+     function gI(II, JI) {
+       if (null === II || void 0 === II) return !1;
+       const iI = rI();
+       return null === iI ? JI(II) : `${II}` === `${iI}`
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L58-L59` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L35-L39) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L58-L59)

```diff
-       const JD = DD.replace(/[^\p{L}]/gu, "");
-       return JD.length >= 2 && JD === JD.toUpperCase() && JD !== JD.toLowerCase()
+       let JI = rI();
+       return pI.d.subscribe("_spectatorHud", (() => {
+         const iI = rI();
+         iI !== JI && (JI = iI, II(iI))
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L62-L155` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L68-L69) · [Before (L62-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L62-L155)

```diff
-     function ZD(DD, JD) {
-       var FD;
-       const eD = JD && (0, kD.n)(JD),
-         yD = null !== (FD = null === eD || void 0 === eD ? void 0 : eD.syllableMs) && void 0 !== FD ? FD : kD.c,
-         LD = function(DD) {
-           const JD = [];
-           for (const kD of (0, sD.oc)(DD))
-             if ("string" === typeof kD)
-               for (const DD of kD.split(/(\s+)/)) {
-                 if ("" === DD) continue;
-                 if (/^\s+$/.test(DD)) {
-                   JD.push({
-                     kind: "space",
-                     text: DD
-                   });
-                   continue
- ... (78 more removed lines; see GitHub link above)
+     function eI() {
+       return uI
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L162-L164` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L73-L78) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L162-L164)

```diff
-       if ("string" === typeof DD) return DD;
-       const JD = bD.g.get().getCurrentLanguageCode();
-       return (0, VD.x)(JD, DD.translationKey, (0, VD.u)(DD.params, TD.b.shown))
+       const JI = new Set(II);
+       (0, rI.b)(JI, uI) || (uI = JI, mI.p.Mx(EI, uI))
+     }
+ 
+     function DI() {
+       return xI
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L168-L173` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L82-L86) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L168-L173)

```diff
-       const JD = void 0 === DD.voice ? null : (0, kD.p)(DD.voice),
-         FD = JD && (0, kD.n)(JD);
-       return {
-         plan: ZD(iD(DD.line), FD),
-         synth: FD
-       }
+       0 === II.size && 0 === xI.size || (xI = new Map(II), mI.p.Mx(gI, xI))
+     }
+ 
+     function XI() {
+       return kI
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177-L179` → after: `L90-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L90-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L90-L98) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L177-L179)

```diff
-       const JD = [];
-       let FD = [];
-       for (const [sD, UD] of DD.entries()) {
+       II.length === kI.size && II.every(((II, JI) => kI.get(II) === JI)) || (kI = new Map(II.map(((II, JI) => [II, JI]))), mI.p.Mx(wI, kI))
+     }
+ 
+     function qI(II, JI, iI, pI) {
+       if (! function(II, JI, iI) {
+           return II.size > 0 || JI.size > 0 || iI.size > 0
+         }(JI, iI, pI)) return II;
+       const rI = II => {
+         const pI = iI.get(II.name);
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L181-L183` → after: `L100-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L100-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L100-L140) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L181-L183)

```diff
-         "space" === UD.kind && (" " !== UD.text || "icon" !== (null === (kD = DD[sD + 1]) || void 0 === kD ? void 0 : kD.kind)) ? (FD.length > 0 && JD.push(FD), JD.push([UD]), FD = []) : FD.push(UD)
-       }
-       return FD.length > 0 && JD.push(FD), JD
+         return pI ? null !== (rI = pI.stepsAway) && void 0 !== rI ? rI : 1 : JI.has(II.name) ? -1 : 0
+       };
+       return [...II].sort(((II, JI) => rI(II) - rI(JI) || ((II, JI) => {
+         const iI = pI.get(II.name),
+           rI = pI.get(JI.name);
+         return void 0 === iI || void 0 === rI ? (void 0 === iI ? 1 : 0) - (void 0 === rI ? 1 : 0) : Number(JI.haveIngredients) - Number(II.haveIngredients) || iI - rI
+       })(II, JI)))
+     }
+ 
+     function hI(II, JI, iI) {
+       const pI = [...JI.keys()].sort(((II, iI) => JI.get(II) - JI.get(iI)));
+       return II.forEach(((rI, mI) => {
+         const EI = iI(rI);
+         JI.has(EI) || (pI.splice(0 === mI ? 0 : pI.indexOf(iI(II[mI - 1])) + 1, 0, EI), JI.set(EI, -1))
+       })), pI.forEach(((II, iI) => {
+         JI.set(II, iI)
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L186` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L143) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L186)

```diff
-   66281: (DD, JD, FD) => {
+   42316: (II, JI, iI) => {
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L188` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L145-L150) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L188)

```diff
-       e: () => pJ
+       d: () => EI,
+       g: () => DI,
+       h: () => rI,
+       k: () => gI,
+       l: () => MI,
+       n: () => kI
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L190-L265` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L152-L155) · [Before (L190-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L190-L265)

```diff
-     var kD = FD(905),
-       sD = FD(105),
-       UD = FD(3853),
-       xD = FD(45406),
-       dD = FD(66278),
-       uD = FD(46516);
-     class pD {
-       constructor() {
-         this.bounds = new Int32Array(6 * uD.f), this.next = new Float64Array(4 * uD.f), this.sent = new Float64Array(4 * uD.f), this.aY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       Zj(DD, JD, FD, kD, sD) {
-         this.midX = DD + kD / 2, this.midY = JD + sD / 2, this.midZ = FD + kD / 2;
-         const UD = this.bounds;
-         for (let xD = 0; xD < UD.length; xD += 6) UD[xD] = UD[xD + 1] = UD[xD + 2] = 2147483647, UD[xD + 3] = UD[xD + 4] = UD[xD + 5] = -2147483648
-       }
-       add(DD, JD, FD, kD) {
- ... (60 more removed lines; see GitHub link above)
+     var pI = iI(42324);
+     const rI = "data-camera-fade",
+       mI = "data-catches-game-presses",
+       EI = "data-camera-fade-layer";
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L268` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L158) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L268)

```diff
-       return Math.sqrt(2 * (DD / 4 - yD) / 24)
+       return II instanceof Element && II.hasAttribute(mI)
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L272-L273` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L163) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L272-L273)

```diff
-       const JD = zD.h[DD];
-       return 0 !== DD && !JD.model && !JD.st && !JD.transTex
+       wI = II
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L291-L296` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L167-L171) · [Before (L291-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L291-L296)

```diff
-       return {
-         xs: new Int32Array(tD),
-         ys: new Int32Array(tD),
-         zs: new Int32Array(tD),
-         ceilings: new Uint16Array(tD)
-       }
+       const II = document.createElement("div"),
+         {
+           style: JI
+         } = II;
+       return JI.position = "absolute", JI.left = "0", JI.right = "0", JI.pointerEvents = "none", II
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L298-L396` → after: `L173-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L173-L176) · [Before (L298-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L298-L396)

```diff
-     class qD {
-       constructor(DD, JD) {
-         this.lava = DD, this.fluidColumn = JD, this.hang = new dD.g(hD, 4, SD), this.land = new dD.g(LD, 4, SD), this.falls = Array.from({
-           length: 33
-         }, ((DD, JD) => new dD.g(function(DD) {
-           if (0 === DD) return rD;
-           const JD = GD(DD) + .05;
-           return {
-             ...rD,
-             life: [JD, JD],
-             hold: .9
-           }
-         }(JD), 4, SD))), this.live = nD(), this.count = 0, this.next = nD(), this.seen = 0, this.budget = 0, this.drips = Array.from({
-           length: 4
-         }, (() => ({
-           phase: fD.Free,
- ... (83 more removed lines; see GitHub link above)
+ 
+     function xI(II) {
+       const JI = uI();
+       return JI.style[II] = "0", JI.style.height = 100 * pI.d + "%", JI.style.background = "#000000", JI.style.pointerEvents = "auto", kI(JI), JI
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L398-L418` → after: `L178-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L178-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L178-L186) · [Before (L398-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L398-L418)

```diff
-     class ID {
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.marginMs = DD, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
-       }
-       get isIn() {
-         return this.in
-       }
-       update(DD, JD, FD) {
-         if (DD === this.in) return !1;
-         if (this.in = DD, DD) {
-           const DD = FD - this.outSinceMs;
-           return this.fresh = Number.isNaN(DD) || DD >= 1e3 - this.marginMs, this.inSinceMs = FD, !1
-         }
-         const kD = FD - this.inSinceMs;
-         this.outSinceMs = FD;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function kI(II) {
+       II.setAttribute(mI, "");
+       const JI = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       II.addEventListener("mousedown", PI), II.addEventListener("contextmenu", eI);
+       for (const iI of JI) II.addEventListener(iI, eI);
+       return () => {
+         II.removeAttribute(mI), II.removeEventListener("mousedown", PI), II.removeEventListener("contextmenu", eI);
+         for (const iI of JI) II.removeEventListener(iI, eI)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L421-L439` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L189-L191) · [Before (L421-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L421-L439)

```diff
-     class cD {
-       constructor() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
-       }
-       get isIn() {
-         return this.held
-       }
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
-       }
-       update(DD, JD, FD) {
-         return DD ? (this.outSinceMs = -1 / 0, this.redip && FD - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = FD), FD - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
-       }
-       lift(DD) {
-         this.reset(), this.redip = !0, this.dryFromMs = DD
-       }
- ... (3 more removed lines; see GitHub link above)
+ 
+     function eI(II) {
+       II.preventDefault(), II.stopPropagation()
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L441-L474` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L193-L197) · [Before (L441-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L441-L474)

```diff
-     class CD {
-       constructor(DD, JD) {
-         this.localPlayerId = DD, this.lava = JD, this.hold = new cD, this.surface = new ID(100)
-       }
-       get isInside() {
-         return this.hold.isIn
-       }
-       get busy() {
-         return this.hold.busy
-       }
-       update(DD, JD) {
-         const FD = this.inLava(DD);
-         if (this.surface.update(FD, !0, JD) && this.hold.isIn) return this.hold.lift(JD), DD.setLavaMuffle(!1), !0;
-         const kD = !FD && this.hold.isIn && DD.isAlive(this.localPlayerId) && this.bodyInLava(DD);
-         return !!this.hold.update(FD, kD, JD) && (DD.setLavaMuffle(this.hold.isIn), !0)
-       }
- ... (18 more removed lines; see GitHub link above)
+ 
+     function PI(II) {
+       eI(II);
+       const JI = document.activeElement;
+       JI instanceof HTMLElement && JI !== document.body && JI.blur()
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L484-L503` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L201) · [Before (L484-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L484-L503)

```diff
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YD;
-         this.localPlayerId = DD, this.ambientLoops = JD, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
-           [0, 0, 0],
-           [0, 0, 0]
-         ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second … [truncated]
-           ss: this.popAt,
-           maxHearDist: 6,
-           refDistance: 2
-         }, this.loopsOn = !0, this.relevel = () => {
-           var DD, JD;
-           null === (DD = this.loops[0]) || void 0 === DD || DD.setRelativeVolume(this.levels[0]), null === (JD = this.loops[1]) || void 0 === JD || JD.setRelativeVolume(this.levels[1])
-         }
-       }
-       beginSweep(DD, JD, FD) {
-         aD(this.ear, DD[0], DD[1] + mD, DD[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JD, .001)), this.upStretch = Math.max(1, 9 / Math.max(FD + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
-       }
- ... (4 more removed lines; see GitHub link above)
+         this.getContainer = II, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L505-L509` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L203) · [Before (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L505-L509)

```diff
-       endSweep(DD, JD, FD, kD) {
-         const sD = this.nearestSq < 81;
-         this.loopsOn && (sD || kD) ? (sD || (aD(this.nearest, this.ear[0], this.ear[1] - mD, this.ear[2]), this.nearestId = -1), this.loops[1] && MD(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < MD(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
-       }
-       pop(DD, JD) {
+       setFade(II, JI) {
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L511-L537` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L205-L211) · [Before (L511-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L511-L537)

```diff
-         if (MD(JD[0], JD[1], JD[2], this.ear) > 36) return;
-         const kD = (0, VD.i)("lavaPop");
-         kD && (ND(this.popAt, JD), null === (FD = DD.playSound(this.localPlayerId, kD, RD(TD), RD(iD), this.popSettings)) || void 0 === FD || FD.setPannerAttr(ED))
-       }
-       loopAt(DD) {
-         return this.loops[DD] ? this.placed[DD] : null
-       }
-       stop() {
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (bD.h.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (bD.h.unsubscribe(this.adWatch), this.adWatch = null)
-       }
-       pickSecond(DD, JD, FD) {
-         let {
-           xs: kD,
-           ys: sD,
-           zs: UD,
-           blockIds: xD
- ... (11 more removed lines; see GitHub link above)
+         if (!this.elements && JI <= 0) return;
+         const {
+           fade: pI
+         } = this.getElements(), rI = null !== (iI = wI) && void 0 !== iI ? iI : this.getContainer();
+         pI.parentElement !== rI && rI.appendChild(pI);
+         const mI = this.markHost(JI > 0 ? wI : null, JI >= 1);
+         (II !== this.colour || JI !== this.alpha || mI) && (II !== this.colour && (pI.style.background = II), pI.style.opacity = String(JI), pI.style.display = JI > 0 ? "" : "none", this.fadeKeeperHosts(JI), this.colour = II, this.alpha = JI)
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L539-L547` → after: `L213-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L213-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L213-L217) · [Before (L539-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L539-L547)

```diff
-       place(DD, JD, FD) {
-         let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const sD = Math.sqrt(this.earSq(FD[0], FD[1], FD[2])),
-           UD = Math.max(0, Math.min(1, (9 - sD) / 5)),
-           xD = Math.sqrt(MD(FD[0], FD[1] + mD, FD[2], this.ear)),
-           dD = Math.max(kD, .6 * UD * Math.min(1, 4 / xD));
-         ND(this.placed[JD], FD);
-         const uD = this.loops[JD];
-         uD ? Math.abs(dD - this.levels[JD]) > .002 && (this.levels[JD] = dD, uD.setRelativeVolume(dD)) : (this.levels[JD] = dD, this.loops[JD] = DD.playSound(this.localPlayerId, "lavaNear", dD, 1, void 0, !0), this.volumeWatch ??= bD.h.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+       fadeKeeperHosts(II) {
+         var JI;
+         const iI = null === (JI = this.markedHost) || void 0 === JI ? void 0 : JI.parentElement;
+         if (iI)
+           for (const pI of iI.querySelectorAll("[data-camera-keeper-host]")) pI.style.setProperty("--camera-fade-alpha", String(II))
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L549-L551` → after: `L219-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L219-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L219-L234) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L549-L551)

```diff
-       earSq(DD, JD, FD) {
-         const kD = JD - this.ear[1];
-         return (DD - this.ear[0]) ** 2 + (kD * (kD > 0 ? this.upStretch : this.downStretch)) ** 2 + (FD - this.ear[2]) ** 2
+       setLetterbox(II, JI) {
+         if (II === this.letterbox) return;
+         if (!this.elements && !II) return;
+         const {
+           top: iI,
+           bottom: pI
+         } = this.getElements();
+         this.letterbox = II;
+         const rI = !JI || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         iI.style.transition = rI, pI.style.transition = rI, iI.style.transform = II ? "translateY(0)" : "translateY(-100%)", pI.style.transform = II ? "translateY(0)" : "translateY(100%)"
+       }
+       clear() {
+         const {
+           elements: II
+         } = this;
+         II && (this.markHost(null, !1), II.fade.remove(), II.top.remove(), II.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L553` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L236) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L553)

```diff
-       stopLoop(DD) {
+       markHost(II, JI) {
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L555` → after: `L238-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L238-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L238-L256) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L555)

```diff
-         null === (JD = this.loops[DD]) || void 0 === JD || JD.stop(), this.loops[DD] = null
+         const pI = II !== this.markedHost;
+         if (!pI && JI === this.markedCovered) return !1;
+         var mI, EI;
+         pI && (null === (mI = this.markedHost) || void 0 === mI || null === (EI = mI.parentElement) || void 0 === EI || EI.removeAttribute(rI));
+         return null === II || void 0 === II || null === (iI = II.parentElement) || void 0 === iI || iI.setAttribute(rI, JI ? "covered" : ""), this.markedHost = II, this.markedCovered = JI, pI
+       }
+       getElements() {
+         if (this.elements) return this.elements;
+         const II = xI("top"),
+           JI = xI("bottom");
+         II.style.transform = "translateY(-100%)", JI.style.transform = "translateY(100%)";
+         const iI = uI();
+         iI.style.top = "0", iI.style.bottom = "0", iI.style.display = "none", iI.setAttribute(EI, "");
+         const pI = this.getContainer();
+         return pI.appendChild(II), pI.appendChild(JI), II.getBoundingClientRect(), this.elements = {
+           fade: iI,
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L558-L561` → after: `L259-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L259-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L259-L276) · [Before (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L558-L561)

```diff
-     const ED = {
-       panningModel: "equalpower",
-       refDistance: 2
-     };
+   },
+   42509: (II, JI, iI) => {
+     iI.d(JI, {
+       B: () => uI,
+       b: () => pI,
+       d: () => rI,
+       e: () => kI,
+       h: () => xI,
+       k: () => gI,
+       n: () => PI,
+       r: () => DI,
+       u: () => MI,
+       y: () => wI
+     });
+     const pI = Math.PI / 2 - .001,
+       rI = .0066 * Math.PI / 180,
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L563-L564` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L278-L279) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L563-L564)

```diff
-     function YD() {
-       return !0
+     function gI(II, JI) {
+       JI.heading = II.heading, JI.pitch = II.pitch
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L567-L568` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L282-L284) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L567-L568)

```diff
-     function MD(DD, JD, FD, kD) {
-       return (DD - kD[0]) ** 2 + (JD - kD[1]) ** 2 + (FD - kD[2]) ** 2
+     function wI(II, JI) {
+       const iI = JI - II;
+       return iI - mI * Math.floor((iI + Math.PI) / mI)
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L571-L572` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L287-L290) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L571-L572)

```diff
-     function ND(DD, JD) {
-       DD[0] = JD[0], DD[1] = JD[1], DD[2] = JD[2]
+     function MI(II) {
+       if (!Number.isFinite(II)) return II;
+       const JI = II - mI * Math.floor(II / mI);
+       return JI < mI ? JI : 0
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L575-L576` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L293-L294) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L575-L576)

```diff
-     function aD(DD, JD, FD, kD) {
-       DD[0] = JD, DD[1] = FD, DD[2] = kD
+     function uI(II, JI) {
+       return II + wI(II, JI)
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L580-L581` → after: `L298-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L298-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L298-L308) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L580-L581)

```diff
-       let [JD, FD] = DD;
-       return JD + Math.random() * (FD - JD)
+       return Math.max(-pI, Math.min(pI, II))
+     }
+ 
+     function kI(II, JI, iI) {
+       const pI = Math.cos(JI);
+       return iI[0] = pI * Math.sin(II), iI[1] = -Math.sin(JI), iI[2] = pI * Math.cos(II), iI
+     }
+ 
+     function eI(II, JI, iI, pI) {
+       const rI = Math.sqrt(II * II + iI * iI);
+       return rI < EI && Math.abs(JI) < EI || (rI >= EI && (pI.heading = Math.atan2(II, iI)), pI.pitch = xI(Math.atan2(-JI, rI) + 0)), pI
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L647` → after: `L312-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L312-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L312-L335) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L647)

```diff
-       return Math.ceil((JD * DD.life[1] + 1) * DD.count)
+       return eI(II[0], II[1], II[2], JI)
+     }
+ 
+     function DI(II, JI, iI) {
+       return eI(JI[0] - II[0], JI[1] - II[1], JI[2] - II[2], iI)
+     }
+   },
+   42780: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => kI,
+       f: () => MI,
+       h: () => xI,
+       l: () => uI
+     });
+     var pI = iI(42509);
+     const rI = -10 * Math.PI / 180,
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L654-L655` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L338-L339) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L654-L655)

```diff
-     function UJ(DD, JD, FD, kD, sD, UD, xD) {
-       DD.xs[JD] = FD, DD.ys[JD] = kD, DD.zs[JD] = sD, DD.blockIds[JD] = UD, DD.surfaceYs[JD] = xD
+     function uI(II) {
+       II.dragHeading = gI, II.dragPitch = wI, gI = 0, wI = 0
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L659-L665` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L343) · [Before (L659-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L659-L665)

```diff
-       return {
-         xs: new Int32Array(gD),
-         ys: new Int32Array(gD),
-         zs: new Int32Array(gD),
-         blockIds: new Uint16Array(gD),
-         surfaceYs: new Float32Array(gD)
-       }
+       gI = 0, wI = 0
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L668-L700` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L346-L347) · [Before (L668-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L668-L700)

```diff
-       constructor(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = DD, this.sounds = JD, this.lava = new Uint8Array(65536), this.fluidColumn = (0, xD.n)(), this.embers = new dD.g(PD, JJ, XD), this.pops = new dD.g(lD, FJ, wD), this.popSmoke = new dD.g(OD, kJ, WD), this.smoke = new dD.g(QD, sJ, AD), this.drips = new qD … [truncated]
-         for (const FD of (0, xD.d)("lava")) this.lava[FD] = 1;
-         this.eye = JD ? new CD(DD, this.lava) : null
-       }
-       get sourceCount() {
-         return this.count
-       }
-       drawNoParticles() {
-         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
-       }
-       onAfterRender(DD, JD) {
-         this.frame++;
-         const FD = DD.particlesEnabled();
-         if (!FD && !this.sounds) return void this.reset(DD);
- ... (17 more removed lines; see GitHub link above)
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L702` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L349) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L702)

```diff
-       reset(DD) {
+       update(II) {
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L704-L708` → after: `L351-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L351-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L351-L387) · [Before (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L704-L708)

```diff
-         this.lights.clear(DD), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (JD = this.eye) || void 0 === JD || JD … [truncated]
-       }
-       startSweep(DD) {
-         var JD;
-         this.x0 = Math.floor(DD[0]) - 8, this.y0 = Math.floor(DD[1]) - 5, this.z0 = Math.floor(DD[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = DD[0], this.ear[1] = DD[1] + mD, this.ear[2] = DD[2], this.feetY = DD[1], this.band = 0, this.lights.Zj(t … [truncated]
+         const rI = null !== (JI = II.dragHeading) && void 0 !== JI ? JI : 0,
+           mI = null !== (iI = II.dragPitch) && void 0 !== iI ? iI : 0;
+         if (this.framePitch = 0, !Number.isFinite(rI) || !Number.isFinite(mI) || 0 === rI && 0 === mI) return;
+         this.yaw = (0, pI.y)(0, this.yaw + rI);
+         const EI = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + mI));
+         this.framePitch = EI - this.pitch, this.pitch = EI
+       }
+       get turned() {
+         return 0 !== this.yaw || 0 !== this.pitch
+       }
+       WU(II) {
+         this.yaw = II.yaw, this.pitch = II.pitch
+       }
+       orbit(II, JI) {
+         if (!this.turned) return;
+         const iI = II[0] - JI[0],
+ ... (21 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L710-L742` → after: `L389-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L389-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L389-L448) · [Before (L710-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L710-L742)

```diff
-       sweepBand(DD) {
-         const {
-           ids: JD,
-           heights: FD,
-           next: kD,
-           nearNext: sD,
-           ear: UD,
-           x0: dD,
-           y0: uD
-         } = this, pD = this.z0 + this.band * oD, zD = Math.min(pD + oD, this.z0 + HD), jD = (zD - pD) * HD;
-         DD.readColumnTops(dD, pD, dD + HD, zD, uD, uD + 9, this.lava, JD, FD);
-         const tD = DD.drawsLoweredFluidTops();
-         for (let GD = 0; GD < jD; GD++) {
-           var eD;
-           const zD = JD[GD];
-           if (0 === zD) continue;
- ... (17 more removed lines; see GitHub link above)
+     }
+   },
+   42772: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => EI,
+       f: () => rI,
+       g: () => mI,
+       h: () => pI,
+       l: () => uI,
+       n: () => xI,
+       o: () => wI
+     });
+     const pI = [0, 0, 1, 1],
+       rI = [.42, 0, 1, 1],
+       mI = [0, 0, .58, 1],
+       EI = [.42, 0, .58, 1];
+ ... (44 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L753-L760` → after: `L451-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L451-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L451-L465) · [Before (L753-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L753-L760)

```diff
-       pickCell(DD, JD, FD, kD) {
-         const sD = Math.floor(Math.random() * FD),
-           UD = JD.xs[sD],
-           xD = JD.ys[sD],
-           dD = JD.zs[sD];
-         if (DD.getBlockId(UD, xD, dD) !== JD.blockIds[sD] || 0 !== DD.getBlockId(UD, xD + 1, dD)) return !1;
-         const uD = this.centre;
-         return uD[0] = UD + .5 + kD * (2 * Math.random() - 1), uD[1] = JD.surfaceYs[sD], uD[2] = dD + .5 + kD * (2 * Math.random() - 1), !0
+       return wI(rI, EI, uI)
+     }
+ 
+     function xI(II) {
+       switch (II) {
+         case "linear":
+           return pI;
+         case "easeIn":
+           return rI;
+         case "easeOut":
+           return mI;
+         case "easeInOut":
+           return EI;
+         default:
+           return II
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L764-L765` → after: `L497-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L497-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L497-L507) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L764-L765)

```diff
-     function uJ(DD, JD, FD, kD, sD) {
-       return Math.min(DD + Math.min(JD / FD, kD) * sD, 2)
+     function xI(II) {
+       uI = II
+     }
+ 
+     function kI() {
+       const II = uI;
+       return uI = null, II
+     }
+ 
+     function eI(II) {
+       return "refetchCode" === II || II === pI.f || II === pI.c || "devDownloadJson" === II || II.startsWith("Plugin")
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L769-L784` → after: `L511-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L511-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L511-L605) · [Before (L769-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L769-L784)

```diff
-       let FD;
-       const UD = new dJ(DD, new KD(DD, JD));
-       return {
-         onCreate(DD) {
-           FD = DD,
-             function() {
-               return "undefined" !== typeof window && (DD = (0, sD.isMobile)(), JD = (0, kD.c)(), DD && null !== JD && zJ.has(JD));
-               var DD, JD
-             }() && UD.drawNoParticles()
-         },
-         onAfterRender(DD) {
-           UD.onAfterRender(FD, DD)
-         },
-         onClose() {
-           UD.dispose(FD)
-         }
+       if ("refetchCode" !== II)
+         if (II !== pI.f)
+           if (II !== pI.c)
+             if ("Plugin|WorldBuilder|WorldLinked" !== II)
+               if ("Plugin|MobAiPlugin|ShowPetUi" !== II)
+                 if (II !== gI.g)
+                   if (II !== rI)
+                     if (II !== EI.j) Promise.all([iI.e(156), iI.e(152), iI.e(147)]).then((() => iI(56505))).then((iI => {
+                       let {
+                         runClientGameMessage: pI
+                       } = iI;
+                       pI(II, JI)
+                     })).catch((JI => {
+                       console.error(`Game message ${II} failed`, JI)
+                     }));
+                     else {
+ ... (79 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L787` → after: `L608-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L608-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L608-L620) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L787)

```diff
-     const zJ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
+ 
+     function wI(II) {
+       const JI = rI.e[255 & II];
+       if (void 0 === JI) return;
+       const iI = II >>> 8 & 255,
+         mI = {
+           action: JI,
+           down: 0 !== (iI & pI.d.Down),
+           flags: iI,
+           press: II >>> 16
+         };
+       for (const pI of EI) pI(mI)
+     }
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L789` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L622) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L789)

```diff
-   66278: (DD, JD, FD) => {
+   42437: (II, JI, iI) => {
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L791-L792` → after: `L624-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L624-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L624-L628) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L791-L792)

```diff
-       c: () => kD,
-       g: () => UD
+       d: () => eI,
+       h: () => kI,
+       k: () => DI,
+       o: () => hI,
+       s: () => xI
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L794-L800` → after: `L630-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L630-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L630-L668) · [Before (L794-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L794-L800)

```diff
-     const kD = 1 / .6,
-       sD = {
-         kind: "smokePuff"
-       };
-     class UD {
-       constructor(DD, JD, FD) {
-         this.style = DD, this.capacity = JD, this.half = FD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+     var pI = iI(12),
+       rI = iI(4343),
+       mI = iI(4349),
+       EI = iI(4357),
+       gI = iI(4523),
+       wI = iI(19);
+     let MI = !1;
+     const uI = [0, 0];
+ 
+     function xI(II, JI) {
+       if (MI = 0 !== II || 0 !== JI, (0, EI.b)() && MI) return !1;
+       const iI = (0, mI.w)(rI.f.Joystick, 0, II, JI, 0);
+       return iI && (uI[0] = II, uI[1] = JI), iI
+     }
+ 
+     function kI() {
+ ... (23 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L802-L809` → after: `L670-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L670-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L670-L679) · [Before (L802-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L802-L809)

```diff
-       emit(DD, JD, FD) {
-         var kD;
-         let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (FD === this.lastFrame) return !1;
-         if (this.lastFrame = FD, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const UD = null !== (kD = this.particles) && void 0 !== kD ? kD : this.make(DD, JD, FD);
-         return UD && (UD.moveTo(JD, this.half), UD.emit(sD)), !0
+     }
+ 
+     function LI() {
+       return document.documentElement.classList.contains(gI.m)
+     }
+ 
+     function XI(II) {
+       return !(II instanceof HTMLElement) || II.offsetWidth <= 0 || II.offsetHeight <= 0 ? null : {
+         width: II.offsetWidth,
+         height: II.offsetHeight
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L811-L852` → after: `L681-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L681-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L681-L692) · [Before (L811-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L811-L852)

```diff
-       make(DD, JD, FD) {
-         if (FD - this.failedFrame < this.retryFrames && FD >= this.failedFrame) return null;
-         const UD = DD.createParticles(function(DD, JD) {
-           var FD;
-           const [
-             [UD, xD, dD],
-             [uD, pD, zD]
-           ] = DD.colours, [jD, tD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, eD = {
-             minColor: [UD, xD, dD, jD],
-             maxColor: [uD, pD, zD, tD]
-           }, yD = [{
-             timeFraction: 0,
-             ...eD
-           }];
-           return DD.hold && yD.push({
-             timeFraction: DD.hold,
- ... (26 more removed lines; see GitHub link above)
+     }
+ 
+     function HI(II, JI) {
+       const iI = II => Math.min(65535, Math.round(4 * II));
+       return (iI(II) | iI(JI) << 16) >>> 0
+     }
+ 
+     function qI(II) {
+       return {
+         x: II.left + II.width / 2,
+         y: II.top + II.height / 2,
+         radius: Math.min(II.width, II.height) / 2
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L854-L855` → after: `L694-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L694-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L694-L733) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L854-L855)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+     }
+     const hI = new class {
+       constructor(II) {
+         this.write = II, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         JI ? this.elements.set(II, {
+           element: JI,
+           hidden: iI
+         }) : this.elements.delete(II), this.measureOne(II)
+       }
+       measure() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L857-L859` → after: `L735-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L735-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L735-L754) · [Before (L857-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L857-L859)

```diff
-       dispose() {
-         var DD;
-         null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
+       measureOne(II) {
+         const JI = this.shown(II);
+         if (!JI) return void this.write(rI.f.TouchZone, II, 0, 0, 0);
+         const {
+           rect: iI,
+           element: pI
+         } = JI, mI = qI(iI);
+         this.write(rI.f.TouchZone, II, mI.x - this.canvasLeft, mI.y - this.canvasTop, HI(iI.width, iI.height));
+         const EI = XI(PI(pI));
+         this.write(rI.f.TouchZone, 256 | II, 0, 0, EI ? HI(EI.width, EI.height) : 0)
+       }
+       shown(II) {
+         const JI = this.elements.get(II),
+           iI = pI.d.get("worldPanelHud");
+         if (!JI || JI.hidden || "none" === iI) return null;
+         const rI = JI.element.getBoundingClientRect();
+ ... (4 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L861` → after: `L756-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L756-L759) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L861)

```diff
-     }
+     }(mI.w);
+     (0, wI.r)(gI.g, (() => {
+       hI.measure()
+     }))
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L863` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L761) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L863)

```diff
-   7608: (DD, JD, FD) => {
+   42620: (II, JI, iI) => {
```

#### 56. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L866-L869` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L764-L765) · [Before (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L866-L869)

```diff
-       f: () => kD,
-       j: () => UD,
-       n: () => uD,
-       p: () => xD
+       g: () => pI,
+       k: () => gI
```

#### 57. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L871-L1010` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L767-L769) · [Before (L871-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L871-L1010)

```diff
-     const kD = ["sine", "triangle", "square", "sawtooth"],
-       sD = 55,
-       UD = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     const pI = "Plugin|Achievements",
+       rI = 8,
+       mI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
```

#### 58. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1013` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L772) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L1013)

```diff
-       return "string" !== typeof DD ? DD : Object.hasOwn(UD, DD) ? UD[DD] : null
+       return "object" === typeof II && null !== II && !Array.isArray(II)
```

#### 59. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1016-L1017` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L775-L776) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L1016-L1017)

```diff
-     function dD(DD, JD, FD) {
-       return Math.min(FD, Math.max(JD, DD))
+     function gI(II) {
+       return EI(II) && mI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
```

#### 60. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1021-L1025` → after: `L792-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L792-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L792-L810) · [Before (L1021-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L1021-L1025)

```diff
-       const JD = dD(DD.durationMs, 10, 500),
-         FD = dD(DD.attackMs, 0, JD),
-         {
-           intonation: sD
-         } = DD;
+       if ("object" !== typeof II || null === II) return null;
+       const {
+         benefit: JI,
+         titleKey: iI,
+         textKey: pI,
+         params: EI,
+         lapsed: wI,
+         textKeyNoPurchase: MI,
+         details: uI,
+         noteKey: xI,
+         onlyWhereSold: kI,
+         limitLine: eI
+       } = II;
+       if (PI = JI, !rI.includes(PI) || "string" !== typeof iI || "string" !== typeof pI || "boolean" !== typeof wI) return null;
+       var PI;
+       const DI = {};
+ ... (3 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1027-L1041` → after: `L812-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L812-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/128.js#L812-L831) · [Before (L1027-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/128.js#L1027-L1041)

```diff
-         waveform: kD.includes(DD.waveform) ? DD.waveform : "sine",
-         pitchHz: dD(DD.pitchHz, 20, 4e3),
-         glideSemitones: dD(DD.glideSemitones, -24, 24),
-         durationMs: JD,
-         attackMs: FD,
-         releaseMs: dD(DD.releaseMs, 0, JD - FD),
-         lowpassHz: null === DD.lowpassHz ? null : dD(DD.lowpassHz, 20, 2e4),
-         volume: dD(DD.volume, 0, 2),
-         intonation: {
-           variationSemitones: dD(sD.variationSemitones, 0, 6),
-           declineSemitones: dD(sD.declineSemitones, 0, 12),
-           questionRiseSemitones: dD(sD.questionRiseSemitones, 0, 12),
-           exclaimLiftSemitones: dD(sD.exclaimLiftSemitones, 0, 12)
-         },
-         syllableMs: dD(DD.syllableMs, 25, 200)
+         benefit: JI,
+         titleKey: iI,
+         textKey: pI,
+         params: DI,
+         lapsed: wI,
+         ..."string" === typeof MI ? {
+           textKeyNoPurchase: MI
+         } : {},
+         ...LI.length > 0 ? {
+           details: LI
+         } : {},
+         ..."string" === typeof xI ? {
+           noteKey: xI
+         } : {},
+         ...!0 === kI ? {
+           onlyWhereSold: kI
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L24` → after: `L4-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/129.js#L4-L102) · [Before (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/129.js#L4-L24)

```diff
-   7616: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       Howl: () => sD.Howl,
-       Howler: () => sD.Howler,
-       howlerOutput: () => uD,
-       howlerResumed: () => qD,
-       musicOutput: () => SD,
-       readyAudioContext: () => cD,
-       resumeHowler: () => nD,
-       whenAudioOutput: () => rD
-     });
-     var kD, sD = FD(7620),
-       UD = FD(6184),
-       xD = FD(6942);
-     const dD = sD.Howler,
-       uD = dD;
- ... (5 more removed lines; see GitHub link above)
+   44341: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI,
+       f: () => EI
+     });
+     var pI = iI(19);
+     let rI = !1;
+ 
+     function mI() {
+       return rI
+     }
+ 
+     function EI(II) {
+       rI !== II && (rI = II, pI.p.Mx("replayViewer|videoExportChanged"))
+     }
+   },
+ ... (83 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L26-L40` → after: `L104-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L104-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/129.js#L104-L267) · [Before (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/129.js#L26-L40)

```diff
-       "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
-       try {
-         kD = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const sD = kD.createGain();
-       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
-     }
-     dD._mobileUnloaded = !0;
-     const zD = dD.volume.bind(sD.Howler);
-     dD.volume = function() {
-       return pD(), zD(...arguments)
+       return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
+           const rI = (0, pI.Xb)(II),
+             mI = (0, pI.Xb)(JI),
+             EI = (0, pI.Rb)(II),
+             gI = (0, pI.Rb)(JI);
+           return !(rI !== mI || !iI) || rI === mI && EI === gI
+         }(uI, II, xI) ? iI : (0, rI.e)(), (0, mI.m)(JI, gI, kI), JI.setItem(wI, II),
+         function() {
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).removeItem(MI)
+         }(JI), kI
+     }
+   },
+   44398: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => kI,
+       e: () => gI,
+ ... (148 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L42-L179` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/129.js#L269-L276) · [Before (L42-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/129.js#L42-L179)

```diff
-     const jD = dD.mute.bind(sD.Howler);
-     dD.mute = DD => (pD(), jD(DD));
-     const tD = sD.Howl.prototype,
-       eD = tD.init;
-     tD.init = function(DD) {
-       return pD(), eD.call(this, DD)
-     };
-     let yD = [];
-     const hD = dD._setup;
- 
-     function rD(DD) {
-       dD.ctx && dD.masterGain ? DD() : yD.push(DD)
-     }
- 
-     function GD() {
-       for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
- ... (122 more removed lines; see GitHub link above)
+ 
+     function rI(II) {
+       pI = II
+     }
+ 
+     function mI() {
+       return pI
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [129, 130, 246];
+ export const ids = [130, 298, 316];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L4-L13)

```diff
-   7616: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       Howl: () => sD.Howl,
-       Howler: () => sD.Howler,
-       howlerOutput: () => uD,
-       howlerResumed: () => qD,
-       musicOutput: () => SD,
-       readyAudioContext: () => cD,
-       resumeHowler: () => nD,
-       whenAudioOutput: () => rD
+   41769: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       i: () => EI
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L15-L19` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L9-L11) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L15-L19)

```diff
-     var kD, sD = FD(7620),
-       UD = FD(6184),
-       xD = FD(6942);
-     const dD = sD.Howler,
-       uD = dD;
+     var pI = iI(6337);
+     let rI = null,
+       mI = null;
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L23-L32` → after: `L36-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L36-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L36-L120) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L23-L32)

```diff
-       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
-       const FD = navigator.audioSession;
-       let kD;
-       "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
-       try {
-         kD = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+       return null !== (JI = null === (iI = rI) || void 0 === iI ? void 0 : iI.has(II)) && void 0 !== JI && JI
+     }
+   },
+   41669: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => KI,
+       f: () => FI,
+       g: () => NI,
+       h: () => AI
+     });
+     var pI = iI(41673),
+       rI = iI(10254),
+       mI = iI(10335),
+       EI = iI(41677),
+       gI = iI(41681),
+       wI = iI(41690),
+ ... (69 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L37-L50` → after: `L123-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L123-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L123-L134) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L37-L50)

```diff
-     dD._mobileUnloaded = !0;
-     const zD = dD.volume.bind(sD.Howler);
-     dD.volume = function() {
-       return pD(), zD(...arguments)
-     };
-     const jD = dD.mute.bind(sD.Howler);
-     dD.mute = DD => (pD(), jD(DD));
-     const tD = sD.Howl.prototype,
-       eD = tD.init;
-     tD.init = function(DD) {
-       return pD(), eD.call(this, DD)
-     };
-     let yD = [];
-     const hD = dD._setup;
+   },
+   41658: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI,
+       h: () => wI,
+       l: () => xI,
+       p: () => uI,
+       t: () => kI
+     });
+     var pI = iI(11396);
+     var rI = iI(41661),
+       mI = iI(1923);
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L53` → after: `L137-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/130.js#L137-L142) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/130.js#L53)

```diff
-       dD.ctx && dD.masterGain ? DD() : yD.push(DD)
+       const [JI, iI, , , pI] = II.icon;
+       return {
+         width: JI,
+         height: iI,
+         path: "string" === typeof pI ? pI : pI.join(" ")
+       }
```
