# Changed — Bundle Modifications Report (Part 005 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `5 / 83` (**312** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L9-L871` → after: `L8-L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L8-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/109.js#L8-L4548) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/109.js#L9-L871)

```diff
-     var tV = PV(1549),
-       pV = PV(32);
-     var fV = PV(411);
-     var IV = PV(674);
-     var SV = PV(3698),
-       gV = PV(6217),
-       jV = PV(6242),
-       ZV = PV(6255);
-     class cV {
-       constructor(VV, XV, PV, tV, pV, fV) {
-         this.id = VV, this.type = XV, this.parameters = PV, this.tearDownNotification = tV, this.onDonePromise = pV, this.resolveRequest = fV
-       }
-     }
-     const bV = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class kV {
-       constructor(VV, XV, PV, tV, pV, fV) {
- ... (847 more removed lines; see GitHub link above)
+     const qU = String.raw`export interface GameApi {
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
+ ... (4525 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [110, 270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L4-L26124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4-L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L26124) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L4)

```diff
-   44049: (VV, XV, PV) => {
+   39471: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => EU,
+       g: () => uU
+     });
+     var qU = yU(68),
+       RU = yU(2335),
+       DU = yU(39478),
+       VU = yU.n(DU),
+       kU = yU(5910),
+       MU = yU(2306),
+       ZU = yU(1793),
+       nU = yU(99),
+       TU = yU(123),
+       hU = yU(411),
+       PU = yU(1350),
+ ... (26105 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L9` → after: `L26385-L26662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26385-L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26385-L26662) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L9)

```diff
-     let tV = Number.NEGATIVE_INFINITY;
+     var qU = yU(734),
+       RU = yU(1479),
+       DU = yU(183),
+       VU = yU(7970),
+       kU = yU(1502),
+       MU = yU(1477),
+       ZU = yU(39398),
+       nU = yU(28),
+       TU = yU(1460),
+       hU = yU(2181),
+       PU = yU(2215),
+       pU = yU(4685),
+       mU = yU(1653),
+       CU = yU(1667),
+       wU = yU(1860),
+       KU = yU(1449),
+ ... (262 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L12` → after: `L26665-L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26665-L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26665-L26955) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L12)

```diff
-       tV = performance.now()
+       return kU.d.errorWithCode("Left the game while it loaded", DU.h.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         MD: !0
+       })
+     }
+ 
+     function LU(UU, oU, yU, RU, DU) {
+       const VU = IU(UU);
+       !(0, qU.P)(VU) && (0, rU.e)() && wU.b.getLobbyKnownPlayers(yU, oU, VU).then((UU => {
+         !0 !== (null === RU || void 0 === RU ? void 0 : RU.aborted) && (0, rU.i)(UU.knownPlayers, DU)
+       })).catch((UU => {
+         console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === RU || void 0 === RU ? void 0 : RU.aborted) && (0, rU.i)([], DU)
+       }))
+     }
+ 
+     function IU(UU) {
+ ... (275 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16` → after: `L26959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26959) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L16)

```diff
-       return XV - tV <= VV
+       return null !== qU(UU, oU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L19` → after: `L26966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26966) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L19)

```diff
-   6217: (VV, XV, PV) => {
+   39804: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27-L28` → after: `L26972-L26973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26972-L26973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26972-L26973) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L27-L28)

```diff
-       d: () => YV,
-       f: () => dV,
+       e: () => YU,
+       g: () => kU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L31` → after: `L26976-L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26976-L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26976-L26978) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L31)

```diff
-       p: () => CV,
+       m: () => sU,
+       n: () => HU,
+       r: () => AU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L35` → after: `L26981-L27134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR26981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L26981-L27134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L26981-L27134) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L35)

```diff
-       y: () => KV
+       z: () => zU
+     });
+     var qU = yU(38);
+     const RU = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       DU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       VU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       kU = DU.filter((UU => "docsButton" !== UU)),
+       MU = VU.filter((UU => "aiHelperButton" !== UU)),
+       ZU = "codeEditorTutorials",
+       nU = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+ ... (138 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L37` → after: `L27136-L27145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27136-L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27136-L27145) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L37)

```diff
-     var tV = PV(6225);
+     var qU = yU(21),
+       RU = yU(3725),
+       DU = yU(3730),
+       VU = yU(3737),
+       kU = yU(3884),
+       MU = yU(28);
+ 
+     function ZU(UU, oU) {
+       return (!(0, VU.b)() || 0 === UU && 0 === oU) && (0, DU.s)(RU.h.Joystick, 0, UU, oU, 0)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L39-L41` → after: `L27147-L27153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27147-L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27147-L27153) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L39-L41)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L46-L50` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27157) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L46-L50)

```diff
-       fV = null !== VV && void 0 !== VV ? VV : pV
-     }
- 
-     function SV() {
-       return fV
+       return UU.classList.contains("TouchKeyHit") && PU() ? null : UU.firstElementChild
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L63-L64` → after: `L27161-L27166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27161-L27166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27161-L27166) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L63-L64)

```diff
-       return gV.add(VV), () => {
-         gV.delete(VV)
+       return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
+         whole: !PU(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: pU(TU(UU))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L68-L73` → after: `L27170-L27171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27170-L27171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27170-L27171) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L68-L73)

```diff
-     function eV(VV, XV) {
-       for (const tV of gV) try {
-         tV(VV)
-       } catch (PV) {
-         XV(PV)
-       }
+     function PU() {
+       return document.documentElement.classList.contains(kU.l)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L77-L78` → after: `L27175-L27177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27175-L27177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27175-L27177) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L77-L78)

```diff
-       return jV.add(VV), () => {
-         jV.delete(VV)
+       return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
+         width: UU.offsetWidth,
+         height: UU.offsetHeight
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L83-L89` → after: `L27182-L27183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27182-L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27182-L27183) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L83-L89)

```diff
-       const PV = ZV < 0 ? 0 : VV - ZV;
-       ZV = VV;
-       for (const pV of jV) try {
-         pV(PV)
-       } catch (tV) {
-         XV(tV)
-       }
+       const yU = UU => Math.min(65535, Math.round(4 * UU));
+       return (yU(UU) | yU(oU) << 16) >>> 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L93-L94` → after: `L27187-L27190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27187-L27190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27187-L27190) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L93-L94)

```diff
-       return cV.add(VV), () => {
-         cV.delete(VV)
+       return {
+         x: UU.left + UU.width / 2,
+         y: UU.top + UU.height / 2,
+         radius: Math.min(UU.width, UU.height) / 2
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L97-L100` → after: `L27193-L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27193-L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27193-L27252) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L97-L100)

```diff
- 
-     function CV(VV) {
-       return bV.add(VV), () => {
-         bV.delete(VV)
+     const wU = new class {
+       constructor(UU) {
+         this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         oU ? this.elements.set(UU, {
+           element: oU,
+           hidden: yU
+         }) : this.elements.delete(UU), this.measureOne(UU)
+       }
+       measure() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+ ... (44 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L103` → after: `L27263-L27273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27263-L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27263-L27273) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L103)

```diff
-     let lV = 0;
+     yU.d(oU, {
+       d: () => RU,
+       e: () => MU,
+       g: () => nU,
+       j: () => kU,
+       l: () => VU,
+       o: () => ZU,
+       p: () => qU,
+       s: () => DU
+     });
+     const RU = "https://discord.gg/playbloxd";
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L105-L106` → after: `L27275-L27300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27275-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27275-L27300) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L105-L106)

```diff
-     function EV(VV) {
-       lV += VV
+     function DU(UU, oU) {
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${oU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L109-L111` → after: `L27303-L27307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27303-L27307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27303-L27307) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L109-L111)

```diff
-     function OV() {
-       const VV = lV;
-       return lV = 0, VV
+     function VU(UU, oU) {
+       return {
+         ...DU(UU, oU),
+         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L115-L116` → after: `L27311-L27318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27311-L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27311-L27318) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L115-L116)

```diff
-       return TV.add(VV), () => {
-         TV.delete(VV)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L120-L122` → after: `L27322-L27332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27322-L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27322-L27332) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L120-L122)

```diff
-     function KV(VV) {
-       return wV.add(VV), () => {
-         wV.delete(VV)
+     function MU(UU, oU) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: oU,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L127` → after: `L27337-L27345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27337-L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27337-L27345) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L127)

```diff
-       kV = 0, LV = 0, ZV = -1
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L131-L134` → after: `L27364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27364) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L131-L134)

```diff
-       if ("paced" === VV) return LV += XV, null;
-       if ("drawn" !== VV && "skipped" !== VV) return null;
-       const PV = XV + LV;
-       return LV = 0, PV
+       return null === UU || null === oU ? UU === oU : UU[0] === oU[0] && UU[1] === oU[1] && UU[2] === oU[2]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L137-L167` → after: `L27367-L27368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27367-L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27367-L27368) · [Before (L137-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L137-L167)

```diff
-     function dV(VV, XV, PV, pV) {
-       const fV = (0, tV.h)(XV),
-         IV = VV > 0 ? performance.now() : 0;
-       for (let tV = 0; tV < VV; tV++)
-         for (const VV of TV) try {
-           VV()
-         } catch (SV) {
-           pV(SV)
-         }
-       if (VV > 0 && EV(performance.now() - IV), null !== PV) {
-         for (const VV of cV) try {
-           VV(PV)
-         } catch (SV) {
-           pV(SV)
-         }
-         kV += PV
- ... (15 more removed lines; see GitHub link above)
+     function RU(UU) {
+       return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L172-L183` → after: `L27371-L27373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27371-L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27371-L27373) · [Before (L172-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L172-L183)

```diff
-       b: () => tV
-     });
-     const tV = {
-       stop: () => tV,
-       fade: () => tV,
-       rate: () => tV,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => tV,
-       setPannerAttr: () => tV,
-       setPosition: () => tV
-     }
+       c: () => RU,
+       e: () => qU
+     })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L185` → after: `L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27375) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L185)

```diff
-   6242: (VV, XV, PV) => {
+   7970: (UU, oU, yU) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L187` → after: `L27377-L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27377-L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27377-L27378) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L187)

```diff
-       e: () => gV,
+       c: () => MU,
+       g: () => RU,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L189` → after: `L27380-L27381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27380-L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27380-L27381) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L189)

```diff
-       j: () => SV
+       i: () => VU,
+       m: () => kU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L191-L192` → after: `L27383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27383) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L191-L192)

```diff
-     var tV = PV(3698),
-       pV = PV(6251);
+     const qU = "cf-";
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L195-L199` → after: `L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27386) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L195-L199)

```diff
-       let {
-         action: XV,
-         flags: PV
-       } = VV;
-       return "mid-fire" === XV && 0 !== (PV & tV.c.AltLeftClick)
+       return `${qU}${UU}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L204-L206` → after: `L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27390) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L204-L206)

```diff
-       return IV.add(VV), () => {
-         IV.delete(VV)
-       }
+       return UU.slice(qU.length)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L210-L219` → after: `L27394-L27398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27394-L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27394-L27398) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L210-L219)

```diff
-       const XV = pV.d[255 & VV];
-       if (void 0 === XV) return;
-       const PV = VV >>> 8 & 255,
-         fV = {
-           action: XV,
-           down: 0 !== (PV & tV.c.Down),
-           flags: PV,
-           press: VV >>> 16
-         };
-       for (const tV of IV) tV(fV)
+       return UU.startsWith(RU("game-server-"))
+     }
+ 
+     function kU(UU) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L222-L502` → after: `L27402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27402) · [Before (L222-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L222-L502)

```diff
-   6251: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => pV,
-       e: () => fV,
-       f: () => IV,
-       h: () => tV,
-       l: () => SV
-     });
-     const tV = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
-         F5: 7,
- ... (265 more removed lines; see GitHub link above)
+   39398: (UU, oU, yU) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L504-L506` → after: `L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27404) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L504-L506)

```diff
-       b: () => ZV,
-       c: () => jV,
-       g: () => gV
+       c: () => RU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L508-L512` → after: `L27406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27406) · [Before (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L508-L512)

```diff
-     var tV = PV(6234),
-       pV = PV(3698),
-       fV = PV(6255);
-     let IV = !1,
-       SV = !1;
+     var qU = yU(996);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L515-L538` → after: `L27409-L27410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27409-L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27409-L27410) · [Before (L515-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L515-L538)

```diff
-       IV = !0;
-       try {
-         VV()
-       } finally {
-         IV = !1
-       }
-     }
- 
-     function jV(VV, XV) {
-       if (IV) return !1;
-       switch (VV) {
-         case tV.O.MouseDown:
-         case tV.O.MouseUp:
-         case tV.O.TouchStart:
-         case tV.O.TouchEnd:
-         case tV.O.TouchCancel:
- ... (8 more removed lines; see GitHub link above)
+       var oU, yU;
+       return null !== (oU = null === (yU = (0, qU.j)(UU)) || void 0 === yU ? void 0 : yU.defaultListedVariation) && void 0 !== oU ? oU : UU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L542-L544` → after: `L27503-L27515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27503-L27515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27503-L27515) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L542-L544)

```diff
-       SV || (SV = !0, queueMicrotask((() => {
-         SV = !1, VV()
-       })))
+       const oU = [],
+         yU = new Set,
+         qU = UU => {
+           if (yU.has(UU)) return;
+           const RU = kU[UU];
+           if (RU) {
+             yU.add(UU);
+             for (const UU of RU.dependencies) qU(UU);
+             oU.push(UU)
+           }
+         };
+       for (const RU of UU) qU(RU);
+       return oU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L547` → after: `L27518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27518) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L547)

```diff
-   6255: (VV, XV, PV) => {
+   39730: (UU, oU, yU) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L551` → after: `L27523-L27528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27523-L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27523-L27528) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L551)

```diff
-       i: () => jV
+       l: () => DU,
+       n: () => ZU,
+       r: () => nU,
+       t: () => pU,
+       w: () => PU,
+       z: () => hU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L553-L555` → after: `L27530-L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27530-L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27530-L27531) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L553-L555)

```diff
-     var tV = PV(3698),
-       pV = PV(3707);
-     const fV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var qU = yU(1493);
+     const RU = ["quickjs", "ses"];
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L558` → after: `L27534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27534) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L558)

```diff
-       return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !fV.has(VV.type))
+       return RU.includes(UU)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L562-L582` → after: `L27538-L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27538-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27538-L27553) · [Before (L562-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L562-L582)

```diff
-       let XV = null;
-       const PV = PV => {
-           const pV = IV(PV);
-           pV !== XV && (XV = pV, VV(tV.g.UiCapture, tV.u.Keyboard, 0, 0, pV ? tV.u.Keyboard : 0))
-         },
-         pV = VV => {
-           PV(VV.target)
-         },
-         fV = VV => {
-           PV(VV.relatedTarget)
-         },
-         SV = () => {
-           PV(document.activeElement)
-         },
-         gV = {
-           capture: !0,
- ... (5 more removed lines; see GitHub link above)
+       return UU === qU.i || UU === qU.m
+     }
+ 
+     function kU(UU, oU) {
+       return UU === qU.i && oU === qU.m || UU === qU.m && oU === qU.i
+     }
+ 
+     function MU(UU) {
+       const oU = qU.m in UU,
+         yU = qU.i in UU;
+       return oU && yU ? null : oU ? qU.m : yU ? qU.i : null
+     }
+ 
+     function ZU(UU, oU, yU) {
+       const qU = `${oU}/`;
+       return UU.filter((UU => UU.startsWith(qU))).map((UU => [UU, `${yU}/${UU.slice(qU.length)}`]))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L591-L592` → after: `L27558-L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27558-L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27558-L27576) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L591-L592)

```diff
-       for (const pV of gV.values()) fV |= pV;
-       return (0, pV.E)(VV, fV & VV)
+       for (const [qU, RU] of Object.entries(UU)) qU !== oU && (yU += RU.length);
+       return yU
+     }
+     const TU = "@plugins/";
+ 
+     function hU(UU) {
+       return `${TU}${UU}`
+     }
+ 
+     function PU(UU, oU) {
+       return `/node_modules/@plugins/${UU}/${oU}`
+     }
+ 
+     function pU(UU) {
+       if (!UU.startsWith(TU)) return null;
+       const oU = UU.slice(TU.length);
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L595-L601` → after: `L27579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27579) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L595-L601)

```diff
-   44105: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => tV
-     });
-     const tV = 2e3
-   },
-   44111: (VV, XV, PV) => {
+   39735: (UU, oU, yU) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L605` → after: `L27582-L27585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27582-L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27582-L27585) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L605)

```diff
-       h: () => pV
+       f: () => RU,
+       i: () => VU,
+       j: () => MU,
+       m: () => DU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L607` → after: `L27587-L27590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27587-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27587-L27590) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L607)

```diff
-     let tV = null;
+     var qU = yU(3756);
+     const RU = 5,
+       DU = "[SCHEMATIC]",
+       VU = 1024e4;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L610` → after: `L27593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27593) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L610)

```diff
-       tV = VV
+       return UU.endsWith(".bloxdschem") && (0, qU.o)(UU.slice(0, -11) + ".ts") && UU.length <= 64
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L614-L625` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27597) · [Before (L614-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L614-L625)

```diff
-       tV === VV && (tV = null)
-     }
- 
-     function IV() {
-       var VV;
-       null === (VV = tV) || void 0 === VV || VV()
-     }
-   },
-   44028: (VV, XV, PV) => {
-     function tV(VV, XV) {
-       if (!Object.prototype.hasOwnProperty.call(VV, XV)) throw new TypeError("attempted to use private field on non-instance");
-       return VV
+       return Object.fromEntries(Object.keys(UU).map((UU => [UU, DU])))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L631` → after: `L27600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27600) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L631)

```diff
-   44036: (VV, XV, PV) => {
+   6342: (UU, oU, yU) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L633` → after: `L27602-L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27602-L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27602-L27606) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L633)

```diff
-       d: () => pV
+       c: () => RU,
+       g: () => qU,
+       h: () => DU,
+       i: () => MU,
+       l: () => VU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L635` → after: `L27608-L27755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27608-L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27608-L27755) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L635)

```diff
-     var tV = 0;
+     const qU = ["sine", "triangle", "square", "sawtooth"],
+       RU = 55,
+       DU = {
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
+ ... (132 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L638` → after: `L27758-L27779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR27758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L27758-L27779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/110.js#L27758-L27779) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/110.js#L638)

```diff
-       return "__private_" + tV++ + "_" + VV
+       const oU = kU(UU.durationMs, 10, 500),
+         yU = kU(UU.attackMs, 0, oU),
+         {
+           intonation: RU
+         } = UU;
+       return {
+         waveform: qU.includes(UU.waveform) ? UU.waveform : "sine",
+         pitchHz: kU(UU.pitchHz, 20, 4e3),
+         glideSemitones: kU(UU.glideSemitones, -24, 24),
+         durationMs: oU,
+         attackMs: yU,
+         releaseMs: kU(UU.releaseMs, 0, oU - yU),
+         lowpassHz: null === UU.lowpassHz ? null : kU(UU.lowpassHz, 20, 2e4),
+         volume: kU(UU.volume, 0, 2),
+         intonation: {
+           variationSemitones: kU(RU.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L6)

```diff
-   43853: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       startWasmPadGameplay: () => QV
+   6277: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => eU,
+       g: () => wU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L8-L51` → after: `L9-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L9-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L9-L98) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L8-L51)

