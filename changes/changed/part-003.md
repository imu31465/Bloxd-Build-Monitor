# Changed — Bundle Modifications Report (Part 003 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `3 / 79` (**252** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2918` → after: `L13398-L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13398-L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13398-L13444) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2918)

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

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2920-L2926` → after: `L13446-L13485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13446-L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13446-L13485) · [Before (L2920-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2920-L2926)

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

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2928` → after: `L13487-L13510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13487-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13487-L13510) · [Before (L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2928)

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

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2930` → after: `L13512-L13541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13512-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13512-L13541) · [Before (L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2930)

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

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2932` → after: `L13543-L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13543-L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13543-L13545) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2932)

```diff
- export type BlockName = string
+ function Mh(UU) {
+   return `Add this to my World Code:\n\`\`\`js\n${UU.join("\n").replace(/\s*$/,"\n")}\`\`\``
+ }
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2934` → after: `L13547-L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13547-L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13547-L13550) · [Before (L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2934)

```diff
- export type BlockId = number
+ function Zh(UU) {
+   const oU = Math.ceil(UU / 1e3);
+   return `${Math.floor(oU/60)}:${String(oU%60).padStart(2,"0")}`
+ }
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2936-L2939` → after: `L13552-L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13552-L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13552-L13553) · [Before (L2936-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2936-L2939)

```diff
- export type WorldBlockChangedInfo = {
- 	cause: WorldBlockChangedCause | null
- 	/** Cause FluidFlow: the cell the fluid flows in from, so a claim can let its own water flow within it */
- 	flowFrom?: readonly [number, number, number]
+ function nh(UU) {
+   return UU.playingThrough && "writing" !== UU.phase && "screening" !== UU.phase ? "Playing your code through as each player\u2026" : null
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2942` → after: `L13556-L13558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13556-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13556-L13558) · [Before (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2942)

```diff
- export type WorldBlockChangedCause = "Paintball" | "FloorCreator" | "Sapling" | "StemFruit" | "MeltingIce" | "Explosion" | "AutoShape" | "FluidFlow"
+ function Th(UU, oU, yU) {
+   return UU.keyModel ? `${UU.keyModel} is answering with your key.` : UU.isSuperBot ? `${NV} is answering from your usage.` : oU - UU.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : xn(yU, UU.model)
+ }
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2944-L2946` → after: `L13560-L13572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13560-L13572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13560-L13572) · [Before (L2944-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2944-L2946)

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

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2948-L4542` → after: `L13574-L16915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L13574-L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/107.js#L13574-L16915) · [Before (L2948-L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/107.js#L2948-L4542)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (383 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108, 262];
+ export const ids = [108];
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L62` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4-L63) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4-L62)

```diff
-   38764: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Gr,
-       i: () => hr
-     });
-     var pr = tr(72),
-       sr = tr(2237),
-       Kr = tr(38769),
-       Cr = tr.n(Kr),
-       br = tr(5684),
-       kr = tr(2207),
-       Sr = tr(1669),
-       Rr = tr(107),
-       Nr = tr(122),
-       yr = tr(388),
-       qr = tr(1218),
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

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L64-L65` → after: `L65-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L65-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L65-L76) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L64-L65)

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

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L67-L70` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L78-L84) · [Before (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L67-L70)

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

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L72-L100` → after: `L86-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L86-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L86-L98) · [Before (L72-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L72-L100)

```diff
-           x: rr,
-           y: Lr,
-           viewportTop: tr,
-           viewportLeft: pr
-         } = this.saved, sr = window.visualViewport;
-         if (window.scrollX === rr && window.scrollY === Lr && sr.offsetTop === tr && sr.offsetLeft === pr || window.scrollTo(rr, Lr), this.settled) {
-           this.saved = null, this.settled = !1;
-           for (const rr of Dr) window.removeEventListener(rr, this.countTouches, {
-             capture: !0
-           })
-         }
-       }
-     };
-     ir.b.onRelease((() => {
-       Tr.keyboardSettled()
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

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L102-L135` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L100-L106) · [Before (L102-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L102-L135)

```diff
-           var Lr;
-           rr.target instanceof Node && null !== (Lr = kr.current) && void 0 !== Lr && Lr.contains(rr.target) || tr(!1)
-         };
-         return document.addEventListener("pointerdown", rr, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", rr, {
-             capture: !0
-           })
-         }
-       }), [Lr]), (0, pr.useEffect)((() => {
-         const rr = sr - performance.now();
-         if (!Lr || rr <= 0) return;
-         const tr = setTimeout((() => {
-           Kr(0)
- ... (18 more removed lines; see GitHub link above)
+           sU || (rU(!0), DU.b.setGameApproval(PU, oU, UU).then((() => {
+             null === TU || void 0 === TU || TU(), wU.current && aU()
+           })).catch((UU => {
+             console.error("Failed to set game approval", UU)
+           })).finally((() => {
+             wU.current && rU(!1)
+           })))
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L137-L249` → after: `L108-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L108-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L108-L186) · [Before (L137-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L137-L249)

```diff
-         sr();
-         const Kr = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(sr);
-         null === Kr || void 0 === Kr || Kr.observe(null !== (rr = pr.closest(".Chat")) && void 0 !== rr ? rr : pr);
-         const Cr = (0, Pr.n)(sr);
-         return () => {
-           null === Kr || void 0 === Kr || Kr.disconnect(), Cr()
-         }
-       }), [Lr]);
-       const Nr = sr > performance.now();
-       return (0, or.jsxs)("div", {
-         ref: kr,
-         className: "QuickChat",
-         children: [(0, or.jsx)("button", {
-           type: "button",
-           className: Br()("QuickChatIconWrapper SmallTextLight", {
-             Open: Lr
- ... (97 more removed lines; see GitHub link above)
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

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L252` → after: `L189-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L189-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L189-L247) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L252)

```diff
-         xr.current = !1, qr(!1), pL.current.blur()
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

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L256-L257` → after: `L251-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L251-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L251-L264) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L256-L257)

```diff
-         Ur.current = rr, Gr(rr)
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

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L259-L261` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L266-L267) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L259-L261)

```diff
-       function SL() {
-         const rr = pL.current.value;
-         pL.current.value = "", RL(rr)
+       function kU(UU, oU) {
+         return UU === oU ? UU : `${UU} (${oU})`
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L265` → after: `L271-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L271-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L271-L284) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L265)

```diff
-         (0, lr.h)(rr), Wr.current = 0, kL(!1)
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

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L269-L273` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L288-L297) · [Before (L269-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L269-L273)

```diff
-         0 === Wr.current && (Pr.current = pL.current.value);
-         const tr = (0, lr.g)(Wr.current + rr, Lr);
-         Wr.current = tr.stepsBack, pL.current.value = 0 === tr.stepsBack ? Pr.current : tr.text, setTimeout((() => {
-           pL.current && pL.current.setSelectionRange(-1, -1)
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

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L276-L278` → after: `L300-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L300-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L300-L344) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L276-L278)

```diff
-       function yL() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         Or.current && (!rr && Ur.current || (Or.current.scrollTop = 1e5))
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

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L280-L411` → after: `L346-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L346-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L346-L411) · [Before (L280-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L280-L411)

```diff
-       return (0, br.d)(!0, Kr, "ChatComponent", !0), (0, pr.useEffect)((() => (Mr = Kr, () => {
-           Mr = !1
-         })), [Kr]), (0, Sr.d)("appManagerUpdated|openEverythingMenuName", (() => {
-           (0, Zr.v)() && qr(!1)
-         })), (0, pr.useEffect)((() => {
-           pL.current.addEventListener("blur", (rr => {
-             if (null === pL.current) return;
-             Array.from(document.querySelectorAll(":hover")).some((rr => rr.classList.contains("ChatInputChannel") || rr.classList.contains("ChatMsgSelectWrapper"))) || ((0, Rr.isMobile)() && xr.current && "" !== pL.current.value && KL.current(), qr(!1))
-           }));
-           const rr = rr => {
-             jr.current.contains(rr.target) || (0, wr.l)(rr.target) || qr(!1)
-           };
-           document.addEventListener("touchstart", rr, {
-             capture: !0
-           });
-           const Lr = rr => {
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

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L413-L420` → after: `L413-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L413-L418) · [Before (L413-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L413-L420)

```diff
-           }), [rr, Lr])
-         }(jr, Kr && Lr), (0, or.jsx)(or.Fragment, {
-           children: (0, or.jsxs)("div", {
-             ref: jr,
-             className: Br()("Chat", {
-               Chatting: Kr
-             }),
-             "data-camera-keeper": Kr ? "" : void 0,
+           }(yU.review)), [MU, ZU] = (0, qU.useState)(""), [nU, TU] = (0, qU.useState)(null), hU = null !== yU.policyId && null !== yU.at ? RU("creatorModeration:bannerTitle", {
+             date: new Date(yU.at).toLocaleDateString(),
+             policyName: (0, YU.h)(RU, yU.policyId)
+           }) : RU("creatorModeration:bannerTitleLegacy");
+           return (0, QU.jsxs)("div", {
+             className: "ManageWarningBanner StudioTakedownBanner",
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L422-L429` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L420-L424) · [Before (L422-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L422-L429)

```diff
-               ref: Or,
-               className: Br()("ChatMessages", {
-                 HideScrollbar: !hr && !Kr,
-                 NoScrolling: !(0, Rr.isMobile)() && Vr
-               }),
-               children: (0, or.jsx)(fr.c, {
-                 messages: gr,
-                 reportedPlayers: Dr
+               className: "StudioTakedownBannerTitle",
+               children: hU
+             }), null !== yU.reason && (0, QU.jsx)("div", {
+               children: RU("creatorModeration:moderatorNote", {
+                 reason: yU.reason
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L431-L449` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L426-L437) · [Before (L431-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L431-L449)

```diff
-             }), Lr && !Kr && (0, or.jsxs)("div", {
-               className: "ChatIcons",
-               children: [(0, or.jsx)("button", {
-                 type: "button",
-                 className: "ChatIconWrapper SmallTextLight",
-                 "aria-label": rr("general:chat"),
-                 ...(0, Hr.e)((() => {
-                   qr(!0), sL.current.style.display = "flex", (0, Rr.isIOS)() && pL.current.focus()
-                 }), "pointerup"),
-                 children: (0, or.jsx)(er.d, {
-                   name: "comment-dots",
-                   className: "ChatIcon"
-                 })
-               }), (0, or.jsx)(dr, {})]
-             }), (0, or.jsxs)("div", {
-               ref: sL,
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

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L451-L458` → after: `L439-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L439-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L439-L456) · [Before (L451-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L451-L458)

```diff
-               children: [Jr && (0, or.jsx)("button", {
-                 type: "button",
-                 className: "ChatInputChannel",
-                 style: {
-                   backgroundColor: Jr.elementBgColor
-                 },
-                 onClick: rr => {
-                   lr.c.selectNextChannel(), pL.current.focus()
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

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L460-L474` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L458-L459) · [Before (L460-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L460-L474)

```diff
-                 children: (0, or.jsx)("span", {
-                   className: "SmallTextBold",
-                   children: (0, or.jsx)(kr.c, {
-                     text: Jr.elementContent
-                   })
-                 })
-               }), Jr && tr && (0, or.jsx)(mr, {}), (0, or.jsx)("input", {
-                 className: "ChatInput",
-                 maxLength: yr.yd,
-                 ref: pL,
-                 spellCheck: "false",
-                 autoComplete: "off",
-                 autoCorrect: "off",
-                 "aria-label": rr("general:chat"),
-                 placeholder: Jr ? `${Jr.channelName} Chat${"touchOnly"===(0,Nr.c)()||tr?"":" [Tab]"}` : ""
+                 disabled: "sending" === VU || "" === MU.trim(),
+                 children: RU("creatorModeration:sendReview")
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L573-L582` → after: `L469-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L469-L482) · [Before (L573-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L573-L582)

```diff
-       }), null !== Dr && Or.push({
-         icon: "flag",
-         text: or ? "general:reportGameMessage" : "general:report",
-         onClick: () => {
-           br.l.qN("OpenReportMenu", {
-             playerEId: null,
-             playerName: void 0,
-             XC: {
-               text: (0, Cr.e)(tr.content),
-               hiddenFromReplay: tr.hiddenFromReplay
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

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L584-L624` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L484-L486) · [Before (L584-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L584-L624)

```diff
-             serverChatMsgId: Dr
-           })
-         }
-       });
-       const Ar = nr && void 0 !== Yr ? (0, wr.e)(Wr, Yr, Jr) : [];
-       return (0, cr.jsxs)("div", {
-         ref: fr,
-         className: Kr()("MessageWrapper", {
-           ChatMsgSelectWrapper: Er,
-           Still: ur
-         }),
-         "data-replay-hidden": tr.hiddenFromReplay ? "" : void 0,
-         onContextMenu: Tr ? rr => {
-           (0, er.f)(fr, rr, {
-             ...(0, ar.e)(Er, Yr),
-             showLocation: !1,
- ... (25 more removed lines; see GitHub link above)
+             fiveMinutes: {
+               stepMinutes: 5,
+               untilMinutes: 60
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L626-L716` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L488-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L488-L530) · [Before (L626-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L626-L716)

```diff
-           })), ...Ar, {
-             icon: "user-plus",
-             text: "socialBar:sendFriendRequest",
-             onPointerDown: rr => {
-               (0, kr.j)(Yr, "chat")
-             },
-             analyticsClick: {
-               id: "social.add_friend",
-               value: "chat"
-             },
-             show: Tr && "blocked" !== Wr
-           }]
-         }), (0, cr.jsx)(yr.c, {
-           text: tr.content,
-           friendBadgeFor: Fr ? Yr : void 0
-         }, tr.clientChatMsgId)]
- ... (75 more removed lines; see GitHub link above)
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
+           }
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L718-L759` → after: `L532-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L532-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L532-L540) · [Before (L718-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L718-L759)

```diff
-           onPointerMove: rr => {
-             const tr = vr.current;
-             if (!tr) return;
-             const pr = "right" === Lr || "bottom" === Lr ? tr.start - xr(rr) : xr(rr) - tr.start;
-             ar(Math.min(tr.maxSize, Math.max(tr.minSize, tr.startSize + pr)))
-           },
-           onPointerUp: jr,
-           onPointerCancel: jr,
-           onLostPointerCapture: jr
-         }), Rr && (0, br.jsx)(Cr.i, {
-           className: "ResizableSidePanelClose",
-           onClick: Rr
-         })]
-       })
-     }
-   },
- ... (26 more removed lines; see GitHub link above)
+           qo = .14;
+         var Ro = yU(6559);
+         const Do = /^[=+\-@\t\r]/;
+ 
+         function Vo(UU) {
+           if (null === UU) return "";
+           if ("number" === typeof UU) return Number.isFinite(UU) ? String(UU) : "";
+           const oU = Do.test(UU) ? `'${UU}` : UU;
+           return /[",\r\n]/.test(oU) ? `"${oU.replace(/"/g,'""')}"` : oU
```

#### 24. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L761-L800` → after: `L542-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L542-L545) · [Before (L761-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L761-L800)

```diff
-       });
-     async function kr() {
-       return null !== await Cr.refresh() ? Cr.get() : null === Cr.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await br.ask(), Cr.get())
-     }
-   },
-   39036: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr
-     });
-     var pr = tr(39006);
-     class sr {
-       constructor(rr, Lr) {
-         this.accept = rr, this.popup = Lr, this.isAsking = !1, this.closePopup = null
-       }
-       async ask() {
-         if (this.isAsking) return !1;
- ... (24 more removed lines; see GitHub link above)
+ 
+         function ko(UU, oU) {
+           const yU = new Date(UU).toISOString();
+           return "1d" === oU ? yU.slice(0, 10) : yU.replace(/\.\d{3}Z$/, "Z")
```

#### 25. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L802-L899` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L547) · [Before (L802-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L802-L899)

```diff
-       }
-       close() {
-         return !!this.closePopup && (this.closePopup(), !0)
-       }
-     }
-   },
-   39092: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr,
-       h: () => pr
-     });
-     const pr = {
-       key: "worldCode",
-       label: "World Code",
-       codeBlock: !1
-     };
- ... (82 more removed lines; see GitHub link above)
+         const Mo = /[\\/:*?"<>|\u0000-\u001f]/g;
```

#### 26. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L901-L939` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L549-L550) · [Before (L901-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L901-L939)

```diff
-     function Sr(rr) {
-       return {
-         answer: rr.get(),
-         hasPlayer: null !== rr.getPlayer()
-       }
-     }
- 
-     function Rr(rr) {
-       const [Lr, tr] = (0, pr.useState)((() => Sr(rr)));
-       return (0, pr.useEffect)((() => {
-         const Lr = rr.subscribe((() => {
-           tr(Sr(rr))
-         }));
-         return rr.refresh(), Lr
-       }), [rr]), Lr
-     }
- ... (23 more removed lines; see GitHub link above)
+         function Zo(UU) {
+           return UU.replace(Mo, "").replace(/ {2,}/g, " ").trim()
```

#### 27. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L941-L944` → after: `L552-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L552-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L552-L579) · [Before (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L941-L944)

```diff
-       }
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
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
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L946-L1179` → after: `L581-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L581-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L581-L588) · [Before (L946-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L946-L1179)

```diff
-       }
-     }
- 
-     function br(rr) {
-       return "boolean" === typeof rr ? rr : null
-     }
-     const kr = new Cr("codeEditorLightMode", !1, br),
-       Sr = new Cr("codeEditorAiHints", !0, br),
-       Rr = new Cr("codeEditorAiKeySafetyCheck", !0, br, Kr.featureFlags.isOwnTopLevelSite);
- 
-     function Nr(rr) {
-       const [Lr, tr] = (0, pr.useState)(rr.get);
-       return (0, pr.useEffect)((() => {
-         const Lr = rr.subscribe(tr);
-         return tr(rr.get()), Lr
-       }), [rr]), [Lr, rr.set]
- ... (218 more removed lines; see GitHub link above)
+         const ho = String.fromCharCode(65279);
+ 
+         function Po(UU) {
+           let {
+             fileNameParts: oU,
+             getTable: yU,
+             disabled: qU = !1
+           } = UU;
```

#### 29. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1181-L1227` → after: `L590-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L590-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L590-L606) · [Before (L1181-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1181-L1227)

```diff
-             dir: tr,
-             fileName: pr
-           } = await gr(rr, Lr, !1), sr = await tr.getFileHandle(pr), Kr = await sr.getFile();
-           return await Kr.text()
-         } catch (tr) {
-           if (tr instanceof DOMException && ("NotFoundError" === tr.name || "NotAllowedError" === tr.name)) return null;
-           throw tr
-         }
-       }(rr, Lr);
-       pr !== tr && await cr(rr, Lr, tr)
-     }
-     async function fr(rr, Lr, tr) {
-       if (!(0, pr.w)(Lr) && !(0, sr.b)(Lr)) throw new Error(`Refusing to write non-allowlisted path: ${Lr}`);
-       if ((0, sr.b)(Lr)) {
-         if (await Fr(rr, Lr) === br) throw new Error(`Move the binary schematic ${Lr} outside the linked folder before syncing its placeholder`)
-       }
- ... (31 more removed lines; see GitHub link above)
+             t: RU
+           } = (0, pU.J)();
+           return (0, QU.jsx)(To, {
+             small: !0,
+             icon: "download",
+             label: RU("Export Data"),
+             disabled: qU,
+             onClick: () => {
+               const UU = yU().map((UU => UU.map(Vo).join(","))).join("\r\n");
+               (0, no.downloadBlob)(new Blob([`${ho}${UU}`], {
+                 type: "text/csv;charset=utf-8"
+               }), function(UU) {
+                 const oU = UU.map(Zo).filter((UU => "" !== UU)).join(" - ");
+                 return `${""===oU?"export":oU}.csv`
+               }(oU))
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1229-L1279` → after: `L608-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L608-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L608-L611) · [Before (L1229-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1229-L1279)

```diff
-         await ur(rr, Lr)
-       }
-     }
-     async function Yr(rr) {
-       if (rr.size > 64) return br;
-       const Lr = await rr.text();
-       return Array.from(Lr).some((rr => {
-         const Lr = rr.charCodeAt(0);
-         return Lr < 9 || Lr > 13 && Lr < 32 || 65533 === Lr
-       })) ? br : Lr
-     }
-     async function Fr(rr, Lr) {
-       try {
-         const {
-           dir: tr,
-           fileName: pr
- ... (35 more removed lines; see GitHub link above)
+         const po = {
+           hour: "2-digit",
+           minute: "2-digit",
+           hourCycle: "h23"
```

#### 31. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1281-L1429` → after: `L613-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L613-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L613-L654) · [Before (L1281-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1281-L1429)

```diff
-       yr();
-       const qr = window.FileSystemObserver;
-       if (qr) try {
-         Rr = new qr((() => {
-           Nr()
-         })), Rr.observe(rr, {
-           recursive: !0
-         })
-       } catch (Br) {
-         console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Br), Rr = null
-       }
-       return Rr || (Sr = setInterval((() => {
-         Nr()
-       }), Cr)), () => {
-         br = !0, kr && clearTimeout(kr), Sr && clearInterval(Sr), Rr && Rr.disconnect()
-       }
- ... (133 more removed lines; see GitHub link above)
+ 
+         function mo(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return new Date(UU).toLocaleDateString(void 0, {
+             day: "numeric",
+             month: "short",
+             timeZone: oU ? "UTC" : void 0
+           })
+         }
+ 
+         function Co(UU) {
+           return new Date(UU).toLocaleTimeString(void 0, po)
+         }
+         const wo = 864e5;
+ 
+         function Ko(UU, oU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1431-L1503` → after: `L656-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L656-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L656-L693) · [Before (L1431-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1431-L1503)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function Hr(rr) {
-       let {
-         covered: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, wr.z)(), pr = (0, kr.g)("useInventory");
-       return (0, jr.jsxs)("div", {
-         className: Kr()("ControlsTutorialDiv", {
-           Covered: Lr
-         }),
- ... (57 more removed lines; see GitHub link above)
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
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1505-L1680` → after: `L695-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L695-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L695-L710) · [Before (L1505-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1505-L1680)

```diff
-               const Cr = pr[sr].items[Kr];
-               if (void 0 !== Cr.currency && rr[Cr.currency] && Cr.cost <= rr[Cr.currency].amount && (null === (Lr = Cr.hidden) || void 0 === Lr || !Lr)) {
-                 tr = !0;
-                 break
-               }
-             }
-             if (tr) break
-           }
-           tr && (xr.current = wr())
-         }
-       })), (0, pr.useEffect)((() => () => {
-         clearTimeout(xr.current)
-       }), [Lr]), !Cr || sr && !Kr ? null : (0, jr.jsx)("div", {
-         className: "ControlsTutorialDiv",
-         children: tr && !sr ? null : (0, jr.jsx)(Er, {
-           header: "Shop",
- ... (160 more removed lines; see GitHub link above)
+               const qU = null === (yU = nU.lineValues) || void 0 === yU ? void 0 : yU[oU];
+               return (0, QU.jsxs)("div", {
+                 className: "StudioStatsChartTooltipLine SmallTextLight",
+                 children: [(0, QU.jsx)("span", {
+                   className: "StudioStatsChartTooltipLineSwatch",
+                   style: {
+                     backgroundColor: UU.colour
+                   }
+                 }), UU.label, ": ", null === qU || void 0 === qU ? VU : DU(qU)]
+               }, `StudioStatsChartTooltipLine-${oU}`)
+             })), void 0 !== kU && (0, QU.jsx)(Fo, {
+               point: nU,
+               label: kU,
+               formatValue: DU,
+               noDataLabel: VU
+             })]
```

#### 34. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1682-L1772` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L712-L725) · [Before (L1682-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1682-L1772)

```diff
-         }, Lr)))
-       })
-     }));
- 
-     function er(rr) {
-       for (const Lr of Nr) {
-         if (null === Lr.source || (0, br.R)(Lr.direction)) continue;
-         const tr = Lr.direction - rr;
-         tr !== Lr.writtenAngle && (Lr.writtenAngle = tr, Lr.mV.style.rotate = `${tr}rad`)
-       }
-     }
-   },
-   10216: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => ir,
-       d: () => Hr,
- ... (75 more removed lines; see GitHub link above)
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

#### 35. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1774-L1781` → after: `L727-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L727-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L727-L740) · [Before (L1774-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1774-L1781)

```diff
-         }), [ir]),
-         dr = (0, pr.useCallback)((rr => {
-           if (Date.now() < nr.current) return;
-           const Lr = (0, Sr.i)(rr),
-             tr = !!Lr.holdUntilMove,
-             pr = tr ? 600 : Math.ceil(1e3 * Lr.animation.animation_length / Sr.d) + 200;
-           nr.current = Date.now() + pr, Dr.current = rr, yr.gameBridge.send("playEmote", rr), yr.gameBridge.send("applyTemporaryThirdPerson", tr ? {} : {
-             durationMs: pr
+         }
+ 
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

#### 36. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1783-L1845` → after: `L742-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L742-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L742-L770) · [Before (L1783-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1783-L1845)

```diff
-         }), []);
-       (0, Cr.d)("requestToggleEmoteWheel", (() => {
-         null === tr ? Yr() && Or("click") : Ar()
-       })), (0, Cr.d)("requestEmoteWheelHoldOpen", (() => {
-         null === tr && Yr() && Or((0, wr.c)() ? "hold" : "click")
-       })), (0, Cr.d)("requestEmoteWheelPadOpen", (rr => {
-         null !== tr || !Yr() || (0, gr.c)() || (0, cr.p)() || Or("pad", rr)
-       })), (0, Cr.d)("requestEmoteRepeatLast", (() => {
-         if (null !== tr || !Yr() || (0, gr.c)() || (0, cr.p)()) return;
-         const rr = Dr.current;
-         null !== rr && Pr.includes(rr) ? dr(rr) : Or("pad", !0)
-       }));
-       const Ir = () => {
-         const rr = Er.current,
-           Lr = null !== rr ? Pr[rr] : null;
-         null !== Lr && "pad" === tr && Date.now() < nr.current || (Ar(), null !== Lr && dr(Lr))
- ... (47 more removed lines; see GitHub link above)
+         }
+ 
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
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1847-L1907` → after: `L772-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L772-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L772-L780) · [Before (L1847-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1847-L1907)

```diff
-               Tr.current = {
-                 x: tr,
-                 y: sr
-               }, ir(function(rr, Lr, tr, pr) {
-                 if (Math.hypot(rr, Lr) < tr) return null;
-                 const sr = (0, xr.x)(rr, Lr, Rr.m);
-                 return null === pr[sr] ? null : sr
-               }(tr, sr, pr, Pr))
-             };
-           return document.addEventListener("mousemove", sr), () => {
-             document.removeEventListener("mousemove", sr)
-           }
-         }), [tr, Pr, ir]), null === tr) return null;
-       const Mr = "hold" === tr || "pad" === tr,
-         hr = null !== Zr ? Pr[Zr] : null,
-         mr = null !== hr ? (0, Sr.i)(hr).displayName : rr("emotes:pickEmote");
- ... (45 more removed lines; see GitHub link above)
+             }), RU, void 0 !== DU && (0, QU.jsx)("span", {
+               ...(0, FU._)(),
+               className: "StudioStatsChartLegendRemove",
+               title: kU("general:remove"),
+               "aria-label": kU("general:remove"),
+               onClick: DU,
+               children: (0, QU.jsx)(eU.c, {
+                 name: "x"
+               })
```

#### 38. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L1909-L2016` → after: `L782-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L782-L785) · [Before (L1909-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L1909-L2016)

```diff
-           }), Pr.map(((rr, Lr) => {
-             const tr = null !== rr,
-               pr = Mr && Lr === Zr,
-               sr = (0, xr.z)(Lr, Rr.m),
-               Kr = xr.e * Math.cos(sr),
-               Cr = xr.e * Math.sin(sr);
-             return (0, fr.jsx)("div", {
-               className: vr()("EmoteWheelSlotIcon", {
-                 EmoteWheelSlotIconHighlighted: pr,
-                 EmoteWheelSlotIconDisabled: !tr
-               }),
-               style: {
-                 left: `calc(50% + ${Kr}rem)`,
-                 top: `calc(50% + ${Cr}rem)`,
-                 backgroundImage: tr ? `url(${(0,lr.g)("emote",rr)})` : void 0
-               },
- ... (92 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function Qo(UU) {
```

#### 39. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2018-L2021` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L787-L791) · [Before (L2018-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2018-L2021)

```diff
-             icon: Lr,
-             text: tr,
-             onPointerDown: pr,
-             analyticsClick: sr
+             seriesLabel: oU,
+             seriesColour: yU,
+             comparisonLabel: qU,
+             comparisonIsBand: RU,
+             lines: DU
```

#### 40. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2024-L2032` → after: `L797-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L797-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L797-L825) · [Before (L2024-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2024-L2032)

```diff
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: rr => {
-               void 0 !== sr && (0, Nr.reportAnalyticsClick)(sr), pr(rr), vr(!1), rr.stopPropagation()
-             },
-             children: [(0, Br.jsx)(Sr.d, {
-               name: Lr
-             }), (0, Br.jsx)("div", {
-               children: er(tr)
+             className: "StudioStatsChartLegend SmallTextLight",
+             children: [void 0 !== oU && void 0 !== yU && (0, QU.jsx)(Yo, {
+               colour: yU,
+               isFill: !0,
+               label: oU
+             }), null === DU || void 0 === DU ? void 0 : DU.map(((UU, oU) => (0, QU.jsx)(Yo, {
+               colour: UU.colour,
+               isFill: !0,
+               label: UU.label,
+               pB: UU.pB
+             }, `StudioChartLegendLine-${oU}`))), void 0 !== qU && RU && (0, QU.jsxs)(QU.Fragment, {
+               children: [(0, QU.jsx)(Yo, {
+                 swatchClassName: "StudioStatsChartLegendSwatchComparisonBand",
+                 colour: yo.comparison,
+                 isFill: !1,
+                 label: VU("studio:comparisonLegendBand", {
+ ... (13 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2135-L2292` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L828) · [Before (L2135-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2135-L2292)

```diff
-         }), Cr ? (0, Rr.jsx)(wr, {
-           task: Lr,
-           close: () => {
-             Lr.claimed = !0, Sr(!0), br(!1)
-           }
-         }) : null]
-       })
-     }
- 
-     function wr(rr) {
-       let {
-         task: Lr,
-         close: tr
-       } = rr;
-       const [pr, Kr] = (0, sr.useState)({}), [Cr, br] = (0, sr.useState)("closed");
-       (0, sr.useEffect)((() => {
- ... (142 more removed lines; see GitHub link above)
+         }
```

#### 42. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2294-L2492` → after: `L830-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L830-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L830-L852) · [Before (L2294-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2294-L2492)

```diff
-       function Yr(rr) {
-         const Lr = Er(Sr.gameBridge.latest("players"));
-         for (let tr = 0; tr < rr.length; tr++)
-           if (rr[tr].name === Lr) return rr[tr].place;
-         return null
-       }
-       const [Fr, ir] = (0, sr.useState)(!1), [nr, Dr] = (0, sr.useState)(null);
-       (0, sr.useEffect)((() => {
-         if (yr && !Fr) {
-           const rr = Yr(yr);
-           rr < (tr.lastSeenPlayerPlace || 0) && Dr(tr.lastSeenPlayerPlace - rr), ir(!0)
-         }
-       }), [yr, tr, Fr]), (0, sr.useEffect)((() => () => {
-         yr && (tr.lastSeenPlayerPlace = Yr(yr))
-       }), [yr, tr]);
-       const Tr = (0, sr.useRef)(null),
- ... (183 more removed lines; see GitHub link above)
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
+             children: mU
+           } = UU;
+ ... (7 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2494-L2503` → after: `L854-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L854-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L854-L885) · [Before (L2494-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2494-L2503)

```diff
-               className: "VerticalMenuScreenDiv",
-               children: [(0, Rr.jsx)(Pr, {}), (0, Rr.jsxs)("div", {
-                 className: "MenuDiv",
-                 children: [(0, Rr.jsx)(Wr, {
-                   setCategory: er,
-                   menuCategories: qr,
-                   selectedCat: ar
-                 }), (0, Rr.jsx)("div", {
-                   className: "MenuCategoryContainer",
-                   children: qr[ar].content
+               className: "StudioStatsChartHeader",
+               children: [(0, QU.jsxs)("div", {
+                 className: "StudioStatsChartTitle",
+                 children: [oU, (0, QU.jsx)(IU.e, {
+                   hoverInfo: yU,
+                   placement: "top"
+                 })]
+               }), void 0 !== kU && (0, QU.jsx)("div", {
+                 className: "StudioStatsChartHeaderActions",
+                 children: kU
+               })]
+             }), void 0 !== MU && (0, QU.jsx)("div", {
+               className: "StudioStatsChartFilters",
+               children: MU
+             }), "loading" === RU && (0, QU.jsx)("div", {
+               className: "StudioStatsChartPlaceholder",
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2581-L2642` → after: `L890-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L890-L892) · [Before (L2581-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2581-L2642)

```diff
-         },
-         children: [(0, Rr.jsx)(er.d, {
-           name: "discord",
-           kit: "brands",
-           className: "DiscordButton"
-         }), (0, Rr.jsx)(Kr.d, {})]
-       })
-     }
-     var Or = tr(26),
-       Ar = tr(1864),
-       dr = tr(38764),
-       Ir = tr(35831),
-       Xr = tr(5780),
-       Mr = tr(160),
-       hr = tr(1348),
-       mr = tr(1595),
- ... (46 more removed lines; see GitHub link above)
+         }
+ 
+         function Ho(UU) {
```

#### 45. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2644-L2645` → after: `L894-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L894-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L894-L908) · [Before (L2644-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2644-L2645)

```diff
-             player: tr,
-             status: pr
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

#### 46. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2647-L2649` → after: `L910-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L910-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L910-L966) · [Before (L2647-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2647-L2649)

```diff
-           return (0, Rr.jsx)(kL.g, {
-             zIndex: Sr.length - Lr,
-             player: tr,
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

#### 47. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2651-L2665` → after: `L968-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L968-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L968-L982) · [Before (L2651-L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2651-L2665)

```diff
-             onSendFriendRequest: () => {
-               yr(tr.name)
-             },
-             actions: (0, Rr.jsx)(mr.i, {
-               tooltipInner: (0, Rr.jsx)(Rr.Fragment, {
-                 children: Kr("recentPlayers:addFriend")
-               }),
-               delayShow: 0,
-               hoverOnly: !0,
-               children: (0, Rr.jsx)(qr.d, {
-                 className: "FriendRequestButton",
-                 disabled: br.includes(tr.name),
-                 ariaLabel: `${Kr("recentPlayers:addFriend")} ${tr.name}`,
-                 onClick: () => {
-                   yr(tr.name)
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

#### 48. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2667-L2900` → after: `L984-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L984-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L984-L1083) · [Before (L2667-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2667-L2900)

```diff
-                 children: (0, Rr.jsx)(er.d, {
-                   name: "user-plus"
-                 })
-               })
-             })
-           }, `suggestion:${tr.name}`)
-         }))
-       })
-     }
-     var NL = tr(38949),
-       yL = tr(38952),
-       qL = tr(1362),
-       BL = tr(1711),
-       aL = tr(2575),
-       eL = tr(289),
-       ZL = tr(5765);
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
+ ... (84 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2902-L2903` → after: `L1085-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1085-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1085-L1107) · [Before (L2902-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2902-L2903)

```diff
-                   children: Cr("worldSocial:moreRequests", {
-                     count: ar.requests.length - 1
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
+                   connectNulls: !1,
+                   isAnimationActive: !1
+                 }), YU.map((UU => (0, QU.jsx)(cU.c, {
+                   x: UU.dateMs,
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2905` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1109) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2905)

```diff
-                 })]
+                 }, `${UU.dateMs}-${UU.label}`)))]
```

#### 51. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2907-L2978` → after: `L1111-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1111-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1111-L1155) · [Before (L2907-L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2907-L2978)

```diff
-             }), (0, Rr.jsx)("div", {
-               className: "PlayerRows",
-               children: vL.map(((rr, Lr) => (0, Rr.jsx)(kL.g, {
-                 zIndex: vL.length - Lr,
-                 player: rr,
-                 actions: (0, Rr.jsxs)(Rr.Fragment, {
-                   children: [(0, Rr.jsx)(mr.i, {
-                     tooltipInner: (0, Rr.jsx)(Rr.Fragment, {
-                       children: Cr("general:accept")
-                     }),
-                     delayShow: 0,
-                     hoverOnly: !0,
-                     children: (0, Rr.jsx)(qr.d, {
-                       className: "FriendRequestButton",
-                       ariaLabel: `${Cr("general:accept")} ${rr.name}`,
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

#### 52. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2980-L3228` → after: `L1157-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1157-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1157-L1165) · [Before (L2980-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L2980-L3228)

```diff
-             }), qL && (0, Rr.jsx)("div", {
-               className: "WorldSocialLoading",
-               children: (0, Rr.jsx)(Hr.e, {})
-             }), !qL && (0, Rr.jsxs)(Rr.Fragment, {
-               children: [(0, Rr.jsxs)("div", {
-                 className: "PlayerRows",
-                 children: [aL.map(((rr, Lr) => (0, Rr.jsx)(kL.g, {
-                   zIndex: ZL - Lr,
-                   player: (0, kL.h)(rr, null),
-                   status: Cr("worldSocial:requestSent"),
-                   ON: jL(rr)
-                 }, `request:${rr}`))), !Pr && Fr.map(((rr, Lr) => (0, Rr.jsx)(kL.c, {
-                   zIndex: eL - Lr,
-                   row: rr,
-                   ON: jL(rr.friend.name),
-                   canInvite: (0, KL.c)(kr) && "here" !== rr.place,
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

#### 53. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3230-L3253` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1167) · [Before (L3230-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3230-L3253)

```diff
-     function VL(rr) {
-       return 1.3 * rr
-     }
-     var zL = tr(1923);
-     const UL = (0, sr.memo)((function(rr) {
-         let {
-           show: Lr,
-           onOpen: tr,
-           onClose: pr
-         } = rr;
-         const [Kr, br] = (0, sr.useState)(null), [kr, Nr] = (0, sr.useState)(""), [yr, Br] = (0, sr.useState)(0), [ar, er] = (0, sr.useState)(null), [Zr, vr] = (0, sr.useState)({
-           text: "",
-           textSize: 0
-         }), wr = (rr, Lr) => ar ? (0, dL.q)(rr, Lr, ar.width, ar.height) : (0, dL.i)(rr, Lr), xr = rr => {
-           Nr(wr(kr, rr)), Br(rr), nr.h.setItem("lastBoardTextSize", rr)
-         }, jr = () => {
- ... (8 more removed lines; see GitHub link above)
+         function Xo(UU) {
```

#### 54. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3255-L3260` → after: `L1169-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1169-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1169-L1176) · [Before (L3255-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3255-L3260)

```diff
-           if (!ir.featureFlags.canSeePlayerWrittenText) return;
-           if (null === rr) return br(null), void(Lr && pr());
-           const {
-             pos: Cr,
-             noticeboardSpan: kr,
-             text: Sr
+           let {
+             x: qU = 0,
+             y: RU = 0,
+             index: DU = 0,
+             fill: VU,
+             layout: kU,
+             labels: MU,
+             openedIndex: ZU
```

#### 55. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3262-L3366` → after: `L1178-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1178-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1178-L1189) · [Before (L3262-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3262-L3366)

```diff
-           br(Cr), er(kr), Nr(Sr);
-           const Rr = null !== (sr = null !== (Kr = rr.textSize) && void 0 !== Kr ? Kr : nr.h.getItem("lastBoardTextSize")) && void 0 !== sr ? sr : 0;
-           Br(Rr), vr({
-             text: Sr,
-             textSize: Rr
-           }), nr.h.setItem("lastBoardTextSize", Rr), tr()
-         }));
-         const gr = (0, sr.useRef)(null);
-         GL(gr, Lr), (0, zL.t)(gr, {
-           kind: "sign",
-           submit: jr
-         });
-         const cr = function(rr, Lr) {
-             const tr = dL.d[rr];
-             if (!Lr) return tr.uiFontSize;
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

#### 56. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3368-L3369` → after: `L1191-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1191-L1193) · [Before (L3368-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3368-L3369)

```diff
-               lineHeight: Br,
-               currText: Kr
+               fontWeight: hU,
+               fill: VU,
+               children: [PU, nU]
```

#### 57. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3371-L3408` → after: `L1195-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1195-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1195-L1203) · [Before (L3371-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3371-L3408)

```diff
-           }), (0, Rr.jsx)(qr.d, {
-             onClick: kr,
-             className: "WriteOnNameTagCloseButton",
-             children: "Finish"
-           })]
-         })
-       }));
-     var Lt = tr(19687);
-     const tt = (0, sr.memo)((function(rr) {
-       let {
-         show: Lr,
-         onOpen: tr,
-         onClose: pr
-       } = rr;
-       const [Kr, br] = (0, sr.useState)(""), [kr, Nr] = (0, sr.useState)(0), [yr, Br] = (0, sr.useState)(!1), [ar, er] = (0, sr.useState)(["", "", "", "", "", "", "", "", "", ""]), [Zr, vr] = (0, sr.useState)("Title"), [wr, xr] = (0, sr.useState)(!0), [jr, gr] = (0, sr.useState)( … [truncated]
-       (0, lr.d)("EditBook", (rr => {
- ... (22 more removed lines; see GitHub link above)
+           }) : (0, QU.jsxs)("text", {
+             x: qU,
+             y: RU,
+             dy: "0.71em",
+             textAnchor: "middle",
+             fontSize: xo,
+             fontWeight: hU,
+             fill: VU,
+             children: [PU, nU]
```

#### 58. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3410-L3480` → after: `L1205-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1205-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1205-L1233) · [Before (L3410-L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3410-L3480)

```diff
-         },
-         Yr = rr => {
-           yr && (ar[kr] = Kr, Br(!1)), br(ar[rr]), Nr(rr)
-         };
-       return (0, Rr.jsxs)(Cr.d, {
-         className: "WriteOnBoardBg",
-         close: () => {
-           pr(), ar[kr] = Kr, Er()
-         },
-         escDoesExit: !0,
-         show: Lr,
-         togglePointerLock: !1,
-         globallyUniqueKey: "WriteOnBookComp",
-         children: [(0, Rr.jsxs)("div", {
-           className: "WriteOnBookWrapper",
-           children: [(0, Rr.jsx)("textarea", {
- ... (55 more removed lines; see GitHub link above)
+         }
+ 
+         function Eo(UU) {
+           var oU, yU;
+           let {
+             points: RU,
+             colour: DU,
+             formatValue: VU,
+             allowDecimals: kU,
+             yAxisWidth: MU,
+             yAxisTicks: ZU,
+             openedLabel: nU,
+             openedId: TU
+           } = UU;
+           const hU = (0, qU.useRef)(null),
+             [PU, pU] = (0, qU.useState)(null),
+ ... (13 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3482-L3489` → after: `L1235-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1235-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1235-L1253) · [Before (L3482-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3482-L3489)

```diff
-           }), (0, Rr.jsx)(qr.d, {
-             disabled: 9 === kr,
-             onClick: () => {
-               Yr(kr + 1)
-             },
-             className: "BookNavButton",
-             children: ">"
-           }), (0, Rr.jsx)("div", {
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

#### 60. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3491-L3537` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1255-L1256) · [Before (L3491-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3491-L3537)

```diff
-               width: "2rem"
-             }
-           }), (0, Rr.jsx)(qr.d, {
-             onClick: () => {
-               xr(!wr), gr(!0)
-             },
-             className: "BookNavButton",
-             children: wr ? "Publish" : "Edit"
-           })]
-         })]
-       })
-     }));
-     var pt = tr(3677),
-       st = tr(10116),
-       Kt = tr(1622),
-       Ct = tr(2227);
- ... (31 more removed lines; see GitHub link above)
+               height: `calc(var(--studio-chart-height, 14rem) + ${lU}px)`,
+               overflowX: sU ? "auto" : "hidden"
```

#### 61. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3539-L3551` → after: `L1258-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1258-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1258-L1304) · [Before (L3539-L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3539-L3551)

```diff
-             ariaLabel: rr.iconOnly ? Lr : void 0,
-             title: rr.iconOnly ? Lr : void 0,
-             children: [rr.icon && (0, Rr.jsxs)("div", {
-               className: "ClientGameInventoryButtonIcon",
-               children: ["item" === rr.icon.kind && (0, Rr.jsx)(Ct.b, {
-                 itemName: rr.icon.name,
-                 amount: 0
-               }), "image" === rr.icon.kind && (0, Rr.jsx)("img", {
-                 src: rr.icon.src,
-                 alt: "",
-                 draggable: !1
-               }), "icon" === rr.icon.kind && (0, Rr.jsx)(er.d, {
-                 name: rr.icon.name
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

#### 62. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3553-L3609` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1306) · [Before (L3553-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3553-L3609)

```diff
-             }), !rr.iconOnly && Lr]
-           }, rr.id)
-         }))
-       })
-     }
-     var kt = tr(38562),
-       St = tr(4118),
-       Rt = tr(35949),
-       Nt = tr(38759),
-       yt = tr(38751),
-       qt = tr(1525);
-     let Bt = null;
-     window.setShowInventoryAdsOverride = rr => {
-       Bt = rr
-     };
-     const et = 24e4;
- ... (41 more removed lines; see GitHub link above)
+             })
```

#### 63. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3611-L3711` → after: `L1308-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1308-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1308-L1326) · [Before (L3611-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3611-L3711)

```diff
-         })]
-       })
-     }
- 
-     function xt(rr) {
-       let {
-         info: Lr,
-         draggedInfo: tr
-       } = rr;
-       const pr = (0, sr.useRef)(null);
-       return (0, sr.useLayoutEffect)((() => {
-         const rr = pr.current,
-           {
-             left: tr,
-             top: sr
-           } = function(rr, Lr, tr, pr) {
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

#### 64. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3713-L3768` → after: `L1328-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1328-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1328-L1340) · [Before (L3713-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3713-L3768)

```diff
-         })
-       })
-     }));
- 
-     function ft(rr) {
-       let {
-         className: Lr = "",
-         lb: tr,
-         onPasskeyUpdated: pr,
-         confirmText: sr,
-         onConfirm: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, Qr.z)();
-       return (0, Rr.jsxs)("div", {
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

#### 65. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3770-L3806` → after: `L1342-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1342-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1342-L1351) · [Before (L3770-L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3770-L3806)

```diff
-           }), (0, Rr.jsx)(qr.j, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               tr(fr.d.mod(Lr - 1, 10))
-             },
-             children: (0, Rr.jsx)(er.d, {
-               name: "angle-down"
-             })
-           })]
-         })
-       })
-     }
-     var Ht = tr(35944),
-       Et = tr(38957),
-       Yt = tr(38744);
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

#### 66. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3808-L3809` → after: `L1353-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1353-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1353-L1365) · [Before (L3808-L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3808-L3809)

```diff
-             perks: Kr,
-             options: Cr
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

#### 67. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3811-L3822` → after: `L1367-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1367-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1367-L1388) · [Before (L3811-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3811-L3822)

```diff
-           if (!rr) return;
-           const br = {
-             isEnchantable: Kr.length > 0,
-             possibleEnchantments: Kr,
-             options: Cr.map((rr => {
-               let {
-                 level: Lr,
-                 odds: tr
-               } = rr;
-               return {
-                 level: Lr,
-                 possibilities: Object.fromEntries(tr.map(((rr, Lr) => [`Tier ${Lr+1}`, rr])))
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

#### 68. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3824-L3834` → after: `L1390-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1390-L1392) · [Before (L3824-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3824-L3834)

```diff
-             })),
-             isAlreadyEnchanted: Kr.length > 0 && void 0 !== (null === (pr = Lr.attributes) || void 0 === pr || null === (sr = pr.customAttributes) || void 0 === sr ? void 0 : sr.enchantmentTier)
-           };
-           Br(br), (rr => {
-             const Lr = rr.options.map((rr => Object.entries(rr.possibilities).map((rr => {
-               let [Lr, tr] = rr;
-               return {
-                 str: `${Lr}: ${tr>0?tr<.01?tr.toPrecision(1):tr.toFixed(2):0}%\n`,
-                 style: {
-                   color: fr.Bb[Lr]
-                 }
+               if (void 0 !== yU) {
+                 if (bo(yU)) return yU;
+                 console.warn(`StudioStatsBarChart got ${oU.length} filters for data nested more deeply`)
```

#### 69. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L3836-L4065` → after: `L1394-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1394-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1394-L1453) · [Before (L3836-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L3836-L4065)

```diff
-             }))));
-             er(Lr)
-           })(br)
-         })), () => {
-           rr = !1
-         }
-       }), [Lr, Cr, br]);
-       const wr = [];
-       for (let sr = 0; sr < Et.c; sr++) {
-         const rr = null === yr || void 0 === yr ? void 0 : yr.options[sr],
-           pr = !rr || rr.level > vr;
-         wr.push((0, Rr.jsx)(qr.d, {
-           className: "EnchantmentButton",
-           onPointerEnter: rr ? rr => null === tr || void 0 === tr ? void 0 : tr()(!0, {
-             name: "",
-             desc: ar[sr]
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

#### 70. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4067-L4074` → after: `L1455-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1455-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1455-L1467) · [Before (L4067-L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4067-L4074)

```diff
-                     }, Lr)
-                   }))
-                 })]
-               }) : (0, Rr.jsx)("div", {
-                 className: "SalvageButtonText",
-                 children: (0, Rr.jsx)("div", {
-                   className: "SalvageText Error",
-                   children: kr("salvagingTable:unsalvageable")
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

#### 71. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4076` → after: `L1469-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1469-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1469-L1519) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4076)

```diff
-               }) : (0, Rr.jsx)(Rr.Fragment, {})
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

#### 72. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4078-L4131` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1521-L1525) · [Before (L4078-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4078-L4131)

```diff
-           })]
-         })]
-       })
-     }
-     var Dt = tr(205),
-       Tt = tr(10657),
-       Jt = tr(4033),
-       Wt = tr(1920),
-       Pt = tr(10122),
-       ot = tr(10120),
-       Ot = tr(1914),
-       At = tr(2324),
-       dt = tr(1638),
-       It = tr(2425);
- 
-     function Xt(rr, Lr, tr) {
- ... (38 more removed lines; see GitHub link above)
+           })
+         }
+         const Uy = 48,
+           oy = 22,
+           yy = 14;
```

#### 73. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4133-L4246` → after: `L1527-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1527-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1527-L1529) · [Before (L4133-L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4133-L4246)

```diff
-     function Ut(rr, Lr, tr) {
-       var pr, sr;
-       const Kr = (0, Rt.t)(Lr, rr);
-       let Cr = null === (pr = Lr[rr]) || void 0 === pr ? void 0 : pr.description;
-       if (tr && (null === (sr = (0, mt.h)().get(rr)) || void 0 === sr || !sr.hideIngredients)) {
-         Cr ? (Cr = (0, fr.Jb)(Cr), Cr.push({
-           str: "\n"
-         })) : Cr = [], Cr.push({
-           str: "\n"
-         }), Cr.push({
-           str: "Can be crafted from:\n"
-         });
-         for (const rr of tr) "string" === typeof rr && (Cr.push({
-           icon: rr,
-           style: {
-             fontSize: "1.5em"
- ... (98 more removed lines; see GitHub link above)
+         function qy(UU, oU) {
+           const yU = UU.filter((UU => Math.round(UU.position) === oU)).map((UU => Number.isInteger(UU.position) ? UU.key : `${UU.key} (${UU.position})`));
+           return yU.length > 0 ? yU.join("; ") : null
```

#### 74. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4248-L4301` → after: `L1531-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1531-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1531-L1539) · [Before (L4248-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4248-L4301)

```diff
-       });
-       const Nr = tr.need > 0 ? Math.min(tr.have / tr.need, 1) : 1;
-       return (0, Rr.jsxs)("div", {
-         ref: Sr,
-         className: gt()("CupTile", {
-           Short: tr.missing > 0
-         }),
-         style: {
-           width: Kr,
-           height: Kr
-         },
-         "data-craft-ingredient": Lr,
-         onPointerEnter: Cr,
-         onPointerLeave: br,
-         children: [(0, Rr.jsx)("div", {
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

#### 75. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4303-L4356` → after: `L1541-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1541-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1541-L1589) · [Before (L4303-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4303-L4356)

```diff
-             items: tr,
-             amt: pr
-           } = rr, sr = 0;
-           const Kr = [];
-           for (const Cr of tr) {
-             const rr = Lr(Cr);
-             sr += rr, rr > 0 && Kr.push(Cr)
-           }
-           return 0 === Kr.length && Kr.push(tr[0]), {
-             shownItems: Kr,
-             need: pr,
-             have: sr,
-             missing: Math.max(pr - sr, 0)
-           }
-         }))
-       }(yr, (rr => {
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

#### 76. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4359-L4399` → after: `L1592-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1592-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1592-L1620) · [Before (L4359-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4359-L4399)

```diff
-       }), [jr]);
-       const Jr = (rr, Lr, tr) => {
-           var pr;
-           if ((0, mt.h)().has(kr)) return void(tr && clearInterval(Wr.current));
-           const sr = null !== (pr = null === ar || void 0 === ar ? void 0 : ar.resultStackable) && void 0 !== pr && pr,
-             Kr = Mt(Sr.gameBridge.latest("inventory").player),
-             {
-               Xb: Cr,
-               lC: br,
-               amountAddedToSlot: Rr
-             } = Sr.gameBridge.send("craftRecipe", {
-               name: kr,
-               Ib: Nr,
-               times: Lr || rr && sr ? null : 1
-             });
-           if (Cr > 0) {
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

#### 77. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4401-L4418` → after: `L1622-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1622-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1622-L1632) · [Before (L4401-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4401-L4418)

```diff
-               const tr = yr.findIndex((Lr => {
-                   let {
-                     items: tr
-                   } = Lr;
-                   return tr.includes(rr.itemName)
-                 })),
-                 pr = null === (qr = nr.current) || void 0 === qr ? void 0 : qr.querySelector(`[data-craft-ingredient="${tr}"]`),
-                 sr = (0, Rt.e)(rr.idx);
-               pr && sr && Lr.push({
-                 kind: "ingredient",
-                 itemName: rr.itemName,
-                 amount: rr.amount,
-                 lC: rr.idx,
-                 from: sr,
-                 to: (0, Rt.e)(pr),
-                 delayMs: Math.round(Lr.length * Nr),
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

#### 78. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4420-L4428` → after: `L1634-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1634-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1634-L1645) · [Before (L4420-L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4420-L4428)

```diff
-             let ar;
-             if (null !== br && Rr > 0 && Dr.current) {
-               const rr = Lr.length > 0 ? Lr[Lr.length - 1].delayMs + .6 * Br : 0;
-               ar = {
-                 itemName: kr,
-                 amount: Rr,
-                 lC: br,
-                 from: (0, Rt.e)(Dr.current),
-                 delayMs: Math.round(rr)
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

#### 79. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4430-L4467` → after: `L1647-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1647-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1647-L1848) · [Before (L4430-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4430-L4467)

```diff
-             }
-             er(ar, rr && !sr ? br : null, Lr), kt.c.play("wood1", .5).rate(1.75)
-           }
-         },
-         Wr = (0, sr.useRef)(null);
-       (0, sr.useEffect)((() => () => {
-         clearInterval(Wr.current)
-       }), []);
-       const Pr = (rr, Lr) => {
-           Jr(rr, !1, !1), clearInterval(Wr.current), Lr && (Wr.current = setTimeout((() => {
-             Wr.current = setInterval((() => {
-               Jr(rr, !1, !0)
-             }), Lr.intervalMs)
-           }), Lr.initialDelayMs))
-         },
-         or = () => {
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

#### 80. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4469-L4478` → after: `L1850-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1850-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1850-L1859) · [Before (L4469-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4469-L4478)

```diff
-       });
-       const [Mr, hr] = (0, sr.useState)(0), [mr, Gr] = (0, sr.useState)(null);
-       (0, sr.useEffect)((() => {
-         if (!0 === br) {
-           hr(0);
-           const rr = setInterval((() => {
-             hr((rr => rr + 1))
-           }), 1e3);
-           return () => {
-             clearInterval(rr)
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

#### 81. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4481-L4516` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1862-L1865) · [Before (L4481-L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4481-L4516)

```diff
-         return () => {}
-       }), [br]);
-       const Vr = null === ar || void 0 === ar ? void 0 : ar.ingredientsCraftedFrom,
-         zr = (0, sr.useRef)(Zr);
-       (0, sr.useEffect)((() => {
-         zr.current = Zr
-       }), [Zr]);
-       const Ur = !(null === gr || void 0 === gr || !gr.hideIngredients);
-       (0, sr.useEffect)((() => {
-         var rr, Lr;
-         if (!mr) return;
-         if (Ur) return Gr(null), void(null === (Lr = zr.current) || void 0 === Lr || Lr.call(zr, !1));
-         const tr = mr[Mr % mr.length];
-         null === (rr = zr.current) || void 0 === rr || rr.call(zr, !0, Ut(tr, lr, null === Vr || void 0 === Vr ? void 0 : Vr[tr]))
-       }), [mr, Mr, lr, Vr, Ur]);
-       const rL = !!gr,
- ... (20 more removed lines; see GitHub link above)
+         const Zy = {
+             p20: null,
+             p50: null,
+             p80: null
```

#### 82. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4518-L4547` → after: `L1867-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1867-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1867-L1879) · [Before (L4518-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4518-L4547)

```diff
-           children: Er.map(((rr, Lr) => {
-             const tr = rr.shownItems[Mr % rr.shownItems.length];
-             return (0, Rr.jsx)(tp, {
-               idx: Lr,
-               status: rr,
-               shownItem: tr,
-               dim: Yr,
-               onHoverStart: () => {
-                 Gr(rr.shownItems)
-               },
-               onHoverEnd: () => {
-                 Gr(null), null === Zr || void 0 === Zr || Zr(!1)
-               },
-               onPadBack: wr
-             }, Lr)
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

#### 83. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4549-L4573` → after: `L1881-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1881-L1883) · [Before (L4549-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4549-L4573)

```diff
-             onPointerUp: or,
-             onPointerLeave: or,
-             disabled: Or,
-             children: [xr && Ir && !Or && !dr && (0, Rr.jsx)(At.c, {
-               className: "CraftShortcutGlyph",
-               glyph: Ir
-             }), (0, Rr.jsx)("div", {
-               ref: Dr,
-               className: "DoCraftItem",
-               onPointerEnter: () => {
-                 LL.current = !0, null === Zr || void 0 === Zr || Zr(!0, Ut(kr, lr))
-               },
-               onPointerLeave: () => {
-                 LL.current = !1, null === Zr || void 0 === Zr || Zr(!1)
-               },
-               children: (0, Rr.jsx)(Ct.b, {
- ... (9 more removed lines; see GitHub link above)
+             dropoffCurve: null === yU ? null : {
+               maxBucketMinute: yU.maxBucketMinute,
+               survivalPercents: yU.points.map((UU => My(UU.percent)))
```

#### 84. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4575-L4730` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1885-L1886) · [Before (L4575-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4575-L4730)

```diff
-             disabled: Or,
-             children: [(0, Rr.jsx)("span", {
-               className: "CraftAllLabel",
-               children: fr("general:craftAll")
-             }), Hr > 0 && (0, Rr.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", ht(Hr)]
-             })]
-           })]
-         })]
-       })
-     }
- 
-     function sp(rr) {
-       let {
-         selectedIdx: Lr,
- ... (140 more removed lines; see GitHub link above)
+             scope: null
+           }
```

#### 85. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4732-L4741` → after: `L1888-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1888-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1888-L1896) · [Before (L4732-L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4732-L4741)

```diff
-         rr.sort(((rr, Lr) => rr.rank - Lr.rank)), Pr = rr.map((rr => {
-           let {
-             item: Lr
-           } = rr;
-           return Lr
-         }))
-       } else {
-         if (Wr && Wr.size > 0) {
-           const rr = Fr.recipes.filter((rr => !rr.listed && Wr.has(rp(rr))));
-           Pr = Pr.concat(rr)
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

#### 86. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4743-L4785` → after: `L1898-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1898-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1898-L1909) · [Before (L4743-L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4743-L4785)

```diff
-         Pr = (0, mt.o)(Pr, Dr, Tr, Jr), Wr && (Pr = (0, mt.k)(Pr, Wr, rp))
-       }
-       const Or = rr => Pr.find((Lr => rp(Lr) === rr)),
-         Ar = `${Nr}|${Br}`,
-         [dr, Ir] = (0, sr.useState)(null),
-         Xr = (null === dr || void 0 === dr ? void 0 : dr.context) === Ar ? dr.key : null,
-         Mr = kr ? rp(kr) : null,
-         hr = null !== (tr = null !== (pr = Or(Mr)) && void 0 !== pr ? pr : Or(Xr)) && void 0 !== tr ? tr : Pr[0],
-         mr = hr ? rp(hr) : null,
-         Gr = hr ? {
-           name: hr.name,
-           Ib: hr.Ib
-         } : null;
-       Kr && Yr({
-         station: Hr,
-         recipe: Gr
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

#### 87. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4787-L4796` → after: `L1911-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1911-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1911-L1917) · [Before (L4787-L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4787-L4796)

```diff
-             choose: () => {
-               br(Lr), (0, st.p)(jr.current)
-             },
-             craft: () => {
-               var rr, tr;
-               return br(Lr), rp(Lr) !== rp(hr) ? (LL.current = {
-                 key: rp(Lr),
-                 QS: !0,
-                 afterRender: tL.current
-               }, !0) : null !== (rr = null === (tr = rL()) || void 0 === tr ? void 0 : tr.press("primary")) && void 0 !== rr && rr
+             endDay: UU.endDay,
+             kind: "percentiles",
+             points: qU,
+             ranking: {
+               avgDailyPlays: UU.rankingWindow.dailyPlays,
+               avgSessionMs: UU.rankingWindow.sessionMs,
+               sessionsPerPlayer: UU.rankingWindow.sessionsPerPlayer
```

#### 88. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4798-L4800` → after: `L1919-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1919-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1919-L1921) · [Before (L4798-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4798-L4800)

```diff
-             stopCraft: () => {
-               var rr, Lr;
-               LL.current ? LL.current.QS = !1 : null === (rr = rL()) || void 0 === rr || null === (Lr = rr.release) || void 0 === Lr || Lr.call(rr)
+             dropoffCurve: null === RU ? null : {
+               maxBucketMinute: RU.maxBucketMinute,
+               survivalPercents: RU.survivalPercents
```

#### 89. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4802-L4803` → after: `L1923-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1923-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1923-L1957) · [Before (L4802-L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4802-L4803)

```diff
-             refuse: () => {
-               rp(Lr) !== rp(hr) && br(Lr), fr((rr => rr + 1))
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

#### 90. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4910-L4993` → after: `L1987-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1987-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L1987-L2013) · [Before (L4910-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4910-L4993)

```diff
-       }
-       type(rr) {
-         this.pending = rr, clearTimeout(this.timer), this.QS || this.defers() ? this.QS || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
-       }
-       getTyped(rr) {
-         var Lr;
-         return null !== (Lr = this.pending) && void 0 !== Lr ? Lr : rr
-       }
-       isHeld() {
-         return this.QS
-       }
-       setHeld(rr) {
-         this.QS = rr, rr || this.flush()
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

#### 91. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4995-L5059` → after: `L2015-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2015-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2015-L2151) · [Before (L4995-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L4995-L5059)

```diff
-           children: [(0, Rr.jsx)("div", {
-             className: "CreativeCategoryIcon",
-             children: (0, Rr.jsx)(ep, {
-               category: tr
-             })
-           }), (0, Rr.jsx)("span", {
-             children: Kr(ap(tr))
-           }), (0, Rr.jsx)(er.d, {
-             name: Cr ? "caret-up" : "caret-down"
-           })]
-         }), Cr && (0, Rr.jsx)("div", {
-           className: "CreativeCategoryDropdownMenu",
-           children: Lr.map((rr => (0, Rr.jsxs)("div", {
-             className: gt()("CreativeCategoryDropdownOption", {
-               Selected: tr === rr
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

#### 92. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5061-L5087` → after: `L2153-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2153-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2153-L2156) · [Before (L5061-L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5061-L5087)

```diff
-       function Fr(rr) {
-         qr(rr), Lr.current.scrollTop = 0
-       }
-       const ir = [null, ...cr],
-         {
-           isTouchScreen: nr
-         } = (0, Or.q)(["isTouchScreen"]),
-         Dr = !nr,
-         Tr = (0, sr.useRef)(null),
-         [Jr, Wr] = (0, sr.useState)(0);
-       (0, sr.useEffect)((() => {
-         const rr = Tr.current;
-         if (!rr) return;
-         const Lr = new ResizeObserver((rr => {
-           Wr(rr[0].contentRect.height)
-         }));
- ... (11 more removed lines; see GitHub link above)
+         function Oy(UU) {
+           return UU.replace(/\{\{days\}\}/g, "#").toLowerCase().replace(/\d+/g, "#").split(/[^a-z#]+/).filter((UU => "" !== UU)).map((UU => UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU)).join("")
+         }
+         const Jy = new Map(ry.map((UU => [Oy(UU.label), UU])));
```

#### 93. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5089-L5115` → after: `L2158-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2158-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2158-L2186) · [Before (L5089-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5089-L5115)

```diff
-       function dr() {
-         Pr.current = null
-       }
-       const Ir = (0, sr.useRef)({
-         creativeSearchVal: br,
-         setCreativeSearchVal: Nr
-       });
-       Ir.current = {
-         creativeSearchVal: br,
-         setCreativeSearchVal: Nr
-       };
-       const [Xr] = (0, sr.useState)((() => new qp((rr => {
-         Ir.current.setCreativeSearchVal(rr)
-       }), 250, Kt.j))), Mr = rr => {
-         var tr;
-         null === (tr = Lr.current) || void 0 === tr || tr.classList.toggle("CreativeItemSlotsStale", rr)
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

#### 94. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5117-L5187` → after: `L2188-L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2188-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2188-L2218) · [Before (L5117-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5117-L5187)

```diff
-           onEnter: Xr.flush,
-           blurOnEnter: !0
-         }),
-         mr = (0, Rr.jsxs)("div", {
-           className: "CreateItemSlotsScrollable",
-           children: [nr && (0, Rr.jsxs)("div", {
-             className: "CreativeScrollButtons",
-             children: [(0, Rr.jsx)("div", {
-               className: "CreativeScrollButton Up",
-               onPointerDown: () => {
-                 Ar("up")
-               },
-               onPointerLeave: dr,
-               onPointerUp: dr,
-               children: (0, Rr.jsx)(er.d, {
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

#### 95. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5189-L5197` → after: `L2220-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2220-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2220-L2229) · [Before (L5189-L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5189-L5197)

```diff
-           }, null !== rr && void 0 !== rr ? rr : "all")))
-         }), (0, Rr.jsxs)("div", {
-           className: "CreativeItemSlotsMain",
-           children: [(0, Rr.jsxs)("div", {
-             className: "CreativeItemSlotsSearchRow",
-             children: [hr, !Dr && (0, Rr.jsx)(vp, {
-               categories: ir,
-               selectedCategory: fr,
-               onSelect: Fr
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

#### 96. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5308-L5317` → after: `L2232-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2232-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2232-L2259) · [Before (L5308-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5308-L5317)

```diff
-         }), (0, Rr.jsx)(ft, {
-           className: "IronChestPasskeyEditor",
-           lb: br,
-           onPasskeyUpdated: kr,
-           confirmText: "ironChest:changePasskey",
-           onConfirm: () => {
-             Sr.gameBridge.send("changeIronChestPasskey", {
-               pos: [...Lr],
-               lb: [...br]
-             }), Cr([...br])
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

#### 97. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5319-L5395` → after: `L2261-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2261-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2261-L2280) · [Before (L5319-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5319-L5395)

```diff
-         })]
-       })
-     }
- 
-     function Yp(rr, Lr) {
-       return "Iron" === rr.type && rr.ironChest.ownerDbId === Lr
-     }
- 
-     function Fp(rr) {
-       let {
-         variation: Lr,
-         canCraft: tr,
-         show: pr,
-         creativeMounted: sr,
-         specialItemRef: Kr,
-         draggedInfo: Cr,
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

#### 98. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5397-L5686` → after: `L2282-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2282-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2282-L2364) · [Before (L5397-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5397-L5686)

```diff
-           })]
-         })
-       } else if (!Hr || Lr && tr)
-         if (tr && "Enchanting Table" === Lr) Er = `InvenLeftSide${(null!==yr&&void 0!==yr?yr:"").replace(/ /gi,"")}`, Yr = (0, Rr.jsx)(Ft, {
-           specialItemInfo: Kr.current,
-           setHovered: br,
-           pointerDown: kr(yt.f),
-           pointerUp: Sr(yt.f),
-           enchantingTablePosition: Nr,
-           enchantingTableBlockName: yr
-         });
-         else if (tr && "Salvaging Table" === Lr) Er = "InvenLeftSideSalvagingTable", Yr = (0, Rr.jsx)(nt, {
-         specialItemInfo: Kr.current,
-         setSpecialItemInfo: rr => {
-           Kr.current = rr
-         },
- ... (274 more removed lines; see GitHub link above)
+           })
+         }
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
+ ... (67 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5688-L5818` → after: `L2366-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2366-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2366-L2381) · [Before (L5688-L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5688-L5818)

```diff
-           }
-         else Cr(Lr, 1)
-       }(rr, tr, pr, sr) : function(rr, Lr, tr, pr) {
-         var sr;
-         const {
-           draggedInfoRef: Kr,
-           specialItemRef: Cr
-         } = rr;
-         if (!tr) return;
-         let br = (0, Rt.c)(tr);
-         const kr = (null === (sr = Cr.current) || void 0 === sr ? void 0 : sr.idx) === Lr;
-         kr && (br -= Cr.current.amount);
-         pr || (br = Math.ceil(br / 2));
-         Kr.current = kr && 0 === br ? null : {
-           idx: Lr,
-           name: tr.name,
- ... (115 more removed lines; see GitHub link above)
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
+               })
+             })), () => {
+               UU = !0
```

#### 100. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5820-L5914` → after: `L2383-L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2383-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2383-L2397) · [Before (L5820-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5820-L5914)

```diff
-             yr(zp(tr))
-           } else yr({
-             name: tr.name,
-             desc: tr.desc,
-             fontStyle: "normal"
-           })
-         } else yr(null);
-         pr && setTimeout((() => {
-           lr(pr.pageX, pr.pageY)
-         }), 0)
-       }), [lr]), Er = (0, sr.useCallback)(((rr, Lr) => {
-         const tr = Sr.gameBridge.send("moveInventoryItem", {
-           from: er.current.idx,
-           to: rr,
-           amount: Lr
-         });
- ... (79 more removed lines; see GitHub link above)
+           }), [OU, KU.gameAnalyticsId, zU, tU, aU]);
+           const BU = function(UU, oU) {
+               const {
+                 userContext: yU,
+                 isUserContextUpdating: RU
+               } = (0, mU.c)(), [DU, VU] = (0, qU.useState)("loading"), [kU, MU] = (0, qU.useState)(null), ZU = by(UU);
+               return (0, qU.useEffect)((() => {
+                 if (RU) return;
+                 let UU = !1;
+                 return VU("loading"), MU(null), (null === ZU ? LU.d.getCustomGameBaselineCcu(yU, oU).then(py) : LU.d.getGameCcu(yU, ZU, oU).then(my)).then((oU => {
+                   UU || (MU(oU), VU("loaded"))
+                 })).catch((oU => {
+                   console.error("Failed to load studio comparison ccu", oU), UU || VU("error")
+                 })), () => {
+                   UU = !0
```

#### 101. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L5917-L5929` → after: `L2403-L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2403-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2403-L2452) · [Before (L5917-L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L5917-L5929)

```diff
-               ir(Lr, rr)
-             }
-           else rr === yt.c && (0, Rt.o)(Lr) && tr()
-         }), [lr, ir, Cr, tr, jr]),
-         Xr = (0, sr.useCallback)((rr => rr => {
-           if (Ar(rr.pointerId)) return;
-           const Lr = (0, Rt.s)(rr);
-           if (dr(rr), !Or()) {
-             if (Lr && er.current && rr.timeStamp - nr.current > 150) {
-               const Lr = document.elementFromPoint(rr.clientX, rr.clientY);
-               if (null !== Lr) {
-                 const tr = Lr.getAttribute("data-inven-idx");
-                 null !== tr ? ir(rr, parseInt(tr)) : Lr.classList.contains("InventoryBackgroundScreen") && ir(rr, -1)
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
+             XU = (0, qU.useMemo)((() => "loaded" !== AU.status ? [] : wy((0, Ro.M)(AU.ccuStats.ccu, AU.ccuStats), BU.ccuPoints)), [AU, BU.ccuPoints]),
+             EU = null !== (oU = null === jU || void 0 === jU ? void 0 : jU.sessionDurationHistogram) && void 0 !== oU ? oU : null,
+             WU = (0, qU.useMemo)((() => EU ? (0, Ro.S)(EU.sessionCounts, EU.maxBucketMinute) : null), [EU]),
+             cU = (0, qU.useMemo)((() => null === WU ? null : (0, Ro.j)(WU)), [WU]),
+ ... (34 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6270-L6316` → after: `L2455-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2455-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2455-L2467) · [Before (L6270-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6270-L6316)

```diff
-             pr = {
-               primary: (rr, Lr) => {
-                 tr(rr, Lr, 0, !1)
-               },
-               secondary: (rr, Lr) => {
-                 tr(rr, Lr, 2, !1)
-               },
-               quickMove: (rr, Lr) => {
-                 tr(rr, Lr, 0, !0)
-               },
-               dropHeld: (rr, tr) => {
-                 Lr.current.getPointerDownForIdx(yt.c)(Ls(tr, rr ? 0 : 2, !1))
-               },
-               dropSlot: (rr, tr) => {
-                 Lr.current.dropFromIdx(rr, tr)
-               },
- ... (31 more removed lines; see GitHub link above)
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

#### 103. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6319-L6471` → after: `L2474-L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2474-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2474-L2480) · [Before (L6319-L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6319-L6471)

```diff
-           return (0, st.n)(pr)
-         }), [rr.show])
-       })({
-         show: tr,
-         close: Fr,
-         draggedInfoRef: or,
-         specialItemRef: Ar,
-         getPointerDownForIdx: Ur,
-         getPointerUpForIdx: rL,
-         getSetHovering: LL,
-         moveFollowerTo: pL,
-         removeDraggedInfoRef: Gr,
-         dropFromIdx: KL,
-         swapWithHotbar: CL
-       }), (0, sr.useEffect)((() => {
-         Br.l.qN("inventoryDraggedItemUpdated", {
- ... (137 more removed lines; see GitHub link above)
+           return (0, QU.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
+             children: (0, QU.jsxs)("div", {
+               className: "StudioMetricsTabBody",
+               children: [(0, QU.jsx)(Iy, {
+                 title: rU("studio:sectionCurrentPlayers"),
+                 id: sy.currentPlayers,
```

#### 104. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6473` → after: `L2482-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2482-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2482-L2502) · [Before (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6473)

```diff
-                   className: "InventoryAdInner"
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
+                     seriesLabel: KU.name,
+                     comparisonLabel: null === BU.ccuPoints ? void 0 : mo,
+                     headerActions: NU.map((UU => (0, QU.jsx)(FU.S, {
+                       active: zU === UU,
+                       onClick: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6475-L6715` → after: `L2504-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2504-L2506) · [Before (L6475-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6475-L6715)

```diff
-               })
-             })]
-           })]
-         })]
-       })
-     }));
-     var Ks = tr(1660),
-       Cs = tr(144);
-     const bs = (0, sr.memo)((function(rr) {
-       let {
-         show: Lr,
-         onOpen: tr,
-         onClose: pr
-       } = rr;
-       const Kr = (0, sr.useRef)(0),
-         br = () => (0, Ks.h)() && !(0, Ks.k)() && Kr.current <= 2;
- ... (225 more removed lines; see GitHub link above)
+               }), null !== KU.ranks && KU.ranks.length > 0 && (0, QU.jsxs)(Iy, {
+                 title: rU("studio:sectionRanks"),
+                 id: sy.ranks,
```

#### 106. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6717-L6727` → after: `L2508-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2508-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2508-L2536) · [Before (L6717-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6717-L6727)

```diff
-                   className: "ReportKeyInner",
-                   children: null !== Zr && void 0 !== Zr ? Zr : kr("report:loadingReportKey")
-                 }), (0, Rr.jsx)(qr.d, {
-                   className: "ReportKeyCopyButton",
-                   onClick: () => {
-                     navigator.clipboard.writeText(Zr).catch((rr => {
-                       console.error("Failed to copy report key:", rr)
-                     })), ar(Date.now())
-                   },
-                   disabled: Date.now() - Br < 1e3 || !Zr,
-                   children: Date.now() - Br < 1e3 ? kr("general:copied") : kr("general:copy")
+                   className: "StudioMetricsBanner",
+                   children: (0, QU.jsx)("div", {
+                     children: rU("studio:rankingMetricsBanner", {
+                       range: Mo
+                     })
+                   })
+                 }), (0, QU.jsx)("div", {
+                   className: "StudioMetricsGrid",
+                   children: KU.ranks.map((UU => {
+                     let {
+                       rankCategory: oU,
+                       rank: yU
+                     } = UU;
+                     const qU = function(UU, oU) {
+                         return "bloxd" === UU ? oU("studio:rankCategoryAllGames") : "playerSchematic" === UU ? oU("studio:rankCategoryCustomGames") : (0, ZU.pb)(UU)
+                       }(oU, rU),
+ ... (13 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6729-L6865` → after: `L2538-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2538-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2538-L2574) · [Before (L6729-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6729-L6865)

```diff
-               })]
-             })
-           })
-         })
-       }));
-     var cs = tr(1429);
-     const ls = {
-         "game:sandbox": {
-           "customLobbyBlock:classicLobbySpawn": {
-             blocks: ["Spawn Block (White)"],
-             tooltip: "customLobbyBlock:classicLobbySpawnDescription"
-           }
-         },
-         "game:bedwars": {
-           "customLobbyBlock:bedwarsBeds": {
-             blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
- ... (121 more removed lines; see GitHub link above)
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

#### 108. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6867-L7002` → after: `L2576-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2576-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2576-L2579) · [Before (L6867-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L6867-L7002)

```diff
-                 }, Lr)
-               }))
-             })
-           })
-         })
-       })),
-       us = (0, sr.memo)((function(rr) {
-         var Lr;
-         let {
-           blockName: tr,
-           selectBlock: pr
-         } = rr;
-         const sr = (0, Rp.c)(tr),
-           Kr = null !== (Lr = void 0 === sr ? void 0 : (0, Sp.displayNameOf)(sr)) && void 0 !== Lr ? Lr : tr,
-           Cr = void 0 === sr ? void 0 : (0, Sp.descriptionOf)(sr);
-         return (0, Rr.jsx)(mr.i, {
- ... (120 more removed lines; see GitHub link above)
+                 })
+               }), (0, QU.jsxs)(Iy, {
+                 title: rU("studio:sectionHistoricalMetrics"),
+                 id: sy.historicalMetrics,
```

#### 109. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7004-L7039` → after: `L2581-L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2581-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2581-L2588) · [Before (L7004-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7004-L7039)

```diff
-                   className: "PetUITitle",
-                   children: null !== (br = null === (kr = Jr.current) || void 0 === kr ? void 0 : kr.mobSettings.name) && void 0 !== br ? br : "Your Pet"
-                 }), (0, Rr.jsx)("div", {
-                   className: "PetUICanvasContainer",
-                   ref: Or
-                 })]
-               }), (0, Rr.jsxs)("div", {
-                 className: "PetUIInformation",
-                 children: [!(0, cp.R)(null === (Sr = Jr.current) || void 0 === Sr ? void 0 : Sr.mobSettings.petInfo.friendshipPoints) && (0, Rr.jsxs)("div", {
-                   className: "PetUIFriendshipPoints",
-                   children: [(0, Rr.jsx)("div", {
-                     className: "PetUIFriendshipPointsTitle",
-                     children: Dr("mobAiPlugin:friendshipTitle")
-                   }), (0, Rr.jsx)("div", {
-                     className: "PetUIFriendshipHearts",
-                     children: Es.e.getIconsFromFriendshipPoints(null !== (Nr = Jr.current.mobSettings.petInfo.friendshipPoints) && void 0 !== Nr ? Nr : 0).map(((rr, Lr) => (0, Rr.jsx)("div", {
- ... (20 more removed lines; see GitHub link above)
+                   className: "StudioMetricsRangeTabs",
+                   children: zy.map((UU => (0, QU.jsx)(FU.S, {
+                     active: bU === UU,
+                     onClick: () => {
+                       xU(UU)
+                     },
+                     children: rU("studio:lastNDays", {
+                       days: UU
```

#### 110. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7041-L7046` → after: `L2590-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2590-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2590-L2594) · [Before (L7041-L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7041-L7046)

```diff
-                   })]
-                 }), (0, Rr.jsxs)("div", {
-                   className: "PetUIHungry",
-                   children: [(0, Rr.jsx)("div", {
-                     className: "PetUIHungryTitle",
-                     children: Dr("mobAiPlugin:hungerTitle")
+                   }, UU)))
+                 }), "error" === GU.status && (0, QU.jsxs)("div", {
+                   className: "StudioMetricsChartsError",
+                   children: [(0, QU.jsx)(eU.c, {
+                     name: "face-dizzy"
```

#### 111. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7048-L7065` → after: `L2596-L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2596-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2596-L2601) · [Before (L7048-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7048-L7065)

```diff
-                     className: "PetUIHungryCurrent",
-                     children: Es.e.hungerLevelIcons[Wr.current].map(((rr, Lr) => (0, Rr.jsx)("div", {
-                       className: "PetUIHungryIcon",
-                       children: (0, Rr.jsx)(Ct.b, {
-                         itemName: rr,
-                         amount: 1
-                       })
-                     }, Lr)))
-                   }), (0, Rr.jsxs)("div", {
-                     className: "PetUIHungryLevel",
-                     children: [Dr(Es.e.hungerLevelTranslations[Wr.current].translationKey), Wr.current !== Es.e.MobHungerLevel.Starving && !(0, cp.R)(null === (yr = Jr.current) || void 0 === yr ? void 0 : yr.mobSettings.petInfo.lastFedAt) && (0, Rr.jsxs)("div", {
-                       className: "PetUIHungryNext",
-                       children: [Dr("mobAiPlugin:nextFeedIn", {
-                         state: Dr(Es.e.hungerLevelTranslations[Wr.current + 1].translationKey)
-                       }), ":", " ", (0, Rr.jsx)("span", {
-                         ref: Pr
- ... (2 more removed lines; see GitHub link above)
+                     children: GU.message
+                   }), (0, QU.jsx)(FU.e, {
+                     onClick: () => {
+                       IU((UU => UU + 1))
+                     },
+                     children: rU("general:tryAgain")
```

#### 112. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7067-L7076` → after: `L2603-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2603-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2603-L2632) · [Before (L7067-L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7067-L7076)

```diff
-                 }), (0, Rr.jsx)(mr.i, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Rr.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: Dr("mobAiPlugin:healthTooltip")
-                   }),
-                   children: (0, Rr.jsxs)("div", {
-                     className: gt()("PetUIQuickStatsItem", {
-                       Disabled: (0, cp.R)(Ir) || (0, cp.R)(Xr)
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

#### 113. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7078-L7092` → after: `L2634-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2634-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2634-L2654) · [Before (L7078-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7078-L7092)

```diff
-                     children: [(0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Rr.jsx)(Ct.b, {
-                         itemName: "Health",
-                         amount: 1
-                       })
-                     }), (0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (0, cp.R)(Ir) || (0, cp.R)(Xr) ? "" : (0, Rr.jsxs)(Rr.Fragment, {
-                         children: [Math.ceil(Ir), (0, Rr.jsxs)("span", {
-                           className: "PetUIQuickStatsValueMax",
-                           children: ["/", Math.ceil(Xr)]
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

#### 114. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7094-L7103` → after: `L2656-L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2656-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2656-L2661) · [Before (L7094-L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7094-L7103)

```diff
-                 }), (0, Rr.jsx)(mr.i, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Rr.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
-                     children: Dr("mobAiPlugin:attackDamageTooltip")
-                   }),
-                   children: (0, Rr.jsxs)("div", {
-                     className: gt()("PetUIQuickStatsItem", {
-                       Disabled: (0, cp.R)(null === (qr = Jr.current) || void 0 === qr ? void 0 : qr.mobSettings.attackDamage) || Jr.current.mobSettings.attackDamage <= 0
+                 }), (0, QU.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, QU.jsx)(dy, {
+                     icon: "door-open",
+                     label: rU("studio:metricStayedSessions", {
+                       minutes: Ro.k
```

#### 115. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7105-L7125` → after: `L2663-L2666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2663-L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2663-L2666) · [Before (L7105-L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7105-L7125)

```diff
-                     children: [(0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Rr.jsx)(Ct.b, {
-                         itemName: "Iron Sword",
-                         amount: 1
-                       })
-                     }), (0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (null === (Br = Jr.current) || void 0 === Br ? void 0 : Br.mobSettings.attackDamage) || ""
-                     })]
-                   })
-                 }), (0, Rr.jsx)(mr.i, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Rr.jsx)("div", {
-                     className: "PetUIQuickStatsTooltip",
- ... (5 more removed lines; see GitHub link above)
+                     value: null === To ? "-" : (0, Ro.p)(To),
+                     hoverInfo: rU("studio:metricStayedSessionsInfo", {
+                       minutes: Ro.k,
+                       range: Zo
```

#### 116. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7127-L7147` → after: `L2668-L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2668-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2668-L2675) · [Before (L7127-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7127-L7147)

```diff
-                     children: [(0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Rr.jsx)(Ct.b, {
-                         itemName: "Stone Crossbow",
-                         amount: 1
-                       })
-                     }), (0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: (null === (Zr = Jr.current) || void 0 === Zr ? void 0 : Zr.mobSettings.secondaryAttackDamage) || ""
-                     })]
-                   })
-                 }), (0, Rr.jsx)(mr.i, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Rr.jsx)("div", {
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

#### 117. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7149-L7169` → after: `L2677-L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2677-L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2677-L2685) · [Before (L7149-L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7149-L7169)

```diff
-                     children: [(0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Rr.jsx)(Ct.b, {
-                         itemName: "Speed",
-                         amount: 1
-                       })
-                     }), (0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: null !== (wr = null === (xr = Jr.current) || void 0 === xr || null === (jr = xr.mobSettings.baseRunningSpeed) || void 0 === jr ? void 0 : jr.toFixed(2)) && void 0 !== wr ? wr : ""
-                     })]
-                   })
-                 }), (0, Rr.jsx)(mr.i, {
-                   delayShow: 0,
-                   delayHide: 0,
-                   tooltipInner: (0, Rr.jsx)("div", {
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

#### 118. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7171-L7308` → after: `L2687-L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2687-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2687-L2693) · [Before (L7171-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7171-L7308)

```diff
-                     children: [(0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsIcon",
-                       children: (0, Rr.jsx)(Ct.b, {
-                         itemName: "Saddle",
-                         amount: 1
-                       })
-                     }), (0, Rr.jsx)("div", {
-                       className: "PetUIQuickStatsValue",
-                       children: "Saddled" === (null === (cr = Jr.current) || void 0 === cr ? void 0 : cr.mobSettings.metaInfo) ? (0, Rr.jsx)(er.d, {
-                         name: "check"
-                       }) : ""
-                     })]
-                   })
-                 }), !(0, cp.R)(null === (fr = Jr.current) || void 0 === fr ? void 0 : fr.mobSettings.tameInfo) && (0, Rr.jsxs)(Rr.Fragment, {
-                   children: [(0, Rr.jsxs)("div", {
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

#### 119. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7465-L7561` → after: `L2716-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2716-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2716-L2740) · [Before (L7465-L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7465-L7561)

```diff
-         const sr = [];
-         rr.includes(Lr) && sr.push({
-           kind: "file",
-           path: Lr,
-           name: Vs(Lr),
-           depth: 0
-         });
-         const Kr = (rr, Lr) => {
-           const pr = [...rr.folders.entries()].sort(((rr, Lr) => {
-             let [tr] = rr, [pr] = Lr;
-             return tr.localeCompare(pr)
-           }));
-           for (const [Cr, br] of pr) {
-             const rr = tr.has(Cr);
-             sr.push({
-               kind: "folder",
- ... (81 more removed lines; see GitHub link above)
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
+ ... (9 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7563-L7573` → after: `L2742-L2766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2742-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2742-L2766) · [Before (L7563-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7563-L7573)

```diff
-           }).getResult().then((tr => {
-             "notificationTornDown" !== tr && null !== tr && "submit" === tr.type && Zr(rr, Lr(tr.value))
-           }))
-         },
-         Dr = rr => {
-           Rs.NotificationProvider.showPromptPopup({
-             title: "codeEditor:deleteFile",
-             subtitle: "codeEditor:deleteFileConfirm",
-             textOpts: {
-               subtitle: {
-                 path: rr
+           }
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
+ ... (9 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7575-L7646` → after: `L2768-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2768-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2768-L2809) · [Before (L7575-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7575-L7646)

```diff
-             },
-             confirmText: "general:delete",
-             destructive: !0,
-             cancelText: "general:cancel",
-             middleScreenPopupContainerClassName: zs.e
-           }).getResult().then((Lr => {
-             !0 === Lr && vr(rr)
-           }))
-         };
-       return (0, Rr.jsxs)("div", {
-         className: "CodeEditorFileTree",
-         children: [(0, Rr.jsxs)("div", {
-           className: "FileTreeHeader",
-           children: [(0, Rr.jsx)("span", {
-             children: "Files"
-           }), Kr && !Er && (0, Rr.jsx)(qr.n, {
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

#### 122. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7648-L7659` → after: `L2811-L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2811-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2811-L2813) · [Before (L7648-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7648-L7659)

```diff
-             })]
-           }), Object.keys(xr).sort().map((rr => (0, Rr.jsx)(sK, {
-             path: rr,
-             isActive: !1,
-             canRename: !1,
-             canDelete: !1,
-             onSelect: jr
-           }, rr))), br.length > 0 && (0, Rr.jsxs)(Rr.Fragment, {
-             children: [(0, Rr.jsx)("div", {
-               className: "FileTreeHeader Secondary",
-               children: (0, Rr.jsx)("span", {
-                 children: "Plugins"
+             })).catch((UU => {
+               console.error(RU, UU), oU || VU({
+                 status: "error"
```

#### 123. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7661-L7666` → after: `L2815-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2815-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2815-L2884) · [Before (L7661-L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7661-L7666)

```diff
-             }), br.map((rr => {
-               var Lr;
-               const tr = hs.f[rr],
-                 pr = Object.keys(null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.files) && void 0 !== Lr ? Lr : {
-                   "index.ts": ""
-                 }).sort(((rr, Lr) => "index.ts" === rr ? -1 : "index.ts" === Lr ? 1 : rr.localeCompare(Lr)));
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

#### 124. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7668-L7680` → after: `L2886-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2886-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2886-L2889) · [Before (L7668-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7668-L7680)

```diff
-                 children: [(0, Rr.jsx)("div", {
-                   className: "FileTreePluginName",
-                   children: (0, As.y)(rr)
-                 }), pr.map((Lr => (0, Rr.jsx)(sK, {
-                   path: Lr,
-                   nested: !0,
-                   isActive: kr === rr && Sr === Lr,
-                   canRename: !1,
-                   onSelect: () => {
-                     yr(rr, Lr)
-                   },
-                   canDelete: !1
-                 }, Lr)))]
+                 className: VU()("StudioMetricsBanner", RU ? "StudioMetricsBannerError" : "StudioMetricsBannerWarning"),
+                 children: [(0, QU.jsx)(eU.c, {
+                   name: "triangle-exclamation"
+                 }), yU(`studioAnalyticsLimits:${oU}${RU?"Reached":"Near"}`)]
```

#### 125. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7682-L7788` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2891) · [Before (L7682-L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7682-L7788)

```diff
-             }))]
-           })]
-         }), (0, Rr.jsx)("div", {
-           className: "FileTreeFooter",
-           children: (0, Rr.jsx)(qr.d, {
-             className: "FileTreeFooterButton",
-             onClick: wr,
-             children: gr(Cr ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
-           })
-         })]
-       })
-     }));
- 
-     function rK(rr) {
-       return rr > 0 ? {
-         className: "Indented",
- ... (91 more removed lines; see GitHub link above)
+             }))
```

#### 126. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7823-L7877` → after: `L2894-L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2894-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2894-L2897) · [Before (L7823-L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7823-L7877)

```diff
-       });
-       const qr = rK(pr);
-       return (0, Rr.jsxs)("div", {
-         className: gt()("FileTreeItem", qr.className, {
-           Active: sr,
-           Nested: Nr
-         }),
-         style: qr.style,
-         children: [(0, Rr.jsx)(LK, {
-           depth: pr
-         }), (0, Rr.jsx)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           title: tr === Lr ? void 0 : Lr,
-           onClick: () => {
-             Cr(Lr)
- ... (39 more removed lines; see GitHub link above)
+         const Dq = "All Game Categories",
+           Vq = 120,
+           kq = 200,
+           Mq = 500;
```

#### 127. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L7879-L8054` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2899-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2899-L2900) · [Before (L7879-L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L7879-L8054)

```diff
-     function SK(rr, Lr) {
-       var tr;
-       const pr = {
-           ...rr
-         },
-         sr = (0, As.b)(Lr),
-         Kr = (0, As.b)(pr);
-       if (os.k in pr && os.l in pr) {
-         const rr = null !== sr && void 0 !== sr ? sr : os.l,
-           tr = rr === os.k ? os.l : os.k;
-         var Cr;
-         if (!(rr in pr)) pr[rr] = null !== (Cr = Lr[rr]) && void 0 !== Cr ? Cr : "";
-         return delete pr[tr], pr
-       }
-       var br;
-       return sr && !(sr in pr) ? (Kr || (pr[sr] = null !== (br = Lr[sr]) && void 0 !== br ? br : ""), pr) : (Kr || sr || (pr[os.k] = null !== (tr = pr[os.k]) && void 0 !== tr ? tr : "", delete pr[os.l]), pr)
- ... (160 more removed lines; see GitHub link above)
+         function Zq(UU) {
+           return JSON.stringify([UU.game_category_id, UU.event_type, UU.event_value])
```

#### 128. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8056-L8068` → after: `L2902-L2920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2902-L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2902-L2920) · [Before (L8056-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8056-L8068)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, CK.x)(this.handle))
-           } catch (rr) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", rr)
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

#### 129. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8071-L8114` → after: `L2924-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2924-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2924-L2930) · [Before (L8071-L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8071-L8114)

```diff
-       }
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, CK.k)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const Lr = this.bridge.getLobbyFiles(),
-               tr = await (0, CK.x)(this.handle);
-             for (const rr of Object.keys(Lr).filter(Gs.b)) {
-               if (tr[rr] === CK.p) return void this.bridge.setMessage(`Move ${rr} outside the linked folder before syncing its placeholder.`, "warning");
-               tr[rr] = Gs.l
-             }
-             if (bK(tr, Lr)) {
-               for (const rr of Object.keys(Lr).filter(Gs.b)) await (0, CK.M)(this.handle, rr, Gs.l);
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

#### 130. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8117-L8194` → after: `L2934-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2934-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2934-L2942) · [Before (L8117-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8117-L8194)

```diff
-       }
-       async promptReconcile(rr) {
-         return await new Promise((Lr => {
-           const tr = [{
-               choice: "local",
-               Button: qr.d,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: qr.d,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: qr.d,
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

#### 131. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8196-L8213` → after: `L2944-L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2944-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2944-L2946) · [Before (L8196-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8196-L8213)

```diff
-       }
-       async onDiskFilesChanged(rr) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const Lr = this.bridge.getLobbyFiles();
-         let tr = SK(rr, this.lastSynced);
-         for (const Kr in Lr)
-           if ((0, Gs.b)(Kr) && tr[Kr] === CK.p) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const pr = Object.keys(tr).filter((rr => (0, Gs.b)(rr) && !(rr in Lr)));
-         pr.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const Kr of Object.keys(Lr).filter(Gs.b))(Kr in tr || pr.length > 0 || !(Kr in this.lastSynced)) && (tr[Kr] = Gs.l);
-         if (!bK(tr, rr)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(rr, tr), tr = SK(await (0, CK.x)(this.handle), this.lastSynced)
-           } finally {
- ... (2 more removed lines; see GitHub link above)
+ 
+         function Fq(UU, oU) {
+           return Kq(UU) === Kq(oU)
```

#### 132. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8215-L8227` → after: `L2948-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2948-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2948-L2953) · [Before (L8215-L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8215-L8227)

```diff
-         if (!bK(tr, this.lastSynced)) {
-           this.applying = !0;
-           try {
-             const rr = kK(this.lastSynced, tr);
-             if (await this.pushDiskDeltaToLobby(tr, Lr), null !== this.lastLobbySeen)
-               for (const tr of [...rr.creates, ...rr.updates, ...rr.deletes])(0, Gs.b)(tr) || (tr in Lr ? this.lastLobbySeen[tr] = Lr[tr] : delete this.lastLobbySeen[tr]);
-             this.lastSynced = {
-               ...tr
-             }
-           } catch (sr) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", sr), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
+ 
+         function eq(UU) {
+           return {
+             game_category_id: UU.game_category_id,
+             event_type: UU.event_type,
+             event_value: UU.event_value
```

#### 133. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8230-L8234` → after: `L2956-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2956-L2958) · [Before (L8230-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8230-L8234)

```diff
-       }
-       async persistEntryRepair(rr, Lr) {
-         if (this.handle) {
-           for (const tr of Object.keys(rr)) tr in Lr || await (0, CK.A)(this.handle, tr);
-           for (const [tr, pr] of Object.entries(Lr)) rr[tr] !== pr && await (0, CK.M)(this.handle, tr, pr)
+ 
+         function lq(UU) {
+           return "" === UU.event_value ? UU.event_type : `${UU.event_type}: ${UU.event_value}`
```

#### 134. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8236-L8272` → after: `L2960-L2963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2960-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2960-L2963) · [Before (L8236-L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8236-L8272)

```diff
-       }
-       async applyRemoteTreeToDisk(rr) {
-         if (!this.handle) return;
-         const Lr = this.lastLobbySeen;
-         if (null === Lr) return void(this.lastLobbySeen = {
-           ...rr
-         });
-         const tr = Object.keys(rr).filter((tr => Lr[tr] !== rr[tr])),
-           pr = Object.keys(Lr).filter((Lr => !(Lr in rr)));
-         if (0 !== tr.length || 0 !== pr.length) {
-           this.applying = !0;
-           try {
-             for (const Lr of [...pr, ...tr]) try {
-               if (Lr in rr) await (0, CK.M)(this.handle, Lr, rr[Lr]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [Lr]: rr[Lr]
- ... (21 more removed lines; see GitHub link above)
+ 
+         function sq(UU) {
+           var oU;
+           return null !== (oU = UU.alias) && void 0 !== oU ? oU : lq(UU)
```

#### 135. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8274-L8304` → after: `L2965-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2965-L2967) · [Before (L8274-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8274-L8304)

```diff
-       }
-       async renameLobbyEntryIfSwitched(rr, Lr) {
-         const tr = function(rr, Lr) {
-           const tr = (0, As.b)(rr),
-             pr = (0, As.b)(Lr);
-           return tr && pr && tr !== pr ? {
-             from: tr,
-             to: pr
-           } : null
-         }(rr, Lr);
-         return !!tr && (this.bridge.renameFile(tr.from, tr.to), await this.bridge.waitForLobbyPath(tr.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(rr) {
-         var Lr;
-         const tr = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), rr);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function rq(UU, oU) {
+           return null === nq(UU, oU)
```

#### 136. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8306-L8387` → after: `L2969-L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2969-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2969-L2972) · [Before (L8306-L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8306-L8387)

```diff
-         const Cr = this.bridge.getLobbyFiles();
-         for (const Sr of Object.keys(rr))(0, Gs.b)(Sr) || Cr[Sr] !== rr[Sr] && await NK(this.bridge, Sr, rr[Sr]);
-         const br = this.bridge.getLobbyFiles(),
-           kr = tr in br ? tr : null !== (Lr = (0, As.b)(br)) && void 0 !== Lr ? Lr : os.k;
-         await this.bridge.ensureJoined(kr)
-       }
-       async pushDiskDeltaToLobby(rr, Lr) {
-         const tr = this.bridge.getActivePath(),
-           pr = await this.renameLobbyEntryIfSwitched(Lr, rr) ? this.bridge.getLobbyFiles() : Lr,
-           sr = kK(this.lastSynced, rr),
-           Kr = RK(sr.deletes, pr).filter((rr => rr in pr));
-         for (const Cr of sr.creates)(0, Gs.b)(Cr) || (Cr in this.bridge.getLobbyFiles() || (this.bridge.createFile(Cr, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(Cr, !0)), await NK(this.bridge, Cr, rr[Cr]));
-         for (const Cr of Kr)(0, Gs.b)(Cr) ? await this.bridge.deleteSchematic(Cr) : (this.bridge.deleteFile(Cr), await this.bridge.waitForLobbyPath(Cr, !1));
-         for (const Cr of sr.updates)(0, Gs.b)(Cr) || await NK(this.bridge, Cr, rr[Cr]);
- ... (66 more removed lines; see GitHub link above)
+         const aq = {
+             name: {
+               fontSize: 12,
+               fontWeight: 700
```

#### 137. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8389-L8447` → after: `L2974-L2980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2974-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2974-L2980) · [Before (L8389-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8389-L8447)

```diff
-             children: "Retry preview"
-           })]
-         })]
-       })
-     }
-     var vK = tr(4686);
- 
-     function wK(rr) {
-       var Lr;
-       let {
-         initialPath: tr,
-         onChanged: pr,
-         onClose: Kr
-       } = rr;
-       const Cr = "" === tr,
-         [br, kr] = (0, sr.useState)(null),
- ... (43 more removed lines; see GitHub link above)
+             detail: {
+               fontSize: 11,
+               fontWeight: 400
+             },
+             value: {
+               fontSize: 11,
+               fontWeight: 400
```

#### 138. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8449-L8451` → after: `L2982-L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2982-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L2982-L3037) · [Before (L8449-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8449-L8451)

```diff
-           } finally {
-             lr.current = !1, fr.current && xr(!1)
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

#### 139. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8453-L8521` → after: `L3039-L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3039-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3039-L3264) · [Before (L8453-L8521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8453-L8521)

```diff
-       }
-       return (0, Rr.jsxs)("div", {
-         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
-         children: [(0, Rr.jsx)("div", {
-           className: "PromptGenericPopupTitle SmallTextBold",
-           children: Cr ? "New schematic" : yr ? "Rename schematic" : "Schematic"
-         }), jr && (0, Rr.jsx)("div", {
-           className: "InputGenericPopupError SmallTextLight",
-           role: "alert",
-           children: jr
-         }), !br && !jr && (0, Rr.jsx)("div", {
-           className: "SmallTextLight",
-           children: "Loading schematic\u2026"
-         }), (0, Rr.jsxs)("fieldset", {
-           disabled: ir,
-           children: [Cr || yr ? (0, Rr.jsxs)("label", {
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

#### 140. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8523-L8564` → after: `L3266-L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3266-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3266-L3340) · [Before (L8523-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8523-L8564)

```diff
-               })]
-             }) : (0, Rr.jsxs)("div", {
-               className: "InputGenericPopupButtons",
-               children: [(0, Rr.jsx)(qr.d, {
-                 className: "InputGenericPopupButton",
-                 disabled: ir || !Fr,
-                 onClick: () => {
-                   (0, vK.f)(cr.current)
-                 },
-                 children: "Upload Schematic"
-               }), (0, Rr.jsx)(qr.d, {
-                 className: "InputGenericPopupButton",
-                 disabled: ir || !Fr,
-                 onClick: () => {
-                   !async function() {
-                     if (er(!0), gr(""), !Zr) try {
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

#### 141. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8566-L8568` → after: `L3342-L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3342-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3342-L3343) · [Before (L8566-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8566-L8568)

```diff
-                     action: "upload",
-                     path: pr,
-                     base64: String(sr.result).split(",")[1]
+                     kind: "edge",
+                     edgeIndex: oU
```

#### 142. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8570-L8621` → after: `L3345-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3345-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3345-L3359) · [Before (L8570-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8570-L8621)

```diff
-                 }, sr.onerror = () => {
-                   console.error("Could not read schematic file", sr.error), fr.current && (xr(!1), gr("Could not read the selected file."))
-                 }, sr.readAsDataURL(tr)
-               }
-             })]
-           }) : ur ? (0, Rr.jsxs)(Rr.Fragment, {
-             children: [!yr && (0, Rr.jsx)(ZK, {
-               path: tr,
-               revision: br.revision
-             }), !yr && (0, Rr.jsxs)("p", {
-               className: "SchematicDetails SmallTextLight",
-               children: [Math.ceil(ur.byteSize / 1024), " KB \xb7 ", ur.dimensions.join(" \xd7 "), " blocks"]
-             }), (0, Rr.jsx)("div", {
-               className: "InputGenericPopupButtons",
-               children: yr ? (0, Rr.jsxs)(Rr.Fragment, {
-                 children: [(0, Rr.jsx)(qr.d, {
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

#### 143. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8623-L8861` → after: `L3361-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3361-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3361-L3367) · [Before (L8623-L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8623-L8861)

```diff
-               })
-             })]
-           }) : br && (0, Rr.jsx)("div", {
-             className: "SmallTextLight",
-             children: "This schematic is no longer in the project."
-           })]
-         })]
-       })
-     }
- 
-     function xK(rr) {
-       if ("string" !== typeof rr) return null;
-       try {
-         const Lr = JSON.parse(rr);
-         return (0, As.l)(null === Lr || void 0 === Lr ? void 0 : Lr.worldCodeEngine) && "boolean" === typeof Lr.engineLocked && function(rr) {
-           if (null === rr) return !0;
- ... (223 more removed lines; see GitHub link above)
+               }, `StudioEventGraphEdge-${UU.fromKey}-${UU.toKey}`)
+             })), oU.edges.map(((UU, oU) => (0, QU.jsxs)("g", {
+               "data-edge-index": oU,
+               className: VU()("StudioEventGraphEdgeLabel", {
+                 StudioEventGraphEdgeLabelHighlighted: TU(UU, oU),
+                 StudioEventGraphEdgeLabelDimmed: null !== qU && !TU(UU, oU),
+                 StudioEventGraphEdgeLabelPending: !0 === UU.edge.isPending
```

#### 144. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8863-L8864` → after: `L3369-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3369-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3369-L3373) · [Before (L8863-L8864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8863-L8864)

```diff
-               onClick: () => {
-                 Cr() || sr(rr)
+               onPointerEnter: () => {
+                 ZU({
+                   kind: "edge",
+                   edgeIndex: oU
+                 })
```

#### 145. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8866-L8873` → after: `L3375-L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3375-L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3375-L3390) · [Before (L8866-L8873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8866-L8873)

```diff
-               children: [Kr && (0, Rr.jsx)(er.d, {
-                 name: "grip-dots-vertical",
-                 className: "PanelTabGrip"
-               }), (0, Rr.jsx)(er.d, {
-                 name: Sr ? "pause" : QK[rr]
-               }), (0, Rr.jsx)("span", {
-                 className: "PanelTabTitle",
-                 children: Sr ? br("codeEditorPanels:worldPaused") : Lr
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

#### 146. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8875-L8879` → after: `L3392-L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3392-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3392-L3394) · [Before (L8875-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8875-L8879)

```diff
-             }), kr && (0, Rr.jsx)("button", {
-               type: "button",
-               className: "PanelTabClose",
-               "aria-label": br("codeEditorPanels:closeTab", {
-                 panel: Lr
+             }, `StudioEventGraphEdgeLabel-${UU.fromKey}-${UU.toKey}`))), null !== DU && (0, QU.jsx)("path", {
+               className: VU()("StudioEventGraphEdgeDraft", {
+                 StudioEventGraphEdgeDraftInvalid: null !== kU && !MU
```

#### 147. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8881-L8967` → after: `L3396-L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3396-L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3396-L3405) · [Before (L8881-L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8881-L8967)

```diff
-               onClick: kr,
-               children: (0, Rr.jsx)(er.d, {
-                 name: "xmark"
-               })
-             })]
-           }, rr)
-         }))
-       })
-     }
-     const zK = [
-         ["worldView", "max(18rem, 40%)"],
-         ["docs", "40%"],
-         ["ai", "max(18rem, 36%)"],
-         ["chat", "max(16rem, 24%)"]
-       ],
-       UK = ["ai", "docs"];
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

#### 148. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8969-L9161` → after: `L3407-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3407-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3407-L3431) · [Before (L8969-L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L8969-L9161)

```diff
-               children: (0, Rr.jsxs)("div", {
-                 className: "CodeEditorPanelGroup",
-                 "data-group-front": br,
-                 children: [ar && (0, Rr.jsx)(VK, {
-                   ids: rr.ids,
-                   front: br,
-                   closers: Cr,
-                   activate: yr,
-                   onPress: kr ? Sr : void 0,
-                   consumeClick: Nr
-                 }), (0, Rr.jsx)("div", {
-                   className: "CodeEditorPanelGroupBody",
-                   children: rr.ids.map((rr => (0, Rr.jsx)(LC, {
-                     id: rr,
-                     host: Kr(rr),
-                     front: rr === br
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

#### 149. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9168-L9338` → after: `L3435-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3435-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3435-L3438) · [Before (L9168-L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9168-L9338)

```diff
-     function yC(rr, Lr, tr) {
-       var pr, sr;
-       return null !== (pr = null !== (sr = rr.find((rr => Math.abs(Lr - rr.x) <= 20 && Math.abs(tr - rr.y) <= 20))) && void 0 !== sr ? sr : rr.find((rr => "tab" === rr.kind && (rr => {
-         let {
-           left: pr,
-           top: sr,
-           width: Kr,
-           height: Cr
-         } = rr;
-         return Lr >= pr && Lr <= pr + Kr && tr >= sr && tr <= sr + Cr
-       })(rr.preview)))) && void 0 !== pr ? pr : null
-     }
-     const qC = {
-       left: {
-         name: "arrow-left"
-       },
- ... (155 more removed lines; see GitHub link above)
+         function UR(UU) {
+           let {
+             isFullscreen: oU,
+             onClick: yU
```

#### 150. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9340-L9358` → after: `L3440-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3440-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3440-L3463) · [Before (L9340-L9358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9340-L9358)

```diff
-         let Nr = null;
-         kr.current = !1;
-         const yr = Lr => {
-             if (Lr.pointerId === sr) {
-               if (!Nr) {
-                 if (Math.hypot(Lr.clientX - Sr, Lr.clientY - Rr) < 6) return;
-                 const {
-                   layout: tr,
-                   shown: sr
-                 } = Cr.current, Kr = wC(pr);
-                 Nr = {
-                   id: rr,
-                   x: 0,
-                   y: 0,
-                   main: Kr.main,
-                   code: Kr.code,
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

#### 151. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9360` → after: `L3465-L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3465-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3465-L3515) · [Before (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9360)

```diff
-               Lr.preventDefault(), Nr = {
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

#### 152. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9362-L9530` → after: `L3517-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3517-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3517-L3533) · [Before (L9362-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9362-L9530)

```diff
-                 x: Lr.clientX,
-                 y: Lr.clientY,
-                 target: yC(Nr.guides, Lr.clientX, Lr.clientY)
-               }, Kr(Nr)
-             }
-           },
-           qr = Lr => {
-             if (Lr.pointerId !== sr) return;
-             const tr = Nr && yC(Nr.guides, Lr.clientX, Lr.clientY);
-             er(), ar(), tr && Cr.current.onDrop(rr, tr.place, tr.keepsCodeRoom)
-           },
-           Br = rr => {
-             rr.pointerId === sr && Zr()
-           },
-           ar = () => {
-             setTimeout((() => {
- ... (153 more removed lines; see GitHub link above)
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
+ ... (1 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9532-L9535` → after: `L3535-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3535-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3535-L3539) · [Before (L9532-L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9532-L9535)

```diff
-             left: tr("left"),
-             right: pr ? `min(${tr("right")}, calc(70% - ${tr("left")}))` : tr("right"),
-             top: rC(Lr("top")),
-             bottom: rC(Lr("bottom"))
+             nodes: qU,
+             nodesByKey: new Map(qU.map((UU => [UU.key, UU]))),
+             edges: VU,
+             width: oR(UU.width, oU.width, yU),
+             height: oR(UU.height, oU.height, yU)
```

#### 154. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9537-L9651` → after: `L3541-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3541-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3541-L3552) · [Before (L9537-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9537-L9651)

```diff
-         }(Yr),
-         nr = rr => Yr[rr].length > 0 && (0, Rr.jsx)(tC, {
-           dock: rr,
-           groups: Yr[rr],
-           groupKey: Fr,
-           size: ir[rr],
-           hostFor: lr,
-           closers: Er,
-           worldExpanded: tr,
-           movable: Sr,
-           onPress: jr,
-           consumeClick: gr,
-           activate: GK,
-           hint: er
-         });
-       return (0, Rr.jsxs)(Rr.Fragment, {
- ... (99 more removed lines; see GitHub link above)
+         }
+         const qR = 12,
+           RR = 4,
+           DR = 500;
+ 
+         function VR(UU, oU, yU, qU, RU) {
+           const DU = Math.min(RR, Math.max(RU, UU.scale * oU)),
+             VU = DU / UU.scale;
+           return {
+             x: yU - (yU - UU.x) * VU,
+             y: qU - (qU - UU.y) * VU,
+             scale: DU
```

#### 155. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9653-L9820` → after: `L3554-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3554-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3554-L3559) · [Before (L9653-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9653-L9820)

```diff
-         }), pr && (0, Rr.jsx)(fC, {
-           label: Kr("codeEditorAiHints:toggle"),
-           hint: Kr("codeEditorAiHints:toggleHint"),
-           checked: pr.shown,
-           onChange: pr.setShown
-         }), pr && kr && (0, Rr.jsx)(fC, {
-           label: Kr("aiHelperSafetyCheck:toggle"),
-           hint: Kr("aiHelperSafetyCheck:toggleHint"),
-           checked: !0 === br,
-           onChange: EK.f
-         }), pr && HK.h.canChange && (0, Rr.jsx)(fC, {
-           label: Kr("codeEditorAiKeySafetyCheck:toggle"),
-           hint: Kr("codeEditorAiKeySafetyCheck:toggleHint"),
-           checked: Cr,
-           onChange: EK.b
-         }), (0, Rr.jsx)(uC, {}), sr && (0, Rr.jsxs)("div", {
- ... (152 more removed lines; see GitHub link above)
+         }
+ 
+         function kR(UU, oU) {
+           return {
+             x: (UU.x - oU.x) / oU.scale,
+             y: (UU.y - oU.y) / oU.scale
```

#### 156. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9822-L9874` → after: `L3561-L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3561-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3561-L3597) · [Before (L9822-L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9822-L9874)

```diff
-         }), (0, Rr.jsx)(qr.d, {
-           className: "PanelPromptSend",
-           disabled: !Br,
-           onClick: ar,
-           ariaLabel: yr("codeEditorPanels:send"),
-           children: (0, Rr.jsx)(er.d, {
-             name: "arrow-up"
-           })
-         })]
-       })
-     }));
- 
-     function PC(rr) {
-       let {
-         inputRef: Lr
-       } = rr;
- ... (37 more removed lines; see GitHub link above)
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
+ ... (21 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9876-L9886` → after: `L3599-L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3599-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3599-L3634) · [Before (L9876-L9886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9876-L9886)

```diff
-           },
-           maxLength: fr.yd,
-           rows: 1,
-           placeholder: Cr ? tr("touchOnly" === (0, DC.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
-             channel: Cr.channelName
-           }) : tr("codeEditorChat:placeholder"),
-           before: Cr && (0, Rr.jsx)("button", {
-             type: "button",
-             className: "CodeEditorChatChannel",
-             style: {
-               backgroundColor: Cr.elementBgColor
+           }), [DU]);
+           const TU = null === UU ? null : function(UU, oU, yU) {
+               const qU = Math.min(1, (oU - 2 * qR) / Math.max(1, UU.width), (yU - 2 * qR) / Math.max(1, UU.height)),
+                 RU = Math.max(qU, .01);
+               return {
+                 x: (oU - UU.width * RU) / 2,
+                 y: (yU - UU.height * RU) / 2,
+                 scale: RU
+               }
+             }(UU, oU.width, oU.height),
+             hU = null !== yU && void 0 !== yU ? yU : TU,
+             PU = null === TU ? .01 : Math.min(TU.scale, 1) / 2,
+             pU = (mU = kU) < .5 ? 4 * mU * mU * mU : 1 - (-2 * mU + 2) ** 3 / 2;
+           var mU;
+           const CU = (0, qU.useMemo)((() => null === UU || null === DU ? UU : yR(DU.from, UU, pU)), [UU, DU, pU]),
+             wU = null !== hU && null !== DU ? function(UU, oU, yU) {
+ ... (20 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9888-L9889` → after: `L3636-L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3636-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3636-L3637) · [Before (L9888-L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9888-L9889)

```diff
-             onClick: () => {
-               JC.c.selectNextChannel(), Lr.current.focus()
+             zoomAboutCentre: UU => {
+               null !== hU && RU(VR(hU, UU, oU.width / 2, oU.height / 2, PU))
```

#### 159. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L9891-L10191` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3639) · [Before (L9891-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L9891-L10191)

```diff
-             children: (0, Rr.jsx)(cr.c, {
-               text: Cr.elementContent
-             })
-           }),
-           onKeyDown: rr => {
-             const Lr = br === Sr.current.text;
-             if ("ArrowUp" !== rr.key && "ArrowDown" !== rr.key || !Lr && "" !== br) "Tab" === rr.key && !rr.shiftKey && Cr && (rr.preventDefault(), JC.c.selectNextChannel());
-             else {
-               rr.preventDefault();
-               const tr = Lr ? Sr.current.stepsBack : 0;
-               Sr.current = (0, JC.g)(tr + ("ArrowUp" === rr.key ? 1 : -1)), kr(Sr.current.text)
-             }
-           }
-         })]
-       })
-     }
- ... (285 more removed lines; see GitHub link above)
+             editAnchorKey: ZU
```

#### 160. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10194-L10440` → after: `L3642-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3642-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3642-L3643) · [Before (L10194-L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10194-L10440)

```diff
-       }(), Er = (0, kr.g)("hideCoordinates"), Yr = (0, ur.i)("localPlayerAlive"), Fr = !Yr || vr;
-       (0, sr.useEffect)((() => {
-         Yr || Zr()
-       }), [Yr, Zr]), (0, sr.useEffect)((() => {
-         !Fr && Kr && tr || jr(!1)
-       }), [Fr, Kr, tr, jr]);
-       const ir = Hr.on ? qr.j : qr.d,
-         nr = xr ? qr.j : qr.d;
-       return (0, Rr.jsxs)("div", {
-         className: "WorldPanel",
-         children: [(0, Rr.jsxs)("div", {
-           className: "WorldPanelHeader",
-           "data-panel-drag": !0,
-           children: [(0, Rr.jsx)("span", {
-             className: "WorldPanelTitle",
-             children: Cr("codeEditorWorld:title")
- ... (231 more removed lines; see GitHub link above)
+         const ZR = .002,
+           nR = 4;
```

#### 161. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10443-L10461` → after: `L3646-L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3646-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3646-L3680) · [Before (L10443-L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10443-L10461)

```diff
-           xr(rr), clearTimeout(EL.current), EL.current = setTimeout((() => {
-             xr({
-               message: null,
-               type: null
-             })
-           }), 3e3)
-         }
-         const xt = (0, sr.useCallback)((function() {
-             let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             Lt.current && tt.current && (Sr.gameBridge.send("sendCodeCollab", {
-               BK: Os.c.Leave,
-               aK: (0, Os.D)(tt.current),
-               cR: !!rr || null
-             }), Lt.current = !1, tt.current = null), oL(null)
-           }), []),
-           jt = (0, sr.useCallback)((rr => {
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

#### 162. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10463-L10493` → after: `L3682-L3685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3682-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3682-L3685) · [Before (L10463-L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10463-L10493)

```diff
-             tt.current = Lr, QL(rr), yr.current = "", Sr.gameBridge.send("sendCodeCollab", {
-               BK: Os.c.Join,
-               aK: (0, Os.D)(Lr)
-             }), Lt.current = !0
-           }), []),
-           ct = (0, sr.useCallback)((rr => {
-             var Lr;
-             const tr = null === (Lr = Zt.current) || void 0 === Lr ? void 0 : Lr.collabState;
-             return tr && "lobby" === tr.docKey.kind && tr.docKey.path === rr && pt.current === rr ? Promise.resolve({
-               doc: tr.doc,
-               version: tr.version,
-               clientID: tr.clientID,
-               docKey: tr.docKey,
-               httpConfig: tr.httpConfig
-             }) : new Promise(((Lr, tr) => {
-               const pr = setTimeout((() => {
- ... (15 more removed lines; see GitHub link above)
+             return DU.addEventListener("wheel", UU, {
+               passive: !1
+             }), () => {
+               DU.removeEventListener("wheel", UU)
```

#### 163. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10495-L10506` → after: `L3687-L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3687-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3687-L3692) · [Before (L10495-L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10495-L10506)

```diff
-           }), []),
-           ft = (0, sr.useCallback)((rr => {
-             const Lr = kt.current,
-               tr = os.k in Lr && os.l in Lr;
-             if (!(0, As.h)(rr) || tr) {
-               if (pt.current === rr) {
-                 var pr;
-                 const sr = tr && (0, As.h)(rr) ? rr === os.k ? os.l : os.k : null !== (pr = (0, As.b)(Lr)) && void 0 !== pr ? pr : os.k;
-                 Rt.current = {
-                   fromPath: rr,
-                   toPath: sr
-                 }, QL(sr)
+           }), [DU, pU]);
+           const HU = UU => {
+               const oU = UU.currentTarget.getBoundingClientRect();
+               return {
+                 x: UU.clientX - oU.left,
+                 y: UU.clientY - oU.top
```

#### 164. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10508-L10524` → after: `L3694-L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3694-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3694-L3695) · [Before (L10508-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10508-L10524)

```diff
-               Sr.gameBridge.send("sendCodeCollab", {
-                 BK: Os.c.DeleteFile,
-                 aK: (0, Os.D)({
-                   kind: "lobby",
-                   path: pt.current
-                 }),
-                 lR: rr
-               })
-             }
-           }), []),
-           ut = (0, sr.useCallback)((rr => {
-             hr.current = null, zL(null), rt(null), !Nr || rr === pt.current && Lt.current || (xt(!0), jt(rr))
-           }), [Nr, xt, jt]),
-           Ht = (0, sr.useCallback)(((rr, Lr) => {
-             const tr = hs.f[rr],
-               pr = tr && Lr in tr.files ? Lr : "index.ts";
- ... (1 more removed lines; see GitHub link above)
+             },
+             bU = null === hU || null === eU ? null : function(UU, oU, yU) {
```

#### 165. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10526-L10527` → after: `L3697-L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3697-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3697-L3725) · [Before (L10526-L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10526-L10527)

```diff
-               if (rr !== st.current) null === (sr = et.current) || void 0 === sr || sr.stopContinuousSync(), xt(!0);
-               zL(rr), rt(pr)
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
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10540-L10565` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3728) · [Before (L10540-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10540-L10565)

```diff
-             if (Kr && Kr in rr) St.current = null, Kr !== pt.current && ut(Kr);
-             else if (!(pt.current in rr) && Lt.current && !st.current) {
-               var Cr;
-               ut(null !== (Cr = (0, As.b)(rr)) && void 0 !== Cr ? Cr : os.k)
-             }
-             null === (Lr = et.current) || void 0 === Lr || Lr.onLobbyFilesChanged({
-               ...sr,
-               ...(0, Gs.k)(hL.current.assets)
-             })
-           }), [ut]),
-           Yt = (0, sr.useCallback)((() => Rb(pt.current).then((async rr => {
-             if (!Lt.current || !rr.files) return null;
-             Et(rr.files);
-             const Lr = await aK({
-               action: "state"
-             });
- ... (10 more removed lines; see GitHub link above)
+             null !== VU && VU.pointerId === UU.pointerId && (rU.current = null, oU && (mU.current = Kq(VU.from), null === MU || void 0 === MU || MU(eq(VU.from), eq(VU.to)))), 0 === sU.current.size && FU(!1)
```

#### 167. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10567-L10629` → after: `L3730-L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3730-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3730-L3818) · [Before (L10567-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10567-L10629)

```diff
-         (0, sr.useEffect)((() => {
-           if (gr(""), !pr || !Nr) return;
-           let rr = !1;
-           return hL.current = {
-             assets: {},
-             revision: 0
-           }, ML(hL.current), aK({
-             action: "state"
-           }).then((Lr => {
-             rr || mL(Lr)
-           })).catch((Lr => {
-             console.error("Could not load project schematics", Lr), rr || gr("Could not load schematics. Reopen the Code Editor to retry.")
-           })), () => {
-             rr = !0
-           }
-         }), [pr, Nr, mL]);
- ... (47 more removed lines; see GitHub link above)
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
+             },
+             onItemPointerLeave: () => {
+               wU(null)
+ ... (73 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10633-L10639` → after: `L3821-L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3821-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3821-L3825) · [Before (L10633-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10633-L10639)

```diff
-           }), [ZL, Nr]);
-         (0, lr.d)("EditLobbyCode", (rr => {
-           var Lr;
-           ir.featureFlags.canSeePlayerWrittenText && Nr && (xt(), Zr(rr), yr.current = "", AL({
-             [os.k]: ""
-           }), TL(null), QL(os.k), zL(null), rt(null), St.current = null, Rt.current = null, null === (Lr = et.current) || void 0 === Lr || Lr.stopContinuousSync(), Kr(), jt(os.k))
-         })), (0, lr.d)("EditCodeBlock", (rr => {
+           }
+         }
+         const hR = 1.4;
+ 
+         function PR(UU) {
```

#### 169. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10641-L10642` → after: `L3827-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3827-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3827-L3841) · [Before (L10641-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10641-L10642)

```diff
-             pos: Lr,
-             canChangePos: tr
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

#### 170. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L10644-L10673` → after: `L3843-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3843-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3843-L3875) · [Before (L10644-L10673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L10644-L10673)

```diff
-           if (ir.featureFlags.canSeePlayerWrittenText && !Nr)
-             if (xt(), null !== Lr && (Lr = [...Lr]), Zr(Lr), vr.current = tr, null !== Lr) {
-               yr.current = "", NL(""), Kr();
-               const rr = {
-                   kind: "codeBlock",
-                   pos: Lr
-                 },
-                 pr = (0, Os.D)(rr);
-               yL.current !== pr && (yL.current = pr, KL([]), SL(CL)), aL((0, sb.e)(pr, [Lr[0], Lr[1], Lr[2]], !!tr)), tt.current = rr, Sr.gameBridge.send("sendCodeCollab", {
-                 BK: Os.c.Join,
-                 aK: (0, Os.D)(rr)
-               }), Lt.current = !0
-             } else pr && br()
-         })), (0, lr.d)("codeCollabRejoin", (rr => {
-           const Lr = tt.current ? (0, Os.D)(tt.current) : null;
-           Lr && rr.docKey === Lr && (yr.current = rr.doc, Nr || NL(rr.doc), oL((Lr => Lr ? {
- ... (14 more removed lines; see GitHub link above)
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
+ ... (17 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11018-L11055` → after: `L3878-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3878-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3878-L3885) · [Before (L11018-L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11018-L11055)

```diff
-         (0, lr.d)("WorldCodeAiDraft", (rr => {
-           Nr && (pL(rr), LL(!0))
-         }));
-         const sp = !!ZL && !!gL && YC.j.includes(gL),
-           Kp = !!ZL && !!fL && YC.d.includes(fL);
-         (0, sr.useEffect)((() => {
-           pr && rL && eL && !sp && Wr(!1)
-         }), [pr, rL, eL, sp]);
-         const Cp = (0, sr.useCallback)((() => {
-             LL(!1), Wr(!1)
-           }), [LL]),
-           {
-             hN: bp,
-             setWorld: kp,
-             toggleWorld: Sp
-           } = function(rr) {
- ... (22 more removed lines; see GitHub link above)
+           const BU = void 0 !== hU && null !== DU && 0 === DU.nodes.length,
+             jU = void 0 !== ZU || void 0 !== nU || void 0 !== TU || void 0 !== mU,
+             SU = jU && (0, QU.jsx)(To, {
+               icon: "pen",
+               label: FU("Edit Graph"),
+               active: YU,
+               onClick: () => {
+                 AU(!YU), gU.cancelGesture()
```

#### 172. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11182-L11238` → after: `L3888-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3888-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3888-L3915) · [Before (L11182-L11238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11182-L11238)

```diff
-             children: (0, Rr.jsx)(bb, {
-               target: BL,
-               chatKey: `${JL.gameNameWithVariation}/${JL.lobbyName}/aiHelper`,
-               historyKey: `${JL.gameNameWithVariation}/${JL.lobbyName}/${BL.key}`,
-               files: BL.codeBlock ? Qt : OL,
-               activePath: BL.codeBlock ? tb.b : GL,
-               canEdit: !!ZL && (BL.codeBlock ? !!vr.current : !VL),
-               isLoaded: null !== PL,
-               errors: sL,
-               errorCount: CL,
-               applyFiles: BL.codeBlock ? mt : ht,
-               submit: zt,
-               testRun: Ut,
-               close: rp,
-               goToLine: BL.codeBlock ? Vt : It,
-               openWorldCode: BL.codeBlock ? tp : void 0,
- ... (41 more removed lines; see GitHub link above)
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

#### 173. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11242-L11270` → after: `L3919-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3919-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3919-L3925) · [Before (L11242-L11270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11242-L11270)

```diff
-             enabled: !!ZL && Nr
-           }), (0, Rr.jsx)("div", {
-             className: "CodeEditorTitle",
-             children: Nr ? "World Code" : "Code Block"
-           }), (0, Rr.jsxs)("div", {
-             className: "CodeEditorTopBar",
-             children: [(0, Rr.jsxs)("div", {
-               className: "CodeEditorTopLeft",
-               children: [(0, Rr.jsx)(mr.i, {
-                 tooltipInner: Ot(vL ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
-                 delayShow: vL ? void 0 : 0,
-                 hideTooltip: "exportButton" === wL,
-                 children: (0, Rr.jsx)(EC.l, {
-                   tutorial: "welcome",
-                   step: "exportButton",
-                   text: Ot("codeEditor:tutorialExport"),
- ... (13 more removed lines; see GitHub link above)
+             uU = null !== lU && (0, QU.jsxs)(QU.Fragment, {
+               children: [(0, QU.jsx)(To, {
+                 icon: "minus",
+                 label: FU("Zoom Out"),
+                 onClick: () => {
+                   zU.zoomAboutCentre(1 / hR)
+                 }
```

#### 174. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11272-L11318` → after: `L3927-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3927-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3927-L3936) · [Before (L11272-L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11272-L11318)

```diff
-                 hN: bp,
-                 setWorld: kp,
-                 toggleWorld: Sp,
-                 aiShown: yp,
-                 closeAi: rp
-               })]
-             }), (0, Rr.jsxs)("div", {
-               className: "CodeEditorTopRight",
-               children: [ZL && (0, Rr.jsx)(mr.i, {
-                 tooltipInner: Ot("codeEditor:helpTooltip"),
-                 hideTooltip: "helpButton" === wL,
-                 children: (0, Rr.jsx)(EC.l, {
-                   tutorial: "welcome",
-                   step: "helpButton",
-                   text: Ot("codeEditor:tutorialHelpButton"),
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

#### 175. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11321-L11326` → after: `L3958-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3958-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3958-L3960) · [Before (L11321-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11321-L11326)

```diff
-           }), (0, Rr.jsx)(Xs, {
-             peers: null !== (Lr = null === PL || void 0 === PL ? void 0 : PL.peers) && void 0 !== Lr ? Lr : []
-           }), (0, Rr.jsxs)("div", {
-             className: gt()("CodeEditorMainArea", {
-               WorldCovers: lp && "expanded" === bp,
-               WorldCoversWhenNarrow: lp && "shown" === bp
+           })), (0, QU.jsx)(Ao, {
+             className: VU()("StudioEventGraph", {
+               StudioEventGraphFullscreen: NU.isFullscreen
```

#### 176. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11328-L11416` → after: `L3962-L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3962-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3962-L3983) · [Before (L11328-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11328-L11416)

```diff
-             children: [(0, Rr.jsxs)(cC, {
-               panels: {
-                 chat: xp.chat && {
-                   content: (0, Rr.jsx)(PC, {
-                     inputRef: dr
-                   }),
-                   close: Np
-                 },
-                 worldView: xp.worldView && {
-                   content: Yp,
-                   close: Rp
-                 },
-                 docs: xp.docs && {
-                   content: Fp,
-                   close: sp ? void 0 : Pt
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

#### 177. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11419-L11442` → after: `L3987-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3987-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L3987-L3995) · [Before (L11419-L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11419-L11442)

```diff
-                   isLobbyCode: Nr,
-                   code: PL ? PL.doc : yr.current,
-                   files: Nr ? OL : void 0,
-                   activePath: Nr ? GL : void 0,
-                   pluginName: VL,
-                   pluginFile: UL,
-                   pluginSource: VL && UL ? null === (tr = hs.f[VL]) || void 0 === tr ? void 0 : tr.files[UL] : void 0,
-                   onChange: Jt,
-                   canEditCode: ZL,
-                   setTemporaryMessage: wt,
-                   close: Ft,
-                   showTooltips: Er,
-                   lightMode: Fr,
-                   collabState: PL,
-                   setActiveDocReplacer: Xt,
-                   showAiHints: eL && Dr,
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

#### 178. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11703-L11841` → after: `L4000-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4000-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4000-L4003) · [Before (L11703-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11703-L11841)

```diff
-         } else {
-           const rr = qr.current;
-           qr.current = null, null !== rr && null === Or.d.get("openEverythingMenuName") && Or.d.set({
-             openEverythingMenuName: rr
-           }), Kr.current = null, (0, cs.r)(cs.d)
-         }
-       }), [Lr]), (0, sr.useEffect)((() => {
-         null !== rr && yr()
-       }), [rr, yr]), (0, Rr.jsxs)(Rr.Fragment, {
-         children: [(0, Rr.jsx)(pr.j, {
-           show: "clientGame" === Lr
-         }), (0, Rr.jsx)(bs, {
-           show: "cantCrouchIfNotFullscreen" === Lr,
-           onOpen: Nr.current.cantCrouchIfNotFullscreen,
-           onClose: yr
-         }), (0, Rr.jsx)(Zs, {
- ... (123 more removed lines; see GitHub link above)
+         }
+         const pR = {
+           nodes: [],
+           edges: []
```

#### 179. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L11843-L12070` → after: `L4005-L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4005-L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4005-L4019) · [Before (L11843-L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L11843-L12070)

```diff
-       return window.addEventListener("focus", tr), window.addEventListener("blur", Lr), () => {
-         window.removeEventListener("blur", Lr), window.removeEventListener("focus", tr), clearTimeout(rr)
-       }
-     }
-     var vr = tr(1239),
-       wr = tr(38727),
-       xr = tr(26),
-       jr = tr(3644),
-       gr = tr(50),
-       cr = tr(1317);
-     const lr = "SeenSurvivalTouchArm";
- 
-     function fr() {
-       return (0, Rr.jsx)("svg", {
-         className: "TouchHand",
-         viewBox: "0 0 64 64",
- ... (212 more removed lines; see GitHub link above)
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

#### 180. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12072-L12138` → after: `L4021-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4021-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4021-L4032) · [Before (L12072-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12072-L12138)

```diff
-           }), (0, Rr.jsxs)("div", {
-             className: "StarterGoalsText",
-             children: [(0, Rr.jsx)("div", {
-               children: tr(br.textKey)
-             }), (0, Rr.jsx)("div", {
-               className: "StarterGoalsHint",
-               children: tr(br.hintKey)
-             })]
-           })]
-         }, br.textKey)]
-       })
-     }
-     var Jr = tr(1595),
-       Wr = tr(1554),
-       Pr = tr(2441);
-     const or = (0, sr.memo)((function() {
- ... (51 more removed lines; see GitHub link above)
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

#### 181. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12141-L12205` → after: `L4035-L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4035-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4035-L4047) · [Before (L12141-L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12141-L12205)

```diff
-         return Kr ? (0, Rr.jsxs)("div", {
-           ref: this.setBox,
-           className: "TopRightHelperBox",
-           style: {
-             ...Lr
-           },
-           children: [(0, Rr.jsx)("div", {
-             className: "LeftSide",
-             style: tr,
-             children: (0, Rr.jsx)(Wr.d, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, Rr.jsx)("div", {
-             className: "RightSide",
-             style: pr,
- ... (49 more removed lines; see GitHub link above)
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

#### 182. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12207-L12415` → after: `L4049-L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4049-L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4049-L4099) · [Before (L12207-L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12207-L12415)

```diff
-       }), [Lr, pr, rr])
-     }
-     var mr = tr(1638);
-     const Gr = (0, mr.g)((rr => rr.PadSneakChip));
- 
-     function Qr(rr) {
-       const [Lr, tr, pr] = function(rr) {
-         const Lr = parseInt(rr.substring(1), 16),
-           tr = (Lr >> 16) / 255,
-           pr = (Lr >> 8 & 255) / 255,
-           sr = (255 & Lr) / 255,
-           Kr = Math.max(tr, pr, sr),
-           Cr = Math.min(tr, pr, sr),
-           br = (Kr + Cr) / 2,
-           kr = Kr - Cr;
-         if (0 === kr) return [0, 0, br];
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

#### 183. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12417-L12419` → after: `L4101-L4111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4101-L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4101-L4111) · [Before (L12417-L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12417-L12419)

```diff
-           }));
-         return document.addEventListener("visibilitychange", pr), window.addEventListener("blur", sr), window.addEventListener("resize", Cr), () => {
-           br(), document.removeEventListener("visibilitychange", pr), window.removeEventListener("blur", sr), window.removeEventListener("resize", Cr)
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

#### 184. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12421-L12442` → after: `L4113-L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4113-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4113-L4125) · [Before (L12421-L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12421-L12442)

```diff
-       }), [rr]), (0, dr.c)("localPlayerAliveSet", (() => {
-         pr.current && tr.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function jL(rr, Lr) {
-       const tr = (0, sr.useRef)(null),
-         pr = (0, sr.useRef)(Lr);
-       return pr.current = Lr, (0, sr.useEffect)((() => {
-         if (!rr) return;
-         const {
-           create: Lr,
-           elementRef: sr,
-           ringRef: Kr,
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

#### 185. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12444-L12457` → after: `L4127-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4127-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4127-L4138) · [Before (L12444-L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12444-L12457)

```diff
-         let kr = null;
-         const Sr = Lr({
-           onPhase: (rr, Lr) => {
-             const tr = sr.current;
-             if (null !== tr) {
-               for (const [Lr, pr] of Object.entries(br)) tr.classList.toggle(pr, Lr === rr);
-               if ("charging" === rr) kr = ZL(Kr.current);
-               else if ("idle" === rr) {
-                 var Cr;
-                 null === (Cr = kr) || void 0 === Cr || Cr.cancel(), kr = null
-               }
-               var Sr, Rr;
-               if ("armed" === rr && "charging" === Lr && pr.current.onArmed(), "ready" === rr && RL.f.play("lockReady"), "locked" === rr) RL.f.play("lockLocked"), null === (Sr = (Rr = pr.current).onLocked) || void 0 === Sr || Sr.call(Rr);
-               "locked" === Lr && pr.current.onUnlocked()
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

#### 186. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12460-L12714` → after: `L4141-L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4141-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4141-L4168) · [Before (L12460-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12460-L12714)

```diff
-         });
-         return tr.current = Sr, () => {
-           Sr.cancel(), tr.current = null
-         }
-       }), [rr]), xL(rr, (rr => {
-         const Lr = tr.current;
-         if (null === Lr) return;
-         const {
-           keptBehindMovementPanels: sr,
-           resizeEnds: Kr
-         } = pr.current;
-         "unlock" === rr.cause && rr.keepsMovement && sr || "resize" === rr.cause && !(Kr && rr.widthChanged) ? Lr.suspendArming() : Lr.suspend()
-       })), tr
-     }
-     var gL = tr(1693);
-     const cL = "data-joystick-tap";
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

#### 187. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12716-L12717` → after: `L4170-L4192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4170-L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4170-L4192) · [Before (L12716-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12716-L12717)

```diff
-             onUnlocked: () => {
-               br(), pr()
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

#### 188. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12719-L12725` → after: `L4194-L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4194-L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4194-L4218) · [Before (L12719-L12725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12719-L12725)

```diff
-           });
-         return (0, sr.useEffect)((() => br), []), kr
-       }(Kr, Sr, er, (() => {
-         Mr(), Xr()
-       }), (() => {
-         Jr(), null === vr.current && Tr.current.suspend()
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

#### 189. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12727-L12730` → after: `L4220-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4220-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4220-L4227) · [Before (L12727-L12730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12727-L12730)

```diff
-       function Jr() {
-         const rr = Sr.current.getBoundingClientRect();
-         vr.current = bL(Zr.current, rr, 80, kL(`.TouchInventoryKey, .TouchSprintKey, ${YL.c}`)), wr.current = null !== vr.current && SL(jr.current, vr.current)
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

#### 190. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12732-L12739` → after: `L4229-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4229-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4229-L4239) · [Before (L12732-L12739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12732-L12739)

```diff
-       function Pr() {
-         const {
-           innerWidth: rr,
-           innerHeight: Lr
-         } = window, tr = (0, YL.K)(nr, rr, Lr, (0, YL.Q)(fr, rr, Lr), Hr.current);
-         return {
-           left: tr[3],
-           bottom: tr[2]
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

#### 191. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12743-L12750` → after: `L4242-L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4242-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4242-L4244) · [Before (L12743-L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12743-L12750)

```diff
-       function or() {
-         const {
-           innerWidth: rr,
-           innerHeight: Lr
-         } = window, tr = Pr(), pr = ur * rr / 100 + tr.left, sr = br.current.offsetHeight || Lr, Kr = ((0, HL.c)(rr, Lr) ? PL.g : PL.d) + tr.bottom;
-         return {
-           x: Math.min(rr - Dr, Math.max(Dr, pr + PL.k + Yr * rr)),
-           y: Math.min(sr - Dr, Math.max(Dr, sr - Kr + Fr * sr))
+         function JR(UU, oU, yU) {
+           var qU, RU;
+           return Math.max(0, null !== (qU = null === (RU = UU[oU]) || void 0 === RU ? void 0 : RU[yU]) && void 0 !== qU ? qU : 0)
```

#### 192. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12754-L12756` → after: `L4247-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4247-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4247-L4258) · [Before (L12754-L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12754-L12756)

```diff
-       function Or(rr) {
-         Sr.current.style.transform = `translate(${rr.x-Dr}px, ${rr.y-Dr}px)`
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

#### 193. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12758-L12761` → after: `L4260-L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4260-L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4260-L4296) · [Before (L12758-L12761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12758-L12761)

```diff
-       function Ar(rr) {
-         const Lr = Sr.current;
-         Lr.classList.add("Resting"), Lr.classList.toggle("Returning", rr), Lr.style.display = "fixed_hidden" === tr ? "none" : "block", Or(or())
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

#### 194. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12763-L12773` → after: `L4298-L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4298-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4298-L4335) · [Before (L12763-L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12763-L12773)

```diff
-       function dr() {
-         var rr;
-         if (null !== (rr = Tr.current) && void 0 !== rr && rr.locked) {
-           const rr = Sr.current;
-           rr.classList.remove("Resting", "Returning"), rr.style.display = "block", Or(or())
-         } else Ar(!1)
-       }
-       const Ir = (0, sr.useRef)({
-         rehomeFixed: dr,
-         release: hr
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

#### 195. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12775-L12780` → after: `L4337-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4337-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4337-L4352) · [Before (L12775-L12780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12775-L12780)

```diff
-       function Xr() {
-         lr ? Ar("fixed_shown" === tr) : "floating" === tr && (Sr.current.style.display = "none"), Lr({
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

#### 196. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12782-L12784` → after: `L4354-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4354-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4354-L4360) · [Before (L12782-L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12782-L12784)

```diff
-       function Mr() {
-         qr.current = null, yr.current = null, Nr.current.style.transform = "translate(-50%, -50%)"
-       }
+         function HR(UU, oU) {
+           const yU = new Set(UU.resultKeys);
+           return Array.from(oU.keys()).every((UU => yU.has(UU))) ? oU : new Map(Array.from(oU).filter((UU => {
+             let [oU] = UU;
+             return yU.has(oU)
+           })))
+         }
```

#### 197. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12786-L12793` → after: `L4362-L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4362-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4362-L4376) · [Before (L12786-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12786-L12793)

```diff
-       function hr(rr) {
-         Mr();
-         const tr = Tr.current;
-         rr && null !== tr && void 0 !== tr && tr.lift() ? Lr({
-           x: 0,
-           y: -tr.lockedSpeed
-         }) : (null === tr || void 0 === tr || tr.cancel(), Xr())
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

#### 198. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12795-L12801` → after: `L4378-L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4378-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4378-L4382) · [Before (L12795-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12795-L12801)

```diff
-       function mr(rr) {
-         var Lr;
-         if (null === (Lr = Tr.current) || void 0 === Lr || Lr.startTouch(), "pinned" === tr) {
-           const rr = Sr.current.getBoundingClientRect();
-           yr.current = {
-             x: rr.left + rr.width / 2,
-             y: rr.top + rr.height / 2
+         function xR(UU) {
+           const oU = new Set(UU.nodes.map((UU => UU.game_category_id)));
+           return UU => {
+             const yU = lq(UU);
+             return oU.size > 1 ? `${UU.game_category_id} / ${yU}` : yU
```

#### 199. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12819-L12842` → after: `L4386-L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4386-L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4386-L4389) · [Before (L12819-L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12819-L12842)

```diff
-       function Gr(rr) {
-         const tr = ar.slidFrom(Array.from(rr.touches));
-         tr && null === qr.current && (qr.current = tr.identifier, mr(tr));
-         const sr = Array.from(rr.touches).find((rr => rr.identifier === qr.current));
-         if (null === yr.current || null === qr.current || (0, CL.R)(sr)) return;
-         const Kr = Tr.current,
-           Cr = sr.clientX - yr.current.x,
-           br = sr.clientY - yr.current.y,
-           kr = Math.hypot(Cr, br),
-           Sr = kr > 0 ? Math.min(1, Dr / kr) : 0,
-           Rr = Cr * Sr,
-           Br = br * Sr,
-           er = Math.hypot(Rr, Br) / Dr,
-           Zr = pr && er > 0 ? pr(er) / er : 1;
-         Nr.current.style.transform = `translate(calc(-50% + ${Rr}px), calc(-50% + ${Br}px))`;
-         const xr = Rr / Dr,
- ... (8 more removed lines; see GitHub link above)
+         function NR(UU, oU) {
+           const yU = UU => {
+             const yU = oU.get(Zq(UU));
+             return void 0 === yU || yU.isStale ? null : yU
```

#### 200. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12844-L12845` → after: `L4391-L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4391-L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4391-L4398) · [Before (L12844-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12844-L12845)

```diff
-           const rr = wr.current;
-           wr.current = SL(sr, vr.current), wr.current !== rr && Kr.target(wr.current)
+           return UU.edges.map((UU => {
+             var oU, qU;
+             return {
+               edge: UU,
+               fromCounts: yU(UU.from),
+               edgeCounts: null !== (oU = null === (qU = yU(UU.to)) || void 0 === qU ? void 0 : qU.incomingEdges.get(Zq(UU.from))) && void 0 !== oU ? oU : null
+             }
+           }))
```

#### 201. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12847-L12854` → after: `L4400-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4400-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4400-L4408) · [Before (L12847-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12847-L12854)

```diff
-       }
-       return Ir.current = {
-         rehomeFixed: dr,
-         release: hr
-       }, (0, sr.useLayoutEffect)((() => {
-         if (!lr) return;
-         const rr = () => {
-           Hr.current = (0, YL.X)(document)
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

#### 202. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12856-L12934` → after: `L4410-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4410-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4410-L4422) · [Before (L12856-L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12856-L12934)

```diff
-         rr(), null === qr.current && Ir.current.rehomeFixed();
-         const Lr = new ResizeObserver((() => {
-           rr(), null === qr.current && Ir.current.rehomeFixed()
-         }));
-         Lr.observe(br.current);
-         const tr = Sr.current;
-         return () => {
-           Lr.disconnect(), tr.classList.remove("Resting", "Returning"), null === qr.current && (tr.style.display = "", tr.style.transform = "")
-         }
-       }), [lr, tr, fr, Yr, Fr, Dr, nr]), (0, sr.useEffect)((() => {
-         const rr = (rr, Lr) => void 0 === Lr || null === Lr || Array.from(rr.touches).some((rr => rr.identifier === Lr)) ? null : {
-             lifted: "touchend" === rr.type && Array.from(rr.changedTouches).some((rr => rr.identifier === Lr))
-           },
-           Lr = Lr => {
-             const tr = rr(Lr, qr.current);
-             tr && Ir.current.release(tr.lifted);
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

#### 203. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L12936-L13010` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4424) · [Before (L12936-L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L12936-L13010)

```diff
-           const tr = Lr.find((rr => null === lL(rr.target)));
-           tr && null === qr.current && (qr.current = tr.identifier, mr(tr), Gr(rr))
-         },
-         onTouchMove: Gr,
-         children: [(0, Rr.jsx)("div", {
-           ref: kr,
-           className: "JoystickTouchLayer"
-         }), (0, Rr.jsxs)("div", {
-           ref: Sr,
-           className: "Joystick",
-           style: {
-             width: 2 * Dr + "px",
-             height: 2 * Dr + "px",
-             transform: "pinned" === tr ? "translate(4vw, calc(50vh - 50%))" : void 0
-           },
-           children: [(0, Rr.jsx)("div", {
- ... (59 more removed lines; see GitHub link above)
+         }
```

#### 204. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13012-L13037` → after: `L4426-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4426-L4430) · [Before (L13012-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13012-L13037)

```diff
-     function IL(rr) {
-       return function(rr, Lr) {
-         const {
-           deadZone: tr,
-           creepEnd: pr,
-           fullSpeedAt: sr,
-           creepMin: Kr,
-           creepMax: Cr
-         } = rr;
-         if (Lr < tr) return 0;
-         if (Lr < pr) {
-           const rr = (Lr - tr) / (pr - tr);
-           return Kr + (Cr - Kr) * rr * rr
-         }
-         return Lr < sr ? Cr + (1 - Cr) * (Lr - pr) / (sr - pr) : 1
-       }(dL[OL.e.mobile_walk_curve_v1], rr)
- ... (10 more removed lines; see GitHub link above)
+         function LR(UU, oU) {
+           return null === UU ? [] : Object.keys(UU).sort().map((UU => ({
+             value: UU,
+             label: oU(UU)
+           })))
```

#### 205. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13047-L13058` → after: `L4433-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4433-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4433-L4439) · [Before (L13047-L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13047-L13058)

```diff
-     function hL(rr) {
-       let {
-         pressesOnPointerDown: Lr = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const tr = (0, sr.useRef)(rr);
-       tr.current = rr;
-       const pr = (0, sr.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: Lr,
-         release: () => {
-           tr.current()
+         function IR(UU, oU, yU, qU) {
+           var RU;
+           const DU = UU.find((UU => UU.value === oU));
+           return void 0 !== DU ? DU : yU && null !== oU ? {
+             value: oU,
+             label: qU(oU)
+           } : null !== (RU = UU[0]) && void 0 !== RU ? RU : null
```

#### 206. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13060-L13119` → after: `L4441-L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4441-L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4441-L4495) · [Before (L13060-L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13060-L13119)

```diff
-       });
-       (0, sr.useEffect)((() => {
-         const rr = pr.current;
-         return () => {
-           XL.delete(rr), rr.ids.clear()
-         }
-       }), []);
-       const Kr = rr => {
-         const Lr = pr.current;
-         for (const tr of Array.from(rr.changedTouches)) Lr.ids.delete(tr.identifier);
-         0 === Lr.ids.size && XL.delete(Lr)
-       };
-       return {
-         onTouchStart: rr => {
-           const Lr = pr.current;
-           Lr.element = rr.currentTarget;
- ... (44 more removed lines; see GitHub link above)
+ 
+         function BR(UU) {
+           var oU, yU;
+           let {
+             events: RU,
+             picks: DU,
+             onPicksChange: VU,
+             keepMissingPick: kU,
+             addLabel: MU,
+             canAdd: ZU = () => !0,
+             JG: nU,
+             addAllLabel: TU,
+             onAddAll: hU,
+             lockedTo: PU = null
+           } = UU;
+           const {
+ ... (39 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13121-L13122` → after: `L4497-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4497-L4498) · [Before (L13121-L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13121-L13122)

```diff
-             children: [Sr, void 0 !== br && (0, Rr.jsx)("span", {
-               className: "TouchKeyLabel",
+             children: (0, QU.jsx)("div", {
+               className: "StudioEventPickerDropdown",
```

#### 208. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13376-L13444` → after: `L4502-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4502-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4502-L4552) · [Before (L13376-L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13376-L13444)

```diff
-           let sr = () => {};
-           if (null === Br.gameBridge.untilState("hotbar")) {
-             const rr = Br.gameBridge.latest("hotbar").selectedSlot;
-             sr = Br.gameBridge.subscribe("hotbar", (Lr => {
-               Lr.selectedSlot !== rr && Sr()
-             }))
-           }
-           const {
-             isTrusted: Kr
-           } = Lr;
-           br.current = {
-             pointerId: tr,
-             ring: ZL(Cr.current),
-             stopWatching: () => {
-               window.removeEventListener("pointerdown", pr, {
-                 capture: !0
- ... (53 more removed lines; see GitHub link above)
+           return (0, QU.jsxs)(io, {
+             children: [NU((0, QU.jsx)(iU.c, {
+               options: sU,
+               value: rU,
+               disabled: null !== PU,
+               onChange: UU => {
+                 VU(kU ? {
+                   gameCategory: UU.value,
+                   eventType: null,
+                   eventValue: null
+                 } : {
+                   ...eU,
+                   gameCategory: UU.value
+                 })
+               }
+             })), xU(OU, eU.eventType, lU) && NU((0, QU.jsx)(iU.c, {
+ ... (35 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13501-L13880` → after: `L4555-L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4555-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4555-L4560) · [Before (L13501-L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13501-L13880)

```diff
-       }
-       releaseMissing(rr) {
-         for (const Lr of [...this.followed.keys()])(0, bt.e)(rr, Lr) || this.release(Lr)
-       }
-       releaseAll() {
-         for (const rr of [...this.followed.keys()]) this.release(rr)
-       }
-       release(rr) {
-         const Lr = this.followed.get(rr);
-         if (!Lr) return;
-         this.followed.delete(rr);
-         for (const sr of this.followed.values())
-           if (sr.key === Lr.key) return;
-         (0, gL.k)(Lr.hit, !1);
-         const {
-           key: tr
- ... (364 more removed lines; see GitHub link above)
+ 
+         function jR(UU) {
+           return {
+             game_category_id: UU.gameCategory,
+             event_type: UU.eventType,
+             event_value: UU.eventValue
```

#### 210. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13883-L13925` → after: `L4563-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4563-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4563-L4564) · [Before (L13883-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13883-L13925)

```diff
-         tr ||= Cr.includes("+")
-       }
-       return Lr
-     }
- 
-     function tp(rr) {
-       return "string" === typeof rr ? "" : {
-         ...rr,
-         str: ""
-       }
-     }
- 
-     function pp(rr, Lr) {
-       const tr = Lp(rr),
-         pr = Lp(Lr);
-       if (null === tr || null === pr || rr.length !== Lr.length || tr.part !== pr.part || tr.before !== pr.before) return null;
- ... (27 more removed lines; see GitHub link above)
+         const SR = .01,
+           dR = .1;
```

#### 211. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L13927-L14007` → after: `L4566-L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4566-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4566-L4570) · [Before (L13927-L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L13927-L14007)

```diff
-       function Nr(tr, pr, sr, Kr, Cr) {
-         if (Cr && sp(tr)) {
-           const Lr = rr.current.filter((rr => rr.isMessage && sp(rr.content)));
-           Lr.length >= 6 && (clearTimeout(Lr[0].removeTimeout), br(Lr[0].id))
-         }
-         const kr = (0, Qt.h)(),
-           Sr = setTimeout((() => {
-             br(kr), Lr()
-           }), Kr);
-         Br.gameBridge.send("recordFlyingMiddleText", {
-           content: tr,
-           Gr: pr,
-           angle: sr,
-           Qr: Kr
-         }), rr.current.push({
-           id: kr,
- ... (65 more removed lines; see GitHub link above)
+         function uR(UU) {
+           return Math.min(1, UU).toLocaleString(void 0, {
+             style: "percent",
+             maximumFractionDigits: 0
+           })
```

#### 212. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14009-L14029` → after: `L4572-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4572-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4572-L4585) · [Before (L14009-L14029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14009-L14029)

```diff
-         for (; Kr.current.length > 4;) Sr()
-       })), (0, kr.d)("forceFlyingMiddleMessage", (rr => {
-         let {
-           content: Lr,
-           Gr: tr,
-           angle: pr,
-           Qr: sr
-         } = rr;
-         Nr(Lr, tr, pr, sr, !0)
-       })), (0, sr.useEffect)((() => () => {
-         clearInterval(Cr.current), Cr.current = null;
-         for (const Lr of rr.current) clearTimeout(Lr.removeTimeout)
-       }), []), (0, Vt.f)(rr.current.some((rr => rr.isMessage))), (0, Rr.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: rr.current.map((rr => {
-           const {
- ... (5 more removed lines; see GitHub link above)
+ 
+         function XR(UU) {
+           let {
+             gameName: oU,
+             gameAnalyticsId: yU,
+             enabled: RU,
+             playerTotalsState: DU,
+             includesPlayersFromBeforeTracking: VU,
+             setIncludesPlayersFromBeforeTracking: kU,
+             shape: ZU,
+             setShape: nU,
+             picks: TU,
+             onPicksChange: hU,
+             openedEvent: PU = null
```

#### 213. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14031-L14035` → after: `L4587-L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4587-L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4587-L4651) · [Before (L14031-L14035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14031-L14035)

```diff
-           return rr.pos || (rr.pos = function(rr, Lr) {
-             const tr = 50 / (rr ** .7 * .35);
-             return {
-               x: tr * Math.sin(Lr),
-               y: -tr * Math.cos(Lr)
+           const {
+             t: CU
+           } = (0, pU.J)(), {
+             userContext: wU
+           } = (0, mU.c)(), KU = function(UU) {
+             let {
+               gameAnalyticsId: oU,
+               shape: yU,
+               includesPlayersFromBeforeTracking: RU,
+               enabled: DU
+             } = UU;
+             const {
+               userContext: VU
+             } = (0, mU.c)(), kU = (0, qU.useMemo)((() => QR(oU, yU, RU)), [oU, yU, RU]), [MU, ZU] = (0, qU.useState)(new Map), [nU, TU] = (0, qU.useState)(null), hU = (0, qU.useRef)(new Set), [PU, pU] = (0, qU.useState)(0), CU = (0, qU.useRef)(kU), wU = (0, qU.useRef)(null);
+             (0, qU.useEffect)((() => {
+               if (CU.current = kU, ZU((UU => HR(kU, UU))), !DU || nU === kU) return;
+ ... (49 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14037-L14048` → after: `L4653-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4653-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4653-L4665) · [Before (L14037-L14048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14037-L14048)

```diff
-           }(pr, Kr)), (0, Rr.jsx)(Cp, {
-             className: "FlyingMiddleText",
-             classNames: "FlyingMiddleText",
-             timeout: sr,
-             enterActiveStyle: {
-               transform: `translate(${rr.pos.x}vw, ${rr.pos.y}vh)`,
-               transition: `transform ${sr}ms ease-out`
-             },
-             children: (0, Rr.jsx)("div", {
-               children: (0, Rr.jsx)(Sr.c, {
-                 text: tr
-               })
+           }({
+             gameAnalyticsId: yU,
+             shape: ZU,
+             includesPlayersFromBeforeTracking: VU,
+             enabled: RU
+           }), [lU, sU] = (0, qU.useState)({
+             status: "idle"
+           }), rU = (0, qU.useRef)(ZU);
+           rU.current = ZU;
+           const aU = (0, qU.useRef)(yU);
+           aU.current = yU, (0, qU.useEffect)((() => {
+             sU({
+               status: "idle"
```

#### 215. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14050-L14189` → after: `L4667-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4667-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4667-L4693) · [Before (L14050-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14050-L14189)

```diff
-           }, Lr)
-         }))
-       })
-     }));
- 
-     function Cp(rr) {
-       let {
-         children: Lr,
-         className: tr,
-         classNames: pr,
-         timeout: Kr,
-         enterActiveStyle: Cr
-       } = rr;
-       const [br, kr] = (0, sr.useState)(!1), [Sr, Nr] = (0, sr.useState)(!1), yr = (0, sr.useRef)(null);
-       return (0, sr.useEffect)((() => {
-         kr(!0)
- ... (124 more removed lines; see GitHub link above)
+           }), [yU]);
+           const OU = ZU.nodes[0],
+             JU = void 0 === OU ? null : {
+               gameCategory: OU.game_category_id,
+               eventType: OU.event_type,
+               hoverInfo: CU("studioEventFlow:lockedInfo")
+             },
+             GU = null !== JU && ZU.nodes.some((UU => UU.game_category_id !== JU.gameCategory || UU.event_type !== JU.eventType)),
+             YU = ZU.nodes.some((UU => UU.game_category_id === Dq)),
+             AU = BR({
+               events: (0, qU.useMemo)((() => "loaded" !== DU.status ? null : Object.fromEntries(Object.entries(DU.data).filter((UU => {
+                 let [oU] = UU;
+                 return oU !== Dq && oU !== Xy
+               })))), [DU]),
+               picks: TU,
+               onPicksChange: hU,
+ ... (11 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14191-L14505` → after: `L4695-L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4695-L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4695-L4767) · [Before (L14191-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14191-L14505)

```diff
-             children: [(0, Rr.jsx)(ip.g, {
-               reward: (0, Fp.g)(Lr, {
-                 tier: rr,
-                 track: tr
-               }),
-               tileState: sr(rr),
-               track: tr,
-               size: "small",
-               ownedSuperGems: (0, Dp.h)(Lr, {
-                 tier: rr,
-                 track: tr
-               }, br)
-             }), (0, Rr.jsx)(np.b, {
-               tier: rr,
-               state: rr === Nr ? "earning" : rr <= kr ? "reached" : "locked",
-               progress: Zr,
- ... (299 more removed lines; see GitHub link above)
+             HU = KR(ZU).length,
+             bU = ZU.nodes.length >= Vq,
+             xU = (0, QU.jsxs)(QU.Fragment, {
+               children: [AU, (0, QU.jsxs)(io, {
+                 children: [bU && (0, QU.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: CU("studioEventFlow:full", {
+                     maxNodes: Vq
+                   })
+                 }), "done" === lU.status && lU.shape === ZU && (0, QU.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: lU.message
+                 }), (0, QU.jsx)(FU.S, {
+                   disabled: ZU.nodes.length < 2 || "connecting" === lU.status,
+                   onClick: () => {
+                     const UU = ZU,
+ ... (57 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14507-L14607` → after: `L4769-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4769-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4769-L4875) · [Before (L14507-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14507-L14607)

```diff
-                       showing: NL,
-                       horizontalAlign: "start",
-                       extraContrastBackgroundBox: "left",
-                       noFillShowBloxdAdProbability: 0
-                     })
-                   }), (0, Rr.jsx)("div", {
-                     className: "RespawnMainContent",
-                     children: (0, Rr.jsxs)("div", {
-                       className: Cr()("RespawnMainContentInner", {
-                         RespawnMainContentInnerPad: Sr
-                       }),
-                       children: [Tr.current && (null === gr || void 0 === gr ? void 0 : gr({
-                         secondsLeft: ir.current,
-                         totalSeconds: Dr.current,
-                         alive: nr.current,
-                         showing: Nr,
- ... (85 more removed lines; see GitHub link above)
+                       confirmText: "studioEventFlow:remove",
+                       destructive: !0,
+                       cancelText: "general:cancel"
+                     }).getResult().then((UU => {
+                       !0 === UU && aU.current === yU && nU(FR)
+                     })).catch((UU => {
+                       console.error("Failed to ask before removing the event flow's disconnected events", UU)
+                     }))
+                   },
+                   children: CU("studioEventFlow:removeDisconnected")
+                 }), (0, QU.jsx)(FU.S, {
+                   disabled: 0 === ZU.nodes.length,
+                   onClick: () => {
+                     hq.NotificationProvider.showPromptPopup({
+                       title: "studioEventFlow:clearEventsConfirm",
+                       subtitle: "studioEventFlow:clearEventsConfirmDetail",
+ ... (91 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14609-L14613` → after: `L4877-L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4877-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4877-L4901) · [Before (L14609-L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14609-L14613)

```diff
-                     showing: NL,
-                     verticalAlign: "end",
-                     extraContrastBackgroundBox: "bottom",
-                     noFillShowBloxdAdProbability: 1
-                   })
+                     disabled: !1
+                   }), CU("Include players who joined before playtime tracking")]
+                 }), (0, QU.jsx)(IU.e, {
+                   hoverInfo: CU("studioEventFlow:includesPlayersFromBeforeTrackingInfo"),
+                   placement: "top"
+                 })]
+               }), GU && (0, QU.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, QU.jsx)(eU.c, {
+                   name: "triangle-exclamation"
+                 }), " ", CU("studioEventFlow:mixedEvents")]
+               }), YU && (0, QU.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, QU.jsx)(eU.c, {
+                   name: "triangle-exclamation"
+                 }), " ", CU("studioEventFlow:allGameCategoriesEvents")]
+ ... (9 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14616-L14707` → after: `L4904-L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4904-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4904-L4919) · [Before (L14616-L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14616-L14707)

```diff
-             })
-           })
-         });
-         var ZL
-       }));
-     var Gp = tr(3966),
-       Qp = tr(38851),
-       Vp = tr(38857),
-       zp = tr(3534),
-       Up = tr(38860),
-       rs = tr(5728);
- 
-     function Ls(rr) {
-       let {
-         view: Lr
-       } = rr;
- ... (76 more removed lines; see GitHub link above)
+             }),
+             editFilters: xU,
+             emptyMessage: CU("Turn on editing to add events to the flow."),
+             emptyEditingMessage: void 0 === AU && "loaded" === DU.status ? CU("studioEventFlow:noEvents") : CU("Add events to the flow"),
+             onExport: () => {
+               const UU = JSON.stringify(ZU, null, "\t");
+               (0, no.downloadBlob)(new Blob([UU], {
+                 type: "application/json"
+               }), `${oU} event flow.json`)
+             },
+             csvExport: {
+               fileNameParts: [oU, CU("Event Flow")],
+               getTable: () => function(UU, oU) {
+                 const yU = xR(UU);
+                 return [
+                   ["starteventid", "endeventid", "time", "fraction_completed"], ...NR(UU, oU).map((UU => {
```

#### 220. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14709-L14760` → after: `L4921-L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4921-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4921-L4962) · [Before (L14709-L14760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14709-L14760)

```diff
-                     return (0, Rr.jsx)("td", {
-                       className: Cr()({
-                         IsLocal: Lr.isLocal
-                       }),
-                       children: (null !== (tr = Lr.stats[rr.key]) && void 0 !== tr ? tr : 0).toLocaleString()
-                     }, Lr.index)
-                   }))]
-                 }, rr.key)))]
-               }, rr.key)
-             }))
-           })]
-         })
-       })
-     }
-     var ts = tr(38865),
-       ps = tr(36060),
- ... (36 more removed lines; see GitHub link above)
+                     let {
+                       edge: qU,
+                       fromCounts: RU,
+                       edgeCounts: DU
+                     } = UU;
+                     const VU = null === DU || null === RU || RU.playerCount <= 0 ? null : Math.min(1, DU.playerCount / RU.playerCount);
+                     return [yU(qU.from), yU(qU.to), null !== (oU = null === DU || void 0 === DU ? void 0 : DU.medianDeltaMs) && void 0 !== oU ? oU : null, VU]
+                   }))
+                 ]
+               }(ZU, KU.shown),
+               disabled: 0 === ZU.edges.length
+             },
+             onImport: UU => {
+               const oU = lR(UU, CU);
+               return null !== oU.shape && nU(oU.shape), oU.error
+             },
+ ... (26 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L14919-L15035` → after: `L4965-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4965-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4965-L4979) · [Before (L14919-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L14919-L15035)

```diff
-         });
-         if (sr.length < 2) return null
-       }
-       return null !== pr && sr.length > 2 && (0, Qp.d)(Lr.jN) ? (0, Rr.jsxs)("span", {
-         children: [tr("postMatch:yourPlace", {
-           place: String((0, Qp.e)(pr)),
-           count: String(sr.length)
-         }), !pr.won && void 0 !== Kr && ` \xb7 ${tr("postMatch:playerWins",{name:Kr.name})}`]
-       }) : void 0 !== Kr ? (0, Rr.jsx)("span", {
-         children: tr("postMatch:playerWins", {
-           name: Kr.name
-         })
-       }) : null
-     }
- 
-     function ys(rr) {
- ... (101 more removed lines; see GitHub link above)
+         }
+         const ER = 30;
+         const WR = 100,
+           cR = .05;
+ 
+         function iR(UU, oU) {
+           const yU = UU.percentiles[oU.indexOf(.05)],
+             qU = UU.percentiles[oU.indexOf(.95)],
+             RU = WR * (DU = yU, VU = qU, Math.max(VU - DU, cR * Math.max(Math.abs(DU), Math.abs(VU)), 1));
+           var DU, VU;
+           return {
+             p5: yU,
+             p95: qU,
+             below: yU - RU,
+             above: qU + RU
```

#### 222. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15038-L15052` → after: `L4982-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4982-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4982-L4993) · [Before (L15038-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15038-L15052)

```diff
-         return (0, kr.d)("localGunHitmarker", (rr => {
-           let {
-             LL: Lr
-           } = rr;
-           tr({
-             LL: Lr
-           })
-         })), (0, kr.d)("yourAttackHit", (rr => {
-           let {
-             LL: Lr,
-             screenPos: pr
-           } = rr;
-           tr({
-             LL: Lr,
-             screenPos: xr.d.get("isTouchScreen") ? pr : void 0
+         const fR = [
+           [1e9, 1e9, "B"],
+           [1e6, 1e6, "M"],
+           [1e4, 1e3, "K"]
+         ];
+ 
+         function UD(UU) {
+           const oU = Number(UU.toPrecision(3));
+           for (const [yU, qU, RU] of fR)
+             if (Math.abs(oU) >= yU) return `${Number((oU/qU).toPrecision(3)).toLocaleString("en-GB")}${RU}`;
+           return oU.toLocaleString("en-GB", {
+             maximumSignificantDigits: 3
```

#### 223. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15054` → after: `L4995-L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4995-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L4995-L5026) · [Before (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15054)

```diff
-         })), (0, kr.d)("sendHitmarker", (rr => {
+         }
+ 
+         function oD(UU, oU) {
+           return oU >= 60 ? `${UU} min-${oU/60} h` : `${UU}-${oU} min`
+         }
+         const yD = yo.plays;
+ 
+         function qD(UU) {
+           return UU.toLocaleString("en-GB")
+         }
+ 
+         function RD(UU, oU, yU) {
+           return `${UU} / ${""===oU?yU:oU}`
+         }
+         const DD = {
+             line: "StudioEventValuesSwatchLine",
+ ... (16 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15056-L15057` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5028-L5030) · [Before (L15056-L15057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15056-L15057)

```diff
-             LL: Lr,
-             screenPos: pr
+             legend: oU,
+             notes: yU = [],
+             reading: qU
```

#### 225. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15059-L15061` → after: `L5032-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5032-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5032-L5051) · [Before (L15059-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15059-L15061)

```diff
-           tr({
-             LL: Lr,
-             screenPos: pr
+           return (0, QU.jsxs)("div", {
+             className: "StudioEventValuesFooter",
+             children: [(oU.length > 0 || yU.length > 0) && (0, QU.jsxs)("div", {
+               className: "StudioStatsChartLegend SmallTextLight",
+               children: [oU.map((UU => (0, QU.jsxs)("span", {
+                 className: "StudioStatsChartLegendEntry",
+                 children: [(0, QU.jsx)("span", {
+                   className: VU()("StudioStatsChartLegendSwatch", DD[UU.kind]),
+                   style: {
+                     color: UU.colour
+                   }
+                 }), UU.label]
+               }, UU.label))), yU.map((UU => (0, QU.jsx)("span", {
+                 className: "StudioEventValuesChartNote",
+                 children: UU
+               }, UU)))]
+ ... (4 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15169-L15174` → after: `L5054-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5054-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5054-L5055) · [Before (L15169-L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15169-L15174)

```diff
-       }), []);
-       const pr = (0, Hs.l)();
-       return (0, Rr.jsx)("div", {
-         className: "Killfeed",
-         children: Lr.current.map((rr => {
-           var Lr, tr, sr;
+ 
+         function ZD(UU) {
```

#### 227. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15176-L15190` → after: `L5057-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5057-L5058) · [Before (L15176-L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15176-L15190)

```diff
-             kill: Kr,
-             arrivedAt: br,
-             deadName: kr,
-             killerName: Sr,
-             withItem: Nr,
-             wasHeadshot: yr,
-             killstreak: qr,
-             killstreakLabel: Br,
-             isLocal: ar,
-             killerBackground: er,
-             deadBackground: Zr,
-             killerColour: vr,
-             deadColour: wr,
-             reactId: xr,
-             isFriend: jr
+             title: oU,
+             rows: yU
```

#### 228. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15194-L15206` → after: `L5061-L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5061-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5061-L5063) · [Before (L15194-L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15194-L15206)

```diff
-             className: Cr()("IndividualKillWrapper SmallTextLight", null === gr || void 0 === gr ? void 0 : gr.className, {
-               Local: ar
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${er} calc(100% - 10rem), ${Zr} 100%)`,
-               "--killfeedKillerColour": null !== vr && void 0 !== vr ? vr : void 0,
-               "--killfeedDeadColour": null !== wr && void 0 !== wr ? wr : void 0
-             },
-             children: [qr >= 2 && null === Br && (0, Rr.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, cp.X)(qr)
-             }), (0, Rr.jsx)("div", {
-               className: "KillfeedKillerName",
+             className: "StudioStatsChartTooltip",
+             children: [(0, QU.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
```

#### 229. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15208-L15209` → after: `L5065-L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5065-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5065-L5066) · [Before (L15208-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15208-L15209)

```diff
-             }), jr.killer && (0, Rr.jsx)(ls.e, {}), null !== Br && (0, Rr.jsx)("div", {
-               className: "KillfeedKillstreak",
+             }), yU.map(((UU, oU) => (0, QU.jsx)("div", {
+               className: 0 === oU ? "StudioStatsChartTooltipValue" : "StudioStatsChartTooltipSub SmallTextLight",
```

#### 230. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15211-L15318` → after: `L5068-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5068-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5068-L5078) · [Before (L15211-L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15211-L15318)

```diff
-             }), (0, Rr.jsx)("div", {
-               className: Cr()("KillfeedItem", {
-                 Gun: Fs(Nr)
-               }),
-               children: (0, Rr.jsx)(Dr.b, {
-                 itemName: Nr,
-                 amount: 0,
-                 gunTransform: "scaleX(-1)",
-                 itemMarginTop: 0
-               })
-             }), yr ? (0, Rr.jsx)(Wr.d, {
-               name: "crosshairs",
-               className: "3x KillfeedHeadshotIcon"
-             }) : null, (null === gr || void 0 === gr ? void 0 : gr.tag) && (0, Rr.jsx)("div", {
-               className: "KillfeedTag",
-               children: gr.tag
- ... (92 more removed lines; see GitHub link above)
+             }, oU)))]
+           })
+         }
+ 
+         function nD(UU) {
+           const {
+             t: oU
+           } = (0, pU.J)();
+           return {
+             short: UU.map((UU => mo(UU, !0))),
+             long: UU.map(((yU, qU) => (oU => oU === UU.length - 1)(qU) ? oU("Today, so far") : mo(yU, !0)))
```

#### 231. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15320-L15340` → after: `L5080-L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5080-L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5080-L5216) · [Before (L15320-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15320-L15340)

```diff
-         }), []);
-         const tr = rr.current;
-         return (0, Rr.jsx)("div", {
-           className: "DirectionArrows",
-           children: Object.entries(tr).map((rr => {
-             var Lr;
-             let [pr, sr] = rr;
-             const Kr = null !== (Lr = (0, os.Tb)(sr.style)) && void 0 !== Lr ? Lr : "#ffffff";
-             return (0, Rr.jsxs)("div", {
-               ref: rr => {
-                 tr[pr] && (tr[pr].mV = rr)
-               },
-               className: "DirectionArrow",
-               style: {
-                 fontSize: sr.style.fontSize,
-                 opacity: sr.style.opacity
- ... (5 more removed lines; see GitHub link above)
+         }
+         var TD = yU(7669);
+ 
+         function hD(UU) {
+           return UU
+         }
+         const PD = {
+             toPlot: hD,
+             fromPlot: hD,
+             isLog: !1
+           },
+           pD = Array.from({
+             length: 13
+           }, ((UU, oU) => 0 === oU ? 0 : 10 ** (oU - 1)));
+         const mD = .25,
+           CD = .5,
+ ... (121 more added lines; see GitHub link above)
```

#### 232. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15342-L15367` → after: `L5218-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5218-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5218-L5249) · [Before (L15342-L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15342-L15367)

```diff
-                 children: [(0, Rr.jsxs)("div", {
-                   className: "DirectionArrowShadowLayer",
-                   children: [(0, Rr.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   }), (0, Rr.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   })]
-                 }), (0, Rr.jsxs)("div", {
-                   className: "DirectionArrowBarLayer",
-                   children: [(0, Rr.jsx)("div", {
-                     className: "DirectionArrowBar",
-                     style: {
-                       background: Kr
-                     }
-                   }), (0, Rr.jsx)("div", {
-                     className: "DirectionArrowBar",
- ... (10 more removed lines; see GitHub link above)
+                 interval: void 0 === DU ? "preserveStartEnd" : DU - 1,
+                 minTickGap: 6
+               }), (0, QU.jsx)(uU.e, {
+                 stroke: yo.axis,
+                 NT: {
+                   fontSize: 11
+                 },
+                 ticks: null === (oU = qU.tickValues) || void 0 === oU ? void 0 : oU.map(qU.toPlot),
+                 domain: qU.domain,
+                 tickFormatter: UU => UD(qU.fromPlot(UU)),
+                 width: kD(MU.flatMap((UU => null === UU.point ? [] : [UU.point.p25, UU.point.p75])), qU.tickValues)
+               }), (0, QU.jsx)(XU.e, {
+                 cursor: {
+                   stroke: yo.axis,
+                   strokeDasharray: "3 3"
+                 },
+ ... (16 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15369-L15374` → after: `L5251-L5284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5251-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5251-L5284) · [Before (L15369-L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15369-L15374)

```diff
-               }), sr.text && (0, Rr.jsx)("div", {
-                 className: "DirectionArrowLabel SmallTextLight",
-                 style: {
-                   color: Kr,
-                   fontWeight: sr.style.fontWeight,
-                   fontStyle: sr.style.fontStyle
+               }), (0, QU.jsx)(EU.e, {
+                 dataKey: UU => nU(UU) ? UU.band : null,
+                 stroke: "none",
+                 fill: yD,
+                 fillOpacity: mD,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, QU.jsx)(EU.e, {
+                 dataKey: UU => TU(UU) ? UU.band : null,
+                 stroke: "none",
+                 fill: yD,
+                 fillOpacity: mD * CD,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+ ... (18 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15376-L15377` → after: `L5286-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5286-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5286-L5298) · [Before (L15376-L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15376-L15377)

```diff
-                 children: (0, Rr.jsx)(Sr.c, {
-                   text: sr.text
+                 activeDot: {
+                   r: 4,
+                   fillOpacity: CD,
+                   strokeWidth: 0
+                 },
+                 isAnimationActive: !1,
+                 children: (0, QU.jsx)(TD.d, {
+                   dataKey: "partialWhisker",
+                   direction: "y",
+                   width: wD,
+                   stroke: yD,
+                   strokeOpacity: CD,
+                   strokeWidth: 1.5
```

#### 235. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15379-L15382` → after: `L5300-L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5300-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5300-L5307) · [Before (L15379-L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15379-L15382)

```diff
-               }), sr.shouldShowDistance && (0, Rr.jsx)("div", {
-                 className: "DirectionArrowDistance SmallTextLight",
-                 ref: rr => {
-                   tr[pr] && (tr[pr].distanceElement = rr)
+               }), (0, QU.jsx)(WU.e, {
+                 dataKey: UU => nU(UU) ? UU.median : null,
+                 stroke: yD,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+                   fill: yD,
+                   strokeWidth: 0
```

#### 236. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15384-L15388` → after: `L5309-L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5309-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5309-L5321) · [Before (L15384-L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15384-L15388)

```diff
-                 style: {
-                   color: Kr,
-                   fontWeight: sr.style.fontWeight,
-                   fontStyle: sr.style.fontStyle
-                 }
+                 activeDot: {
+                   r: 4,
+                   strokeWidth: 0
+                 },
+                 connectNulls: !0,
+                 isAnimationActive: !1,
+                 children: (0, QU.jsx)(TD.d, {
+                   dataKey: "whisker",
+                   direction: "y",
+                   width: wD,
+                   stroke: yD,
+                   strokeWidth: 1.5
+                 })
```

#### 237. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15390-L15442` → after: `L5323-L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5323-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5323-L5331) · [Before (L15390-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15390-L15442)

```diff
-             }, pr)
-           }))
-         })
-       })),
-       Ms = .5;
-     const hs = (0, sr.memo)((function(rr) {
-         let {
-           isTouchScreen: Lr
-         } = rr;
-         return (0, Rr.jsxs)("div", {
-           className: "BottomRightElements",
-           "data-camera-keeper-host": "",
-           children: [(0, Rr.jsx)(Vs, {}), Lr && (0, Rr.jsx)(nt, {})]
-         })
-       })),
-       ms = {
- ... (37 more removed lines; see GitHub link above)
+             })
+           })
+         }
+         const OD = {
+           minute: 5,
+           fiveMinutes: 3
+         };
+ 
+         function JD(UU) {
```

#### 238. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15444-L15445` → after: `L5333-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5333-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5333-L5337) · [Before (L15444-L15445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15444-L15445)

```diff
-             toFraction: pr,
-             toDuration: sr
+             stats: oU,
+             eventLabel: yU,
+             isPerPlayer: RU,
+             includesPlayersFromBeforeTracking: DU,
+             setIncludesPlayersFromBeforeTracking: VU
```

#### 239. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15447-L15596` → after: `L5339-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5339-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5339-L5358) · [Before (L15447-L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15447-L15596)

```diff
-           rr.current.push({
-             toFraction: pr,
-             toDuration: sr
-           }), Lr.current === ms.readyForNext && Qs(Kr.current)
-         })), !Cr) return null;
-       return (0, Rr.jsx)("div", {
-         className: "ProgressBarBackground",
-         children: (0, Rr.jsx)("div", {
-           className: "ProgressBarForeground",
-           ref: pr,
-           style: {
-             width: "15vw",
-             transformOrigin: "left center",
-             transform: "scaleX(0)"
-           }
-         })
- ... (134 more removed lines; see GitHub link above)
+           const {
+             t: kU
+           } = (0, pU.J)(), [MU, ZU] = (0, qU.useState)("minute"), nU = FD(RU), {
+             stepMinutes: TU
+           } = vU[MU], hU = (DU ? oU.byPlaytimeIncludingPlayersFromBeforeTracking : oU.byPlaytime)[MU], PU = hU.map(((UU, oU) => oD(oU * TU, (oU + 1) * TU))), mU = hU.map(((UU, oU) => ({
+             label: oU * TU + " min",
+             tooltipTitle: PU[oU],
+             point: UU,
+             tooltipNotes: null === UU ? [] : nU(UU)
+           }))), CU = sD(mU), {
+             legend: wU,
+             notes: KU
+           } = rD({
+             points: mU,
+             scale: CU
+           }), eU = function(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15598-L15614` → after: `L5360-L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5360-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5360-L5368) · [Before (L15598-L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15598-L15614)

```diff
-             if (!tr || (0, qK.m)(tr.name, Date.now())) return;
-             const pr = tr;
-             ! function(rr, Lr) {
-               const tr = Date.now() + eK;
-               let pr = Date.now(),
-                 sr = 0;
-               const Kr = () => {
-                 const Cr = Date.now(),
-                   br = Br.gameBridge.latest("connectedGame");
-                 br.lobbyName !== rr || Cr > tr || (null === br.websocketUrl ? pr = 1 / 0 : pr === 1 / 0 && !xr.d.get("loadingOverlayVisible") && Br.gameBridge.latest("localPlayerAlive") && (pr = Cr + aK), sr = Cr < pr || !Br.gameBridge.latest("localPlayerAlive") || xr.d.get("isUi … [truncated]
-               };
-               Kr()
-             }(rr, (() => {
-               (0, qK.e)(RK.b.getSocialState().friends, pr.name) || ((0, qK.l)(pr.name, Date.now()), NK.g.showWorldOwnerOffer(pr), (0, xt.reportAnalyticsClick)({
-                 id: "social.world_owner_offer",
-                 value: "shown"
- ... (1 more removed lines; see GitHub link above)
+           }(hU);
+           let lU = kU("Too few players in each band of playtime to compare them yet.");
+           if (null !== eU) {
+             const [UU, oU] = [hU[eU.first], hU[eU.last]];
+             null !== UU && null !== oU && (lU = kU("studioEventValues:playtime", {
+               from: UD(UU.median),
+               fromBand: PU[eU.first],
+               to: UD(oU.median),
+               toBand: PU[eU.last]
```

#### 241. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15751-L15789` → after: `L5371-L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5371-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5371-L5394) · [Before (L15751-L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15751-L15789)

```diff
-         })), (0, Rr.jsx)("div", {
-           className: "EffectInfoDuration SmallTextLight",
-           children: (0, cp.pb)(Kr)
-         })
-       })),
-       nK = (0, sr.memo)((function() {
-         const rr = (0, dr.i)("localEffects");
-         return (0, Rr.jsxs)("div", {
-           className: "EffectInfosWrapper",
-           children: [Object.entries(rr).map((rr => {
-             let [Lr, {
-               icon: tr,
-               displayName: pr,
-               durationMs: sr,
-               endsAtMs: Kr,
-               level: br
- ... (23 more removed lines; see GitHub link above)
+           const sU = {
+             fileNameParts: [kU("As players play on"), yU, kU(RU ? "Per player" : "Overall"), kU("minute" === MU ? "20 min" : "1 hour")],
+             getTable: () => [eD(kU, kU("Playtime (min)")), ...hU.map(((UU, oU) => [oU * TU, ...lD(UU)]))]
+           };
+           return (0, QU.jsx)(Ao, {
+             title: kU("As players play on"),
+             hoverInfo: kU(RU ? "The median of players' latest values by how long they had played your game in all when they got it, with the middle half shaded. Only players who stay reach the later bands, so those come from fewer, keener players." : "The median for players by ho … [truncated]
+             status: "ready",
+             hasData: hU.some((UU => null !== UU)),
+             csvExport: sU,
+             className: "StudioEventValuesChart",
+             headerActions: (0, QU.jsxs)(QU.Fragment, {
+               children: [(0, QU.jsx)(FU.S, {
+                 active: "minute" === MU,
+                 onClick: () => {
+                   ZU("minute")
+ ... (8 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L15791-L15886` → after: `L5396-L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L5396-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/108.js#L5396-L5423) · [Before (L15791-L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/108.js#L15791-L15886)

```diff
-             }, Lr)
-           })), (0, Rr.jsx)(bp.d, {
-             placement: "bottomLeft"
-           })]
-         })
-       }));
-     var DK = tr(38901),
-       TK = tr(39079),
-       JK = tr(192),
-       WK = tr(4133);
-     var PK = tr(4335);
- 
-     function oK(rr, Lr) {
-       (0, sr.useLayoutEffect)((() => {
-         let Lr, tr;
-         const pr = requestAnimationFrame((() => {
- ... (80 more removed lines; see GitHub link above)
+             }),
+             filters: (0, QU.jsxs)("div", {
+               className: "StudioEventValuesCheckbox",
+               children: [(0, QU.jsxs)("label", {
+                 children: [(0, QU.jsx)(Pq.c, {
+                   checked: DU,
+                   onChange: UU => {
+                     VU(UU.target.checked)
+                   },
+                   disabled: !1
+                 }), kU("Include players from before tracking")]
+               }), (0, QU.jsx)(IU.e, {
+                 hoverInfo: kU("studioEventValues:includesPlayersFromBeforeTrackingInfo"),
+                 placement: "top"
+               })]
+             }),
+ ... (12 more added lines; see GitHub link above)
```