```diff
-     PV(43859);
-     var tV = PV(43865),
-       pV = PV(43878),
-       fV = PV(2323),
-       IV = PV(43896),
-       SV = PV(6234),
-       gV = PV(6217),
-       jV = PV(43899),
-       ZV = PV(39051),
-       cV = PV(6251),
-       bV = PV(43963),
-       kV = PV(3707),
-       LV = PV(10599),
-       TV = PV(43868),
-       wV = PV(10585),
-       nV = PV(42053);
- ... (28 more removed lines; see GitHub link above)
+     var qU = yU(1644),
+       RU = yU(28);
+     var DU = yU(411);
+     var VU = yU(734);
+     var kU = yU(3725),
+       MU = yU(6282),
+       ZU = yU(6307),
+       nU = yU(6316);
+     class TU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         this.id = UU, this.type = oU, this.parameters = yU, this.tearDownNotification = qU, this.onDonePromise = RU, this.resolveRequest = DU
+       }
+     }
+     const hU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class PU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L53-L55` → after: `L100-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L100-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L100-L131) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L53-L55)

```diff
-       iV = () => {
-         const VV = (0, ZV.g)();
-         return null !== VV && void 0 !== VV && VV.isCoreRunning ? VV : null
+       timedClick: class {
+         constructor(UU, oU, yU) {
+           var qU;
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (qU = this.parameters.tq) && void … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(UU) {
+           this.isCompleted = !0, this.resolveRequest(UU)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L57-L78` → after: `L133-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L133-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L133-L193) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L57-L78)

```diff
-       zV = VV => IV.x.playerFlags(VV.api.apiView, 0),
-       uV = VV => null !== VV && IV.x.targetBlockId(VV.api.apiView, 0) !== IV.$c,
-       vV = () => {
-         const VV = (0, LV.c)(),
-           XV = new TV.d;
-         let PV = !1;
-         const tV = (VV, XV) => {
-             (0, kV.x)(SV.O.PadLook, IV.Dd.Rate, VV, XV, 0)
-           },
-           pV = () => {
-             PV = !1, XV.reset(), tV(0, 0)
-           };
-         return {
-           update: (pV, fV, gV) => {
-             PV || (VV.discardPending(), PV = !0);
-             const jV = (0, TV.o)(XV, pV, fV, gV, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(UU, oU, yU) {
+           var qU;
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const RU = UU;
+           this.parameters = {
+             ...RU,
+             Bq: DU.d.clamp(RU.Bq, .05, 1)
+           }, this.progress = null !== (qU = RU.Hq) && void 0 !== qU ? qU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(UU) {
+           this.isMouseDown = UU
+         }
+         handleTick(UU) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L81-L83` → after: `L196-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L196-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L196-L242) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L81-L83)

```diff
-       DV = () => {
-         const VV = iV();
-         return null !== VV && 0 !== (zV(VV) & IV.Hd.PadSneakToggled)
+       precisionBar: class {
+         constructor(UU, oU, yU) {
+           var qU, RU, VU, kU, MU;
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.startTime = void 0, this.speed = void 0, this.Wq = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const ZU = UU;
+           this.parameters = {
+             ...ZU,
+             speed: null !== (qU = ZU.speed) && void 0 !== qU ? qU : .5,
+             Wq: DU.d.clamp(ZU.Wq, .05, 1),
+             label: null !== (RU = ZU.label) && void 0 !== RU ? RU : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (VU = ZU.icon) && void 0 !== VU ? VU : null,
+             scale: null !== (kU = ZU.scale) && void 0 !== kU ? kU : 1,
+             rotation: null !== (MU = ZU.rotation) && void 0 !== MU ? MU : 0
+           }, this.speed = this.parameters.speed, this.Wq = this.parameters.Wq, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L85-L89` → after: `L244-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L244-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L244-L269) · [Before (L85-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L85-L89)

```diff
-       BV = () => {
-         const VV = (VV => {
-           const XV = VV => function() {
-             return (0, bV.b)(), VV(...arguments)
-           };
+       rhythmClick: class {
+         constructor(UU, oU, yU) {
+           this.resolveRequest = oU, this.tearDownNotification = yU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           const oU = this.getOuterCircleProgress();
+           if (oU <= this.parameters.UR && oU >= -this.parameters.UR) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.iq) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, VU.P)(this.parameters.oR) && this.misses > this.parameters.oR ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L91-L120` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L271-L280) · [Before (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L91-L120)

```diff
-             primaryFireDown: XV((VV => (rV(sV, IV.wd.Down | (VV ? IV.wd.Repeat : 0)), 0))),
-             primaryFireUp: XV((() => {
-               dV(sV)
-             })),
-             altFireDown: XV((() => (WV(YV), 0))),
-             altFireUp: XV((() => {
-               dV(YV)
-             })),
-             jumpDown: XV((() => {
-               aV(CV)
-             })),
-             specialActionDown: XV((VV => {
-               WV(KV[VV])
-             })),
-             specialActionUp: XV((VV => {
-               dV(KV[VV])
- ... (14 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               iq: this.parameters.iq,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L122-L199` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L282-L316) · [Before (L122-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L122-L199)

```diff
-         })(iV);
-         let XV = !1,
-           PV = null;
-         const tV = () => {
-           var VV;
-           null === (VV = PV) || void 0 === VV || VV(), PV = null
-         };
-         return {
-           bodies: () => VV,
-           look: vV(),
-           move: (VV, PV) => {
-             var pV;
-             tV();
-             const {
-               bits: fV,
-               flips: SV
- ... (62 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function KU() {
+       (0, nU.k)(kU.x.Qte, CU ? kU.x.Qte : 0), CU ? RU.m.MT("qteStateUpdated", CU.getState()) : RU.m.MT("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class FU {
+       constructor(UU, oU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L201-L204` → after: `L318-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L318-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L318-L333) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L201-L204)

```diff
-           },
-           pressTouchButton: VV => {
-             VV ? WV(FV) : dV(FV)
-           }
+           })),
+           kU = Promise.race([DU, VU]).then((() => {})),
+           MU = new TU(UU, oU, yU, RU, kU, qU);
+         return mU.set(UU, MU), pU.enqueue(MU), CU || this.processNextQTE(), FU.create(DU, VU, RU)
+       }
+       static async processNextQTE() {
+         if (CU || pU.JT()) return void(pU.JT() && CU && (CU = null, KU()));
+         const UU = await pU.dequeue();
+         if (!mU.has(UU.id)) return void await this.processNextQTE();
+         mU.delete(UU.id);
+         const oU = new PU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
+         CU = oU, KU();
+         try {
+           await oU.waitUntilDone()
+         } catch (yU) {
+           console.error("Error while waiting for QTE to resolve:", yU.stack)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L206-L212` → after: `L335-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L335-L347) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L206-L212)

```diff
-       },
-       QV = () => {
-         const VV = (0, pV.d)(BV()),
-           XV = (0, tV.c)(),
-           PV = null;
-         return () => {
-           VV(), XV(), null === PV || void 0 === PV || PV()
+         CU === oU && (CU.cleanup(), CU = null, KU()), await this.processNextQTE()
+       }
+       static cancelQTE(UU) {
+         if (CU && CU.id === UU) return CU.tearDown(), CU = null, KU(), void this.processNextQTE();
+         const oU = mU.get(UU);
+         oU && (mU.delete(UU), oU.tearDownNotification())
+       }
+       static getCurrentState() {
+         return CU ? CU.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L216` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L357) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L216)

```diff
-   6217: (VV, XV, PV) => {
+   6282: (UU, oU, yU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L220` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L361) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L220)

```diff
-       F: () => IV,
+       H: () => VU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L222-L223` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L363) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L222-L223)

```diff
-       K: () => OV,
-       b: () => EV,
+       J: () => OU,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L225-L229` → after: `L365-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L365-L371) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L225-L229)

```diff
-       f: () => dV,
-       j: () => WV,
-       l: () => nV,
-       p: () => CV,
-       t: () => sV,
+       e: () => eU,
+       i: () => AU,
+       m: () => QU,
+       o: () => wU,
+       q: () => sU,
+       s: () => FU,
+       u: () => lU,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L231-L232` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L373) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L231-L232)

```diff
-       x: () => FV,
-       y: () => KV
+       x: () => GU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L234` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L375) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L234)

```diff
-     var tV = PV(6225);
+     var qU = yU(6290);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L243` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L384) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L243)

```diff
-       fV = null !== VV && void 0 !== VV ? VV : pV
+       DU = null !== UU && void 0 !== UU ? UU : RU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L367` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L508) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L367)

```diff
-   6251: (VV, XV, PV) => {
+   6307: (UU, oU, yU) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L369` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L510) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L369)

```diff
-       d: () => pV,
+       c: () => MU,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L371` → after: `L512-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L512-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L512-L547) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L371)

```diff
-       f: () => IV,
+       g: () => kU
+     });
+     var qU = yU(3725),
+       RU = yU(6314);
+ 
+     function DU(UU) {
+       let {
+         action: oU,
+         flags: yU
+       } = UU;
+       return "mid-fire" === oU && 0 !== (yU & qU.b.AltLeftClick)
+     }
+     const VU = new Set;
+ 
+     function kU(UU) {
+       return VU.add(UU), () => {
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L373` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L549-L551) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L373)

```diff
-       l: () => SV
+       l: () => VU,
+       n: () => qU,
+       o: () => kU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L647` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L825) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L647)

```diff
-   43963: (VV, XV, PV) => {
+   6316: (UU, oU, yU) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L651-L672` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L828-L829) · [Before (L651-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L651-L672)

```diff
-       f: () => pV
-     });
-     let tV = null;
- 
-     function pV(VV) {
-       tV = VV
-     }
- 
-     function fV(VV) {
-       tV === VV && (tV = null)
-     }
- 
-     function IV() {
-       var VV;
-       null === (VV = tV) || void 0 === VV || VV()
-     }
- ... (6 more removed lines; see GitHub link above)
+       g: () => VU,
+       k: () => ZU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L674-L675` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L831-L832) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L674-L675)

```diff
-     var tV = PV(3698),
-       pV = PV(3707);
+     var qU = yU(3725),
+       RU = yU(3730);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L686` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L843) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L686)

```diff
-           pV !== XV && (XV = pV, VV(tV.g.UiCapture, tV.u.Keyboard, 0, 0, pV ? tV.u.Keyboard : 0))
+           RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L710` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L867) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L710)

```diff
-       gV.set(tV, (null !== (PV = gV.get(tV)) && void 0 !== PV ? PV : 0) & ~VV | XV & VV);
+       MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L713-L756` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/111.js#L870) · [Before (L713-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/111.js#L713-L756)

```diff
-       return (0, pV.E)(VV, fV & VV)
-     }
-   },
-   39830: (VV, XV, PV) => {
-     function tV(VV) {
-       return VV.includes("Leaf Bed")
-     }
- 
-     function pV(VV) {
-       return / Bed(?: Head)?(?:\||$)/.test(VV) && !tV(VV)
-     }
- 
-     function fV(VV) {
-       return VV.includes(" Strongbed")
-     }
- 
- ... (28 more removed lines; see GitHub link above)
+       return (0, RU.x)(UU, DU & UU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L6` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L20) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L6)

```diff
-   6234: (VV, XV, PV) => {
-     PV.d(XV, {
-       $b: () => NV,
+   44128: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       f: () => DU
+     });
+     let qU = Number.NEGATIVE_INFINITY;
+ 
+     function RU() {
+       qU = performance.now()
+     }
+ 
+     function DU(UU, oU) {
+       return oU - qU <= UU
+     }
+   },
+   6282: (UU, oU, yU) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L8-L13` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L22) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L8-L13)

```diff
-       Ab: () => JV,
-       B: () => EV,
-       C: () => lV,
-       D: () => IV,
-       Eb: () => hV,
-       Gb: () => vV,
+       E: () => KU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16-L30` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L26) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L16-L30)

```diff
-       Jb: () => QV,
-       Kb: () => DV,
-       L: () => fV,
-       O: () => UV,
-       Ob: () => nV,
-       Rb: () => WV,
-       S: () => mV,
-       U: () => bV,
-       Vb: () => rV,
-       W: () => kV,
-       Yb: () => BV,
-       _: () => cV,
-       bb: () => ZV,
-       bc: () => oV,
-       cb: () => gV,
+       d: () => aU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L40-L43` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L30) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L40-L43)

```diff
-       mb: () => TV,
-       nc: () => KV,
-       ob: () => dV,
-       oc: () => MV,
+       o: () => wU,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L45-L48` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L32) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L45-L48)

```diff
-       sb: () => iV,
-       sc: () => pV,
-       t: () => yV,
-       tb: () => zV,
+       s: () => FU,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L52-L57` → after: `L35-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L35-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L35-L428) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L52-L57)

```diff
-       wb: () => uV,
-       wc: () => HV,
-       zb: () => RV
-     });
-     const tV = 32,
-       pV = 33.333333333333336,
+       x: () => GU
+     });
+     var qU = yU(6290);
+     const RU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let DU = RU;
+ 
+     function VU(UU) {
+       DU = null !== UU && void 0 !== UU ? UU : RU
+     }
+ 
+     function kU() {
+       return DU
+ ... (378 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L59-L90` → after: `L430-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L430-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L430-L490) · [Before (L59-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L59-L90)

```diff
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
-         EventsLen: 13,
-         ScenePtr: 14,
-         SceneLen: 15,
- ... (16 more removed lines; see GitHub link above)
+         forward: [21, 46],
+         backward: [31, 49],
+         left: [30, 47],
+         right: [32, 48],
+         sprint: [50, 51],
+         jump: [59],
+         crouch: [52, 41, 60, 61, 62, 53],
+         "primary-fire": [1],
+         "alt-fire": [3, 22],
+         SpecialAction1: [23],
+         SpecialAction2: [33],
+         ReloadGun: [23],
+         DropItem: [20],
+         "mid-fire": [2, 4],
+         Zoom: [42],
+         SwapCameraZoom: [29, 7],
+ ... (45 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L93-L96` → after: `L493-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L493-L498) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L93-L96)

```diff
-         NotYet: 0,
-         Drawn: 1,
-         Backstop: 2,
-         HeldBackstop: 3
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L98-L643` → after: `L500-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L500-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L500-L503) · [Before (L98-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L98-L643)

```diff
-       SV = {
-         NotDrawn: 0,
-         Drawn: 1,
-         Paced: 2
-       },
-       gV = {
-         Refused: 0,
-         Drawn: 1,
-         Paced: 2,
-         NotDrawn: 3
-       },
-       jV = {
-         AheadMask: 15,
-         Defaulted: 128,
-         LagsShift: 8,
-         CountMask: 4095
- ... (530 more removed lines; see GitHub link above)
+       kU = [16]
+   },
+   44137: (UU, oU, yU) => {
+     yU.d(oU, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L645-L809` → after: `L505-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L505-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L505-L521) · [Before (L645-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L645-L809)

```diff
-       d: () => wV,
-       eb: () => cV,
-       ec: () => BV,
-       fc: () => dV,
-       fd: () => tV.Gb,
-       gb: () => sV,
-       ge: () => GV,
-       h: () => TV,
-       hc: () => rV,
-       hd: () => tV.Jb,
-       ib: () => tV.J,
-       kc: () => tV.fb,
-       kd: () => tV.Kb,
-       ke: () => MV,
-       l: () => cX,
-       lb: () => tV.L,
- ... (149 more removed lines; see GitHub link above)
+       e: () => ZU,
+       g: () => MU
+     });
+     var qU = yU(6298),
+       RU = yU(3725),
+       DU = yU(6316);
+     let VU = !1,
+       kU = !1;
+ 
+     function MU(UU) {
+       VU = !0;
+       try {
+         UU()
+       } finally {
+         VU = !1
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L812-L961` → after: `L524-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L524-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L524-L601) · [Before (L812-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L812-L961)

```diff
-       return (VV | XV << 8) >>> 0
-     }
- 
-     function uV(VV) {
-       return 255 & VV
-     }
- 
-     function vV(VV) {
-       return VV >>> 8
-     }
- 
-     function DV(VV) {
-       return VV + 3 & -4
-     }
-     const BV = 16777216,
-       QV = 20;
- ... (134 more removed lines; see GitHub link above)
+       if (VU) return !1;
+       switch (UU) {
+         case qU.R.MouseDown:
+         case qU.R.MouseUp:
+         case qU.R.TouchStart:
+         case qU.R.TouchEnd:
+         case qU.R.TouchCancel:
+         case qU.R.TouchButton:
+           return !0;
+         case qU.R.KeyDown:
+         case qU.R.KeyUp:
+           return 0 === (oU & RU.e.Repeat) && !(0, DU.g)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (62 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L967-L972` → after: `L607-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L607-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L607-L622) · [Before (L967-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L967-L972)

```diff
-     var tV = PV(6229);
- 
-     function pV(VV) {
-       return "none" !== VV
-     }
- 
+     let qU = null;
+ 
+     function RU(UU) {
+       qU = UU
+     }
+ 
+     function DU(UU) {
+       qU === UU && (qU = null)
+     }
+ 
+     function VU() {
+       var UU;
+       null === (UU = qU) || void 0 === UU || UU()
+     }
+   },
+   44110: (UU, oU, yU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L974-L986` → after: `L624-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L624-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/112.js#L624-L638) · [Before (L974-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/112.js#L974-L986)

```diff
-       if (!VV) return "none";
-       switch (XV) {
-         case tV.bb.Drawn:
-           return "drawn";
-         case tV.bb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
-     }
- 
-     function IV(VV) {
-       return "drawn" === VV
+       if (!Object.prototype.hasOwnProperty.call(UU, oU)) throw new TypeError("attempted to use private field on non-instance");
+       return UU
+     }
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   44112: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => RU
+     });
+     var qU = 0;
+ 
+     function RU(UU) {
+       return "__private_" + qU++ + "_" + UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L10)

```diff
-   39183: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => ZV,
-       f: () => SV,
-       g: () => jV,
-       k: () => gV,
-       n: () => sV
+   43910: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       startWasmPadGameplay: () => gU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L12-L34` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L8-L26) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L12-L34)

```diff
-     var tV = PV(676),
-       pV = PV(2082),
-       fV = PV(6234);
-     class IV {
-       constructor(VV, XV) {
-         this.width = VV, this.yc = XV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * XV)
-       }
-       push(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const PV = this.data,
-           tV = this.next * this.width;
-         for (let pV = 0; pV < this.width; pV++) PV[tV + pV] = VV[XV + pV];
-         this.next = (this.next + 1) % this.yc, this.size = Math.min(this.size + 1, this.yc)
-       }
-       rows() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (7 more removed lines; see GitHub link above)
+     yU(43916);
+     var qU = yU(43925),
+       RU = yU(43943),
+       DU = yU(2367),
+       VU = yU(43959),
+       kU = yU(6298),
+       MU = yU(6282),
+       ZU = yU(43964),
+       nU = yU(38958),
+       TU = yU(6314),
+       hU = yU(44031),
+       PU = yU(3730),
+       pU = yU(10598),
+       mU = yU(43931),
+       CU = yU(10579),
+       wU = yU(42080);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L49-L53` → after: `L29-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L29-L79) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L49-L53)

```diff
-       jV = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
+       FU = KU("primary-fire"),
+       eU = KU("alt-fire"),
+       lU = KU("mid-fire"),
+       sU = KU("jump"),
+       rU = KU("ReloadGun"),
+       aU = KU("SwapCameraZoom"),
+       OU = KU("Zoom"),
+       JU = KU("TouchAction1"),
+       GU = {
+         SpecialAction1: KU("SpecialAction1"),
+         SpecialAction2: KU("SpecialAction2")
+       },
+       YU = (UU, oU) => {
+         (0, PU.o)(kU.R.PadAction, UU, 0, 0, (0, PU.m)(oU, performance.now()))
+       },
+       QU = UU => {
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L55-L67` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L81-L83) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L55-L67)

```diff
-       ZV = {
-         lockGained: 1,
-         lockLost: 2,
-         lockError: 3,
-         visible: 4,
-         hidden: 5,
-         focus: 6,
-         blur: 7,
-         jsClient: 8,
-         wasmClient: 9,
-         droppedCopies: 10,
-         stepsLost: 11,
-         cameraSetsLost: 12
+       vU = () => {
+         const UU = bU();
+         return null !== UU && 0 !== (xU(UU) & VU.Ed.PadSneakToggled)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L69-L139` → after: `L85-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L85-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L85-L132) · [Before (L69-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L69-L139)

```diff
-       cV = 12e3,
-       bV = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
-       kV = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
-       LV = ["nowMs", "dtMs", "heading", "pitch", "kind"],
-       TV = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
-       wV = ["nowMs", "change", "count"];
- 
-     function nV(VV) {
-       return "js" === VV ? ZV.jsClient : ZV.wasmClient
-     }
-     class eV {
-       constructor() {
-         this.steps = new IV(SV, cV), this.events = new IV(kV.length, cV), this.frames = new IV(LV.length, cV), this.cameraSets = new IV(fV.i, 256), this.changes = new IV(wV.length, 256)
-       }
-     }
-     const sV = new class {
- ... (55 more removed lines; see GitHub link above)
+       tU = () => {
+         const UU = (UU => {
+           const oU = UU => function() {
+             return (0, hU.d)(), UU(...arguments)
+           };
+           return {
+             primaryFireDown: oU((UU => (YU(FU, VU.pd.Down | (UU ? VU.pd.Repeat : 0)), 0))),
+             primaryFireUp: oU((() => {
+               AU(FU)
+             })),
+             altFireDown: oU((() => (QU(eU), 0))),
+             altFireUp: oU((() => {
+               AU(eU)
+             })),
+             jumpDown: oU((() => {
+               HU(sU)
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L141-L142` → after: `L134-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L134-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L134-L195) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L141-L142)

```diff
-             let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const fV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.rows(tV, pV)) && void 0 !== PV ? PV : [];
+             qU();
+             const {
+               bits: DU,
+               flips: kU
+             } = (UU => {
+               if (null === UU) return {
+                 bits: VU.xd.Peek,
+                 flips: 0
+               };
+               const oU = UU.sneakHeld ? VU.xd.SneakHeld : 0;
+               return "hold" === UU.mode ? {
+                 bits: oU | VU.xd.SneakHoldMode,
+                 flips: UU.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: oU,
+                 flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L144-L146` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L197-L199) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L144-L146)

```diff
-               columns: XV,
-               fromMs: 0 === fV.length ? null : fV[0][tV],
-               rows: fV
+               holdingGun: !1 !== (null === RU || void 0 === RU ? void 0 : RU.localPlayerAlive()) && "Gun" === (null === RU || void 0 === RU || null === (UU = RU.items.AZ()) || void 0 === UU || null === (oU = UU.typeObj) || void 0 === oU ? void 0 : oU.type),
+               customButtons: null !== (yU = DU.d.get("customButtons")) && void 0 !== yU ? yU : null,
+               touchscreenActionButton: null !== (qU = DU.d.get("touchscreenActionButton")) && void 0 !== qU ? qU : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L162-L172` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L202-L212) · [Before (L162-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L162-L172)

```diff
-           jn: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
-           ...XV,
-           outcomes: gV,
-           frameKinds: jV,
-           changes: ZV,
-           lookSteps: IV(null === fV || void 0 === fV ? void 0 : fV.steps, bV),
-           mouseMoves: IV(null === fV || void 0 === fV ? void 0 : fV.events, kV, 1),
-           frames: IV(null === fV || void 0 === fV ? void 0 : fV.frames, LV),
-           cameraSets: IV(null === fV || void 0 === fV ? void 0 : fV.cameraSets, TV),
-           pageChanges: IV(null === fV || void 0 === fV ? void 0 : fV.changes, wV)
+           pressTouchButton: UU => {
+             UU ? QU(JU) : AU(JU)
+           }
+         }
+       },
+       gU = () => {
+         const UU = (0, RU.b)(tU()),
+           oU = (0, qU.c)(),
+           yU = null;
+         return () => {
+           UU(), oU(), null === yU || void 0 === yU || yU()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L183-L189` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L216-L232) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L183-L189)

```diff
-   39179: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       LOOK_DEBUG_HEADER: () => ZV,
-       endLookDebugTake: () => nV,
-       noteLookDroppedCopy: () => eV,
-       saveLookCapture: () => sV,
-       startLookDebug: () => wV
+   6282: (UU, oU, yU) => {
+     yU.d(oU, {
+       A: () => YU,
+       E: () => KU,
+       H: () => VU,
+       I: () => kU,
+       J: () => OU,
+       d: () => aU,
+       e: () => eU,
+       i: () => AU,
+       m: () => QU,
+       o: () => wU,
+       q: () => sU,
+       s: () => FU,
+       u: () => lU,
+       w: () => JU,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L191-L197` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L234-L240) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L191-L197)

```diff
-     var tV = PV(6234),
-       pV = PV(4265),
-       fV = PV(2263);
-     const IV = new Map(Object.entries(tV.q).map((VV => {
-       let [XV, PV] = VV;
-       return [PV, XV]
-     })));
+     var qU = yU(6290);
+     const RU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let DU = RU;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L200` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L243) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L200)

```diff
-       return (0, fV.G)(VV).toFixed(1)
+       DU = null !== UU && void 0 !== UU ? UU : RU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L203-L204` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L246-L247) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L203-L204)

```diff
-     function gV(VV, XV) {
-       return `camera set by ${IV.get(VV[XV+1])}: heading ${`${SV(VV[XV+2])} -> ${SV(VV[XV+4])}`} deg, pitch ${`${SV(VV[XV+3])} -> ${SV(VV[XV+5])}`} deg, at ${VV[XV].toFixed(1)} ms`
+     function kU() {
+       return DU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L206-L207` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L249-L257) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L206-L207)

```diff
-     var jV = PV(39183);
-     const ZV = 2;
+     const MU = new Set,
+       ZU = new Set;
+     let nU = -1;
+     const TU = new Set,
+       hU = new Set;
+     let PU = 0,
+       pU = 0;
+     const mU = new Set,
+       CU = new Set;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L210` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L260-L262) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L210)

```diff
-       return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
+       return MU.add(UU), () => {
+         MU.delete(UU)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L213-L214` → after: `L265-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L265-L270) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L213-L214)

```diff
-     function bV(VV) {
-       return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
+     function KU(UU, oU) {
+       for (const qU of MU) try {
+         qU(UU)
+       } catch (yU) {
+         oU(yU)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L216-L218` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L272-L275) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L216-L218)

```diff
-     class kV {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.dJ = 0, this.pastLimit = 0, this.lockSkips = 0, this.Yw = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+ 
+     function FU(UU) {
+       return ZU.add(UU), () => {
+         ZU.delete(UU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L220-L221` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L277-L285) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.dJ > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function eU(UU, oU) {
+       const yU = nU < 0 ? 0 : UU - nU;
+       nU = UU;
+       for (const RU of ZU) try {
+         RU(yU)
+       } catch (qU) {
+         oU(qU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L223-L224` → after: `L287-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L287-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L287-L291) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+     }
+ 
+     function lU(UU) {
+       return TU.add(UU), () => {
+         TU.delete(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L226-L227` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L293-L297) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+     }
+ 
+     function sU(UU) {
+       return hU.add(UU), () => {
+         hU.delete(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L229-L230` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L299-L313) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L229-L230)

```diff
-       hasEvent() {
-         return this.dJ > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+     let rU = 0;
+ 
+     function aU(UU) {
+       rU += UU
+     }
+ 
+     function OU() {
+       const UU = rU;
+       return rU = 0, UU
+     }
+ 
+     function JU(UU) {
+       return mU.add(UU), () => {
+         mU.delete(UU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L233-L301` → after: `L316-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L316-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L316-L319) · [Before (L233-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L233-L301)

```diff
-     class LV {
-       constructor() {
-         var VV = this;
-         this.topicOn = (0, pV.o)("look"), this.remote = (0, pV.s)(), this.tally = new kV, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(XV) {
-           let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (jV.n.step(XV, PV), !VV.topicOn) return;
-           const tV = XV[PV],
-             pV = XV[PV + 1],
-             fV = XV[PV + 2],
-             IV = XV[PV + 3],
-             SV = XV[PV + 4],
-             gV = XV[PV + 5],
-             ZV = XV[PV + 6],
-             kV = XV[PV + 7],
-             LV = XV[PV + 8],
-             TV = XV[PV + 9],
- ... (53 more removed lines; see GitHub link above)
+ 
+     function GU(UU) {
+       return CU.add(UU), () => {
+         CU.delete(UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L303-L319` → after: `L321-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L321-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L321-L341) · [Before (L303-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L303-L319)

```diff
-       start(VV, XV) {
-         if (jV.n.start(VV, null !== document.pointerLockElement), this.takes = XV, this.topicOn) {
-           const {
-             screen: XV
-           } = window;
-           (0, pV.i)("look", `start: ${VV} client, dpr ${window.devicePixelRatio}, screen ${XV.width}x${XV.height}, pointer lock ${document.pointerLockElement?"Zg":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const VV of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(VV, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
- ... (1 more removed lines; see GitHub link above)
+     }
+ 
+     function YU() {
+       PU = 0, pU = 0, nU = -1
+     }
+ 
+     function QU(UU, oU) {
+       if ("paced" === UU) return pU += oU, null;
+       if ("drawn" !== UU && "skipped" !== UU) return null;
+       const yU = oU + pU;
+       return pU = 0, yU
+     }
+ 
+     function AU(UU, oU, yU, RU) {
+       const DU = (0, qU.h)(oU),
+         VU = UU > 0 ? performance.now() : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L321-L335` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L343-L347) · [Before (L321-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L321-L335)

```diff
-       }
-       outlier(VV) {
-         const XV = this.tally;
-         XV.outliers >= 20 ? XV.suppressed++ : (XV.outliers++, (0, pV.i)("look", VV))
-       }
-       eventOutlier(VV) {
-         const XV = this.tally;
-         XV.eventLines >= 10 ? XV.suppressed++ : (XV.eventLines++, (0, pV.i)("look", VV))
-       }
-       takeRecords() {
-         if (null === this.takes) return;
-         const VV = this.takes.look();
-         if (VV.length >= ZV) {
-           this.counted(jV.b.stepsLost, VV[0]), this.counted(jV.b.droppedCopies, VV[1]);
-           for (let XV = ZV; XV + jV.f <= VV.length; XV += jV.f) this.record(VV, XV)
+       if (UU > 0 && aU(performance.now() - VU), null !== yU) {
+         for (const UU of TU) try {
+           UU(yU)
+         } catch (kU) {
+           RU(kU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L337-L340` → after: `L349-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L349-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L349-L357) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L337-L340)

```diff
-         const XV = this.takes.cameraSets();
-         if (XV.length >= tV.e) {
-           this.counted(jV.b.cameraSetsLost, XV[0]);
-           for (let VV = tV.e; VV + tV.i <= XV.length; VV += tV.i) jV.n.cameraSet(XV, VV), this.topicOn && (this.tally.cameraSets++, this.outlier(gV(XV, VV)))
+         PU += yU
+       }
+       if ("drawn" === oU) {
+         const UU = PU;
+         PU = 0;
+         for (const oU of hU) try {
+           oU(UU)
+         } catch (kU) {
+           RU(kU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L343-L353` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L360-L363) · [Before (L343-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L343-L353)

```diff
-       droppedCopy() {
-         this.counted(jV.b.droppedCopies, 1)
-       }
-       counted(VV, XV) {
-         if (0 === XV) return;
-         if (jV.n.change(VV, XV), !this.topicOn) return;
-         const PV = this.tally;
-         VV === jV.b.droppedCopies ? PV.dropped += XV : VV === jV.b.stepsLost ? PV.lost += XV : PV.cameraSetsLost += XV
-       }
-       endTake() {
-         this.takeRecords(), this.takes = null
+       for (const qU of CU) try {
+         qU(UU, DU)
+       } catch (kU) {
+         RU(kU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L359-L360` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L656) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L359-L360)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return TV ??= new LV, TV.start(VV, XV), TV.record
+       qU = UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L363-L365` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L659-L660) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L363-L365)

```diff
-     function nV() {
-       var VV;
-       null === (VV = TV) || void 0 === VV || VV.endTake()
+     function DU(UU) {
+       qU === UU && (qU = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L370` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L665) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L370)

```diff
-       null === (VV = TV) || void 0 === VV || VV.droppedCopy()
+       null === (UU = qU) || void 0 === UU || UU()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L372` → after: `L667-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L667-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L667-L707) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L372)

```diff
-     async function sV(VV) {
+   },
+   6316: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       g: () => VU,
+       k: () => ZU
+     });
+     var qU = yU(3725),
+       RU = yU(3730);
+     const DU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function VU(UU) {
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !DU.has(UU.type))
+     }
+ 
+     function kU(UU) {
+ ... (25 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L374-L382` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L709-L713) · [Before (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L374-L382)

```diff
-       null === (XV = TV) || void 0 === XV || XV.takeRecords();
-       const {
-         clientHintsRead: tV,
-         debugDeviceLines: pV
-       } = await PV.e(37).then((() => PV(36193)));
-       await tV, jV.n.save({
-         ...VV,
-         device: pV()
-       })
+       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
+       let DU = 0;
+       for (const RU of MU.values()) DU |= RU;
+       return (0, RU.x)(UU, DU & UU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L385` → after: `L716-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L716-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L716-L759) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L385)

```diff
-   6234: (VV, XV, PV) => {
+   39834: (UU, oU, yU) => {
+     function qU(UU) {
+       return UU.includes("Leaf Bed")
+     }
+ 
+     function RU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
+     }
+ 
+     function DU(UU) {
+       return UU.includes(" Strongbed")
+     }
+ 
+     function VU(UU) {
+       return qU(UU) || RU(UU) || DU(UU)
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L413-L415` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L762) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L413-L415)

```diff
-       ec: () => qV,
-       fb: () => CV,
-       gc: () => GV,
+       h: () => RU,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L417-L419` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L764) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L417-L419)

```diff
-       ib: () => jV,
-       kb: () => wV,
-       kc: () => FV,
+       l: () => DU,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L421-L435` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L766-L767) · [Before (L421-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L421-L435)

```diff
-       mb: () => TV,
-       nc: () => KV,
-       ob: () => dV,
-       oc: () => MV,
-       q: () => YV,
-       sb: () => iV,
-       sc: () => pV,
-       t: () => yV,
-       tb: () => zV,
-       u: () => LV,
-       vb: () => aV,
-       w: () => OV,
-       wb: () => uV,
-       wc: () => HV,
-       zb: () => RV
+       n: () => qU,
+       o: () => kU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L437-L968` → after: `L769-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L769-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/113.js#L769-L790) · [Before (L437-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/113.js#L437-L968)

```diff
-     const tV = 32,
-       pV = 33.333333333333336,
-       fV = {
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
- ... (516 more removed lines; see GitHub link above)
+     let qU = function(UU) {
+         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
+       }({}),
+       RU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
+       }({}),
+       DU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
+       }({}),
+       VU = function(UU) {
+         return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", U … [truncated]
+       }({}),
+       kU = function(UU) {
+         return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
+       }({}),
+       MU = function(UU) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L131` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L54) · [Before (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L131)

```diff
-   53344: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       DOCS_AGENT_PART_CHARS: () => DX.b,
-       DOCS_LLMS_FULL_TXT_PATH: () => DX.e,
-       DOCS_LLMS_TXT_PATH: () => DX.g,
-       DOCS_LLMS_TXT_URL: () => DX.h,
-       ROOT_LLMS_TXT_PATH: () => DX.l,
-       allGamemodeSettings: () => tV.d,
-       arcadeModeStaticConfig: () => TV.d,
-       arenaStaticConfig: () => fX,
-       backroomsStaticConfig: () => pX.e,
-       battleBoxStaticConfig: () => jX,
-       bedwarsStaticConfig: () => WV.c,
-       bloxdAggregatorConfig: () => SV.c,
-       bloxdPreprodAggregatorConfig: () => gV.b,
-       bloxdStagingAggregatorConfig: () => jV.b,
- ... (112 more removed lines; see GitHub link above)
+   6298: (UU, oU, yU) => {
+     yU.d(oU, {
+       $: () => nU,
+       C: () => rU,
+       Cb: () => uU,
+       Eb: () => SU,
+       F: () => VU,
+       Fb: () => IU,
+       G: () => kU,
+       Hb: () => zU,
+       K: () => qU,
+       Lb: () => gU,
+       Mb: () => vU,
+       O: () => DU,
+       Qb: () => wU,
+       R: () => lU,
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L133-L186` → after: `L56-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L56-L697) · [Before (L133-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L133-L186)

```diff
-     var tV = PV(961),
-       pV = PV(39366),
-       fV = PV(1225),
-       IV = PV(1245),
-       SV = PV(1218),
-       gV = PV(1203),
-       jV = PV(1211),
-       ZV = PV(1199),
-       cV = PV(1194),
-       bV = PV(968),
-       kV = PV(997),
-       LV = PV(970),
-       TV = PV(974),
-       wV = PV(983),
-       nV = PV(988),
-       eV = PV(1e3),
- ... (38 more removed lines; see GitHub link above)
+     const qU = 32,
+       RU = 33.333333333333336,
+       DU = {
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
+ ... (626 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L188-L400` → after: `L699-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L699-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L699-L715) · [Before (L188-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L188-L400)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       IX = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
- ... (197 more removed lines; see GitHub link above)
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       nU = 16,
+       TU = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       hU = 3,
+       PU = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L416-L417` → after: `L719-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L719-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L719-L755) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L416-L417)

```diff
-       return VV.map((VV => `<p>${(0,FX.h)(VV)}</p>`)).join("")
-     }
+       return (UU.nametagsHidden ? rU.NametagsHidden : 0) | (UU.crouchToggle ? rU.CrouchToggle : 0) | (UU.bhopDisabled ? rU.BhopDisabled : 0) | (UU.disableBobbing ? rU.DisableBobbing : 0) | (UU.hitFreezeOff ? rU.HitFreezeOff : 0) | (UU.hitFreezeFull ? rU.HitFreezeFull : 0) | (null … [truncated]
+     }
+     const mU = {
+         Flags: 0,
+         PhysicsVersion: 1,
+         InbuiltOverwritten: 2,
+         AltComplete: 3,
+         ProbeUsedProp: 4
+       },
+       CU = {
+         Ready: 1,
+         SendFnReplaced: 2,
+         Butto: 4,
+         IdentityChanged: 32,
+         CheckFuncHit: 128,
+         OriginStackHit: 256
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L420-L450` → after: `L758-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L758-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L758-L959) · [Before (L420-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L420-L450)

```diff
-       return `<ul>${VV.map((VV=>`<li>${VV}</li>`)).join("")}</ul>`
-     }
- 
-     function aX(VV) {
-       return dX(VV.map(FX.h))
-     }
- 
-     function iX(VV, XV) {
-       return dX(VV.similarGames.map((VV => {
-         var PV, pV;
-         const fV = null !== (PV = null === (pV = KX.c[VV]) || void 0 === pV ? void 0 : pV.name) && void 0 !== PV ? PV : XV(tV.d[VV].title);
-         return `<a href="${(0,FX.h)((0,FX.B)(VV))}">${(0,FX.h)(fV)}</a>`
-       })))
-     }
-     async function zX(VV, XV) {
-       const PV = (0, FX.J)(VV);
- ... (15 more removed lines; see GitHub link above)
+       const oU = {
+         off: 0,
+         lit: PU.CellLight,
+         all: PU.CellLight | PU.CellLightUnlit
+       } [UU.cellLight];
+       return (UU.showFog ? PU.ShowFog : 0) | (UU.lighting ? PU.Lighting : 0) | (UU.chunkFade ? PU.ChunkFade : 0) | oU
+     }
+     const sU = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       rU = {
+         NametagsHidden: 1,
+ ... (186 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L452` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L961) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L452)

```diff
-   6264: (VV, XV, PV) => {
+   6290: (UU, oU, yU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L455-L463` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L964-L965) · [Before (L455-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L455-L463)

```diff
-       e: () => gV,
-       g: () => fV,
-       h: () => IV,
-       l: () => SV,
-       p: () => wV,
-       q: () => ZV,
-       u: () => cV,
-       x: () => TV,
-       z: () => kV
+       f: () => DU,
+       h: () => RU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L465-L470` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L967) · [Before (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L465-L470)

```diff
-     var tV = PV(1900);
-     const pV = 24e3,
-       fV = "/docs/llms.txt",
-       IV = `${tV.d}${fV}`,
-       SV = "/llms.txt",
-       gV = "/docs/llms-full.txt";
+     var qU = yU(6296);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L473` → after: `L970-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L970-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L970-L982) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L473)

```diff
-       return VV || "index"
+       return "none" !== UU
+     }
+ 
+     function DU(UU, oU) {
+       if (!UU) return "none";
+       switch (oU) {
+         case qU.gb.Drawn:
+           return "drawn";
+         case qU.gb.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L477-L513` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/114.js#L986) · [Before (L477-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/114.js#L477-L513)

```diff
-       return `/docs/${jV(VV)}.md`
-     }
- 
-     function cV(VV, XV) {
-       return `/docs/${jV(VV)}/${XV+1}.md`
-     }
-     const bV = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function kV(VV) {
-       const XV = bV.exec(VV);
-       return null === XV ? null : {
-         name: XV[1],
-         part: void 0 === XV[2] ? null : Number(XV[2])
-       }
-     }
-     const LV = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- ... (21 more removed lines; see GitHub link above)
+       return "drawn" === UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L3)

```diff
- export const ids = [11, 14, 15, 17, 18, 20, 22, 24, 25, 28, 31, 115];
+ export const ids = [115];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L5-L366` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L4) · [Before (L5-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L5-L366)

```diff
-   42217: (VV, XV, PV) => {
-     var tV = {
-       "./bedwars/bedwarsClient": 42226,
-       "./bridgeBattle/bridgeBattleClient": 42312,
-       "./buildAFactory2/buildAFactory2Client": 41416,
-       "./classic/classicClient": 42314,
-       "./classic/smp2/smp2Client": 42319,
-       "./clutch/clutchClient": 42336,
-       "./containmentBreach/containmentBreachClient": 42344,
-       "./cooking/cookingClient": 42471,
-       "./defusal/defusalClient": 42474,
-       "./frontline/frontlineClient": 42480,
-       "./goalRush/goalRushClient": 42500,
-       "./greenville/greenvilleClient": 42508,
-       "./hideseek/hideseekClient": 42553,
-       "./luckyBedwars/luckyBedwarsClient": 42556,
- ... (346 more removed lines; see GitHub link above)
+   39205: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L883-L884` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L10) · [Before (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L883-L884)

```diff
-       p: () => ZV,
-       t: () => wV
+       p: () => FU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L886-L895` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L12-L33) · [Before (L886-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L886-L895)

```diff
-     var tV = PV(2323),
-       pV = PV(32),
-       fV = PV(2334);
-     const IV = (0, fV.l)((function() {
-         var VV, XV, PV, pV;
-         return {
-           health: null !== (VV = tV.c.get("_health")) && void 0 !== VV ? VV : null,
-           maxHealth: null !== (XV = tV.c.get("_totalMaxHealth")) && void 0 !== XV ? XV : null,
-           shield: null !== (PV = tV.c.get("_shield")) && void 0 !== PV ? PV : null,
-           maxShield: null !== (pV = tV.c.get("maxShield")) && void 0 !== pV ? pV : null
+     var qU = yU(741),
+       RU = yU(2111),
+       DU = yU(6298);
+     class VU {
+       constructor(UU, oU) {
+         this.width = UU, this.capacity = oU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * oU)
+       }
+       push(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const yU = this.data,
+           qU = this.next * this.width;
+         for (let RU = 0; RU < this.width; RU++) yU[qU + RU] = UU[oU + RU];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L897-L934` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L35-L38) · [Before (L897-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L897-L934)

```diff
-       }), [], (0, fV.j)("_health", "_totalMaxHealth", "_shield", "maxShield")),
-       SV = [{
-         canFly: !1,
-         flying: !1
-       }, {
-         canFly: !1,
-         flying: !0
-       }, {
-         canFly: !0,
-         flying: !1
-       }, {
-         canFly: !0,
-         flying: !0
-       }];
- 
-     function gV(VV, XV) {
- ... (22 more removed lines; see GitHub link above)
+         return yU
+       }
+       lines() {
+         return this.rows().map((UU => UU.join(",")))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L939-L954` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L77) · [Before (L939-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L939-L954)

```diff
-       return (0, fV.c)("chat", (XV => {
-         let {
-           serverChatMsgId: PV,
-           worldCodeLineId: tV,
-           content: pV,
-           chatterEId: fV,
-           chatterObjectsToReplay: IV
-         } = XV;
-         return {
-           serverChatMsgId: null !== PV && void 0 !== PV ? PV : null,
-           worldCodeLineId: null !== tV && void 0 !== tV ? tV : null,
-           content: pV,
-           author: fV ? VV(fV) : null,
-           hiddenFromReplay: !0 === IV
-         }
-       }))
+       return "js" === UU ? nU.jsClient : nU.wasmClient
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L959-L1310` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L81) · [Before (L959-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L959-L1310)

```diff
-         this.shown = null, this.needed = null, this.neededSince = 0
-       }
-       update(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const PV = this.shown;
-         return VV !== this.needed && (this.needed = VV, this.neededSince = XV, null === VV && (this.shown = null)), this.shown !== this.needed && XV - this.neededSince > 200 && (this.shown = this.needed), this.shown !== PV
-       }
-     }
- 
-     function LV(VV) {
-       return [{
-         translationKey: `touchKeys:${VV}`
-       }]
-     }
-     const TV = {
-       open: LV("open"),
- ... (336 more removed lines; see GitHub link above)
+         this.steps = new VU(kU, TU), this.events = new VU(PU.length, TU), this.frames = new VU(pU.length, TU), this.cameraSets = new VU(DU.f, 256), this.changes = new VU(CU.length, 256)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1344-L1360` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L84) · [Before (L1344-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L1344-L1360)

```diff
-     const kX = {
-         width: !1,
-         height: !1,
-         depth: !1,
-         diffuseColor: !0,
-         emissiveColor: !0,
-         backFaceCulling: !0,
-         texture: !0,
-         faceUV: !0,
-         animateTexture: !0,
-         hideDist: !1,
-         meshOffset: !1,
-         autoRotate: !1,
-         lineToEId: !1
-       },
-       LX = Object.keys(kX).filter((VV => kX[VV]));
- ... (1 more removed lines; see GitHub link above)
+     const FU = new class {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1362-L1547` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L86) · [Before (L1362-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L1362-L1547)

```diff
-         this.bloxd = void 0, this.rb = void 0
-       }
-       static sourcesFor(VV) {
-         const XV = TX.sourcesByScene.get(VV);
-         if (XV) return XV;
-         const PV = {
-           boxes: new Map,
-           particleEmitter: null
-         };
-         return TX.sourcesByScene.set(VV, PV), (0, RV.h)(VV, (() => {
-           for (const VV of [...PV.boxes.values(), PV.particleEmitter]) null === VV || void 0 === VV || VV._rebuild()
-         })), PV
-       }
-       init(VV) {
-         this.bloxd = VV, this.rb = VV.rb;
-         const XV = (0, RV.h)(this.rb.Fc.xJ(), (() => {
- ... (170 more removed lines; see GitHub link above)
+         this.rings = null, this.sample = new Float64Array(PU.length), this.startedClient = null, this.startedAtMs = 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1549-L1553` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L88-L89) · [Before (L1549-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L1549-L1553)

```diff
-       newSingleBurstParticleSystem(VV) {
-         const XV = this.rb.Fc.xJ(),
-           PV = this.newParticleSystem(XV, VV);
-         (0, iV.C)(this.rb, PV), PV.createBoxEmitter(new yV.hL(Math.min(VV.dir1[0], VV.dir2[0]), Math.min(VV.dir1[1], VV.dir2[1]), Math.min(VV.dir1[2], VV.dir2[2])), new yV.hL(Math.max(VV.dir1[0], VV.dir2[0]), Math.max(VV.dir1[1], VV.dir2[1]), Math.max(VV.dir1[2], VV.dir2[2])), ne … [truncated]
-         new aV.d(PV, VV.maxLifeTime).emitAmount(VV.manualEmitCount), this.bloxd.client.gameRecorder.recordParticleEffectPlayed(VV)
+       get client() {
+         return this.startedClient
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L1555-L28402` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L91-L92) · [Before (L1555-L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L1555-L28402)

```diff
-       tryRetainParticleShader(VV) {
-         if (VV instanceof OV.c) return !1;
-         const XV = `${VV.blendMode}|${VV.useRampGradients}`,
-           PV = TX.warmParticleShaderKeys,
-           tV = this.rb.Fc.xJ();
-         return TX.warmedForScene !== tV && (TX.warmedForScene = tV, PV.clear()), !(PV.has(XV) || PV.size >= TX.MAX_WARM_PARTICLE_SHADERS) && (PV.add(XV), !0)
-       }
-       getEntityMesh(VV, XV, PV) {
-         const tV = this.rb.Fc.xJ();
-         if ("BloxdBlock" === VV) {
-           var pV, fV, IV;
-           const VV = Array.isArray(XV.size) ? XV.size[1] : XV.size,
-             tV = null !== (pV = XV.meshOffset) && void 0 !== pV ? pV : eV().pk(0, VV / 2, 0),
-             SV = VV + .3,
-             gV = ZX(this.rb, XV.blockName, XV.size);
-           if ("number" === typeof gV) return PV(gV), {
- ... (26832 more removed lines; see GitHub link above)
+       start(UU, oU) {
+         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wU(UU)) : oU && this.allocate()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28404-L28406` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L94-L95) · [Before (L28404-L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28404-L28406)

```diff
-       animateIfActive(VV) {
-         const XV = this.emitter;
-         return !!XV && !(YV(XV) && !XV.isEnabled()) && this.animate(VV)
+       lockGained() {
+         this.allocate(), this.change(nU.lockGained)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28408-L28413` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L97-L98) · [Before (L28408-L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28408-L28413)

```diff
-       animate(VV) {
-         if (!this.started) return !1;
-         if (!this.isReady()) return this.endIfSpent(), !1;
-         const XV = this.updateSpeed * VV;
-         let PV;
-         return this.manualEmitCount > -1 ? (PV = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (PV = this.emitRate * XV | 0, this.newPartsExcess += this.emitRate * XV - PV), this.newPartsExcess > 1 && (PV += this.newPartsExcess | 0, this.newPartsExces … [truncated]
+       allocate() {
+         null === this.rings && (this.rings = new KU, null !== this.startedClient && this.changeAt(this.startedAtMs, wU(this.startedClient), 1))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28415-L28416` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L100-L102) · [Before (L28415-L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28415-L28416)

```diff
-       endIfSpent() {
-         this.started && this.stopped && !this.KL && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
+       step(UU, oU) {
+         var yU;
+         UU[oU + 6] !== MU.bC && (null === (yU = this.rings) || void 0 === yU || yU.steps.push(UU, oU))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28418` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L104) · [Before (L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28418)

```diff
-       end() {
+       cameraSet(UU, oU) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28420` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L106) · [Before (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28420)

```diff
-         return this.started = !1, null === (VV = this.onAnimationEnd) || void 0 === VV || VV.call(this), !!this.KL || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
+         null === (yU = this.rings) || void 0 === yU || yU.cameraSets.push(UU, oU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28422-L28423` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L108-L112) · [Before (L28422-L28423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28422-L28423)

```diff
-       hasLiveParticles() {
-         return this.liveUntil > this.time
+       mouseMove(UU, oU) {
+         const yU = this.rings;
+         if (null === yU) return;
+         const qU = this.sample;
+         qU[0] = UU.timeStamp, qU[1] = performance.now(), qU[2] = UU.movementX, qU[3] = UU.movementY, qU[4] = oU ? 1 : 0, yU.events.push(qU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28425-L28426` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L114-L118) · [Before (L28425-L28426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28425-L28426)

```diff
-       drawOffset(VV, XV) {
-         VV[XV] = this.anchor[0] + this.shift[0] + this.worldOffset.x, VV[XV + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, VV[XV + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
+       frame(UU, oU, yU, qU) {
+         const RU = this.rings;
+         if (null === RU || qU === ZU.none) return;
+         const DU = this.sample;
+         DU[0] = performance.now(), DU[1] = UU, DU[2] = oU, DU[3] = yU, DU[4] = qU, RU.frames.push(DU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28428-L28429` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L120-L122) · [Before (L28428-L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28428-L28429)

```diff
-       drawTime() {
-         return this.time - this.epoch
+       change(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), UU, oU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28431-L28432` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L124-L128) · [Before (L28431-L28432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28431-L28432)

```diff
-       fPV(VV, XV) {
-         this.emitterValue && YV(this.emitterValue) ? (this.shift[0] -= VV[0], this.shift[1] -= VV[1], this.shift[2] -= VV[2]) : this.worldOffset.set(-XV[0], -XV[1], -XV[2])
+       changeAt(UU, oU, yU) {
+         const qU = this.rings;
+         if (null === qU) return;
+         const RU = this.sample;
+         RU[0] = UU, RU[1] = oU, RU[2] = yU, qU.changes.push(RU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28434` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L130) · [Before (L28434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28434)

```diff
-       spawn(VV) {
+       dumpText() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28436-L28462` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L132-L133) · [Before (L28436-L28462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28436-L28462)

```diff
-         const fV = this.emitterValue,
-           SV = YV(fV) ? fV.getWorldMatrix() : pV.Matrix.TranslationToRef(fV.x, fV.y, fV.z, this.emitterMatrix);
-         SV.invertToRef(this.inverseEmitterMatrix);
-         const {
-           position: gV,
-           direction: jV
-         } = this.spawned, ZV = this.spawned, cV = this.ring, bV = this.liveUntil <= this.time;
-         bV && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, cV.restart());
-         const {
-           records: kV,
-           recordBits: LV
-         } = cV, TV = IV.h, wV = null === (XV = this.getColorGradients()) || void 0 === XV ? void 0 : XV[0], nV = wV ? wV.color1 : this.color1, eV = wV ? null !== (PV = wV.color2) && void 0 !== PV ? PV : wV.color1 : this.color2;
-         for (let pV = 0; pV < VV; pV++) {
-           const VV = cV.freeSlot(this.time);
-           if (VV < 0) break;
-           const XV = (0, tV.RandomRange)(this.minLifeTime, this.maxLifeTime),
- ... (11 more removed lines; see GitHub link above)
+         const yU = this.rings;
+         return [`look records (${this.startedClient}): ${hU.join(",")}`, ...null !== (UU = null === yU || void 0 === yU ? void 0 : yU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${PU.join(",")}`, ...null !== (oU = null === yU || void 0 === yU ? void 0 : yU.event … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28464-L28511` → after: `L135-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L135-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L135-L197) · [Before (L28464-L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28464-L28511)

```diff
-     }
- 
-     function nV() {}
-     const eV = 5;
- 
-     function sV(VV, XV) {
-       const PV = [];
-       let tV = 0;
-       for (const pV of VV) pV.isReady() || (tV++, PV.length < eV && PV.push(`${XV} particle system ${pV.name}`));
-       return tV > PV.length && PV.push(`${tV-PV.length} more ${XV} particle systems`), PV
-     }
- 
-     function YV(VV) {
-       return void 0 !== VV.position
-     }
-   },
- ... (32 more removed lines; see GitHub link above)
+       toJson(UU, oU) {
+         var yU;
+         const RU = UU - 6e4,
+           DU = this.rings,
+           VU = function(UU, oU) {
+             var yU;
+             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const DU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.rows(qU, RU)) && void 0 !== yU ? yU : [];
+             return {
+               columns: oU,
+               fromMs: 0 === DU.length ? null : DU[0][qU],
+               rows: DU
+             }
+           };
+         return {
+           version: qU.d,
+ ... (47 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28514` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L200) · [Before (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28514)

```diff
-       return SV.get(VV)
+       return (0, DU.D)(UU).toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28518` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L204) · [Before (L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28518)

```diff
-       XV ? SV.set(VV, XV) : SV.delete(VV)
+       return `camera set by ${VU.get(UU[oU+1])}: heading ${`${kU(UU[oU+2])} -> ${kU(UU[oU+4])}`} deg, pitch ${`${kU(UU[oU+3])} -> ${kU(UU[oU+5])}`} deg, at ${UU[oU].toFixed(1)} ms`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28520-L28521` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L206-L207) · [Before (L28520-L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28520-L28521)

```diff
-     const kV = new WeakMap;
-     let LV = 0;
+     var ZU = yU(39205);
+     const nU = 2;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28524-L28528` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L210) · [Before (L28524-L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28524-L28528)

```diff
-       return kV.get(VV)
-     }
- 
-     function wV() {
-       return LV
+       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28531-L28532` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L213-L214) · [Before (L28531-L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28531-L28532)

```diff
-     function nV(VV, XV) {
-       void 0 === XV ? kV.delete(VV) : kV.set(VV, XV), LV++
+     function hU(UU) {
+       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28536-L28539` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L218) · [Before (L28536-L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28536-L28539)

```diff
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pV;
-         this.slots = VV, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.aXV = new Set, this.coords = void 0, this.Zg = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
-         const XV = Math.min(VV, 64);
-         this.visible = new Uint8Array(XV).fill(1), this.recorded = new Uint8Array(XV).fill(1), this.keys = new Float64Array(XV).fill(-1), this.coords = new Int32Array(3 * XV), this.Zg = new Uint8Array(XV)
+         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.bC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28541-L28551` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L220-L221) · [Before (L28541-L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28541-L28551)

```diff
-       fK(VV) {
-         const XV = VV._objectCullSlot;
-         if (void 0 !== XV) return XV;
-         let PV = this.free.pop();
-         return void 0 === PV && (PV = this.top < this.slots ? this.top++ : 0, this.top > this.Zg.length && this.grow()), 0 !== PV && (this.Zg[PV] = 1, this.recorded[PV] = 0, this.coords[3 * PV] = VV.i, this.coords[3 * PV + 1] = VV.j, this.coords[3 * PV + 2] = VV.k, this.keys[PV]  … [truncated]
-           const tV = VV + 32768 & 65535,
-             pV = PV + 32768 & 65535;
-           let fV = 0;
-           for (let IV = 15; IV >= 0; IV--) fV = 4 * fV + 2 * (pV >> IV & 1) + (tV >> IV & 1);
-           return 4096 * fV + (XV + 2048 & 4095)
-         }(VV.i, VV.j, VV.k), this.used++), VV._objectCullSlot = PV, PV
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28553-L28555` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L223-L224) · [Before (L28553-L28555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28553-L28555)

```diff
-       release(VV) {
-         const XV = VV._objectCullSlot;
-         VV._objectCullSlot = void 0, XV && (this.Zg[XV] = 0, this.visible[XV] = 1, this.used--, this.pending.push(XV))
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28557-L28562` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L226-L227) · [Before (L28557-L28562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28557-L28562)

```diff
-       uploaded() {
-         const {
-           pending: VV
-         } = this;
-         for (let XV = 0; XV < VV.length; XV++) this.free.push(VV[XV]);
-         VV.length = 0
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28564-L28575` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L229-L230) · [Before (L28564-L28575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28564-L28575)

```diff
-       grow() {
-         const VV = Math.min(this.slots, 2 * this.Zg.length),
-           XV = new Uint8Array(VV).fill(1);
-         XV.set(this.visible), this.visible = XV;
-         const PV = new Uint8Array(VV).fill(1);
-         PV.set(this.recorded), this.recorded = PV;
-         const tV = new Float64Array(VV).fill(-1);
-         tV.set(this.keys), this.keys = tV;
-         const pV = new Int32Array(3 * VV);
-         pV.set(this.coords), this.coords = pV;
-         const fV = new Uint8Array(VV);
-         fV.set(this.Zg), this.Zg = fV
+       hasEvent() {
+         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28577-L28608` → after: `L232-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L232-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L232-L294) · [Before (L28577-L28608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28577-L28608)

```diff
-       update(VV, XV, PV, pV) {
-         const {
-           coords: fV,
-           Zg: SV,
-           visible: gV,
-           recorded: jV
-         } = this, ZV = PV + 2;
-         let cV = IV !== this.recordedOn,
-           bV = 0;
-         for (let IV = 1; IV < this.top; IV++) {
-           let kV = 1;
-           if (1 === SV[IV]) {
-             const SV = fV[3 * IV],
-               gV = fV[3 * IV + 1],
-               jV = fV[3 * IV + 2];
-             kV = (0, tV.d)(VV, SV * PV - XV[0] - 1, gV * PV - XV[1] - 1, jV * PV - XV[2] - 1, ZV) && (null === pV || pV.isDrawn(SV, gV, jV)) ? 1 : 0
- ... (16 more removed lines; see GitHub link above)
+     }
+     class pU {
+       constructor() {
+         var UU = this;
+         this.topicOn = (0, RU.n)("look"), this.remote = (0, RU.q)(), this.tally = new PU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(oU) {
+           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (ZU.p.step(oU, yU), !UU.topicOn) return;
+           const qU = oU[yU],
+             RU = oU[yU + 1],
+             DU = oU[yU + 2],
+             VU = oU[yU + 3],
+             kU = oU[yU + 4],
+             MU = oU[yU + 5],
+             nU = oU[yU + 6],
+             PU = oU[yU + 7],
+             pU = oU[yU + 8],
+ ... (47 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28610` → after: `L296-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L296-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L296-L300) · [Before (L28610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28610)

```diff
-           this.recordedCount = tV
+           const oU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
+             yU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===ZU.p.client?`, ${UU.bC} carried`:""})`, `dt avg ${hU(oU)} min ${hU(UU.dtMin)} max ${hU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${TU(UU.eventMax)} px, ${UU.bigEvents} b … [truncated]
+           UU.dropped > 0 && yU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && yU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && yU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && yU.push(`${UU.lost} records lost`), UU … [truncated]
+           const qU = [];
+           UU.events > 0 && qU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[oU,yU]=UU;return`${oU} ${yU}`})).join(", ")}`), "wasm" === ZU.p.client && qU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unp … [truncated]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28700-L28798` → after: `L303-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L303-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L303-L320) · [Before (L28700-L28798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28700-L28798)

```diff
-       return {
-         min: PV,
-         max: tV
-       }
-     }
-   },
-   41705: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => fV,
-       f: () => pV,
-       j: () => gV,
-       m: () => cV
-     });
-     var tV = PV(40077);
-     const pV = 0,
-       fV = 3,
- ... (83 more removed lines; see GitHub link above)
+       start(UU, oU) {
+         if (ZU.p.start(UU, null !== document.pointerLockElement), this.takes = oU, this.topicOn) {
+           const {
+             screen: oU
+           } = window;
+           (0, RU.j)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${oU.width}x${oU.height}, pointer lock ${document.pointerLockElement?"AZ":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28800-L28845` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L322-L324) · [Before (L28800-L28845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28800-L28845)

```diff
-     }
-   },
-   41737: (VV, XV, PV) => {
-     PV.d(XV, {
-       A: () => bV,
-       C: () => TV,
-       c: () => gV,
-       f: () => IV,
-       j: () => fV,
-       l: () => SV,
-       n: () => jV,
-       r: () => tV,
-       t: () => LV,
-       u: () => cV,
-       x: () => ZV
-     });
- ... (30 more removed lines; see GitHub link above)
+       outlier(UU) {
+         const oU = this.tally;
+         oU.outliers >= 20 ? oU.suppressed++ : (oU.outliers++, (0, RU.j)("look", UU))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28847-L28906` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L326-L328) · [Before (L28847-L28906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28847-L28906)

```diff
-       return fV
-     }
- 
-     function bV(VV, XV) {
-       const PV = tV,
-         pV = PV[0] / fV,
-         IV = XV * pV - VV[0] & PV[0] - 1,
-         SV = Math.min(pV, PV[0] - IV),
-         gV = [{
-           lo: [IV, 0, 0],
-           size: [SV, PV[1], PV[2]]
-         }];
-       return SV < pV && gV.push({
-         lo: [0, 0, 0],
-         size: [pV - SV, PV[1], PV[2]]
-       }), gV
- ... (44 more removed lines; see GitHub link above)
+       eventOutlier(UU) {
+         const oU = this.tally;
+         oU.eventLines >= 10 ? oU.suppressed++ : (oU.eventLines++, (0, RU.j)("look", UU))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28908-L28941` → after: `L330-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L330-L335) · [Before (L28908-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28908-L28941)

```diff
-       return !0
-     }
-     PV.d(XV, {
-       d: () => fV,
-       e: () => tV
-     })
-   },
-   41734: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => pV,
-       h: () => fV,
-       k: () => tV
-     });
-     const tV = {
-         texture: 20,
-         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
- ... (18 more removed lines; see GitHub link above)
+       takeRecords() {
+         if (null === this.takes) return;
+         const UU = this.takes.look();
+         if (UU.length >= nU) {
+           this.counted(ZU.c.stepsLost, UU[0]), this.counted(ZU.c.droppedCopies, UU[1]);
+           for (let oU = nU; oU + ZU.g <= UU.length; oU += ZU.g) this.record(UU, oU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L28943-L29034` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L337-L340) · [Before (L28943-L29034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L28943-L29034)

```diff
-       },
-       pV = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
-       fV = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
-   },
-   42587: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV,
-       c: () => cV
-     });
-     var tV = PV(11060),
-       pV = PV(11085),
-       fV = PV(11101);
-     const IV = [0, 0, 0, 1, 1, 1],
-       SV = (0, pV.e)([
-         [2, 0, 2, 6, 6, 6]
-       ]),
- ... (76 more removed lines; see GitHub link above)
+         const oU = this.takes.cameraSets();
+         if (oU.length >= qU.e) {
+           this.counted(ZU.c.cameraSetsLost, oU[0]);
+           for (let UU = qU.e; UU + qU.f <= oU.length; UU += qU.f) ZU.p.cameraSet(oU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(MU(oU, UU)))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L29079-L38458` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L343-L344) · [Before (L29079-L38458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L29079-L38458)

```diff
-     }
-   },
-   42192: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => fV,
-       e: () => IV
-     });
-     var tV = PV(411),
-       pV = PV(42195);
-     const fV = {
-       "Maple Wood Planks": [{
-         requires: [{
-           items: tV.kd,
-           amt: 1
-         }],
-         produces: 4,
- ... (9364 more removed lines; see GitHub link above)
+       droppedCopy() {
+         this.counted(ZU.c.droppedCopies, 1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38460-L38475` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L346-L350) · [Before (L38460-L38475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38460-L38475)

```diff
-     }
- 
-     function ZV(VV, XV) {
-       return jV(VV, XV, 3)
-     }
- 
-     function cV(VV, XV) {
-       return {
-         [VV]: [{
-           requires: [{
-             items: [XV],
-             amt: 5
-           }],
-           produces: 3,
-           station: "Workbench"
-         }]
+       counted(UU, oU) {
+         if (0 === oU) return;
+         if (ZU.p.change(UU, oU), !this.topicOn) return;
+         const yU = this.tally;
+         UU === ZU.c.droppedCopies ? yU.dropped += oU : UU === ZU.c.stepsLost ? yU.lost += oU : yU.cameraSetsLost += oU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38477-L38488` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L352-L353) · [Before (L38477-L38488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38477-L38488)

```diff
-     }
- 
-     function bV(VV, XV) {
-       return {
-         [VV]: [{
-           requires: [{
-             items: [XV],
-             amt: 4
-           }],
-           produces: 1,
-           station: "Workbench"
-         }]
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38491-L38507` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L356) · [Before (L38491-L38507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38491-L38507)

```diff
- 
-     function kV(VV, XV) {
-       return jV(VV, XV, 2)
-     }
-   },
-   41842: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => tV.e
-     });
-     var tV = PV(219)
-   },
-   36230: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => tV,
-       e: () => pV
-     });
- ... (1 more removed lines; see GitHub link above)
+     let mU = null;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38510-L38511` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L359-L360) · [Before (L38510-L38511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38510-L38511)

```diff
-       var XV;
-       return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : VV
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return mU ??= new pU, mU.start(UU, oU), mU.record
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38524-L38528` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L363-L365) · [Before (L38524-L38528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38524-L38528)

```diff
-     function SV(VV, XV) {
-       let PV = IV.get(XV);
-       void 0 === PV && (PV = new Map, IV.set(XV, PV));
-       let pV = PV.get(VV);
-       return void 0 === pV && (pV = `${VV}${(0,tV.B)(XV)}`, PV.set(VV, pV)), pV
+     function wU() {
+       var UU;
+       null === (UU = mU) || void 0 === UU || UU.endTake()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38539-L38573` → after: `L369-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L369-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L369-L382) · [Before (L38539-L38573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38539-L38573)

```diff
-       const VV = () => (0, tV.C)();
-       return {
-         memoryBytes: () => (0, tV.u)().buffer.byteLength,
-         reserveUpFront: XV => VV().vc(XV),
-         reserveAhead: XV => VV().ac(XV),
-         setCeiling: XV => {
-           VV().Dc(XV)
-         },
-         lowWater: () => pV[VV().ec()] ?? "none",
-         stats: () => function(VV) {
-           const XV = new Uint32Array((0, tV.u)().buffer, VV, 17),
-             PV = VV => XV[VV] ?? 0,
-             pV = VV => ({
-               upFront: PV(VV),
-               ahead: PV(VV + 1),
-               onDemandInFrame: PV(VV + 2),
- ... (19 more removed lines; see GitHub link above)
+       var UU;
+       null === (UU = mU) || void 0 === UU || UU.droppedCopy()
+     }
+     async function FU(UU) {
+       var oU;
+       null === (oU = mU) || void 0 === oU || oU.takeRecords();
+       const {
+         clientHintsRead: qU,
+         debugDeviceLines: RU
+       } = await yU.e(38).then((() => yU(36204)));
+       await qU, ZU.p.save({
+         ...UU,
+         device: RU()
+       })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38576` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L385) · [Before (L38576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38576)

```diff
-   8121: (VV, XV, PV) => {
+   6298: (UU, oU, yU) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38578-L38579` → after: `L387-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L387-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L387-L411) · [Before (L38578-L38579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38578-L38579)

```diff
-       c: () => tV,
-       d: () => fV,
+       $: () => nU,
+       C: () => rU,
+       Cb: () => uU,
+       Eb: () => SU,
+       F: () => VU,
+       Fb: () => IU,
+       G: () => kU,
+       Hb: () => zU,
+       K: () => qU,
+       Lb: () => gU,
+       Mb: () => vU,
+       O: () => DU,
+       Qb: () => wU,
+       R: () => lU,
+       Rb: () => QU,
+       T: () => fU,
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38582-L38583` → after: `L415-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L415-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L415-L424) · [Before (L38582-L38583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38582-L38583)

```diff
-       j: () => jV,
-       m: () => ZV,
+       fc: () => jU,
+       hb: () => ZU,
+       hc: () => JU,
+       i: () => cU,
+       ib: () => CU,
+       jb: () => mU,
+       k: () => eU,
+       lc: () => GU,
+       mb: () => AU,
+       nc: () => XU,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L38585-L38612` → after: `L426-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L426-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/115.js#L426-L968) · [Before (L38585-L38612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/115.js#L38585-L38612)

```diff
-       r: () => gV
-     });
-     const tV = ["terrain", "liquid", "model", "sky"],
-       pV = "bloxdSkyLight",
-       fV = "bloxdSky",
-       IV = "bloxdDefaultSkyLight";
- 
-     function SV() {
-       const VV = [];
-       for (const XV of [!1, !0])
-         for (const PV of tV) VV.push({
-           strict: XV,
-           program: PV
-         });
-       return VV
-     }
- ... (12 more removed lines; see GitHub link above)
+       pb: () => bU,
+       pc: () => RU,
+       q: () => pU,
+       qc: () => iU,
+       s: () => OU,
+       tb: () => xU,
+       w: () => EU,
+       xb: () => HU,
+       z: () => aU,
+       zb: () => NU
+     });
+     const qU = 32,
+       RU = 33.333333333333336,
+       DU = {
+         AbiVersion: 0,
+         Status: 1,
+ ... (527 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/116.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/116.js#L4)

```diff
-   6303: (VV, XV, PV) => {
+   53838: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L6-L10` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/116.js#L6-L132) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/116.js#L6-L10)

```diff
-       Howl: () => pV.Howl,
-       Howler: () => pV.Howler,
-       musicOutput: () => sV,
-       readyAudioContext: () => YV,
-       whenAudioOutput: () => TV
+       DOCS_AGENT_PART_CHARS: () => go.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => go.g,
+       DOCS_LLMS_TXT_PATH: () => go.j,
+       DOCS_LLMS_TXT_URL: () => go.k,
+       ROOT_LLMS_TXT_PATH: () => go.o,
+       allGamemodeSettings: () => qU.c,
+       arcadeModeStaticConfig: () => mU.b,
+       arenaStaticConfig: () => Vo,
+       backroomsStaticConfig: () => Do.b,
+       battleBoxStaticConfig: () => no,
+       bedwarsStaticConfig: () => QU.b,
+       bloxdAggregatorConfig: () => kU.e,
+       bloxdPreprodAggregatorConfig: () => MU.b,
+       bloxdStagingAggregatorConfig: () => ZU.b,
+       bridgeBattleStaticConfig: () => LU.b,
+       captureTheFlagStaticConfig: () => mo,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L12-L17` → after: `L134-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L134-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/116.js#L134-L513) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/116.js#L12-L17)

```diff
-     var tV, pV = PV(6312),
-       fV = PV(5249),
-       IV = PV(5990);
-     const SV = pV.Howler;
- 
-     function gV() {
+     var qU = yU(996),
+       RU = yU(39398),
+       DU = yU(1311),
+       VU = yU(1345),
+       kU = yU(1303),
+       MU = yU(1289),
+       ZU = yU(1298),
+       nU = yU(1286),
+       TU = yU(1282),
+       hU = yU(1001),
+       PU = yU(1032),
+       pU = yU(1006),
+       mU = yU(1015),
+       CU = yU(1023),
+       wU = yU(1026),
+       KU = yU(1038),
+ ... (364 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L19-L140` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/116.js#L515-L516) · [Before (L19-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/116.js#L19-L140)

```diff
-       if (SV.ctx || !SV.usingWebAudio || "undefined" === typeof AudioContext || !(0, IV.j)()) return;
-       const PV = navigator.audioSession;
-       let tV;
-       "auto" === (null === PV || void 0 === PV ? void 0 : PV.type) && (PV.type = "ambient");
-       try {
-         tV = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const pV = tV.createGain();
-       pV.gain.setValueAtTime(SV._muted ? 0 : null !== (VV = SV._volume) && void 0 !== VV ? VV : 1, tV.currentTime), pV.connect(tV.destination), SV.ctx = tV, SV.masterGain = pV, null === (XV = SV._setup) || void 0 === XV || XV.call(SV)
-     }
-     SV._mobileUnloaded = !0;
-     const jV = SV.volume.bind(pV.Howler);
- ... (106 more removed lines; see GitHub link above)
+       return null !== (oU = null === (yU = (0, qU.j)(UU)) || void 0 === yU ? void 0 : yU.defaultListedVariation) && void 0 !== oU ? oU : UU
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [116, 117];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L5-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L5-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L5-L996) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L4)

```diff
-   39224: (VV, XV, PV) => {
+   42242: (UU, oU, yU) => {
+     var qU = {
+       "./bedwars/bedwarsClient": 42249,
+       "./bridgeBattle/bridgeBattleClient": 42342,
+       "./buildAFactory2/buildAFactory2Client": 41402,
+       "./carDash/carDashClient": 42349,
+       "./classic/classicClient": 42352,
+       "./classic/smp2/smp2Client": 42355,
+       "./clutch/clutchClient": 42374,
+       "./containmentBreach/containmentBreachClient": 42378,
+       "./cooking/cookingClient": 42520,
+       "./defusal/defusalClient": 42528,
+       "./frontline/frontlineClient": 42536,
+       "./goalRush/goalRushClient": 42557,
+       "./greenville/greenvilleClient": 42560,
+       "./hideseek/hideseekClient": 42596,
+ ... (976 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L6-L7` → after: `L998-L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L998-L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L998-L28310) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L6-L7)

```diff
-       countDecodesAs: () => cV,
-       decodedAudio: () => bV
+       BloxdWasmFetchError: () => rV.d,
+       BloxdWasmHttpError: () => rV.g,
+       BloxdWasmIntegrityError: () => rV.k,
+       BloxdWasmTimeoutError: () => rV.o,
+       MAX_RETRY_AFTER_MS: () => rV.t,
+       PROMISE_HOOK_CODES: () => aV.e,
+       RETRY_DELAYS_MS: () => rV.w,
+       STALL_TIMEOUT_MS: () => rV.z,
+       WASM_HOOKS_ENFORCED: () => YV.e,
+       WasmBufferView: () => GV.c,
+       bloxdTextureWasmUrl: () => JV.d,
+       bloxdWasmCore: () => sV.e,
+       compileBloxdTextureWasm: () => JV.g,
+       compileBloxdWasmAhead: () => lV.e,
+       compileBloxdWasmBrowser: () => lV.f,
+       describeBloxdWasmFailure: () => FV.g,
+ ... (27297 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L9-L19` → after: `L28312-L28329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28312-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28312-L28329) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L9-L19)

```diff
-     var tV = PV(4636),
-       pV = PV(6303);
-     const fV = pV.Howler,
-       IV = new Map;
-     let SV = 0;
-     const gV = {
-         song: 0,
-         sound: 0
-       },
-       jV = new WeakMap,
-       ZV = new WeakSet;
+     var qU = yU(42759);
+     const RU = 6144,
+       DU = 64;
+     let VU = !0;
+     const kU = new WeakMap;
+     let MU = !0;
+ 
+     function ZU() {
+       return MU
+     }
+ 
+     function nU(UU) {
+       MU = UU
+     }
+ 
+     function TU(UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L22` → after: `L28332-L28338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28332-L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28332-L28338) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L22)

```diff
-       return jV.set(VV, XV), VV
+       oU ? kU.set(UU, oU) : kU.delete(UU)
+     }
+     const PU = new WeakMap;
+     let pU = 0;
+ 
+     function mU(UU) {
+       return PU.get(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L26-L29` → after: `L28342-L28426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28342-L28426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28342-L28426) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L26-L29)

```diff
-       return {
-         bytes: SV,
-         songsDecoded: gV.song,
-         soundsDecoded: gV.sound
+       return pU
+     }
+ 
+     function wU(UU, oU) {
+       void 0 === oU ? PU.delete(UU) : PU.set(UU, oU), pU++
+     }
+     class KU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RU;
+         this.slots = UU, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.XyU = new Set, this.coords = void 0, this.AZ = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
+         const oU = Math.min(UU, 64);
+         this.visible = new Uint8Array(oU).fill(1), this.recorded = new Uint8Array(oU).fill(1), this.keys = new Float64Array(oU).fill(-1), this.coords = new Int32Array(3 * oU), this.AZ = new Uint8Array(oU)
+       }
+       aY(UU) {
+         const oU = UU._objectCullSlot;
+         if (void 0 !== oU) return oU;
+ ... (69 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L34-L52` → after: `L28431-L28506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28431-L28506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28431-L28506) · [Before (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L34-L52)

```diff
-       if (ZV.has(VV)) return;
-       ZV.add(VV);
-       const XV = 1 === VV.decodeAudioData.length,
-         PV = VV.decodeAudioData.bind(VV);
-       VV.decodeAudioData = (VV, tV, pV) => {
-         const ZV = VV => {
-           const XV = fV._howls.filter((VV => "loaded" !== VV._state));
-           try {
-             null === tV || void 0 === tV || tV(VV)
-           } finally {
-             const PV = XV.find((VV => "loaded" === VV._state));
-             void 0 !== PV && "string" === typeof PV._src && function(VV, XV, PV) {
-               var tV;
-               SV += PV - (null !== (tV = IV.get(XV)) && void 0 !== tV ? tV : 0), IV.set(XV, PV);
-               const pV = jV.get(VV);
-               void 0 !== pV && gV[pV]++
- ... (3 more removed lines; see GitHub link above)
+       var oU;
+       return null === (oU = UU.im) || void 0 === oU ? void 0 : oU.AyU
+     }
+ 
+     function eU(UU, oU, yU, qU, RU, DU) {
+       let VU = 0,
+         kU = !1,
+         MU = 0,
+         ZU = 0,
+         nU = 0;
+       for (let TU = 0; TU < yU; TU++) {
+         const yU = oU[TU];
+         1 === qU[UU[TU]] && (kU && nU - ZU <= RU || (kU && (DU[2 * VU] = MU, DU[2 * VU + 1] = ZU - MU, VU++), kU = !0, MU = nU), ZU = yU), nU = yU
+       }
+       if (kU) {
+         if (0 === VU && 0 === MU && ZU === nU) return -1;
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L54-L58` → after: `L28508-L28516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28508-L28516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28508-L28516) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L54-L58)

```diff
-         if (!XV) return PV(VV, ZV, pV);
-         const cV = PV(VV).then(ZV);
-         return cV.catch((VV => {
-           null === pV || void 0 === pV || pV(VV)
-         })), cV
+       for (let RU = 0; RU + 2 < oU.length; RU += 3) {
+         const UU = oU[RU],
+           DU = oU[RU + 1],
+           VU = oU[RU + 2];
+         yU.x = Math.min(yU.x, UU), yU.y = Math.min(yU.y, DU), yU.z = Math.min(yU.z, VU), qU.x = Math.max(qU.x, UU), qU.y = Math.max(qU.y, DU), qU.z = Math.max(qU.z, VU)
+       }
+       return {
+         min: yU,
+         max: qU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L77-L83` → after: `L28520-L28525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28520-L28525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28520-L28525) · [Before (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L77-L83)

```diff
-   6303: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       Howl: () => pV.Howl,
-       Howler: () => pV.Howler,
-       musicOutput: () => sV,
-       readyAudioContext: () => YV,
-       whenAudioOutput: () => TV
+   41719: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       g: () => RU,
+       i: () => MU,
+       j: () => TU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L85-L88` → after: `L28527-L28537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28527-L28537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28527-L28537) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L85-L88)

```diff
-     var tV, pV = PV(6312),
-       fV = PV(5249),
-       IV = PV(5990);
-     const SV = pV.Howler;
+     var qU = yU(40077);
+     const RU = 0,
+       DU = 3,
+       VU = 4,
+       kU = new Map([
+         [RU, qU.c.ALPHA_ONEONE],
+         [1, qU.c.ALPHA_COMBINE],
+         [2, qU.c.ALPHA_ADD],
+         [DU, qU.c.ALPHA_MULTIPLY],
+         [-1, qU.c.ALPHA_SUBTRACT]
+       ]);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L90-L101` → after: `L28539-L28612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28539-L28612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28539-L28612) · [Before (L90-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L90-L101)

```diff
-     function gV() {
-       var VV, XV;
-       if (SV.ctx || !SV.usingWebAudio || "undefined" === typeof AudioContext || !(0, IV.j)()) return;
-       const PV = navigator.audioSession;
-       let tV;
-       "auto" === (null === PV || void 0 === PV ? void 0 : PV.type) && (PV.type = "ambient");
-       try {
-         tV = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+     function MU(UU) {
+       var oU;
+       return null !== (oU = kU.get(UU)) && void 0 !== oU ? oU : UU
+     }
+     const ZU = [DU, 2],
+       nU = new Map;
+ 
+     function TU(UU) {
+       if (UU === VU) return ZU;
+       let oU = nU.get(UU);
+       return oU || (oU = [UU], nU.set(UU, oU)), oU
+     }
+   },
+   41757: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => ZU,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L106-L119` → after: `L28615-L28636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28615-L28636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28615-L28636) · [Before (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L106-L119)

```diff
-     SV._mobileUnloaded = !0;
-     const jV = SV.volume.bind(pV.Howler);
-     SV.volume = function() {
-       return gV(), jV(...arguments)
-     };
-     const ZV = SV.mute.bind(pV.Howler);
-     SV.mute = VV => (gV(), ZV(VV));
-     const cV = pV.Howl.prototype,
-       bV = cV.init;
-     cV.init = function(VV) {
-       return gV(), bV.call(this, VV)
-     };
-     let kV = [];
-     const LV = SV._setup;
+   },
+   41771: (UU, oU, yU) => {
+     yU.d(oU, {
+       B: () => mU,
+       c: () => MU,
+       f: () => VU,
+       i: () => DU,
+       l: () => kU,
+       p: () => ZU,
+       q: () => qU,
+       s: () => pU,
+       w: () => TU,
+       x: () => nU,
+       z: () => hU
+     });
+     const qU = [128, 64, 128],
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L122` → after: `L28639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28639) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L122)

```diff
-       SV.ctx && SV.masterGain ? VV() : kV.push(VV)
+       return [Math.floor(UU[0]) - RU[0], Math.floor(UU[1]) - RU[1], Math.floor(UU[2]) - RU[2]]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L125-L128` → after: `L28642-L28659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28642-L28659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28642-L28659) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L125-L128)

```diff
-     function wV() {
-       for (; SV._html5AudioPool.length < SV.html5PoolSize;) {
-         const VV = new Audio;
-         VV._unlocked = !0, SV._releaseHtml5Audio(VV)
+     function TU(UU, oU) {
+       const yU = qU,
+         RU = {
+           lo: [0, 0, 0],
+           size: [yU[0], yU[1], yU[2]]
+         };
+       if (!UU) return [RU];
+       const DU = [];
+       for (let qU = 0; qU < 3; qU++) {
+         const VU = oU[qU] - UU[qU];
+         if (Math.abs(VU) >= yU[qU]) return [RU];
+         if (0 === VU) continue;
+         const kU = [0, 0, 0],
+           MU = [yU[0], yU[1], yU[2]];
+         kU[qU] = VU > 0 ? yU[qU] - VU : 0, MU[qU] = Math.abs(VU), DU.push({
+           lo: kU,
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L130-L136` → after: `L28661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28661) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L130-L136)

```diff
-       for (const XV of SV._howls)
-         if (!XV._webAudio)
-           for (const PV of XV._getSoundIds()) {
-             var VV;
-             const tV = null === (VV = XV._soundById(PV)) || void 0 === VV ? void 0 : VV._node;
-             tV && !tV._unlocked && (tV._unlocked = !0, tV.load())
-           }
+       return DU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L138-L146` → after: `L28663-L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28663-L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28663-L28720) · [Before (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L138-L146)

```diff
-     SV._setup = function() {
-       if (null === LV || void 0 === LV || LV.call(this), SV.ctx && SV.masterGain && kV.length > 0) {
-         const XV = kV;
-         kV = [];
-         for (const PV of XV) try {
-           PV()
-         } catch (VV) {
-           console.error("Audio output waiter failed", VV)
-         }
+ 
+     function hU(UU, oU) {
+       const yU = qU,
+         RU = yU[0] / DU,
+         VU = oU * RU - UU[0] & yU[0] - 1,
+         kU = Math.min(RU, yU[0] - VU),
+         MU = [{
+           lo: [VU, 0, 0],
+           size: [kU, yU[1], yU[2]]
+         }];
+       return kU < RU && MU.push({
+         lo: [0, 0, 0],
+         size: [RU - kU, yU[1], yU[2]]
+       }), MU
+     }
+     const PU = [-.5590169943749475, .8090169943749475, -.18163563200134025];
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L148-L164` → after: `L28722-L28741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28722-L28741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28722-L28741) · [Before (L148-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L148-L164)

```diff
-     }, (0, IV.j)() && (SV._unlockAudio = () => {
-       const VV = SV.ctx;
-       if (SV._audioUnlocked || !VV) return;
-       SV.autoUnlock = !1;
-       const XV = VV.createBuffer(1, 1, 22050);
-       SV._scratchBuffer = XV;
-       const PV = new AbortController;
-       let tV = "afterPaint";
-       const pV = () => {
-           var tV;
-           if (SV._audioUnlocked) return;
-           null === (tV = SV._autoResume) || void 0 === tV || tV.call(SV);
-           const pV = VV.createBufferSource();
-           pV.buffer = XV, pV.connect(VV.destination), pV.start(0), VV.resume().catch((() => {})), pV.onended = () => {
-             pV.disconnect(0), SV._audioUnlocked = !0, PV.abort();
-             for (const VV of SV._howls) VV._emit("unlock")
- ... (1 more removed lines; see GitHub link above)
+       return !0
+     }
+     yU.d(oU, {
+       b: () => DU,
+       e: () => qU
+     })
+   },
+   41765: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       g: () => DU,
+       j: () => qU
+     });
+     const qU = {
+         texture: 20,
+         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L166-L167` → after: `L28743-L28744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28743-L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28743-L28744) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L166-L167)

```diff
-         gV = () => {
-           wV(), pV()
+         entries: {
+           bake: "bloxdSkyCellsBake"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L169-L184` → after: `L28746-L28764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28746-L28764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28746-L28764) · [Before (L169-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L169-L184)

```diff
-         jV = XV => {
-           if (wV(), "inTap" === tV) {
-             if ("running" === VV.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), pV()
-           } else "afterPaint" === tV && (tV = "queued", (0, fV.b)(XV.timeStamp, (() => {
-             tV = "inTap", pV()
-           })))
-         };
-       for (const fV of ["touchstart", "touchend"]) document.addEventListener(fV, gV, {
-         capture: !0,
-         signal: PV.signal
-       });
-       for (const fV of IV.d) document.addEventListener(fV, jV, {
-         capture: !0,
-         signal: PV.signal
-       })
+         reach: {
+           texture: 21,
+           declaration: "@group(3) @binding(21) var bloxdSkyCellReachTexture: texture_2d<f32>;",
+           format: "rgba16float",
+           workgroups: 16,
+           entry: "bloxdSkyCellsReach",
+           bindings: {
+             values: 0,
+             out: 1
+           }
+         }
+       },
+       RU = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
+       DU = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
+   },
+   42621: (UU, oU, yU) => {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L186-L187` → after: `L28766-L28781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28766-L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28766-L28781) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L186-L187)

```diff
-     let nV = 0;
-     const eV = null === (tV = SV._autoSuspend) || void 0 === tV ? void 0 : tV.bind(pV.Howler);
+     var qU = yU(11120),
+       RU = yU(11148),
+       DU = yU(11155);
+     const VU = [0, 0, 0, 1, 1, 1],
+       kU = (0, RU.e)([
+         [2, 0, 2, 6, 6, 6]
+       ]),
+       MU = (0, RU.e)([
+         [3, 0, 3, 5, 5, 5]
+       ]),
+       ZU = (0, RU.e)([
+         [3, 3, 3, 5, 8, 5]
+       ]),
+       nU = [0, 1, 2, 3].map((UU => (0, RU.e)((0, RU.p)([
+         [3, 2, 0, 5, 7, 3]
+       ], UU))));
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L189-L190` → after: `L28783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28783) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L189-L190)

```diff
-     function sV() {
-       YV();
+     function TU(UU) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L192-L200` → after: `L28785-L28833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28785-L28833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28785-L28833) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L192-L200)

```diff
-         ctx: VV,
-         masterGain: XV
-       } = SV;
-       return VV && XV ? {
-         ctx: VV,
-         destination: XV,
-         holdAwake: VV => {
-           var XV, PV;
-           (nV += VV ? 1 : -1, VV) ? null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV): null === (PV = SV._autoSuspend) || void 0 === PV || PV.call(SV)
+         YC: oU,
+         model: yU,
+         blockModel: RU,
+         meta: TU
+       } = qU.i[UU];
+       return void 0 !== oU ? oU : "CentreCross" === yU ? kU : null !== RU && void 0 !== RU && RU.startsWith("torch") ? TU.halfblockPlacement === DU.b.side ? nU[TU.rot - 1] : TU.halfblockPlacement === DU.b.top ? ZU : MU : VU
+     }
+   },
+   42370: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       h: () => qU,
+       l: () => kU,
+       p: () => VU
+     });
+     const qU = ["starter_path", "portal_first"],
+ ... (33 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L202-L204` → after: `L28835-L28848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28835-L28848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28835-L28848) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L202-L204)

```diff
-         wake: () => {
-           var XV;
-           "running" !== VV.state && (null === (XV = SV._autoResume) || void 0 === XV || XV.call(SV), VV.resume().catch((() => {})))
+         portal_first: {
+           title: "First steps",
+           steps: [{
+             key: "portal",
+             goal: "portal",
+             text: "Jump into the portal to go out into the world",
+             icon: "Compass"
+           }, {
+             key: "logs",
+             goal: "logs",
+             amount: 3,
+             text: "Chop 3 logs",
+             icon: "Maple Log"
+           }]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L206` → after: `L28850-L28853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28850-L28853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28850-L28853) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L206)

```diff
-       } : null
+       };
+ 
+     function VU(UU) {
+       return "logs" === UU.goal ? UU.amount : 1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L209` → after: `L28884-L38323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28884-L38323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L28884-L38323) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L209)

```diff
-     function YV() {
+     function RU(UU) {
+       return qU && DU(UU), UU
+     }
+ 
+     function DU(UU) {
+       if ("object" === typeof UU && null !== UU && !Object.isFrozen(UU)) {
+         Object.freeze(UU);
+         for (const oU of Object.keys(UU)) DU(UU[oU])
+       }
+     }
+   },
+   42219: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU,
+       f: () => VU
+     });
+ ... (9424 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L211` → after: `L38325-L38425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR38325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L38325-L38425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/117.js#L38325-L38425) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/117.js#L211)

```diff
-       (SV.volume(), SV.ctx && SV.autoUnlock) && (null === (VV = SV._unlockAudio) || void 0 === VV || VV.call(SV))
+       return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : UU
+     }
+   },
+   42224: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU,
+       i: () => kU
+     });
+     var qU = yU(411),
+       RU = yU(5835);
+     const DU = new Set(RU.k),
+       VU = new Map;
+ 
+     function kU(UU, oU) {
+       let yU = VU.get(oU);
+       void 0 === yU && (yU = new Map, VU.set(oU, yU));
+ ... (85 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L2)

```diff
- export const ids = [116, 117, 118];
+ export const ids = [118];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L90)

```diff
-   39224: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       countDecodesAs: () => cV,
-       decodedAudio: () => bV
-     });
-     var tV = PV(4636),
-       pV = PV(6303);
-     const fV = pV.Howler,
-       IV = new Map;
-     let SV = 0;
-     const gV = {
-         song: 0,
-         sound: 0
-       },
-       jV = new WeakMap,
-       ZV = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   6353: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L98-L100` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L12-L14) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L98-L100)

```diff
-     var tV, pV = PV(6312),
-       fV = PV(5249),
-       IV = PV(5990);
+     var qU, RU = yU(6356),
+       DU = yU(5298),
+       VU = yU(6045);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L105` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L19) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L105)

```diff
-       if (SV.ctx || !SV.usingWebAudio || "undefined" === typeof AudioContext || !(0, IV.j)()) return;
+       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L117` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L31) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L117)

```diff
-       pV.gain.setValueAtTime(SV._muted ? 0 : null !== (VV = SV._volume) && void 0 !== VV ? VV : 1, tV.currentTime), pV.connect(tV.destination), SV.ctx = tV, SV.masterGain = pV, null === (XV = SV._setup) || void 0 === XV || XV.call(SV)
+       RU.gain.setValueAtTime(kU._muted ? 0 : null !== (UU = kU._volume) && void 0 !== UU ? UU : 1, qU.currentTime), RU.connect(qU.destination), kU.ctx = qU, kU.masterGain = RU, null === (oU = kU._setup) || void 0 === oU || oU.call(kU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L161` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L75) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L161)

```diff
-     }, (0, IV.j)() && (SV._unlockAudio = () => {
+     }, (0, VU.l)() && (kU._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L186` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L100) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L186)

```diff
-           } else "afterPaint" === tV && (tV = "queued", (0, fV.b)(XV.timeStamp, (() => {
+           } else "afterPaint" === qU && (qU = "queued", (0, DU.c)(oU.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L194` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/118.js#L108) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/118.js#L194)

```diff
-       for (const fV of IV.d) document.addEventListener(fV, jV, {
+       for (const DU of VU.e) document.addEventListener(DU, ZU, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L3)

```diff
- export const ids = [119];
+ export const ids = [118, 119];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L5-L68)

```diff
-   6312: (VV, XV, PV) => {
-     var tV;
-     ! function() {
-       var pV = function() {
-         this.init()
-       };
-       pV.prototype = {
-         init: function() {
-           var VV = this || fV;
-           return VV._counter = 1e3, VV._html5AudioPool = [], VV.html5PoolSize = 10, VV._codecs = {}, VV._howls = [], VV._muted = !1, VV._volume = 1, VV._canPlayEvent = "canplaythrough", VV._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, V … [truncated]
-         },
-         volume: function(VV) {
-           var XV = this || fV;
-           if (VV = parseFloat(VV), XV.ctx || kV(), "undefined" !== typeof VV && VV >= 0 && VV <= 1) {
-             if (XV._volume = VV, XV._muted) return XV;
-             XV.usingWebAudio && XV.masterGain.gain.setValueAtTime(VV, fV.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   39257: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       countDecodesAs: () => TU,
+       decodedAudio: () => hU
+     });
+     var qU = yU(4671),
+       RU = yU(6353);
+     const DU = RU.Howler,
+       VU = new Map;
+     let kU = 0;
+     const MU = {
+         song: 0,
+         sound: 0
+       },
+       ZU = new WeakMap,
+       nU = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L70-L125` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L42-L50) · [Before (L70-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L70-L125)

```diff
-             XV = "undefined" !== typeof Audio ? new Audio : null
-           } catch (ZV) {
-             return VV
-           }
-           if (!XV || "function" !== typeof XV.canPlayType) return VV;
-           var PV = XV.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             tV = VV._navigator ? VV._navigator.userAgent : "",
-             pV = tV.match(/OPR\/([0-6].)/g),
-             IV = pV && parseInt(pV[0].split("/")[1], 10) < 33,
-             SV = -1 !== tV.indexOf("Safari") && -1 === tV.indexOf("Chrome"),
-             gV = tV.match(/Version\/(.*?) /),
-             jV = SV && gV && parseInt(gV[1], 10) < 15;
-           return VV._codecs = {
-             mp3: !(IV || !PV && !XV.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!PV,
-             opus: !!XV.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (40 more removed lines; see GitHub link above)
+             null === qU || void 0 === qU || qU(UU)
+           } finally {
+             const yU = oU.find((UU => "loaded" === UU._state));
+             void 0 !== yU && "string" === typeof yU._src && function(UU, oU, yU) {
+               var qU;
+               kU += yU - (null !== (qU = VU.get(oU)) && void 0 !== qU ? qU : 0), VU.set(oU, yU);
+               const RU = ZU.get(UU);
+               void 0 !== RU && MU[RU]++
+             }(yU, yU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L378-L669` → after: `L53-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L53-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L53-L145) · [Before (L378-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L378-L669)

```diff
-         },
-         fade: function(VV, XV, PV, tV) {
-           var pV = this;
-           if ("loaded" !== pV._state || pV._playLock) return pV._queue.push({
-             event: "fade",
-             action: function() {
-               pV.fade(VV, XV, PV, tV)
-             }
-           }), pV;
-           VV = Math.min(Math.max(0, parseFloat(VV)), 1), XV = Math.min(Math.max(0, parseFloat(XV)), 1), PV = parseFloat(PV), pV.volume(VV, tV);
-           for (var IV = pV._getSoundIds(tV), SV = 0; SV < IV.length; SV++) {
-             var gV = pV._soundById(IV[SV]);
-             if (gV) {
-               if (tV || pV._stopFade(IV[SV]), pV._webAudio && !gV._muted) {
-                 var jV = fV.ctx.currentTime,
-                   ZV = jV + PV / 1e3;
- ... (276 more removed lines; see GitHub link above)
+         };
+         if (!oU) return yU(UU, nU, RU);
+         const TU = yU(UU).then(nU);
+         return TU.catch((UU => {
+           null === RU || void 0 === RU || RU(UU)
+         })), TU
+       }
+     }(0, qU.f)(hU);
+     const pU = RU.Howl.prototype,
+       mU = pU.init;
+     pU.init = function(UU) {
+       return RU.Howler.volume(), DU.ctx && PU(DU.ctx), mU.call(this, UU)
+     };
+     const CU = pU.unload;
+     pU.unload = function() {
+       const UU = this._src,
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L671-L728` → after: `L147-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L147-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L147-L175) · [Before (L671-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L671-L728)

```diff
-       };
-       var gV = {},
-         jV = function(VV) {
-           var XV = VV._src;
-           if (gV[XV]) return VV._duration = gV[XV].duration, void bV(VV);
-           if (/^data:[^;]+;base64,/.test(XV)) {
-             for (var PV = atob(XV.split(",")[1]), tV = new Uint8Array(PV.length), pV = 0; pV < PV.length; ++pV) tV[pV] = PV.charCodeAt(pV);
-             cV(tV.buffer, VV)
-           } else {
-             var fV = new XMLHttpRequest;
-             fV.open(VV._xhr.method, XV, !0), fV.withCredentials = VV._xhr.withCredentials, fV.responseType = "arraybuffer", VV._xhr.headers && Object.keys(VV._xhr.headers).forEach((function(XV) {
-               fV.setRequestHeader(XV, VV._xhr.headers[XV])
-             })), fV.onload = function() {
-               var XV = (fV.status + "")[0];
-               "0" === XV || "2" === XV || "3" === XV ? cV(fV.response, VV) : VV._emit("loaderror", null, "Failed loading audio file with status: " + fV.status + ".")
-             }, fV.onerror = function() {
- ... (42 more removed lines; see GitHub link above)
+       }
+     }, (0, VU.l)() && (kU._unlockAudio = () => {
+       const UU = kU.ctx;
+       if (kU._audioUnlocked || !UU) return;
+       kU.autoUnlock = !1;
+       const oU = UU.createBuffer(1, 1, 22050);
+       kU._scratchBuffer = oU;
+       const yU = new AbortController;
+       let qU = "afterPaint";
+       const RU = () => {
+           var qU;
+           if (kU._audioUnlocked) return;
+           null === (qU = kU._autoResume) || void 0 === qU || qU.call(kU);
+           const RU = UU.createBufferSource();
+           RU.buffer = oU, RU.connect(UU.destination), RU.start(0), UU.resume().catch((() => {})), RU.onended = () => {
+             RU.disconnect(0), kU._audioUnlocked = !0, yU.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L730-L733` → after: `L177-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L177-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L177-L204) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L730-L733)

```diff
-       void 0 === (tV = function() {
-         return {
-           Howler: fV,
-           Howl: IV
+       for (const DU of ["touchstart", "touchend"]) document.addEventListener(DU, MU, {
+         capture: !0,
+         signal: yU.signal
+       });
+       for (const DU of VU.e) document.addEventListener(DU, ZU, {
+         capture: !0,
+         signal: yU.signal
+       })
+     });
+     let wU = 0;
+     const KU = null === (qU = kU._autoSuspend) || void 0 === qU ? void 0 : qU.bind(RU.Howler);
+ 
+     function FU() {
+       eU();
+       const {
+         ctx: UU,
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L735-L737` → after: `L206-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L206-L209) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L735-L737)

```diff
-       }.apply(XV, [])) || (VV.exports = tV), XV.Howler = fV, XV.Howl = IV, "undefined" !== typeof PV.g ? (PV.g.HowlerGlobal = pV, PV.g.Howler = fV, PV.g.Howl = IV, PV.g.Sound = SV) : "undefined" !== typeof window && (window.HowlerGlobal = pV, window.Howler = fV, window.Howl = IV, … [truncated]
-     }(),
-     function() {
+       } : null
+     }
+ 
+     function eU() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L739-L893` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/119.js#L211-L213) · [Before (L739-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/119.js#L739-L893)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(VV) {
-         var XV = this;
-         if (!XV.ctx || !XV.ctx.listener) return XV;
-         for (var PV = XV._howls.length - 1; PV >= 0; PV--) XV._howls[PV].stereo(VV);
-         return XV
-       }, HowlerGlobal.prototype.pos = function(VV, XV, PV) {
-         var tV = this;
-         return tV.ctx && tV.ctx.listener ? (XV = "number" !== typeof XV ? tV._pos[1] : XV, PV = "number" !== typeof PV ? tV._pos[2] : PV, "number" !== typeof VV ? tV._pos : (tV._pos = [VV, XV, PV], "undefined" !== typeof tV.ctx.listener.positionX ? (tV.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(VV, XV, PV, tV, pV, fV) {
-         var IV = this;
-         if (!IV.ctx || !IV.ctx.listener) return IV;
-         var SV = IV._orientation;
-         return XV = "number" !== typeof XV ? SV[1] : XV, PV = "number" !== typeof PV ? SV[2] : PV, tV = "number" !== typeof tV ? SV[3] : tV, pV = "number" !== typeof pV ? SV[4] : pV, fV = "number" !== typeof fV ? SV[5] : fV, "number" !== typeof VV ? SV : (IV._orientation = [VV, X … [truncated]
-       }, Howl.prototype.init = (VV = Howl.prototype.init, function(XV) {
-         var PV = this;
-         return PV._orientation = XV.orientation || [1, 0, 0], PV._stereo = XV.stereo || null, PV._pos = XV.pos || null, PV._pannerAttr = {
- ... (139 more removed lines; see GitHub link above)
+       (kU.volume(), kU.ctx && kU.autoUnlock) && (null === (UU = kU._unlockAudio) || void 0 === UU || UU.call(kU))
+     }
+     KU && (kU._autoSuspend = () => wU > 0 ? RU.Howler : KU())
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [120];
+ export const ids = [118, 119, 120];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/120.js#L4)

```diff
-   6323: (VV, XV, PV) => {
+   39257: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L6-L39` → after: `L6-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L6-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/120.js#L6-L244) · [Before (L6-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/120.js#L6-L39)

```diff
-       default: () => YV
-     });
-     var tV = PV(1807),
-       pV = PV(70),
-       fV = PV(1338),
-       IV = PV(1270),
-       SV = PV(1267),
-       gV = PV(2506),
-       jV = PV(1799),
-       ZV = PV(1593),
-       cV = PV(1259),
-       bV = PV(24),
-       kV = PV(1736),
-       LV = PV(1596),
-       TV = PV(4031),
-       wV = PV(1826),
- ... (18 more removed lines; see GitHub link above)
+       countDecodesAs: () => TU,
+       decodedAudio: () => hU
+     });
+     var qU = yU(4671),
+       RU = yU(6353);
+     const DU = RU.Howler,
+       VU = new Map;
+     let kU = 0;
+     const MU = {
+         song: 0,
+         sound: 0
+       },
+       ZU = new WeakMap,
+       nU = new WeakSet;
+ 
+     function TU(UU, oU) {
+ ... (223 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L41-L42` → after: `L246-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L246-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/120.js#L246-L404) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/120.js#L41-L42)

```diff
- 
-     function YV() {
+       kU(0)
+     }
+     yU.d(oU, {
+       b: () => qU
+     })
+   },
+   39272: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     const qU = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
+   },
+   39304: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       f: () => kU,
+ ... (143 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L44-L113` → after: `L406-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L406-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/120.js#L406-L535) · [Before (L44-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/120.js#L44-L113)

```diff
-         t: VV
-       } = (0, fV.F)(), XV = (0, jV.useNavigatePreserveSearch)(), PV = (0, tV.s)(), {
-         isUserContextUpdating: YV
-       } = (0, IV.d)(), UV = (0, gV.e)("studio"), CV = (0, SV.k)(), lV = (EV = PV.pathname).startsWith(wV.y) ? null : EV.startsWith(sV.docs) ? "docs" : EV.startsWith(sV.leaderboard) ? "leaderboard" : "myGames";
-       var EV;
-       const OV = function(VV) {
-         if (!VV.startsWith(wV.y)) return {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         };
-         const XV = (0, jV.getPreviousLocation)();
-         return {
-           title: "general:back",
-           icon: "arrow-left",
-           to: null !== XV && XV.startsWith(sV.myGames) ? -1 : sV.myGames
- ... (54 more removed lines; see GitHub link above)
+         ctx: oU,
+         masterGain: yU
+       } = RU.Howler;
+       if (!oU || !yU) return hU = !1, void((0, qU.n)("audio") && (0, qU.j)("audio", `water: no audio output yet, not muffled (${UU?"under":"out"})`));
+       hU = UU, null !== PU && (clearTimeout(PU), PU = null), nU && nU.context === oU && TU || (nU = oU.createBiquadFilter(), nU.type = "lowpass", nU.Q.value = VU, TU = !1);
+       const CU = nU.frequency,
+         wU = oU.currentTime;
+       if (CU.cancelScheduledValues(wU), UU) return TU ? CU.setValueAtTime(CU.value, wU) : (CU.setValueAtTime(mU(oU), wU), nU.connect(oU.destination), yU.connect(nU), FU(yU, oU.destination), TU = !0, (0, qU.n)("audio") && (0, qU.j)("audio", `water: low-pass in the graph (context $ … [truncated]
+       CU.setValueAtTime(CU.value, wU), CU.exponentialRampToValueAtTime(mU(oU), wU + MU), PU = setTimeout(KU, 1e3 * MU + ZU)
+     }
+ 
+     function wU() {
+       pU = !1, hU = !1, null !== PU && (clearTimeout(PU), PU = null), KU()
+     }
+ 
+     function KU() {
+ ... (114 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L116` → after: `L5-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/121.js#L5-L27) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L116)

```diff
-   6345: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => bV
-     });
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(1596),
-       IV = PV(1593),
-       SV = PV(5337),
-       gV = PV(146),
-       jV = PV(4300),
-       ZV = PV(5357),
-       cV = PV(1452);
- 
-     function bV(VV) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+   6356: (UU, oU, yU) => {
+     var qU;
+     ! function() {
+       var RU = function() {
+         this.init()
+       };
+       RU.prototype = {
+         init: function() {
+           var UU = this || DU;
+           return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, U … [truncated]
+         },
+         volume: function(UU) {
+           var oU = this || DU;
+           if (UU = parseFloat(UU), oU.ctx || PU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
+             if (oU._volume = UU, oU._muted) return oU;
+             oU.usingWebAudio && oU.masterGain.gain.setValueAtTime(UU, DU.ctx.currentTime);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L118-L229` → after: `L29-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L29-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/121.js#L29-L830) · [Before (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/121.js#L118-L229)

```diff
-         })]
-       })
-     }
- 
-     function OV() {
-       const {
-         t: VV
-       } = (0, jV.F)(), XV = (0, wV.useNavigatePreserveSearch)(), {
-         userContext: PV,
-         isUserContextUpdating: pV
-       } = (0, ZV.d)(), {
-         isCreating: sV,
-         create: YV
-       } = (0, nV.h)(), [OV, FV] = (0, tV.useState)(null), [KV, rV] = (0, tV.useState)(null), [WV, dV] = (0, tV.useState)(!1);
-       (0, tV.useEffect)((() => {
-         pV || (dV(!1), cV.e.getPublishedGamePreviews(PV, {
- ... (96 more removed lines; see GitHub link above)
+           return oU._volume
+         },
+         mute: function(UU) {
+           var oU = this || DU;
+           oU.ctx || PU(), oU._muted = UU, oU.usingWebAudio && oU.masterGain.gain.setValueAtTime(UU ? 0 : oU._volume, DU.ctx.currentTime);
+           for (var yU = 0; yU < oU._howls.length; yU++)
+             if (!oU._howls[yU]._webAudio)
+               for (var qU = oU._howls[yU]._getSoundIds(), RU = 0; RU < qU.length; RU++) {
+                 var VU = oU._howls[yU]._soundById(qU[RU]);
+                 VU && VU._node && (VU._node.muted = !!UU || VU._muted)
+               }
+           return oU
+         },
+         stop: function() {
+           for (var UU = this || DU, oU = 0; oU < UU._howls.length; oU++) UU._howls[oU].stop();
+           return UU
+ ... (786 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L231-L294` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/121.js#L832-L858) · [Before (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/121.js#L231-L294)

```diff
-         }), uV && (0, lV.jsx)(EV, {})]
-       })
-     }
-   },
-   6354: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => IV,
-       f: () => fV
-     });
-     var tV = PV(1826),
-       pV = PV(1452);
- 
-     function fV(VV) {
-       let {
-         thumbnail: XV,
-         name: PV
- ... (48 more removed lines; see GitHub link above)
+         }
+         return DU
+       }, Howl.prototype.pannerAttr = function() {
+         var UU, yU, qU, RU = this,
+           DU = arguments;
+         if (!RU._webAudio) return RU;
+         if (0 === DU.length) return RU._pannerAttr;
+         if (1 === DU.length) {
+           if ("object" !== typeof DU[0]) return (qU = RU._soundById(parseInt(DU[0], 10))) ? qU._pannerAttr : RU._pannerAttr;
+           UU = DU[0], "undefined" === typeof yU && (UU.pannerAttr || (UU.pannerAttr = {
+             coneInnerAngle: UU.coneInnerAngle,
+             coneOuterAngle: UU.coneOuterAngle,
+             coneOuterGain: UU.coneOuterGain,
+             distanceModel: UU.distanceModel,
+             maxDistance: UU.maxDistance,
+             refDistance: UU.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L296-L304` → after: `L860-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/121.js#L860-L894) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/121.js#L296-L304)

```diff
-         }), (0, IV.jsx)("tbody", {
-           children: PV.map(((VV, XV) => (0, IV.jsx)(tV.Fragment, {
-             children: SV(VV, XV)
-           }, pV(VV))))
-         })]
-       })
-     }
-   },
-   6339: () => {}
+         } else 2 === DU.length && (UU = DU[0], yU = parseInt(DU[1], 10));
+         for (var VU = RU._getSoundIds(yU), kU = 0; kU < VU.length; kU++)
+           if (qU = RU._soundById(VU[kU])) {
+             var MU = qU._pannerAttr;
+             MU = {
+               coneInnerAngle: "undefined" !== typeof UU.coneInnerAngle ? UU.coneInnerAngle : MU.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof UU.coneOuterAngle ? UU.coneOuterAngle : MU.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof UU.coneOuterGain ? UU.coneOuterGain : MU.coneOuterGain,
+               distanceModel: "undefined" !== typeof UU.distanceModel ? UU.distanceModel : MU.distanceModel,
+               maxDistance: "undefined" !== typeof UU.maxDistance ? UU.maxDistance : MU.maxDistance,
+               refDistance: "undefined" !== typeof UU.refDistance ? UU.refDistance : MU.refDistance,
+               rolloffFactor: "undefined" !== typeof UU.rolloffFactor ? UU.rolloffFactor : MU.rolloffFactor,
+               panningModel: "undefined" !== typeof UU.panningModel ? UU.panningModel : MU.panningModel
+             };
+             var ZU = qU._panner;
+             ZU ? (ZU.coneInnerAngle = MU.coneInnerAngle, ZU.coneOuterAngle = MU.coneOuterAngle, ZU.coneOuterGain = MU.coneOuterGain, ZU.distanceModel = MU.distanceModel, ZU.maxDistance = MU.maxDistance, ZU.refDistance = MU.refDistance, ZU.rolloffFactor = MU.rolloffFactor, ZU.pann … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/122.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/122.js#L4-L6)

```diff
-   6345: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => bV
+   6365: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => eU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L8-L16` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/122.js#L8-L40) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/122.js#L8-L16)

```diff
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(1596),
-       IV = PV(1593),
-       SV = PV(5337),
-       gV = PV(146),
-       jV = PV(4300),
-       ZV = PV(5357),
-       cV = PV(1452);
+     var qU = yU(1877),
+       RU = yU(68),
+       DU = yU(1440),
+       VU = yU(1369),
+       kU = yU(1361),
+       MU = yU(2570),
+       ZU = yU(1870),
+       nU = yU(1812),
+       TU = yU(1356),
+       hU = yU(21),
+       PU = yU(1799),
+       pU = yU(1721),
+       mU = yU(4082),
+       CU = yU(1889),
+       wU = yU(1548);
+     const KU = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L18-L42` → after: `L42-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L42-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/122.js#L42-L108) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/122.js#L18-L42)

```diff
-     function bV(VV) {
-       let {
-         game: XV
-       } = VV;
-       const PV = (0, gV.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         tV = (0, jV.f)(XV, PV),
-         bV = (0, SV.d)(tV),
-         kV = void 0 !== bV.blurhash;
-       return (0, cV.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
-           loaderType: "Secondary"
-         }), !bV.failed && (null !== bV.src || kV) && (0, cV.jsx)("div", {
-           className: pV()("SchematicImage", ZV.j, {
-             SchematicImageFadeIn: bV.fadeIn && !kV
-           }),
- ... (9 more removed lines; see GitHub link above)
+     function eU() {
+       const {
+         t: UU
+       } = (0, DU.J)(), oU = (0, ZU.useNavigatePreserveSearch)(), yU = (0, qU.s)(), {
+         isUserContextUpdating: eU
+       } = (0, VU.c)(), lU = (0, MU.b)("studio"), sU = (0, kU.e)(), rU = (aU = yU.pathname).startsWith(CU.A) ? null : aU.startsWith(FU.docs) ? "docs" : aU.startsWith(FU.leaderboard) ? "leaderboard" : "myGames";
+       var aU;
+       const OU = function(UU) {
+         return UU.startsWith(CU.A) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: FU.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   6345: (VV, XV, PV) => {
+   6381: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L8)

```diff
-     var tV = PV(1250),
+     var qU = yU(1350),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L10-L16)

```diff
-       fV = PV(1596),
-       IV = PV(1593),
-       SV = PV(5337),
-       gV = PV(146),
-       jV = PV(4300),
-       ZV = PV(5357),
-       cV = PV(1452);
+       DU = yU(1721),
+       VU = yU(1812),
+       kU = yU(5414),
+       MU = yU(142),
+       ZU = yU(4347),
+       nU = yU(5430),
+       TU = yU(1548);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L23-L24)

```diff
-         tV = (0, jV.f)(XV, PV),
-         bV = (0, SV.d)(tV),
+         qU = (0, ZU.e)(oU, yU),
+         hU = (0, kU.f)(qU),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L28)

```diff
-         children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
+         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L31)

```diff
-           className: pV()("SchematicImage", ZV.j, {
+           className: RU()("SchematicImage", nU.i, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L34)

```diff
-           style: (0, ZV.f)(bV),
+           style: (0, nU.h)(hU),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L40)

```diff
-           children: (0, cV.jsx)(fV.e, {
+           children: (0, TU.jsx)(DU.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L47-L49)

```diff
-   6472: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => wV
+   6371: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => OU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L51-L52` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L51-L53) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L51-L52)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
+     yU(6377);
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L54-L72` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L55-L74) · [Before (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L54-L72)

```diff
-       IV = PV(6401),
-       SV = PV(1593),
-       gV = PV(1338),
-       jV = PV(4993),
-       ZV = PV(5112),
-       cV = PV(1596),
-       bV = PV(4996),
-       kV = PV(6476),
-       LV = PV(6482),
-       TV = PV(1452);
- 
-     function wV(VV) {
-       let {
-         folderName: XV,
-         onTexturePackUpdated: pV,
-         disabled: wV = !1,
- ... (3 more removed lines; see GitHub link above)
+       VU = yU(390),
+       kU = yU(1331),
+       MU = yU(1477),
+       ZU = yU(1440),
+       nU = yU(1369),
+       TU = yU(1860),
+       hU = yU(6381),
+       PU = yU(1799),
+       pU = yU(6385),
+       mU = yU(1812),
+       CU = yU(1870),
+       wU = yU(6004),
+       KU = yU(1721),
+       FU = yU(1311),
+       eU = yU(3935),
+       lU = yU(6392),
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L75-L86` → after: `L77-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L77-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L77-L116) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L75-L86)

```diff
-       } = (0, gV.F)(), [YV, UV] = (0, tV.useState)(!1), [CV, lV] = (0, tV.useState)(null), [EV, OV] = (0, tV.useState)(null), FV = (0, tV.useRef)(null);
-       async function KV(VV) {
-         UV(!0);
-         try {
-           const XV = await (0, jV.n)(VV);
-           if ("customGame" === eV && (0, ZV.n)(XV)) return void lV(sV(ZV.d));
-           if (void 0 !== nV) {
-             const VV = JSON.stringify(XV).length / 1048576;
-             if (VV > nV) return void lV(sV("customTexturePack:packTooBig", {
-               size: VV.toFixed(1),
-               max: nV
-             }))
+       } = (0, ZU.J)(), oU = (0, CU.useNavigatePreserveSearch)(), yU = (0, eU.q)(), RU = (0, qU.useMemo)((() => [...FU.d].sort(((oU, qU) => {
+         var RU, DU;
+         const VU = (null !== (RU = (0, eU.e)(qU, yU)) && void 0 !== RU ? RU : 0) - (null !== (DU = (0, eU.e)(oU, yU)) && void 0 !== DU ? DU : 0);
+         return 0 !== VU ? VU : (0, sU.s)(oU, UU).localeCompare((0, sU.s)(qU, UU))
+       }))), [yU, UU]);
+       return (0, rU.jsxs)(rU.Fragment, {
+         children: [(0, rU.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, rU.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: UU("studio:firstPartyGames")
+           })
+         }), (0, rU.jsx)(pU.e, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L211` → after: `L125-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L125-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L125-L159) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L211)

```diff
-       } = (0, fV.F)(), cV = (0, tV.useRef)(null);
+       } = (0, ZU.J)(), oU = (0, CU.useNavigatePreserveSearch)(), {
+         userContext: yU,
+         isUserContextUpdating: RU
+       } = (0, nU.c)(), {
+         isCreating: FU,
+         create: eU
+       } = (0, wU.g)(), [OU, JU] = (0, qU.useState)(null), [GU, YU] = (0, qU.useState)(null), [QU, AU] = (0, qU.useState)(!1);
+       (0, qU.useEffect)((() => {
+         RU || (AU(!1), TU.b.getPublishedGamePreviews(yU, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L213-L276` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L161) · [Before (L213-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L213-L276)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, gV.jsx)("input", {
-           ref: cV,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(VV) {
-             const XV = Array.from(VV.target.files);
-             VV.target.value = "", IV(XV)
-           }
-         }), jV() && (0, gV.jsx)(pV.d, {
-           disabled: XV,
-           onClick: PV,
-           children: ZV("general:chooseFolder")
-         }), (0, gV.jsx)(pV.d, {
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioPage StudioGameList",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L278-L295` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L163-L172) · [Before (L278-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L278-L295)

```diff
-           className: "CheckboxInputAndText",
-           children: [(0, kV.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, kV.jsx)(fV.c, {
-               className: "SettingsCheckbox",
-               checked: tV,
-               disabled: gV,
-               onChange: () => {}
-             })
-           }), (0, kV.jsxs)("div", {
-             className: "CheckboxText",
-             children: [XV, pV && (0, kV.jsx)("span", {
-               onClick: VV => VV.stopPropagation(),
-               children: (0, kV.jsx)(IV.d, {
-                 className: "SettingsTextInputCircleInfo",
-                 hoverInfo: pV
- ... (2 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: [(0, rU.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: UU("studio:myGames")
+           }), (0, rU.jsxs)(PU.l, {
+             onClick: eU,
+             loading: FU,
+             children: [(0, rU.jsx)(KU.c, {
+               name: "plus"
+             }), " ", UU("homePage:createCustomGame")]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L298-L367` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L175-L176) · [Before (L298-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L298-L367)

```diff
-           className: "SettingNote",
-           children: ZV
-         })]
-       })
-     }
- 
-     function TV(VV) {
-       let {
-         name: XV,
-         onChange: PV,
-         min: pV,
-         max: fV,
-         step: SV,
-         initValue: gV,
-         circleInfoText: ZV,
-         format: cV,
- ... (54 more removed lines; see GitHub link above)
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, rU.jsx)(mU.b, {})
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L369-L497` → after: `L178-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L178-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L178-L229) · [Before (L369-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L369-L497)

```diff
-           className: "SettingNote",
-           children: KV
-         })]
-       })
-     }
-     const wV = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
- 
-     function nV(VV) {
-       var XV;
-       return (null !== (XV = String(VV).split(".")[1]) && void 0 !== XV ? XV : "").length
-     }
- 
-     function eV(VV) {
-       let {
-         value: XV,
-         min: PV,
- ... (113 more removed lines; see GitHub link above)
+           className: "StudioPageMessage AnimFadeIn",
+           children: UU("studio:failedToLoadGames")
+         }), xU && (0, rU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: UU("studio:noGamesYet")
+         }), !bU && !QU && !xU && (0, rU.jsx)(pU.e, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: UU("general:game")
+           }, {
+             key: "status",
+             header: UU("general:status")
+           }, {
+             key: "ccu",
+             header: UU("studio:metricCcu")
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L499-L535` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L231) · [Before (L499-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L499-L535)

```diff
-         })
-       })
-     }
-     async function sV() {
-       const VV = ZV.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await VV.getResult() && (0, cV.reloadBloxd)()
-     }
- 
-     function YV(VV) {
- ... (21 more removed lines; see GitHub link above)
+         }), NU && (0, rU.jsx)(aU, {})]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L539-L779` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L235) · [Before (L539-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L539-L779)

```diff
-   6438: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => wV,
-       f: () => nV
-     });
-     var tV = PV(4993),
-       pV = PV(2637),
-       fV = PV(70),
-       IV = PV(1250),
-       SV = PV.n(IV),
-       gV = PV(1593),
-       jV = PV(4986),
-       ZV = PV(1634),
-       cV = PV(6442),
-       bV = PV(6472),
-       kV = PV(701),
- ... (225 more removed lines; see GitHub link above)
+   6392: (UU, oU, yU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L783` → after: `L239-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L239-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L239-L269) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L783)

```diff
-     })
+     });
+     var qU = yU(1889),
+       RU = yU(1548);
+ 
+     function DU(UU) {
+       let {
+         thumbnail: oU,
+         name: yU
+       } = UU;
+       return (0, RU.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, RU.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: oU
+         }), (0, RU.jsx)("span", {
+           className: "StudioTableGameName",
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L785` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L271) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L785)

```diff
-   6489: (VV, XV, PV) => {
+   6385: (UU, oU, yU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L787-L788` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L273) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L787-L788)

```diff
-       b: () => IV,
-       d: () => SV
+       e: () => kU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L790-L792` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L275-L278) · [Before (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L790-L792)

```diff
-     var tV = PV(2637),
-       pV = PV(6493);
-     let fV = null;
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1548);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L795-L803` → after: `L281-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L281-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/123.js#L281-L304) · [Before (L795-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/123.js#L795-L803)

```diff
-       fV = {
-         pack: VV.metaData.id === tV.b ? null : VV
-       }
-     }
- 
-     function SV(VV) {
-       return !(null === fV || !(0, pV.c)(fV.pack, VV)) && (fV = null, !0)
-     }
-   }
+       let {
+         columns: oU,
+         rows: yU,
+         getRowKey: RU,
+         renderRow: kU,
+         className: MU
+       } = UU;
+       return (0, VU.jsxs)("table", {
+         className: DU()("Table", MU),
+         children: [(0, VU.jsx)("thead", {
+           children: (0, VU.jsx)("tr", {
+             children: oU.map((UU => (0, VU.jsx)("th", {
+               children: UU.header
+             }, UU.key)))
+           })
+         }), (0, VU.jsx)("tbody", {
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   6366: (VV, XV, PV) => {
+   6381: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L6-L8)

```diff
-       d: () => cV,
-       h: () => ZV,
-       l: () => bV
+       d: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L10-L12)

```diff
-     PV(6368);
-     var tV = PV(1338),
-       pV = PV(1250),
+     var qU = yU(1350),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L14-L17` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L10-L16) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L14-L17)

```diff
-       IV = PV(1646),
-       SV = (PV(70), PV(5604)),
-       gV = PV(1596),
-       jV = PV(1452);
+       DU = yU(1721),
+       VU = yU(1812),
+       kU = yU(5414),
+       MU = yU(142),
+       ZU = yU(4347),
+       nU = yU(5430),
+       TU = yU(1548);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L21-L26)

```diff
-         children: XV,
-         label: PV,
-         className: pV,
-         circleInfoText: SV,
-         disabled: ZV,
-         onLabelClick: cV
+         game: oU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L28-L38` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L22-L25) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L28-L38)

```diff
-       const {
-         t: bV
-       } = (0, tV.F)(), kV = (0, jV.jsxs)("div", {
-         className: fV()("Label", {
-           ClickableLabel: void 0 !== cV
-         }),
-         onClick: cV,
-         children: [bV(PV), SV && (0, jV.jsx)(gV.e, {
-           name: "circle-info"
-         })]
-       });
+       const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         qU = (0, ZU.e)(oU, yU),
+         hU = (0, kU.f)(qU),
+         PU = void 0 !== hU.blurhash;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L40-L47` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L27-L32) · [Before (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L40-L47)

```diff
-         className: fV()("LabeledInput", {
-           [pV]: pV,
-           DisabledLabelInput: ZV
-         }),
-         children: [SV && (0, jV.jsx)(IV.h, {
-           tooltipInner: (0, jV.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: bV(SV)
+         className: "SchematicImageContainer",
+         children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
+           loaderType: "Secondary"
+         }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
+           className: RU()("SchematicImage", nU.i, {
+             SchematicImageFadeIn: hU.fadeIn && !PU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L49-L166` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L34-L36) · [Before (L49-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L49-L166)

```diff
-           children: kV
-         }), !SV && kV, XV]
-       })
-     }
- 
-     function cV(VV) {
-       let {
-         checked: XV,
-         setChecked: PV,
-         disabled: tV = !1
-       } = VV;
-       return (0, jV.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": tV || void 0,
-         onClick: VV => {
- ... (102 more removed lines; see GitHub link above)
+           style: (0, nU.h)(hU),
+           children: (0, TU.jsx)(nU.e, {
+             image: hU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L168-L366` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L38-L41) · [Before (L168-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L168-L366)

```diff
-         }), (0, SV.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, SV.jsx)("div", {
-             className: "PluginCardTitle",
-             children: gV(cV[XV])
-           }), (0, SV.jsx)("div", {
-             className: "PluginCardDescription",
-             children: gV(bV[XV])
-           })]
-         }), (0, SV.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: gV(jV ? "general:on" : "general:off")
-         })]
-       })
-     }
-     const cV = {
- ... (183 more removed lines; see GitHub link above)
+         }), hU.failed && (0, TU.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, TU.jsx)(DU.c, {
+             name: "face-dizzy"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L372-L377` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L47-L49) · [Before (L372-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L372-L377)

```diff
-   6362: (VV, XV, PV) => {
-     PV.d(XV, {
-       g: () => cX,
-       b: () => ZX,
-       c: () => jX,
-       h: () => bX
+   8020: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => tU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L379-L388` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L51-L53) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L379-L388)

```diff
-     var tV = PV(70),
-       pV = PV(1634),
-       fV = PV(1736),
-       IV = PV(1982),
-       SV = PV(1338),
-       gV = PV(1593),
-       jV = PV(1646),
-       ZV = PV(1596),
-       cV = PV(1379),
-       bV = PV(1250),
+     yU(6377);
+     var qU = yU(68),
+       RU = yU(1350),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L390-L514` → after: `L55-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L55-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L55-L94) · [Before (L390-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L390-L514)

```diff
-       LV = PV(396),
-       TV = PV(5944),
-       wV = PV(1400),
-       nV = PV(6366),
-       eV = PV(4935),
-       sV = PV(6374),
-       YV = PV(1452);
- 
-     function UV(VV) {
-       let {
-         icon: XV,
-         title: PV,
-         disabled: tV,
-         children: pV
-       } = VV;
-       return (0, YV.jsxs)("div", {
- ... (109 more removed lines; see GitHub link above)
+       VU = yU(390),
+       kU = yU(1331),
+       MU = yU(1477),
+       ZU = yU(1311),
+       nU = yU(1440),
+       TU = yU(1860),
+       hU = yU(5461),
+       PU = yU(1369),
+       pU = yU(6381),
+       mU = yU(4087),
+       CU = yU(1799),
+       wU = yU(5937),
+       KU = yU(6385),
+       FU = yU(1812),
+       eU = yU(1870),
+       lU = yU(5931),
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L711-L714` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L99) · [Before (L711-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L711-L714)

```diff
-         schematicId: PV,
-         hasReadUploadPolicy: pV,
-         onPolicyValidationError: gV,
-         onThumbnailReady: jV
+         position: oU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L716-L900` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L101-L105) · [Before (L716-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L716-L900)

```diff
-       const {
-         t: bV
-       } = (0, SV.F)(), [LV, TV] = (0, tV.useState)(null), [wV, nV] = (0, tV.useState)(""), [eV, sV] = (0, tV.useState)(""), [UV, CV] = (0, tV.useState)(!0), [lV, EV] = (0, tV.useState)(!1), OV = (0, tV.useRef)(!1), [FV, KV] = (0, tV.useState)(null), [rV, WV] = (0, tV.useState)(!1 … [truncated]
-         getRootProps: uV,
-         getInputProps: vV,
-         isDragActive: DV
-       } = (0, aV.b)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
-         },
-         multiple: !1,
-         onDrop: async VV => {
-           if (0 === VV.length) return;
-           const XV = VV[0],
-             PV = ++zV.current;
-           KV(null), WV(!1), TV(null), nV(XV.name);
- ... (169 more removed lines; see GitHub link above)
+       const yU = aU.b[oU];
+       return (0, JU.jsxs)("td", {
+         className: DU()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== yU,
+           [`StudioLeaderboardTopPosition${oU}`]: void 0 !== yU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L902-L1003` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L107-L111) · [Before (L902-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L902-L1003)

```diff
-         children: [bV && (0, YV.jsxs)("div", {
-           className: "ThumbnailUploadSuccessOverlay",
-           children: [(0, YV.jsxs)("div", {
-             className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
-             children: [(0, YV.jsx)(ZV.e, {
-               name: "check"
-             }), (0, YV.jsx)(iV.b, {})]
-           }), (0, YV.jsx)("div", {
-             className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
-             children: IV("thumbnail:thumbnailUploaded")
-           })]
-         }), (0, YV.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: IV("thumbnail:uploadThumbnail")
-         }), (0, YV.jsxs)("div", {
-           className: "ThumbnailUploaderBody",
- ... (86 more removed lines; see GitHub link above)
+         children: [void 0 !== yU && (0, JU.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: yU,
+           alt: ""
+         }), oU]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1048-L1050` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L117) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1048-L1050)

```diff
-         rejectedThumbnails: XV,
-         isAcknowledging: PV,
-         onAcknowledge: tV
+         discoverability: oU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1053-L1066` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L120-L130) · [Before (L1053-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1053-L1066)

```diff
-         t: pV
-       } = (0, SV.F)();
-       return (0, YV.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, YV.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: pV("thumbnail:rejectedByModerators")
-         }), XV.map((VV => (0, YV.jsx)(yV, {
-           rejected: VV
-         }, VV.thumbnail.id))), (0, YV.jsx)(fV.k, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: tV,
-           disabled: PV,
-           children: PV ? (0, YV.jsx)(gV.d, {}) : pV("thumbnail:gotIt")
+         playsPerDay: yU,
+         avgPlaytimeMinutes: RU,
+         retention: DU
+       } = null === oU ? xU : (0, hU.i)(oU);
+       return (0, JU.jsxs)(qU.Fragment, {
+         children: [(0, JU.jsx)("td", {
+           children: null !== yU ? (0, hU.b)(yU) : "-"
+         }), (0, JU.jsx)("td", {
+           children: null !== RU ? (0, hU.d)(RU) : "-"
+         }), (0, JU.jsx)("td", {
+           children: null !== DU ? (0, hU.g)(DU) : "-"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1074-L1077` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L137) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1074-L1077)

```diff
-         rejected: {
-           thumbnail: PV,
-           rejection: tV
-         }
+         discoverability: oU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1079-L1118` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L139-L141) · [Before (L1079-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1079-L1118)

```diff
-       const {
-         t: pV
-       } = (0, SV.F)(), fV = null !== (XV = (0, NV.b)(MV, tV.policyId)) && void 0 !== XV ? XV : MV["custom-game-bad-thumbnail"], IV = new Date(tV.at).toLocaleDateString();
-       return (0, YV.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, YV.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== PV.preview && (0, YV.jsx)("img", {
-             src: PV.preview,
-             alt: PV.name
-           }), null === PV.preview && (0, YV.jsx)(ZV.e, {
-             name: "image-slash"
-           })]
-         }), (0, YV.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, YV.jsx)("div", {
- ... (24 more removed lines; see GitHub link above)
+       return (0, JU.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === oU || void 0 === oU ? void 0 : oU.engagementScore) ? (0, MU.J)(Math.round(oU.engagementScore)) : "-"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1127-L1135` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L145) · [Before (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1127-L1135)

```diff
-     function mV(VV) {
-       return null !== VV.pendingKey ? {
-         pendingKey: VV.pendingKey
-       } : {
-         thumbnailId: VV.id
-       }
-     }
- 
-     function VX(VV) {
+     function tU() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1145` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L149) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1145)

```diff
-       } = (0, SV.F)(), {
+       } = (0, nU.J)(), RU = (0, eU.useNavigatePreserveSearch)(), {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1148` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L152-L159) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1148)

```diff
-       } = (0, WV.d)(), nV = (0, rV.b)(), [eV, sV] = (0, tV.useState)([]), [UV, CV] = (0, tV.useState)([]), [lV, EV] = (0, tV.useState)(!0), [OV, FV] = (0, tV.useState)(!1), [aV, iV] = (0, tV.useState)(null !== (XV = IV.customThumbnailId) && void 0 !== XV ? XV : null), [zV, uV] =  … [truncated]
+       } = (0, PU.c)(), xU = (0, sU.q)(), [tU, gU] = (0, lU.g)(), LU = (IU = tU.get(QU), GU.some((UU => UU.scope === IU)) ? IU : HU);
+       var IU;
+       const BU = function(UU) {
+           return VU.cb.includes(UU) ? UU : null
+         }(tU.get(AU)),
+         jU = (0, lU.d)(tU.get(lU.c)),
+         [SU, dU] = (0, qU.useState)(null),
+         [uU, XU] = (0, qU.useState)(!1);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1150-L1181` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L161-L163) · [Before (L1150-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1150-L1181)

```diff
-       function qV(VV, XV) {
-         oV.current && (clearTimeout(oV.current), oV.current = null), uV(VV), null !== VV && XV && (oV.current = setTimeout((() => {
-           uV(null), oV.current = null
-         }), 5e3))
-       }(0, tV.useEffect)((() => () => {
-         clearTimeout(QV.current), clearTimeout(oV.current)
-       }), []);
-       const NV = (0, tV.useCallback)((() => {
-         EV(!0), KV.e.getOwnedThumbnails(TV).then((VV => {
-           const XV = [],
-             PV = [];
-           for (const tV of VV.thumbnails) tV.rejection ? XV.push({
-             thumbnail: tV,
-             rejection: tV.rejection
-           }) : PV.push(tV);
-           XV.sort(((VV, XV) => XV.rejection.at - VV.rejection.at)), PV.sort(((VV, XV) => {
- ... (16 more removed lines; see GitHub link above)
+       function EU(UU) {
+         gU((oU => {
+           (0, lU.e)(oU, QU, UU.scope === HU ? null : UU.scope), (0, lU.e)(oU, AU, UU.category), (0, lU.f)(oU, UU.page)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1184-L1195` → after: `L166-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L166-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L166-L187) · [Before (L1184-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1184-L1195)

```diff
- 
-       function MV() {
-         DV.current = Date.now(), QV.current = null;
-         const VV = BV.current;
-         BV.current = null, qV({
-           text: LV("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), KV.e.setSchematicThumbnail(TV, IV.schematicId, VV).then((() => {
-           nV.current && (qV({
-             text: LV("thumbnail:thumbnailUpdated"),
-             type: "success"
-           }, !0), vV.current = VV, jV("customThumbnailId", VV), jV("customThumbnailBlurhash", void 0), jV("customThumbnailVariants", void 0))
+       const WU = !aU && DU.playerHasRank("developer"),
+         cU = WU && "allGames" === LU,
+         iU = WU && "dormantGames" === LU;
+       (0, qU.useEffect)((() => {
+         if (aU) return;
+         let UU = !1;
+         return dU(null), XU(!1), TU.b.getPublishedGamePreviews(DU, {
+           searchQuery: null,
+           pageNumber: jU,
+           pageSize: YU,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== BU ? [BU] : [],
+           upAndComing: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1197-L1243` → after: `L189-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L189-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L189-L205) · [Before (L1197-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1197-L1243)

```diff
-           nV.current && (qV({
-             text: VV.errorMessageForUser ? LV(VV.errorMessageForUser, VV.errorMessageTranslationParams) : LV("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), iV(vV.current))
-         }))
-       }
- 
-       function yV(VV) {
-         iV(VV), BV.current = VV;
-         const XV = Date.now() - DV.current;
-         XV >= 1e3 ? MV() : (qV({
-           text: LV("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), QV.current || (QV.current = setTimeout((() => {
-           MV()
-         }), 1e3 - XV)))
- ... (31 more removed lines; see GitHub link above)
+           console.error("Failed to load the studio leaderboard", oU), UU || XU(!0)
+         })), () => {
+           UU = !0
+         }
+       }), [aU, cU, iU, BU, jU, DU]);
+       const fU = null !== (UU = null === SU || void 0 === SU ? void 0 : SU.results) && void 0 !== UU ? UU : null,
+         Uo = function(UU, oU, yU) {
+           const [RU, DU] = (0, qU.useState)({}), VU = yU ? (null !== UU && void 0 !== UU ? UU : []).flatMap((UU => "firstPartyGame" === UU.type ? [(0, kU.f)(UU.gameNameWithVariation, !0)] : [])).join(",") : "", MU = (0, qU.useMemo)((() => "" === VU ? [] : VU.split(",")), [VU]);
+           return (0, qU.useEffect)((() => {
+             if (0 === MU.length) return void DU({});
+             let UU = !1;
+             return TU.b.getGamesByAnalyticsIds(oU, MU).then((oU => {
+               UU || DU(oU)
+             })).catch((UU => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", UU)
+             })), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1245-L1267` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L207-L219) · [Before (L1245-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1245-L1267)

```diff
-           }), (0, YV.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, YV.jsxs)("div", {
-               className: kV()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === aV
-               }),
-               onClick: () => yV(null),
-               children: [(0, YV.jsx)(dV.d, {
-                 game: {
-                   schematicId: IV.schematicId,
-                   imageBlurhash: IV.imageBlurhash
-                 }
-               }), (0, YV.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
-                 children: LV("general:default")
-               })]
- ... (7 more removed lines; see GitHub link above)
+           }), [MU, oU]), RU
+         }(fU, DU, WU),
+         oo = null !== fU ? function(UU, oU, yU, qU, RU) {
+           return UU.map(((UU, DU) => {
+             var VU;
+             const MU = qU + DU + 1;
+             if ("customGame" === UU.type) {
+               const oU = UU.preview;
+               return {
+                 key: oU.schematicId,
+                 position: MU,
+                 thumbnail: (0, JU.jsx)(pU.d, {
+                   game: oU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1269-L1324` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L221-L236) · [Before (L1269-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1269-L1324)

```diff
-                 onClick: () => {
-                   VV.approved && yV(VV.id)
-                 },
-                 children: [null !== PV && (0, YV.jsx)("img", {
-                   src: PV,
-                   alt: VV.name
-                 }), (0, YV.jsx)(fV.I, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: XV => async function(VV, XV) {
-                     VV.stopPropagation();
-                     const PV = await pV.NotificationProvider.showCustomPopup({
-                         body: VV => (0, YV.jsx)(JV, {
-                           imageUrl: HV(XV),
-                           thumbnailName: XV.name,
-                           onClose: XV => {
-                             XV && (hV.current = !0), VV()
- ... (40 more removed lines; see GitHub link above)
+                 name: oU.name,
+                 owner: UU.owner,
+                 category: oU.gameCategory,
+                 ccu: oU.ccu,
+                 favourites: oU.favourites,
+                 discoverability: (0, hU.m)(oU) ? oU : null,
+                 url: (0, OU.w)((0, kU.b)(oU.schematicId))
+               }
+             }
+             const ZU = UU.gameNameWithVariation,
+               nU = (0, kU.f)(ZU, !0);
+             return {
+               key: ZU,
+               position: MU,
+               thumbnail: (0, JU.jsx)(rU.b, {
+                 game: ZU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1326-L1393` → after: `L238-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L238-L252) · [Before (L1326-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1326-L1393)

```diff
-               onClick: () => {
-                 cV && function(VV) {
-                   let {
-                     schematicId: XV,
-                     ownedThumbnailCount: PV,
-                     onThumbnailReady: tV,
-                     onClose: fV
-                   } = VV;
-                   pV.NotificationProvider.showCustomPopup({
-                     body: VV => (0, YV.jsx)(GV, {
-                       schematicId: XV,
-                       ownedThumbnailCount: PV,
-                       onClose: VV,
-                       onThumbnailReady: tV
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
- ... (52 more removed lines; see GitHub link above)
+               name: (0, OU.s)(ZU, RU),
+               owner: null,
+               category: (0, OU.h)(ZU),
+               ccu: (0, sU.e)(ZU, oU),
+               favourites: null,
+               discoverability: null !== (VU = yU[nU]) && void 0 !== VU ? VU : null,
+               url: (0, OU.w)(nU)
+             }
+           }))
+         }(fU, xU, Uo, (jU - 1) * YU, yU) : [],
+         yo = !uU && null === SU,
+         qo = !yo && !uU && 0 === oo.length,
+         Ro = null !== (oU = null === SU || void 0 === SU ? void 0 : SU.totalPages) && void 0 !== oU ? oU : 1;
+       return (0, JU.jsxs)("div", {
+         className: "StudioPage StudioLeaderboard",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1395-L1396` → after: `L254-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L254-L258) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1395-L1396)

```diff
-           className: "SectionTitle",
-           children: IV("customTexturePack:customTexturePack")
+           className: "StudioPageHeader",
+           children: (0, JU.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: yU("studio:leaderboard")
+           })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1398-L1403` → after: `L260-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L260-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L260-L273) · [Before (L1398-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1398-L1403)

```diff
-           className: "TexturePackList",
-           children: [(0, YV.jsx)("div", {
-             className: kV()("TexturePack", {
-               Selected: null === gV && !bV,
-               Disabled: !wV
-             }),
+           className: "StudioLeaderboardBanner",
+           children: [!iU && (0, JU.jsx)("div", {
+             children: yU("studio:leaderboardBanner")
+           }), iU && (0, JU.jsx)("div", {
+             children: yU("studio:leaderboardDormantBanner")
+           }), (0, JU.jsx)("div", {
+             children: yU("studio:leaderboardMetricsBanner", {
+               days: bU
+             })
+           })]
+         }), WU && (0, JU.jsx)("div", {
+           className: "StudioLeaderboardScopes",
+           children: GU.map((UU => (0, JU.jsx)(CU.S, {
+             active: LU === UU.scope,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1405` → after: `L275-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L275-L279) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1405)

```diff
-               wV && (jV(null), PV(null), cV(null))
+               EU({
+                 scope: UU.scope,
+                 category: BU,
+                 page: 1
+               })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1407-L1415` → after: `L281-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L281-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L281-L304) · [Before (L1407-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1407-L1415)

```diff
-             children: (0, YV.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(XX.o).map((VV => (0, YV.jsx)(tX.f, {
-             id: VV,
-             isSelected: VV === gV,
-             setSelected: eV,
-             disabled: !wV
+             children: yU(UU.title)
+           }, UU.scope)))
+         }), (0, JU.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, JU.jsx)(CU.S, {
+             active: null === BU,
+             onClick: () => {
+               EU({
+                 scope: LU,
+                 category: null,
+                 page: 1
+               })
+             },
+             children: yU("studio:leaderboardAllCategories")
+           }), VU.cb.map((UU => (0, JU.jsx)(CU.S, {
+             active: BU === UU,
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1417-L1459` → after: `L306-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L306-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L306-L352) · [Before (L1417-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1417-L1459)

```diff
-         }), gV === XX.o.CUSTOM && (0, YV.jsx)(pX.b, {
-           folderName: ZV,
-           onTexturePackUpdated: eV,
-           disabled: !wV,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
-     }
-     var IX = PV(6495);
- 
-     function SX(VV) {
-       var XV;
-       let {
-         gameCategory: PV,
-         setGameCategory: tV,
- ... (27 more removed lines; see GitHub link above)
+         }), yo && (0, JU.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, JU.jsx)(FU.b, {})
+         }), uU && (0, JU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: yU("studio:failedToLoadLeaderboard")
+         }), qo && (0, JU.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: yU("studio:leaderboardEmpty")
+         }), !yo && !uU && !qo && (0, JU.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
+           children: (0, JU.jsx)(KU.e, {
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+ ... (31 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1461` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L354) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1461)

```diff
-                 tV(VV)
+                 RU(UU.url)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1463-L1507` → after: `L356-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L356-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L356-L380) · [Before (L1463-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1463-L1507)

```diff
-               children: (0, LV.eb)(VV)
-             }, VV)))
-           })
-         })]
-       })
-     }
-     var gX = PV(6384);
- 
-     function jX(VV) {
-       let {
-         editor: XV,
-         onClose: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, SV.F)(), {
- ... (29 more removed lines; see GitHub link above)
+               children: [(0, JU.jsx)(NU, {
+                 position: UU.position
+               }), (0, JU.jsx)("td", {
+                 children: (0, JU.jsx)(rU.c, {
+                   thumbnail: UU.thumbnail,
+                   name: UU.name
+                 })
+               }), (0, JU.jsxs)("td", {
+                 className: "StudioLeaderboardOwner",
+                 children: [null === UU.owner && "-", null !== UU.owner && (0, JU.jsx)(mU.d, {
+                   playerSocialPreview: UU.owner,
+                   showLocation: !1,
+                   opensProfileCard: !1
+                 })]
+               }), null === BU && (0, JU.jsx)("td", {
+                 children: (0, VU.pb)(UU.category)
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1542` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L408-L409) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1542)

```diff
-         editor: XV
+         thumbnail: oU,
+         name: yU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1544-L1577` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L411-L418) · [Before (L1544-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1544-L1577)

```diff
-       const {
-         t: PV
-       } = (0, SV.F)(), {
-         schematicData: tV,
-         formEnabled: pV,
-         hasUnsavedChanges: IV,
-         publishSuspendedUntil: cV
-       } = XV, bV = (0, zV.g)(), kV = !0 === tV.gamePublished ? cV : null, LV = pV && IV && null === kV;
-       return (0, YV.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== kV && (0, YV.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: bV(kV)
-         }), pV && IV && null === kV && (0, YV.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, YV.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       return (0, RU.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, RU.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: oU
+         }), (0, RU.jsx)("span", {
+           className: "StudioTableGameName",
+           children: yU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1584-L1588` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L425) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1584-L1588)

```diff
-         schematic: XV,
-         onSchematicUpdate: PV,
-         onClose: pV,
-         inSourceWorld: IV,
-         presetGameCategory: gV
+         game: oU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1590-L1624` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/124.js#L427-L430) · [Before (L1590-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/124.js#L1590-L1624)

```diff
-       const {
-         t: jV
-       } = (0, SV.F)();
- 
-       function ZV() {
-         null === pV || void 0 === pV || pV()
-       }
-       const cV = (0, IX.b)(XV, {
-         onNavigateAway: ZV,
-         inSourceWorld: IV,
-         presetGameCategory: gV
-       });
-       return (0, tV.useEffect)((() => {
-         null === PV || void 0 === PV || PV(cV.schematicData)
-       }), [cV.schematicData, PV]), (0, YV.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
- ... (19 more removed lines; see GitHub link above)
+       return (0, RU.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, qU.o)(oU),
+         alt: ""
```
