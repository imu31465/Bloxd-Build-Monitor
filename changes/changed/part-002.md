# Changed — Bundle Modifications Report (Part 002 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `2 / 73` (**322** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/102.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/102.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4)

#### 44. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L452-L454` → after: `L25414-L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25414-L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25414-L25424) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L452-L454)

```diff
-     function JX(XX) {
-       return NX.add(XX), () => {
-         NX.delete(XX)
+     function bC(CC, DC, lC) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: CC.reason
+         },
+         discordLink: null === CC.name,
+         confirm: DC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 45. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L459-L460` → after: `L25446-L25449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25446-L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25446-L25449) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L459-L460)

```diff
-       return eX.add(XX), () => {
-         eX.delete(XX)
+       const DC = {};
+       for (const lC of AC) {
+         const oC = CC[lC];
+         void 0 !== oC && KC(lC, oC) && (DC[lC] = oC)
```

#### 46. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L464-L465` → after: `L25454-L25455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25454-L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25454-L25455) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L464-L465)

```diff
-     function BX() {
-       PX = 0, GX = 0, cX = -1
+     function vC(CC) {
+       return 0 === Object.keys(CC).length
```

#### 47. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L469-L472` → after: `L25459-L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25459-L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25459-L25462) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L469-L472)

```diff
-       if ("paced" === XX) return GX += RX, null;
-       if ("drawn" !== XX && "skipped" !== XX) return null;
-       const CX = RX + GX;
-       return GX = 0, CX
+       return Object.entries(CC).every((CC => {
+         let [lC, oC] = CC;
+         return DC[lC] === oC
+       }))
```

#### 48. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L475-L505` → after: `L25465-L25466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25465-L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25465-L25466) · [Before (L475-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L475-L505)

```diff
-     function MX(XX, RX, CX, aX) {
-       const nX = (0, fX.j)(RX),
-         AX = XX > 0 ? performance.now() : 0;
-       for (let fX = 0; fX < XX; fX++)
-         for (const XX of NX) try {
-           XX()
-         } catch (oX) {
-           aX(oX)
-         }
-       if (XX > 0 && WX(performance.now() - AX), null !== CX) {
-         for (const XX of dX) try {
-           XX(CX)
-         } catch (oX) {
-           aX(oX)
-         }
-         PX += CX
- ... (15 more removed lines; see GitHub link above)
+     function cC(CC, DC) {
+       return bC(CC, DC) && bC(DC, CC)
```

#### 49. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L517-L522` → after: `L25469-L25475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25469-L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25469-L25475) · [Before (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L517-L522)

```diff
-     function nX(XX) {
-       let {
-         action: RX,
-         flags: CX
-       } = XX;
-       return "mid-fire" === RX && 0 !== (CX & fX.e.AltLeftClick)
+     function hC(CC, DC, lC) {
+       return CC.some(((CC, oC) => oC !== lC && !vC(CC) && cC(CC, DC)))
+     }
+   },
+   38960: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       return null === CC || null === DC ? CC === DC : CC[0] === DC[0] && CC[1] === DC[1] && CC[2] === DC[2]
```

#### 50. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L527-L529` → after: `L25479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25479) · [Before (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L527-L529)

```diff
-       return AX.add(XX), () => {
-         AX.delete(XX)
-       }
+       return [CC[0] + .5, CC[1] + .5, CC[2] + .5]
```

#### 51. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L533-L542` → after: `L25493-L25494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25493-L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25493-L25494) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L533-L542)

```diff
-       const RX = aX.b[255 & XX];
-       if (void 0 === RX) return;
-       const CX = XX >>> 8 & 255,
-         nX = {
-           action: RX,
-           down: 0 !== (CX & fX.e.Down),
-           flags: CX,
-           press: XX >>> 16
-         };
-       for (const fX of AX) fX(nX)
+       var DC, lC;
+       return null !== (DC = null === (lC = (0, oC.h)(CC)) || void 0 === lC ? void 0 : lC.defaultListedVariation) && void 0 !== DC ? DC : CC
```

#### 52. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L545` → after: `L25497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25497) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L545)

```diff
-   5548: (XX, RX, CX) => {
+   38897: (CC, DC, lC) => {
```

#### 53. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L547-L551` → after: `L25499-L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25499-L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25499-L25500) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L547-L551)

```diff
-       b: () => aX,
-       f: () => nX,
-       h: () => AX,
-       l: () => fX,
-       p: () => oX
+       e: () => LC,
+       g: () => KC
```

#### 54. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L554-L751` → after: `L25503-L25518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25503-L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25503-L25518) · [Before (L554-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L554-L751)

```diff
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
-         Digit4: 14,
-         Digit5: 15,
-         Digit6: 16,
- ... (182 more removed lines; see GitHub link above)
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       aC = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
```

#### 55. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L753-L813` → after: `L25520-L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25520-L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25520-L25528) · [Before (L753-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L753-L813)

```diff
-         forward: [21, 46],
-         backward: [31, 49],
-         left: [30, 47],
-         right: [32, 48],
-         sprint: [50, 51],
-         jump: [59],
-         crouch: [52, 41, 60, 61, 62, 53],
-         "primary-fire": [1],
-         "alt-fire": [3, 22],
-         SpecialAction1: [23],
-         SpecialAction2: [33],
-         ReloadGun: [23],
-         DropItem: [20],
-         "mid-fire": [2, 4],
-         Zoom: [42],
-         SwapCameraZoom: [29, 7],
- ... (45 more removed lines; see GitHub link above)
+         files: {
+           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
+           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
+           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
+           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be c … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L816-L821` → after: `L25531-L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25531-L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25531-L25541) · [Before (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L816-L821)

```diff
-         jump: [188],
-         crouch: [189],
-         SwapCameraZoom: [190],
-         Zoom: [191],
-         "primary-fire": [195],
-         "alt-fire": [196]
+         files: {
+           "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = " … [truncated]
+           "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDime … [truncated]
+           "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spec … [truncated]
+           "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: m … [truncated]
+           "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./ … [truncated]
+           "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A w … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj … [truncated]
+         types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends Session … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L823` → after: `L25543-L25600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25543-L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25543-L25600) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L823)

```diff
-       oX = [16]
+       KC = {
+         debug: {
+           name: "debug",
+           specifier: "@plugins/debug",
+           sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
+           typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
+           files: oC.files,
+           dependencies: oC.dependencies,
+           bundledSource: oC.bundledSource,
+           types: oC.types
+         },
+         dialogue: {
+           name: "dialogue",
+           specifier: "@plugins/dialogue",
+           sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
+           typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
+ ... (42 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L825` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25602) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L825)

```diff
-   5555: (XX, RX, CX) => {
+   38913: (CC, DC, lC) => {
```

#### 59. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L827` → after: `L25604-L25605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25604-L25605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25604-L25605) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L827)

```diff
-       e: () => oX,
+       c: () => LC,
+       d: () => KC,
```

#### 60. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L829` → after: `L25607-L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25607-L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25607-L25612) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L829)

```diff
-       l: () => LX
+       i: () => PC,
+       m: () => vC,
+       o: () => bC,
+       r: () => QC,
+       t: () => kC,
+       u: () => hC
```

#### 61. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L831-L833` → after: `L25614-L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25614-L25615) · [Before (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L831-L833)

```diff
-     var fX = CX(3440),
-       aX = CX(3442);
-     const nX = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var oC = lC(1370);
+     const aC = ["quickjs", "ses"];
```

#### 62. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L836` → after: `L25618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25618) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L836)

```diff
-       return XX instanceof HTMLElement && (!!(XX.isContentEditable || XX instanceof HTMLTextAreaElement || XX instanceof HTMLSelectElement) || XX instanceof HTMLInputElement && !nX.has(XX.type))
+       return aC.includes(CC)
```

#### 63. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L840-L843` → after: `L25622-L25710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25622-L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25622-L25710) · [Before (L840-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L840-L843)

```diff
-       let RX = null;
-       const CX = CX => {
-           const aX = AX(CX);
-           aX !== RX && (RX = aX, XX(fX.k.UiCapture, fX.v.Keyboard, 0, 0, aX ? fX.v.Keyboard : 0))
+       return CC === oC.h || CC === oC.l
+     }
+ 
+     function KC(CC, DC) {
+       return CC === oC.h && DC === oC.l || CC === oC.l && DC === oC.h
+     }
+ 
+     function LC(CC) {
+       const DC = oC.l in CC,
+         lC = oC.h in CC;
+       return DC && lC ? null : DC ? oC.l : lC ? oC.h : null
+     }
+ 
+     function vC(CC, DC, lC) {
+       const oC = `${DC}/`;
+       return CC.filter((CC => CC.startsWith(oC))).map((CC => [CC, `${lC}/${CC.slice(oC.length)}`]))
+ ... (73 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L845-L846` → after: `L25712-L25727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25712-L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25712-L25727) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L845-L846)

```diff
-         aX = XX => {
-           CX(XX.target)
+         regular: {
+           waveform: "triangle",
+           pitchHz: 195,
+           glideSemitones: -.6,
+           durationMs: 70,
+           attackMs: 2,
+           releaseMs: 12,
+           lowpassHz: null,
+           volume: 1,
+           intonation: {
+             variationSemitones: 1.5,
+             declineSemitones: 2,
+             questionRiseSemitones: 4,
+             exclaimLiftSemitones: 2
+           },
+           syllableMs: 52
```

#### 65. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L848-L849` → after: `L25729-L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25729-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25729-L25744) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L848-L849)

```diff
-         nX = XX => {
-           CX(XX.relatedTarget)
+         dark: {
+           waveform: "sawtooth",
+           pitchHz: 80,
+           glideSemitones: -.6,
+           durationMs: 85,
+           attackMs: 6,
+           releaseMs: 16,
+           lowpassHz: 420,
+           volume: 1.05,
+           intonation: {
+             variationSemitones: 1,
+             declineSemitones: 3.5,
+             questionRiseSemitones: 2.5,
+             exclaimLiftSemitones: 1
+           },
+           syllableMs: 64
```

#### 66. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L851-L852` → after: `L25746-L25761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25746-L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25746-L25761) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L851-L852)

```diff
-         oX = () => {
-           CX(document.activeElement)
+         "high-pitched": {
+           waveform: "triangle",
+           pitchHz: 300,
+           glideSemitones: -.8,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: null,
+           volume: .8,
+           intonation: {
+             variationSemitones: 2.2,
+             declineSemitones: 2,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3
+           },
+           syllableMs: 44
```

#### 67. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L854-L860` → after: `L25763-L25834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25763-L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25763-L25834) · [Before (L854-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L854-L860)

```diff
-         iX = {
-           capture: !0,
-           passive: !0
-         };
-       return document.addEventListener("focusin", aX, iX), document.addEventListener("focusout", nX, iX), document.addEventListener("keydown", oX, iX), CX(document.activeElement), () => {
-         document.removeEventListener("focusin", aX, iX), document.removeEventListener("focusout", nX, iX), document.removeEventListener("keydown", oX, iX)
-       }
+         gruff: {
+           waveform: "sawtooth",
+           pitchHz: 105,
+           glideSemitones: -.8,
+           durationMs: 75,
+           attackMs: 4,
+           releaseMs: 14,
+           lowpassHz: 900,
+           volume: .85,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 3,
+             questionRiseSemitones: 3,
+             exclaimLiftSemitones: 2
+           },
+           syllableMs: 58
+ ... (56 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L864-L870` → after: `L25837-L25863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L25837-L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/102.js#L25837-L25863) · [Before (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/102.js#L864-L870)

```diff
-     function LX(XX, RX) {
-       var CX;
-       let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       iX.set(fX, (null !== (CX = iX.get(fX)) && void 0 !== CX ? CX : 0) & ~XX | RX & XX);
-       let nX = 0;
-       for (const aX of iX.values()) nX |= aX;
-       return (0, aX.E)(XX, nX & XX)
+     function KC(CC, DC, lC) {
+       return Math.min(lC, Math.max(DC, CC))
+     }
+ 
+     function LC(CC) {
+       const DC = KC(CC.durationMs, 10, 500),
+         lC = KC(CC.attackMs, 0, DC),
+         {
+           intonation: aC
+         } = CC;
+       return {
+         waveform: oC.includes(CC.waveform) ? CC.waveform : "sine",
+         pitchHz: KC(CC.pitchHz, 20, 4e3),
+         glideSemitones: KC(CC.glideSemitones, -24, 24),
+         durationMs: DC,
+         attackMs: lC,
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/103.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/103.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e)

#### 1. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L4)

```diff
-   5525: (XX, RX, CX) => {
+   5907: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L6` → after: `L6-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L6-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L6-L359) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L6)

```diff
-       A: () => QX,
+       e: () => EC,
+       f: () => iC
+     });
+     var oC = lC(1514),
+       aC = lC(29);
+     var PC = lC(382);
+     var AC = lC(702);
+     var KC = lC(3533),
+       LC = lC(5912),
+       vC = lC(5940),
+       bC = lC(5949);
+     class cC {
+       constructor(CC, DC, lC, oC, aC, PC) {
+         this.id = CC, this.type = DC, this.parameters = lC, this.tearDownNotification = oC, this.onDonePromise = aC, this.resolveRequest = PC
+       }
+     }
+ ... (338 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L12-L16` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L367-L369) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L12-L16)

```diff
-       h: () => MX,
-       k: () => VX,
-       l: () => bX,
-       n: () => SX,
-       r: () => TX,
+       j: () => iC,
+       m: () => nC,
+       p: () => RC,
```

#### 4. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L18` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L371) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L18)

```diff
-       w: () => JX,
+       v: () => SC,
```

#### 5. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L20` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L373) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L20)

```diff
-       y: () => BX
+       z: () => sC
```

#### 6. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L22` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L375) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L22)

```diff
-     var fX = CX(5532);
+     var oC = lC(5920);
```

#### 7. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L31` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L384) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L31)

```diff
-       nX = null !== XX && void 0 !== XX ? XX : aX
+       PC = null !== CC && void 0 !== CC ? CC : aC
```

#### 8. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L123` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L476) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L123)

```diff
-       const nX = (0, fX.j)(RX),
+       const PC = (0, oC.e)(DC),
```

#### 9. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L155` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L508) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L155)

```diff
-   42915: (XX, RX, CX) => {
+   5940: (CC, DC, lC) => {
```

#### 10. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L157` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L510-L512) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L157)

```diff
-       b: () => fX
+       b: () => LC,
+       e: () => PC,
+       h: () => KC
```

#### 11. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L159-L177` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L514-L515) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L159-L177)

```diff
-     const fX = {
-       stop: () => fX,
-       fade: () => fX,
-       rate: () => fX,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => fX,
-       setPannerAttr: () => fX,
-       setPosition: () => fX
-     }
-   },
-   5542: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => iX,
-       i: () => nX,
-       k: () => oX
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(3533),
+       aC = lC(5943);
```

#### 12. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L184` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L522) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L184)

```diff
-       return "mid-fire" === RX && 0 !== (CX & fX.e.AltLeftClick)
+       return "mid-fire" === DC && 0 !== (lC & oC.b.AltLeftClick)
```

#### 13. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L195` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L533) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L195)

```diff
-       const RX = aX.b[255 & XX];
+       const DC = aC.e[255 & CC];
```

#### 14. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L200` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L538) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L200)

```diff
-           down: 0 !== (CX & fX.e.Down),
+           down: 0 !== (lC & oC.b.Down),
```

#### 15. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L207` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L545) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L207)

```diff
-   5548: (XX, RX, CX) => {
+   5943: (CC, DC, lC) => {
```

#### 16. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L209-L210` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L547) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L209-L210)

```diff
-       b: () => aX,
-       f: () => nX,
+       e: () => aC,
```

#### 17. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L213` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L550-L551) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L213)

```diff
-       p: () => oX
+       n: () => oC,
+       o: () => KC
```

#### 18. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L487` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L825) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L487)

```diff
-   42950: (XX, RX, CX) => {
+   5949: (CC, DC, lC) => {
```

#### 19. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L489-L491` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L827-L829) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L489-L491)

```diff
-       e: () => cX,
-       h: () => LX,
-       k: () => iX
+       c: () => KC,
+       d: () => AC,
+       h: () => vC
```

#### 20. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L493-L539` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L831-L832) · [Before (L493-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L493-L539)

```diff
-     var fX = CX(5538),
-       aX = CX(3440),
-       nX = CX(5555);
-     let AX = !1,
-       oX = !1;
- 
-     function iX(XX) {
-       AX = !0;
-       try {
-         XX()
-       } finally {
-         AX = !1
-       }
-     }
- 
-     function LX(XX, RX) {
- ... (31 more removed lines; see GitHub link above)
+     var oC = lC(3533),
+       aC = lC(3541);
```

#### 21. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L550` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L843) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L550)

```diff
-           aX !== RX && (RX = aX, XX(fX.k.UiCapture, fX.v.Keyboard, 0, 0, aX ? fX.v.Keyboard : 0))
+           aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
```

#### 22. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L574` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L867) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L574)

```diff
-       iX.set(fX, (null !== (CX = iX.get(fX)) && void 0 !== CX ? CX : 0) & ~XX | RX & XX);
+       LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
```

#### 23. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L577-L623` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/103.js#L870) · [Before (L577-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/103.js#L577-L623)

```diff
-       return (0, aX.E)(XX, nX & XX)
-     }
-   },
-   43001: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     const fX = 2e3
-   },
-   43010: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => AX,
-       g: () => nX,
-       j: () => aX
-     });
-     let fX = null;
- ... (31 more removed lines; see GitHub link above)
+       return (0, aC.u)(CC, PC & CC)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 1. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L218` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L4-L21) · [Before (L4-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L4-L218)

```diff
-   42511: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       startWasmPadGameplay: () => KX
-     });
-     CX(42519);
-     var fX = CX(42528),
-       aX = CX(42549),
-       nX = CX(2165),
-       AX = CX(42555),
-       oX = CX(5538),
-       iX = CX(5525),
-       LX = CX(42561),
-       cX = CX(42566),
-       dX = CX(5548),
-       hX = CX(42646),
-       PX = CX(3442),
- ... (199 more removed lines; see GitHub link above)
+   43271: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC,
+       d: () => PC
+     });
+     let oC = Number.NEGATIVE_INFINITY;
+ 
+     function aC() {
+       oC = performance.now()
+     }
+ 
+     function PC(CC, DC) {
+       return DC - oC <= CC
+     }
+   },
+   5912: (CC, DC, lC) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L224-L228` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L29-L31) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L224-L228)

```diff
-       h: () => MX,
-       k: () => VX,
-       l: () => bX,
-       n: () => SX,
-       r: () => TX,
+       j: () => iC,
+       m: () => nC,
+       p: () => RC,
```

#### 3. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L230` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L33) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L230)

```diff
-       w: () => JX,
+       v: () => SC,
```

#### 4. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L232-L234` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L35-L37) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L232-L234)

```diff
-       y: () => BX
-     });
-     var fX = CX(5532);
+       z: () => sC
+     });
+     var oC = lC(5920);
```

#### 5. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L243` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L46) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L243)

```diff
-       nX = null !== XX && void 0 !== XX ? XX : aX
+       PC = null !== CC && void 0 !== CC ? CC : aC
```

#### 6. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L335` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L138) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L335)

```diff
-       const nX = (0, fX.j)(RX),
+       const PC = (0, oC.e)(DC),
```

#### 7. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L367` → after: `L170-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L170-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L170-L185) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L367)

```diff
-   5548: (XX, RX, CX) => {
+   43247: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC
+     });
+     const oC = {
+       stop: () => oC,
+       fade: () => oC,
+       rate: () => oC,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => oC,
+       setPannerAttr: () => oC,
+       setPosition: () => oC
+     }
+   },
+   5940: (CC, DC, lC) => {
```

#### 8. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L370` → after: `L188-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L188-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L188-L224) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L370)

```diff
-       f: () => nX,
+       e: () => PC,
+       h: () => KC
+     });
+     var oC = lC(3533),
+       aC = lC(5943);
+ 
+     function PC(CC) {
+       let {
+         action: DC,
+         flags: lC
+       } = CC;
+       return "mid-fire" === DC && 0 !== (lC & oC.b.AltLeftClick)
+     }
+     const AC = new Set;
+ 
+     function KC(CC) {
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L373` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L227-L228) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L373)

```diff
-       p: () => oX
+       n: () => oC,
+       o: () => KC
```

#### 10. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L647-L649` → after: `L502-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L502-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L502-L549) · [Before (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L647-L649)

```diff
-   42646: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => AX,
+   43280: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => bC,
+       g: () => vC,
+       k: () => LC
+     });
+     var oC = lC(5932),
+       aC = lC(3533),
+       PC = lC(5949);
+     let AC = !1,
+       KC = !1;
+ 
+     function LC(CC) {
+       AC = !0;
+       try {
+         CC()
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L653-L675` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L553-L554) · [Before (L653-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L653-L675)

```diff
-     let fX = null;
- 
-     function aX(XX) {
-       fX = XX
-     }
- 
-     function nX(XX) {
-       fX === XX && (fX = null)
-     }
- 
-     function AX() {
-       var XX;
-       null === (XX = fX) || void 0 === XX || XX()
-     }
-   },
-   5555: (XX, RX, CX) => {
- ... (7 more removed lines; see GitHub link above)
+     var oC = lC(3533),
+       aC = lC(3541);
```

#### 12. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L686` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L565) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L686)

```diff
-           aX !== RX && (RX = aX, XX(fX.k.UiCapture, fX.v.Keyboard, 0, 0, aX ? fX.v.Keyboard : 0))
+           aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
```

#### 13. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L710` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L589) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L710)

```diff
-       iX.set(fX, (null !== (CX = iX.get(fX)) && void 0 !== CX ? CX : 0) & ~XX | RX & XX);
+       LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
```

#### 14. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L713-L732` → after: `L592-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L592-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L592-L603) · [Before (L713-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L713-L732)

```diff
-       return (0, aX.E)(XX, nX & XX)
-     }
-   },
-   38396: (XX, RX, CX) => {
-     function fX(XX) {
-       return XX.includes("Leaf Bed")
-     }
- 
-     function aX(XX) {
-       return / Bed(?: Head)?(?:\||$)/.test(XX) && !fX(XX)
-     }
- 
-     function nX(XX) {
-       return XX.includes(" Strongbed")
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       return (0, aC.u)(CC, PC & CC)
+     }
+   },
+   43335: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC
+     });
+     const oC = 2e3
+   },
+   43337: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC,
```

#### 15. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L734-L736` → after: `L605-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L605-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L605-L628) · [Before (L734-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L734-L736)

```diff
-       g: () => fX,
-       h: () => nX,
-       j: () => aX
+       f: () => aC
+     });
+     let oC = null;
+ 
+     function aC(CC) {
+       oC = CC
+     }
+ 
+     function PC(CC) {
+       oC === CC && (oC = null)
+     }
+ 
+     function AC() {
+       var CC;
+       null === (CC = oC) || void 0 === CC || CC()
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L739-L790` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/104.js#L631-L639) · [Before (L739-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/104.js#L739-L790)

```diff
-   38391: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => LX
-     });
-     var fX = CX(38396),
-       aX = CX(5691);
-     const nX = [],
-       AX = [],
-       oX = [],
-       iX = [];
-     for (const cX of Object.keys(aX.o))(0, fX.g)(cX) ? nX.push(cX) : (0, fX.j)(cX) && AX.push(cX), (0, fX.h)(cX) && oX.push(cX), (cX.includes(" Bed Head") || cX.includes(" Strongbed Head")) && iX.push(cX);
-     const LX = {
-       leafBeds: nX,
-       woolBeds: AX,
-       strongBeds: oX,
-       beds: [...nX, ...AX, ...oX],
- ... (36 more removed lines; see GitHub link above)
+   43260: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC
+     });
+     var oC = 0;
+ 
+     function aC(CC) {
+       return "__private_" + oC++ + "_" + CC
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 106];
+ export const ids = [105];
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L4-L216) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L4)

```diff
-   5538: (XX, RX, CX) => {
+   43059: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       startWasmPadGameplay: () => FC
+     });
+     lC(43067);
+     var oC = lC(43072),
+       aC = lC(43089),
+       PC = lC(2238),
+       AC = lC(43104),
+       KC = lC(5932),
+       LC = lC(5912),
+       vC = lC(43107),
+       bC = lC(38313),
+       cC = lC(5943),
+       hC = lC(43174),
+       kC = lC(3541),
+ ... (197 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L6-L10` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L218-L219) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L6-L10)

```diff
-       $b: () => IX,
-       A: () => zX,
-       Bb: () => wX,
-       D: () => SX,
-       Eb: () => DX,
+       B: () => XC,
+       C: () => AC,
```

#### 4. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L12-L29` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L221-L222) · [Before (L12-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L12-L29)

```diff
-       Gb: () => qX,
-       H: () => oX,
-       Hb: () => yX,
-       I: () => fX,
-       Jb: () => vX,
-       Lb: () => kX,
-       M: () => nX,
-       Mb: () => eX,
-       O: () => uX,
-       Pb: () => BX,
-       Q: () => tX,
-       Tb: () => pX,
-       U: () => dX,
-       W: () => hX,
-       Xb: () => mX,
-       _: () => cX,
- ... (2 more removed lines; see GitHub link above)
+       G: () => jC,
+       d: () => uC,
```

#### 5. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L33-L34` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L225) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L33-L34)

```diff
-       gb: () => iX,
-       gc: () => lX,
+       g: () => ZC,
```

#### 6. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L36-L46` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L227-L228) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L36-L46)

```diff
-       jb: () => NX,
-       kc: () => YX,
-       mb: () => GX,
-       mc: () => ZX,
-       n: () => TX,
-       nc: () => JX,
-       o: () => OX,
-       ob: () => VX,
-       pb: () => UX,
-       pc: () => HX,
-       rc: () => aX,
+       m: () => nC,
+       p: () => RC,
```

#### 7. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L48-L51` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L230) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L48-L51)

```diff
-       sc: () => EX,
-       tb: () => FX,
-       u: () => WX,
-       ub: () => MX,
+       v: () => SC,
```

#### 8. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L53` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L232) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L53)

```diff
-       xb: () => xX
+       z: () => sC
```

#### 9. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L55-L580` → after: `L234-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L234-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L234-L365) · [Before (L55-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L55-L580)

```diff
-     const fX = 32,
-       aX = 33.333333333333336,
-       nX = {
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
- ... (510 more removed lines; see GitHub link above)
+     var oC = lC(5920);
+     const aC = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let PC = aC;
+ 
+     function AC(CC) {
+       PC = null !== CC && void 0 !== CC ? CC : aC
+     }
+ 
+     function KC() {
+       return PC
+     }
+     const LC = new Set,
+ ... (116 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L582-L951` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L367) · [Before (L582-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L582-L951)

```diff
-   5536: (XX, RX, CX) => {
-     CX.d(RX, {
-       Ac: () => fX.xb,
-       B: () => AX,
-       Bb: () => EX,
-       Bd: () => nX,
-       E: () => FX,
-       Eb: () => fX.U,
-       Ec: () => fX.Gb,
-       Ed: () => bX,
-       G: () => NR,
-       Gc: () => eR,
-       Gd: () => cR,
-       Hb: () => CR,
-       Hd: () => qX,
-       Ib: () => aR,
- ... (354 more removed lines; see GitHub link above)
+   5943: (CC, DC, lC) => {
```

#### 11. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L955` → after: `L765-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L765-L767) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L955)

```diff
-       j: () => aX
+       j: () => vC,
+       k: () => oC,
+       l: () => KC
```

#### 12. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L957-L977` → after: `L769-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L769-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/105.js#L769-L790) · [Before (L957-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/105.js#L957-L977)

```diff
-     var fX = CX(5536);
- 
-     function aX(XX) {
-       return "none" !== XX
-     }
- 
-     function nX(XX, RX) {
-       if (!XX) return "none";
-       switch (RX) {
-         case fX.eb.Drawn:
-           return "drawn";
-         case fX.eb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
- ... (5 more removed lines; see GitHub link above)
+     let oC = function(CC) {
+         return CC[CC.DEFAULT = 0] = "DEFAULT", CC[CC.BOAT = 1] = "BOAT", CC[CC.GLIDER = 2] = "GLIDER", CC[CC.BALLOON = 3] = "BALLOON", CC[CC.SLEEPING = 4] = "SLEEPING", CC[CC.RIDING_MOB = 5] = "RIDING_MOB", CC[CC.CAR = 6] = "CAR", CC[CC.HOVERCRAFT = 7] = "HOVERCRAFT", CC
+       }({}),
+       aC = function(CC) {
+         return CC[CC.WOOD = 0] = "WOOD", CC[CC.OBSIDIAN = 1] = "OBSIDIAN", CC[CC.SPEED = 2] = "SPEED", CC
+       }({}),
+       PC = function(CC) {
+         return CC[CC.WOOD = 0] = "WOOD", CC[CC.IRON = 1] = "IRON", CC[CC.GOLD = 2] = "GOLD", CC[CC.DIAMOND = 3] = "DIAMOND", CC
+       }({}),
+       AC = function(CC) {
+         return CC[CC.YELLOW = 0] = "YELLOW", CC[CC.WHITE = 1] = "WHITE", CC[CC.RED = 2] = "RED", CC[CC.PURPLE = 3] = "PURPLE", CC[CC.PINK = 4] = "PINK", CC[CC.ORANGE = 5] = "ORANGE", CC[CC.MAGENTA = 6] = "MAGENTA", CC[CC.LIME = 7] = "LIME", CC[CC.LIGHT_GRAY = 8] = "LIGHT_GRAY", C … [truncated]
+       }({}),
+       KC = function(CC) {
+         return CC[CC.ROTATION_1 = 0] = "ROTATION_1", CC[CC.ROTATION_2 = 1] = "ROTATION_2", CC[CC.ROTATION_3 = 2] = "ROTATION_3", CC[CC.ROTATION_4 = 3] = "ROTATION_4", CC
+       }({}),
+       LC = function(CC) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L4)

```diff
-   5538: (XX, RX, CX) => {
+   5932: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L8-L11` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L7-L9) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L8-L11)

```diff
-       Bb: () => wX,
-       D: () => SX,
-       Eb: () => DX,
-       F: () => AX,
+       Ab: () => WC,
+       Cb: () => OC,
+       E: () => KC,
```

#### 3. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22-L23` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L21-L22) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L22-L23)

```diff
-       Q: () => tX,
-       Tb: () => pX,
+       Rb: () => mC,
+       S: () => hC,
```

#### 4. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25-L26` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L24-L27) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L25-L26)

```diff
-       W: () => hX,
-       Xb: () => mX,
+       Ub: () => JC,
+       X: () => cC,
+       Yb: () => VC,
+       Zb: () => HC,
```

#### 5. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L29-L31` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L33-L35) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L29-L31)

```diff
-       cc: () => KX,
-       e: () => QX,
-       eb: () => jX,
+       bc: () => BC,
+       d: () => XC,
+       db: () => vC,
```

#### 6. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L33` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L37-L38) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L33)

```diff
-       gb: () => iX,
+       fb: () => yC,
+       fc: () => GC,
```

#### 7. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L35-L36` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L40-L41) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L35-L36)

```diff
-       j: () => gX,
-       jb: () => NX,
+       h: () => EC,
+       hb: () => rC,
```

#### 8. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L38-L43` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L43-L45) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L38-L43)

```diff
-       mb: () => GX,
-       mc: () => ZX,
-       n: () => TX,
-       nc: () => JX,
-       o: () => OX,
-       ob: () => VX,
+       l: () => zC,
+       lb: () => UC,
+       m: () => QC,
```

#### 9. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L45-L50` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L47-L49) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L45-L50)

```diff
-       pc: () => HX,
-       rc: () => aX,
-       s: () => PX,
-       sc: () => EX,
-       tb: () => FX,
-       u: () => WX,
+       q: () => jC,
+       sb: () => MC,
+       t: () => gC,
```

#### 10. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L52-L53` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/106.js#L51-L54) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/106.js#L52-L53)

```diff
-       x: () => sX,
-       xb: () => xX
+       vb: () => IC,
+       w: () => uC,
+       yb: () => fC,
+       z: () => wC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107, 712];
+ export const ids = [107];
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L23` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L4) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L4-L23)

```diff
-   53880: (XX, RX, CX) => {
-     async function fX(XX, RX) {
-       const [{
-         clientSideServerUrls: fX
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: aX
-       }, {
-         gameBridge: nX
-       }] = await Promise.all([Promise.resolve().then((() => CX(1288))), Promise.resolve().then((() => CX(1216))), Promise.resolve().then((() => CX(2140)))]), AX = nX.latest("connectedGame").websocketUrl;
-       if (!AX) throw new Error("AI Helper: not connected to a game server");
-       const oX = `${fX.getHttpUrlFromWebSocketUrl(AX)}${XX}`;
-       return await aX(oX, RX, {
-         retries: 0
-       })
-     }
-     CX.r(RX), CX.d(RX, {
- ... (4 more removed lines; see GitHub link above)
+   38441: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L25-L49` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L6-L10) · [Before (L25-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L25-L49)

```diff
-       c: () => aX
-     });
-     var fX = CX(1373);
- 
-     function aX(XX) {
-       let {
-         href: RX,
-         children: CX
-       } = XX;
-       return (0, fX.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: RX,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [CX, " ", (0, fX.jsx)("span", {
-           "aria-hidden": "true",
- ... (9 more removed lines; see GitHub link above)
+       c: () => bC,
+       g: () => KC,
+       i: () => vC,
+       k: () => LC,
+       l: () => RC
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L51-L108` → after: `L12-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L12-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L12-L38) · [Before (L51-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L51-L108)

```diff
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX),
-       AX = CX(1373);
- 
-     function oX(XX) {
-       let {
-         title: RX,
-         children: CX,
-         isCalm: aX = !1,
-         isElsewhere: oX = !1,
-         defaultOpen: iX = !1,
-         isOpen: LX,
-         onToggle: cX,
-         className: dX
-       } = XX;
- ... (42 more removed lines; see GitHub link above)
+     var oC = lC(710),
+       aC = lC(2022),
+       PC = lC(5932);
+     class AC {
+       constructor(CC, DC) {
+         this.width = CC, this.mc = DC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * DC)
+       }
+       push(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const lC = this.data,
+           oC = this.next * this.width;
+         for (let aC = 0; aC < this.width; aC++) lC[oC + aC] = CC[DC + aC];
+         this.next = (this.next + 1) % this.mc, this.size = Math.min(this.size + 1, this.mc)
+       }
+       rows() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L138-L140` → after: `L41-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L41-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L41-L77) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L138-L140)

```diff
- 
-     function pX(XX) {
-       return XX.replace(/^\s*\/\/.*$/, "").replace(/\s+/g, "").replace(/['`]/g, '"').replace(/[;,]+$/, "")
+     const KC = 10,
+       LC = {
+         idle: 0,
+         pb: 1,
+         RV: 2,
+         sV: 3,
+         Uy: 4
+       },
+       vC = {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       bC = {
+         lockGained: 1,
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L142-L157` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L79-L81) · [Before (L142-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L142-L157)

```diff
- 
-     function BX(XX, RX, CX) {
-       if (0 === RX.length) return null;
-       let fX = null;
-       for (let aX = 0; aX + RX.length <= XX.length; aX++) {
-         if (RX.every(((RX, fX) => CX(XX[aX + fX].text) === RX))) {
-           if (fX) return {
-             ...fX,
-             isOnly: !1
-           };
-           const CX = XX[aX + RX.length - 1];
-           fX = {
-             from: XX[aX].from,
-             to: CX.from + CX.text.length
-           }
-         }
+     class XC {
+       constructor() {
+         this.steps = new AC(KC, cC), this.events = new AC(kC.length, cC), this.frames = new AC(QC.length, cC), this.cameraSets = new AC(PC.d, 256), this.changes = new AC(yC.length, 256)
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L164-L186` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L84-L86) · [Before (L164-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L164-L186)

```diff
- 
-     function VX(XX, RX) {
-       if ("" === RX.trim()) return null;
-       const CX = JX(XX),
-         fX = function(XX) {
-           return XX.split("\n").map((XX => XX.trim())).filter(((XX, RX, CX) => "" !== XX || RX > 0 && RX < CX.length - 1))
-         }(RX),
-         aX = BX(CX, fX, (XX => XX.trim()));
-       if (null !== aX) return {
-         from: aX.from,
-         to: aX.to,
-         isLoose: !aX.isOnly
-       };
-       const nX = XX => XX.trim().replace(/;+$/, ""),
-         AX = BX(CX, fX.map(nX), nX);
-       if (null !== AX) {
- ... (7 more removed lines; see GitHub link above)
+     const RC = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(kC.length), this.startedClient = null, this.startedAtMs = 0
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L188-L196` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L88-L89) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L188-L196)

```diff
-       const oX = XX.indexOf(RX);
-       if (-1 !== oX) {
-         var iX, LX, cX;
-         const CX = /\w/.test(RX[0]) && /\w/.test(null !== (iX = XX[oX - 1]) && void 0 !== iX ? iX : "") || /\w/.test(null !== (LX = RX.at(-1)) && void 0 !== LX ? LX : "") && /\w/.test(null !== (cX = XX[oX + RX.length]) && void 0 !== cX ? cX : "");
-         return {
-           from: oX,
-           to: oX + RX.length,
-           isLoose: CX || -1 !== XX.indexOf(RX, oX + 1)
-         }
+       get client() {
+         return this.startedClient
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L198-L203` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L91-L92) · [Before (L198-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L198-L203)

```diff
-       const dX = RX.split("\n").map(pX).filter(Boolean),
-         hX = BX(CX.filter((XX => "" !== pX(XX.text))), dX, pX);
-       return null === hX ? null : {
-         from: hX.from,
-         to: hX.to,
-         isLoose: !0
+       start(CC, DC) {
+         this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(iC(CC)) : DC && this.allocate()
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L205-L242` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L94-L95) · [Before (L205-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L205-L242)

```diff
-     }
- 
-     function MX(XX) {
-       var RX, CX;
-       return null !== (RX = null === (CX = /^[ \t]*/.exec(XX)) || void 0 === CX ? void 0 : CX[0]) && void 0 !== RX ? RX : ""
-     }
- 
-     function UX(XX, RX, CX, fX) {
-       if (RX.from > 0 && "\n" !== XX[RX.from - 1]) return fX;
-       const aX = XX.slice(RX.from, RX.to).split("\n").filter((XX => "" !== XX.trim())),
-         nX = CX.split("\n").filter((XX => "" !== XX.trim()));
-       if (0 === aX.length || 0 === nX.length) return fX;
-       const AX = MX(aX[0]),
-         oX = MX(nX[0]);
-       if (AX === oX) return fX;
-       const iX = nX.length > 1 && nX.length === aX.length && nX.slice(1).every(((XX, RX) => MX(XX) === MX(aX[RX + 1]))),
- ... (22 more removed lines; see GitHub link above)
+       lockGained() {
+         this.allocate(), this.change(bC.lockGained)
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L244-L266` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L97-L100) · [Before (L244-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L244-L266)

```diff
-       const aX = RX.split("\n");
-       let nX = !1;
-       const AX = aX.map(((XX, RX) => {
-         var AX, oX, iX;
-         const LX = nX;
-         (null !== (AX = null === (oX = XX.replace(/\\`/g, "").match(/`/g)) || void 0 === oX ? void 0 : oX.length) && void 0 !== AX ? AX : 0) % 2 === 1 && (nX = !nX);
-         const cX = XX.trim(),
-           dX = fX.get(cX.replace(/;$/, ""));
-         if (void 0 === dX || dX === cX || LX || nX) return XX;
-         const hX = null !== (iX = aX.slice(RX + 1).find((XX => "" !== XX.trim()))) && void 0 !== iX ? iX : CX;
-         return /^(?:[([`+-]|\/(?![/*]))/.test(hX.trim()) ? XX : XX.slice(0, XX.length - XX.trimStart().length) + dX
-       })).join("\n");
-       return AX.trim() === XX.trim() && RX.trim() !== XX.trim() ? RX : AX
-     }
- 
-     function xX(XX) {
- ... (7 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new XC, null !== this.startedClient && this.changeAt(this.startedAtMs, iC(this.startedClient), 1))
+       }
+       step(CC, DC) {
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L268` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L102) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L268)

```diff
-         CX.set(AX, (null !== (fX = CX.get(AX)) && void 0 !== fX ? fX : 0) + 1)
+         CC[DC + 6] !== LC.Uy && (null === (lC = this.rings) || void 0 === lC || lC.steps.push(CC, DC))
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L270-L271` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L104) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L270-L271)

```diff
-       let aX = 0;
-       for (const AX of RX) {
+       cameraSet(CC, DC) {
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L273-L274` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L106) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L273-L274)

```diff
-         const XX = null !== (nX = CX.get(AX)) && void 0 !== nX ? nX : 0;
-         XX > 0 && (CX.set(AX, XX - 1), aX++)
+         null === (lC = this.rings) || void 0 === lC || lC.cameraSets.push(CC, DC)
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L276-L284` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L108-L112) · [Before (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L276-L284)

```diff
-       return aX
-     }
- 
-     function kX(XX) {
-       return {
-         text: XX,
-         pieces: Array.from({
-           length: XX.length - 1
-         }, ((RX, CX) => XX.slice(CX, CX + 2)))
+       mouseMove(CC, DC) {
+         const lC = this.rings;
+         if (null === lC) return;
+         const oC = this.sample;
+         oC[0] = CC.timeStamp, oC[1] = performance.now(), oC[2] = CC.movementX, oC[3] = CC.movementY, oC[4] = DC ? 1 : 0, lC.events.push(oC)
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L286-L302` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L114-L118) · [Before (L286-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L286-L302)

```diff
-     }
- 
-     function mX(XX, RX) {
-       const CX = RX.split("\n").map(pX).filter(Boolean),
-         fX = JX(XX).filter((XX => "" !== pX(XX.text)));
-       if (0 === CX.length || 0 === fX.length) return null;
-       const aX = Math.min(CX.length, fX.length),
-         nX = CX.map(kX),
-         AX = fX.map((XX => kX(pX(XX.text))));
-       let oX = null;
-       for (let dX = 0; dX + aX <= fX.length; dX++) {
-         let XX = 0;
-         for (let RX = 0; RX < aX; RX++) XX += (iX = AX[dX + RX], LX = nX[RX], iX.text === LX.text ? 1 : 0 === iX.pieces.length || 0 === LX.pieces.length ? 0 : 2 * yX(iX.pieces, LX.pieces) / (iX.pieces.length + LX.pieces.length));
-         XX /= CX.length, (null === oX || XX > oX.score) && (oX = {
-           start: dX,
-           score: XX
- ... (1 more removed lines; see GitHub link above)
+       frame(CC, DC, lC, oC) {
+         const aC = this.rings;
+         if (null === aC || oC === vC.none) return;
+         const PC = this.sample;
+         PC[0] = performance.now(), PC[1] = CC, PC[2] = DC, PC[3] = lC, PC[4] = oC, aC.frames.push(PC)
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L304-L310` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L120-L122) · [Before (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L304-L310)

```diff
-       var iX, LX;
-       if (null === oX || oX.score < .5) return null;
-       const cX = fX.slice(oX.start, oX.start + aX);
-       return {
-         line: cX[0].index + 1,
-         lastLine: cX[cX.length - 1].index + 1,
-         text: cX.map((XX => XX.text.trim())).join("\n")
+       change(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), CC, DC)
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L312-L329` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L124-L128) · [Before (L312-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L312-L329)

```diff
-     }
- 
-     function vX(XX) {
-       return ZX().isFunctionExpression(XX) || ZX().isArrowFunction(XX)
-     }
- 
-     function KX(XX) {
-       return ZX().isExpressionStatement(XX) && ZX().isBinaryExpression(XX.expression) && ZX().isPropertyAccessExpression(XX.expression.left) && ! function(XX) {
-         return ZX().isIdentifier(XX) && ("globalThis" === XX.text || "window" === XX.text || "self" === XX.text)
-       }(XX.expression.left.expression)
-     }
- 
-     function qX(XX, RX, CX) {
-       let fX = CX;
-       for (const nX of (null !== (aX = ZX().getLeadingCommentRanges(XX, RX.getFullStart())) && void 0 !== aX ? aX : []).reverse()) {
-         var aX;
- ... (2 more removed lines; see GitHub link above)
+       changeAt(CC, DC, lC) {
+         const oC = this.rings;
+         if (null === oC) return;
+         const aC = this.sample;
+         aC[0] = CC, aC[1] = DC, aC[2] = lC, oC.changes.push(aC)
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L331-L355` → after: `L130-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L130-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L130-L146) · [Before (L331-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L331-L355)

```diff
-       return fX
-     }
- 
-     function lX(XX) {
-       var RX;
-       const {
-         parseDiagnostics: CX
-       } = XX;
-       return (null !== (RX = null === CX || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : 0) > 0
-     }
- 
-     function YX(XX) {
-       const RX = ZX().createSourceFile("worldCode.js", XX, ZX().ScriptTarget.Latest, !1, ZX().ScriptKind.JS),
-         CX = [],
-         fX = (aX, nX) => {
-           const AX = function(XX) {
- ... (9 more removed lines; see GitHub link above)
+       dumpText() {
+         var CC, DC;
+         const lC = this.rings;
+         return [`look records (${this.startedClient}): ${hC.join(",")}`, ...null !== (CC = null === lC || void 0 === lC ? void 0 : lC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${kC.join(",")}`, ...null !== (DC = null === lC || void 0 === lC ? void 0 : lC.event … [truncated]
+       }
+       toJson(CC, DC) {
+         var lC;
+         const aC = CC - 6e4,
+           PC = this.rings,
+           AC = function(CC, DC) {
+             var lC;
+             let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const PC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.rows(oC, aC)) && void 0 !== lC ? lC : [];
+             return {
+               columns: DC,
+               fromMs: 0 === PC.length ? null : PC[0][oC],
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L357-L377` → after: `L148-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L148-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L148-L179) · [Before (L357-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L357-L377)

```diff
-             return null
-           }(aX);
-           if (null !== AX) {
-             const fX = aX.getStart(RX);
-             CX.push({
-               name: AX,
-               from: fX,
-               to: aX.getEnd(),
-               commentFrom: qX(XX, aX, fX),
-               topLevel: nX,
-               isProperty: KX(aX)
-             })
-           }
-           ZX().forEachChild(aX, (XX => {
-             fX(XX, !1)
-           }))
- ... (5 more removed lines; see GitHub link above)
+           };
+         return {
+           version: oC.c,
+           client: null !== (lC = this.startedClient) && void 0 !== lC ? lC : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: CC,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           ki: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L382-L452` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L200) · [Before (L382-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L382-L452)

```diff
-       return YX(XX).functions
-     }
- 
-     function IX(XX) {
-       return XX.trim().replace(/^(?:callback:|function\s+)/, "").replace(/\s*\(.*$/s, "").trim()
-     }
- 
-     function wX(XX, RX) {
-       var CX;
-       const fX = XX.filter((XX => XX.name === RX)),
-         aX = fX.filter((XX => !XX.isProperty)),
-         nX = aX.length > 0 ? aX : fX;
-       return null !== (CX = nX.find((XX => XX.topLevel))) && void 0 !== CX ? CX : nX[0]
-     }
- 
-     function HX(XX, RX) {
- ... (55 more removed lines; see GitHub link above)
+       return (0, PC.H)(CC).toFixed(1)
```

#### 22. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L456-L465` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L204) · [Before (L456-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L456-L465)

```diff
-       let CX = RX;
-       for (; CX > 0 && (" " === XX[CX - 1] || "\t" === XX[CX - 1]);) CX--;
-       return 0 === CX || "\n" === XX[CX - 1] ? CX : RX
-     }
- 
-     function XR(XX, RX, CX) {
-       const fX = RX.trim().toLowerCase();
-       if ("" !== XX.trim() && ("top" === fX || "start" === fX)) return `${CX.trim()}\n\n${XX.replace(/^\s+/,"")}`;
-       const aX = "end" === fX ? void 0 : wX(DX(XX), IX(RX));
-       return aX ? `${XX.slice(0,aX.to)}\n\n${CX.trim()}${XX.slice(aX.to)}` : HX(XX, CX)
+       return `camera set by ${AC.get(CC[DC+1])}: heading ${`${KC(CC[DC+2])} -> ${KC(CC[DC+4])}`} deg, pitch ${`${KC(CC[DC+3])} -> ${KC(CC[DC+5])}`} deg, at ${CC[DC].toFixed(1)} ms`
```

#### 23. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L469` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L210) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L469)

```diff
-       return [...new Set(DX(XX).filter((XX => XX.topLevel)).map((XX => XX.name)))]
+       return Number.isFinite(CC) ? String(Math.round(10 * CC) / 10) : String(CC)
```

#### 24. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L475-L481` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L214) · [Before (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L475-L481)

```diff
-       let RX = XX.replace(/\s+/g, " ").trim();
-       if ("" === RX || fR.test(RX)) return null;
-       if (RX.length > CR) {
-         const XX = RX.slice(0, CR);
-         RX = `${XX.slice(0,Math.max(XX.lastIndexOf(" "),60)).trimEnd()}\u2026`
-       }
-       return RX.charAt(0).toUpperCase() + RX.slice(1)
+       return Number.isFinite(CC) ? CC.toFixed(1) : String(CC)
```

#### 25. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L483-L488` → after: `L216-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L216-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L216-L225) · [Before (L483-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L483-L488)

```diff
-     const nR = /(?:===?\s*|\bcase\s+|startsWith\(\s*)["'`]\/?([a-zA-Z][\w-]{0,20})/g;
- 
-     function AR(XX) {
-       var RX, CX;
-       const fX = null === (RX = /\(([^)]*)\)/.exec(XX)) || void 0 === RX || null === (CX = RX[1].split(",")[1]) || void 0 === CX ? void 0 : CX.trim();
-       return fX && /^[A-Za-z_$][\w$]*$/.test(fX) ? [...XX.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g)].flatMap((XX => XX[2].split(",").some((XX => XX.trim() === fX)) ? [XX[1]] : [])) : []
+     class kC {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.RV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Uy = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.RV > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       hasEvent() {
+         return this.RV > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L490-L513` → after: `L227-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L227-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L227-L292) · [Before (L490-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L490-L513)

```diff
- 
-     function oR(XX, RX) {
-       const CX = new Set,
-         fX = new Set,
-         aX = new Set,
-         nX = Object.values(XX).map((XX => {
-           const RX = DX(XX),
-             CX = RX.filter((XX => "playerCommand" === XX.name)).map((RX => XX.slice(RX.from, RX.to)));
-           return {
-             text: XX,
-             found: RX,
-             own: CX
-           }
-         })),
-         AX = new Set(nX.flatMap((XX => {
-           let {
- ... (8 more removed lines; see GitHub link above)
+     class QC {
+       constructor() {
+         var CC = this;
+         this.topicOn = (0, aC.s)("look"), this.remote = (0, aC.v)(), this.tally = new kC, this.takes = null, this.started = !1, this.record = function(DC) {
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (vC.l.step(DC, lC), !CC.topicOn) return;
+           const oC = DC[lC],
+             aC = DC[lC + 1],
+             PC = DC[lC + 2],
+             AC = DC[lC + 3],
+             KC = DC[lC + 4],
+             LC = DC[lC + 5],
+             bC = DC[lC + 6],
+             kC = DC[lC + 7],
+             QC = DC[lC + 8],
+             rC = DC[lC + 9],
+ ... (50 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L515-L520` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L294-L297) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L515-L520)

```diff
-         of nX) {
-         for (const aX of RR(iX)) RX.has(aX) ? CX.add(aX) : fX.add(aX);
-         const XX = [...cX, ...LX.filter((XX => "playerCommand" !== XX.name && AX.has(XX.name))).map((XX => iX.slice(XX.from, XX.to)))],
-           nX = XX.length > 0 || !/\bplayerCommand\b/.test(iX) ? XX : [iX];
-         for (const RX of nX)
-           for (const XX of RX.matchAll(nR)) aX.add(`/${XX[1].split(/\s/)[0]}`)
+         this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+           capture: !0,
+           passive: !0
+         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L522-L526` → after: `L299-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L299-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L299-L330) · [Before (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L522-L526)

```diff
-       const oX = XX => [...XX].slice(0, 12);
-       return {
-         callbacks: oX(CX),
-         commands: oX(aX),
-         functions: oX(fX)
+       outlier(CC) {
+         const DC = this.tally;
+         DC.outliers >= 20 ? DC.suppressed++ : (DC.outliers++, (0, aC.m)("look", CC))
+       }
+       eventOutlier(CC) {
+         const DC = this.tally;
+         DC.eventLines >= 10 ? DC.suppressed++ : (DC.eventLines++, (0, aC.m)("look", CC))
+       }
+       takeRecords() {
+         if (null === this.takes) return;
+         const CC = this.takes.look();
+         if (CC.length >= bC) {
+           this.counted(vC.c.stepsLost, CC[0]), this.counted(vC.c.droppedCopies, CC[1]);
+           for (let DC = bC; DC + vC.g <= CC.length; DC += vC.g) this.record(CC, DC)
+         }
+         const DC = this.takes.cameraSets();
+ ... (16 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L529-L578` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L333) · [Before (L529-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L529-L578)

```diff
-     const iR = new Map([
-       ["onPlayerJoin", "When a player joins"],
-       ["onPlayerLeave", "When a player leaves"],
-       ["onPlayerChat", "When a player chats"],
-       ["playerCommand", "When a player types a /command"],
-       ["tick", "Runs all the time"],
-       ["onPlayerJump", "When a player jumps"],
-       ["onPlayerClick", "When a player clicks"],
-       ["onPlayerAttack", "When a player attacks"],
-       ["onPlayerChangeBlock", "When a player changes a block"],
-       ["onPlayerAttemptChangeBlock", "Before a player changes a block"],
-       ["onPlayerDamagingOtherPlayer", "When a player hits another player"],
-       ["onPlayerKilledOtherPlayer", "When a player defeats another player"],
-       ["onPlayerDamagingMob", "When a player hits a mob"],
-       ["onPlayerKilledMob", "When a player defeats a mob"],
-       ["onMobDamagingPlayer", "When a mob hits a player"],
- ... (34 more removed lines; see GitHub link above)
+     let rC = null;
```

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L581-L582` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L336-L337) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L581-L582)

```diff
-       const RX = XX.split(/\n|\|/).map((XX => XX.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((XX => "" !== XX)).slice(0, 5).map((XX => XX.length > 90 ? `${XX.slice(0,89).trimEnd()}\u2026` : XX));
-       return RX.length >= 2 ? RX : []
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return rC ??= new QC, rC.start(CC, DC), rC.record
```

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L586-L587` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L340-L342) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L586-L587)

```diff
-     function eR(XX) {
-       return XX.replace(/^on/, "").replace(/^player/i, "").toLowerCase()
+     function iC() {
+       var CC;
+       null === (CC = rC) || void 0 === CC || CC.endTake()
```

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L590-L594` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L345-L347) · [Before (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L590-L594)

```diff
-     function bR(XX) {
-       const RX = new Set;
-       for (const CX of XX.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm)) RX.add(CX[1]);
-       for (const CX of XX.matchAll(/^([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)/gm)) RX.add(CX[1]);
-       return [...RX]
+     function XC() {
+       var CC;
+       null === (CC = rC) || void 0 === CC || CC.droppedCopy()
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L596-L622` → after: `L349-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L349-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L349-L359) · [Before (L596-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L596-L622)

```diff
- 
-     function QR(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const fX = new Set(RX),
-         aX = new Map;
-       for (const dX of RX) {
-         var nX;
-         const XX = eR(dX);
-         aX.set(XX, [...null !== (nX = aX.get(XX)) && void 0 !== nX ? nX : [], dX])
-       }
-       const AX = bR(XX),
-         oX = new Set(bR(CX)),
-         iX = [];
-       let LX = XX;
-       for (const dX of AX) {
-         var cX;
- ... (11 more removed lines; see GitHub link above)
+     async function RC(CC) {
+       var DC;
+       null === (DC = rC) || void 0 === DC || DC.takeRecords();
+       const {
+         clientHintsRead: oC,
+         debugDeviceLines: aC
+       } = await lC.e(35).then((() => lC(35686)));
+       await oC, vC.l.save({
+         ...CC,
+         device: aC()
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L624-L627` → after: `L361-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L361-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L361-L448) · [Before (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L624-L627)

```diff
-     const TR = {
-         functions: "api",
-         callbacks: "callback",
-         "client options": "clientOption"
+   },
+   5932: (CC, DC, lC) => {
+     lC.d(DC, {
+       A: () => AC,
+       Ab: () => WC,
+       Cb: () => OC,
+       E: () => KC,
+       Gb: () => eC,
+       Hb: () => FC,
+       I: () => oC,
+       Ib: () => qC,
+       J: () => PC,
+       Jb: () => iC,
+       M: () => xC,
+       Mb: () => ZC,
+       Nb: () => sC,
+ ... (72 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L631-L632` → after: `L451-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L451-L454) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L631-L632)

```diff
-         type: "string",
-         description: "A few plain words for the creator on what this change does, under 80 characters"
+         NotYet: 0,
+         Drawn: 1,
+         Backstop: 2,
+         HeldBackstop: 3
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L635-L638` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L457-L459) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L635-L638)

```diff
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
+         NotDrawn: 0,
+         Drawn: 1,
+         Paced: 2
```

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L640-L12963` → after: `L461-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L461-L465) · [Before (L640-L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L640-L12963)

```diff
-       zR = [{
-         name: "write_file",
-         title: "Write a file",
-         description: "Replaces a file with new code, or makes a new file",
-         inputSchema: {
-           type: "object",
-           properties: {
-             path: {
-               type: "string",
-               description: "The file's path, e.g. index.js"
-             },
-             why: jR,
-             content: {
-               type: "string",
-               description: "The whole new file"
-             }
- ... (12308 more removed lines; see GitHub link above)
+       LC = {
+         Refused: 0,
+         Drawn: 1,
+         Paced: 2,
+         NotDrawn: 3
```

#### 38. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12965-L12972` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L467-L471) · [Before (L12965-L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L12965-L12972)

```diff
-       setItem: async (RX, CX) => {
-         if (!await AX()) return XX.setItem(RX, CX);
-         try {
-           const XX = await nX("readwrite");
-           return XX.objectStore(vL).put(CX, RX), await KL(XX), !0
-         } catch {
-           return !1
-         }
+       vC = {
+         AheadMask: 15,
+         Defaulted: 128,
+         LagsShift: 8,
+         CountMask: 4095
```

#### 39. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L12974-L13815` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L473-L478) · [Before (L12974-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L12974-L13815)

```diff
-       update: async (RX, CX) => {
-         if (!await AX()) throw new Error("No IndexedDB: read and write localforage instead");
-         const fX = await XX.getItem(RX).catch((() => null)),
-           aX = await nX("readwrite"),
-           oX = aX.objectStore(vL);
-         let iX;
-         const LX = oX.get(RX);
-         return LX.onsuccess = () => {
-           iX = CX(void 0 === LX.result ? fX : LX.result), oX.put(iX, RX)
-         }, await KL(aX), iX
-       }
-     }
-   }(cA.g),
-   fh = new class {
-     constructor(XX, RX) {
-       this.store = XX, this.signal = RX, this.Td = new Map
- ... (826 more removed lines; see GitHub link above)
+       bC = {
+         TerrainDrawn: 1,
+         ChunkRequested: 2,
+         ChunkStored: 4,
+         MeshLanded: 8,
+         PlayerChunk: 16
```

#### 40. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13817-L13819` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L480-L482) · [Before (L13817-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L13817-L13819)

```diff
-       hC = () => {
-         for (const XX of CC.current) clearTimeout(XX);
-         CC.current = [], aC(0), AC(null)
+       cC = {
+         PlayerBound: 32,
+         JoinPreload: 64
```

#### 41. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13821-L13962` → after: `L484-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L484-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L484-L499) · [Before (L13821-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L13821-L13962)

```diff
-       PC = (0, fX.useRef)(null),
-       NC = (0, fX.useRef)(null),
-       eC = () => fR.nextId++,
-       bC = (0, fX.useRef)(0),
-       QC = (0, fX.useRef)(MX);
-     QC.current = MX;
-     const TC = (0, fX.useCallback)((XX => {
-         null === XX || void 0 === XX || XX.focus()
-       }), []),
-       uC = (0, fX.useRef)(yX);
-     uC.current = yX;
-     const jC = (0, fX.useRef)(lR);
-     jC.current = lR;
-     const SC = (0, fX.useRef)(nR.length);
-     (0, fX.useEffect)((() => {
-       const XX = PC.current;
- ... (126 more removed lines; see GitHub link above)
+       hC = 14,
+       kC = {
+         ChunksReceived: 0,
+         ChunksStored: 1,
+         JobsSent: 2,
+         JobsDone: 3,
+         JobsInFlight: 4,
+         WorkersLive: 5,
+         WorkersRetired: 6,
+         ViewQueuedPrograms: 7,
+         FirstViewLinkMs: 8,
+         FirstViewTerrainMs: 9,
+         FirstViewHeldMs: 10,
+         FirstViewOtherMs: 11,
+         FirstViewGaps: 12,
+         FirstViewGapMs: 13
```

#### 42. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13964-L13969` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L501-L504) · [Before (L13964-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L13964-L13969)

```diff
-       VC = XX => XX.target.key === lX.key,
-       MC = (XX, RX) => {
-         LR((CX => CX.map((CX => CX.id === XX ? {
-           ...CX,
-           ..."function" === typeof RX ? RX(CX) : RX
-         } : CX))))
+       QC = {
+         Look: 0,
+         Remesh: 1,
+         CameraSet: 2
```

#### 43. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13971-L13974` → after: `L506-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L506-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L506-L524) · [Before (L13971-L13974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L13971-L13974)

```diff
-       UC = (XX, RX) => {
-         MC(XX, {
-           status: RX
-         })
+       rC = 8,
+       yC = 1,
+       iC = {
+         Edit: 0,
+         Sent: 1,
+         Done: 2,
+         Failed: 3,
+         Shown: 4,
+         Replaced: 5,
+         Emptied: 6
+       },
+       XC = 6,
+       RC = 1,
+       EC = {
+         SetCamDir: 0,
+         Forced: 1,
+ ... (3 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13976-L13984` → after: `L526-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L526-L552) · [Before (L13976-L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L13976-L13984)

```diff
-       FC = ko();
- 
-     function xC(XX) {
-       return !!Io(yo.getState()) && (ai().then((RX => {
-         RX || XX()
-       })), !0)
-     }
-     const yC = XX => {
-         !WR && xC(XX) || XX()
+       xC = {
+         KeyDown: 1,
+         KeyUp: 2,
+         MouseMove: 3,
+         MouseDown: 4,
+         MouseUp: 5,
+         Wheel: 6,
+         TouchStart: 7,
+         TouchMove: 8,
+         TouchEnd: 9,
+         TouchCancel: 10,
+         PointerLock: 11,
+         Resize: 12,
+         Focus: 13,
+         Blur: 14,
+         UiPrefs: 15,
+ ... (11 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L13986-L15111` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L554-L557) · [Before (L13986-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L13986-L15111)

```diff
-       kC = async function(XX, RX) {
-         var fX;
-         let aX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: nX = void 0 === RX,
-           about: AX = (null !== RX && void 0 !== RX ? RX : XX.trim()),
-           planStep: oX,
-           wordsOnly: iX = !1,
-           asked: LX,
-           failedEdits: cX,
-           isAutoFix: dX = !1,
-           autoFixRound: hX = 0,
-           useFree: PX,
-           retryOf: eX,
-           continueFrom: bX,
-           lookups: TX = [],
- ... (1110 more removed lines; see GitHub link above)
+       nC = {
+         Frame: 1,
+         Open: 2,
+         Close: 3
```

#### 46. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15113-L15248` → after: `L559-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L559-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L559-L611) · [Before (L15113-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L15113-L15248)

```diff
-       gC = (0, fX.useRef)(new Set),
-       EC = async function(XX, RX) {
-         let {
-           tryAgainLater: CX = !1
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const fX = QC.current;
-         if (XX.changes.some((XX => {
-             var RX;
-             return (null !== (RX = fX[XX.path]) && void 0 !== RX ? RX : "") !== XX.before
-           }))) return UC(XX.id, "stale"), !1;
-         gC.current.add(XX.id);
-         if (!await kX(XX.changes.map((XX => ({
-             path: XX.path,
-             text: XX.after
-           })))).finally((() => {
-             gC.current.delete(XX.id)
- ... (120 more removed lines; see GitHub link above)
+       wC = {
+         RawMessage: 1,
+         CoreErrors: 2,
+         LocalHurt: 16,
+         AttackHit: 17,
+         HealthChanged: 18,
+         LocalPlayerBound: 19,
+         ConnectionState: 20,
+         ReconnectGrace: 5,
+         GameCalls: 96,
+         JoinPreloadEnded: 6,
+         LocalTeleported: 21,
+         PhysicsType: 22,
+         VehicleEffect: 23,
+         InputAction: 24,
+         ZoomChanged: 25,
+ ... (37 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15250-L15270` → after: `L613-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L613-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L613-L637) · [Before (L15250-L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L15250-L15270)

```diff
-       Cf = (XX, RX) => {
-         let {
-           leavesChangeBehind: CX,
-           hasWorldCodePart: fX
-         } = RX;
-         CX ? BC({
-           role: "assistant",
-           text: jh(fX),
-           changes: [],
-           status: "offered",
-           isNotice: !0
-         }) : (BC({
-           role: "assistant",
-           text: "Taking you to World Code\u2026",
-           changes: [],
-           status: "offered",
- ... (5 more removed lines; see GitHub link above)
+       uC = {
+         EntityInfo: 1,
+         EntityTable: 2,
+         CoreErrors: 4,
+         Other: 8,
+         NetSession: 16,
+         ItemsUi: 32,
+         PlayerHud: 64,
+         GameCalls: 128
+       },
+       jC = 4,
+       SC = 4,
+       BC = 65535,
+       sC = {
+         Open: 1,
+         TooLarge: 2,
+ ... (9 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15272-L15293` → after: `L639-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L639-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L639-L661) · [Before (L15272-L15293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L15272-L15293)

```diff
-       ff = (XX, RX) => {
-         !RX && OX ? (BC({
-           role: "assistant",
-           text: "Moving to World Code\u2026",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), dC((() => {
-           fR.pendingApply = {
-             entryId: XX,
-             targetKey: ed.c.key,
-             until: Date.now() + Xh,
-             byItself: !0
-           }, OX(ed.c)
-         }), Sh)) : BC({
- ... (6 more removed lines; see GitHub link above)
+       ZC = {
+         Busy: 0,
+         Range: 1,
+         OtherBody: 2,
+         TooLarge: 3,
+         Corrupt: 4,
+         Ended: 5
+       },
+       UC = 88,
+       TC = 0,
+       dC = 24,
+       MC = 48,
+       IC = 80,
+       eC = {
+         FilePartDone: 526,
+         FileDone: 527,
+ ... (7 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15295-L15313` → after: `L663-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L663-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L663-L667) · [Before (L15295-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L15295-L15313)

```diff
-       af = XX => RR && "direct" === XX && FX && !!OX,
-       nf = (XX, RX, CX) => {
-         OX && (BC({
-           role: "assistant",
-           text: "Moving to World Code\u2026",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), dC((() => {
-           null !== XX && (fR.pendingInsert = {
-             targetKey: ed.c.key,
-             request: XX,
-             options: RX,
-             code: CX,
-             readyBy: Date.now() + 4e3,
- ... (3 more removed lines; see GitHub link above)
+       qC = {
+         ToggleRecording: 0,
+         SaveClip: 1,
+         ViewerOpened: 2,
+         ViewerClosed: 3
```

#### 50. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15315-L15598` → after: `L669-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L669-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L669-L672) · [Before (L15315-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L15315-L15598)

```diff
-       Af = async function(XX, RX) {
-         var CX, fX, aX;
-         let {
-           replaced: nX,
-           signal: AX
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const oX = await async function(XX, RX) {
-           const CX = [];
-           let fX = null;
-           for (const nX of XX) {
-             var aX;
-             const XX = await qa(nX, RX);
-             CX.push(nX.call ? {
-               ...XX.result,
-               call: nX.call
-             } : XX.result), fX = null !== (aX = XX.worldCodeFiles) && void 0 !== aX ? aX : fX
- ... (268 more removed lines; see GitHub link above)
+       tC = {
+         Clip: 0,
+         Recording: 1,
+         Edited: 2
```

#### 51. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L15600-L16792` → after: `L674-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L674-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/107.js#L674-L945) · [Before (L15600-L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/107.js#L15600-L16792)

```diff
-       onCheckKey: qf
-     }), wf = Do(FC) ? FC.status : null, Hf = null !== wf && void 0 !== wf && wf.isSuper ? wf.resetsAt : null, sf = (0, fX.useRef)({
-       resetsAt: 0,
-       count: 0,
-       nextAt: 0
-     });
-     (0, fX.useEffect)((() => {
-       if (null === Hf) return;
-       if (Hf <= tR) {
-         sf.current.resetsAt !== Hf && (sf.current = {
-           resetsAt: Hf,
-           count: 0,
-           nextAt: 0
-         });
-         const XX = sf.current,
-           RX = [15e3, 6e4, 24e4];
- ... (1177 more removed lines; see GitHub link above)
+       FC = {
+         RecordingStarted: 0,
+         RecordingStopped: 1,
+         RecordingDiscarded: 2,
+         ClipSaved: 3,
+         ClipEmpty: 4,
+         ClippingNotOn: 5,
+         Disallowed: 6,
+         ClippingOn: 7,
+         ClippingOff: 8,
+         LimitReached: 9,
+         ClipSettingsChanged: 10,
+         SaveBusy: 11,
+         CloseViewerFirst: 12,
+         FileDiscarded: 13,
+         SaveFailed: 14,
+ ... (256 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108];
+ export const ids = [108, 717];
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L4-L46) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L4)

```diff
-   45474: (XX, RX, CX) => {
+   54342: (CC, DC, lC) => {
+     async function oC(CC, DC) {
+       const [{
+         clientSideServerUrls: oC
+       }, {
+         postJsonWithMetricsCookiesAndJsonResponse: aC
+       }, {
+         gameBridge: PC
+       }] = await Promise.all([Promise.resolve().then((() => lC(1321))), Promise.resolve().then((() => lC(1237))), Promise.resolve().then((() => lC(2215)))]), AC = PC.latest("connectedGame").websocketUrl;
+       if (!AC) throw new Error("AI Helper: not connected to a game server");
+       const KC = `${oC.getHttpUrlFromWebSocketUrl(AC)}${CC}`;
+       return await aC(KC, DC, {
+         retries: 0
+       })
+     }
+     lC.r(DC), lC.d(DC, {
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6-L130` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L48-L49) · [Before (L6-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L6-L130)

```diff
-       DOCS_AGENT_PART_CHARS: () => kR.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => kR.e,
-       DOCS_LLMS_TXT_PATH: () => kR.f,
-       DOCS_LLMS_TXT_URL: () => kR.j,
-       ROOT_LLMS_TXT_PATH: () => kR.l,
-       allGamemodeSettings: () => fX.c,
-       arcadeModeStaticConfig: () => NX.c,
-       arenaStaticConfig: () => aR,
-       backroomsStaticConfig: () => fR.e,
-       battleBoxStaticConfig: () => iR,
-       bedwarsStaticConfig: () => VX.d,
-       bloxdAggregatorConfig: () => oX.b,
-       bloxdPreprodAggregatorConfig: () => iX.b,
-       bloxdStagingAggregatorConfig: () => LX.b,
-       bridgeBattleStaticConfig: () => qX.d,
-       captureTheFlagStaticConfig: () => PR,
- ... (109 more removed lines; see GitHub link above)
+       WorldCodeAiPanel: () => Bh,
+       default: () => sh
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L132` → after: `L51-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L51-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L51-L570) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L132)

```diff
-     var fX = CX(879);
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1431);
+ 
+     function KC(CC) {
+       let {
+         title: DC,
+         children: lC,
+         isCalm: aC = !1,
+         isElsewhere: KC = !1,
+         defaultOpen: LC = !1,
+         isOpen: vC,
+         onToggle: bC,
+         className: cC
+       } = CC;
+ ... (504 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L136-L188` → after: `L574-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L574-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L574-L623) · [Before (L136-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L136-L188)

```diff
-       return null !== (RX = null === (CX = (0, fX.m)(XX)) || void 0 === CX ? void 0 : CX.defaultListedVariation) && void 0 !== RX ? RX : XX
-     }
-     var nX = CX(1151),
-       AX = CX(1174),
-       oX = CX(875),
-       iX = CX(866),
-       LX = CX(871),
-       cX = CX(858),
-       dX = CX(851),
-       hX = CX(885),
-       PX = CX(912),
-       GX = CX(894),
-       NX = CX(896),
-       eX = CX(905),
-       bX = CX(908),
-       QX = CX(915),
- ... (37 more removed lines; see GitHub link above)
+       const oC = CC.trim().split(/\s+/).length,
+         aC = new Set((null !== (DC = CC.match(cD)) && void 0 !== DC ? DC : []).map((CC => CC.toLowerCase().replace(/s$/, "")))).size,
+         PC = (null !== (lC = CC.match(hD)) && void 0 !== lC ? lC : []).length;
+       return aC >= 2 && PC >= 2 || oC >= 30 && PC >= 3
+     }
+ 
+     function QD(CC) {
+       const DC = CC.split(/\n|\|/).map((CC => CC.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((CC => "" !== CC)).slice(0, 5).map((CC => CC.length > 90 ? `${CC.slice(0,89).trimEnd()}\u2026` : CC));
+       return DC.length >= 2 ? DC : []
+     }
+     var rD = lC(6006);
+ 
+     function yD(CC) {
+       return CC.replace(/^on/, "").replace(/^player/i, "").toLowerCase()
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L190-L214` → after: `L625-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L625-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L625-L627) · [Before (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L190-L214)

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
-       nR = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
- ... (9 more removed lines; see GitHub link above)
+         functions: "api",
+         callbacks: "callback",
+         "client options": "clientOption"
```

#### 7. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L217-L225` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L631-L632) · [Before (L217-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L217-L225)

```diff
-         type: "Arena",
-         title: "Walls",
-         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
-         smallPicture: "wallsThumbnail2",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         type: "string",
+         description: "A few plain words for the creator on what this change does, under 80 characters"
```

#### 8. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L228-L244` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L635-L638) · [Before (L228-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L228-L244)

```diff
-         type: "Arena",
-         title: "Dodge Bow",
-         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
-         smallPicture: "image-c",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         firebaseConfig: {
-           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-           projectId: "bloxd-ee1aa",
-           storageBucket: "bloxd-ee1aa.appspot.com",
-           messagingSenderId: "758847442742",
-           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
-           measurementId: "G-KYV287K7XD"
-         },
- ... (1 more removed lines; see GitHub link above)
+         readOnlyHint: !0,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
```

#### 9. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L246-L411` → after: `L640-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L640-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L640-L1101) · [Before (L246-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L246-L411)

```diff
-       iR = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
-           countdownToTime: new Date("2025-08-18T13:30:00Z")
-         },
- ... (150 more removed lines; see GitHub link above)
+       wD = [{
+         name: "write_file",
+         title: "Write a file",
+         description: "Replaces a file with new code, or makes a new file",
+         inputSchema: {
+           type: "object",
+           properties: {
+             path: {
+               type: "string",
+               description: "The file's path, e.g. index.js"
+             },
+             why: xD,
+             content: {
+               type: "string",
+               description: "The whole new file"
+             }
+ ... (446 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L413-L414` → after: `L1103-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1103-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1103-L1105) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L413-L414)

```diff
-     function pR(XX, RX, CX) {
-       return `<${XX}><h2>${(0,ZR.h)(RX)}</h2>${CX}</${XX}>`
+     function uD(CC) {
+       var DC;
+       return !0 === (null === (DC = jD(CC)._meta) || void 0 === DC ? void 0 : DC.isLookup)
```

#### 11. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L418` → after: `L1109-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1109-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1109-L1111) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L418)

```diff
-       return XX.map((XX => `<p>${(0,ZR.h)(XX)}</p>`)).join("")
+       const DC = wD.find((DC => DC.name === CC));
+       if (!DC) throw new Error(`No AI Helper tool ${CC}`);
+       return DC
```

#### 12. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L422` → after: `L1119-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1119-L1120) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L422)

```diff
-       return `<ul>${XX.map((XX=>`<li>${XX}</li>`)).join("")}</ul>`
+       const DC = CC.trim();
+       return sD.some((CC => CC.test(DC)))
```

#### 13. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L425-L426` → after: `L1123-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1123-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1123-L1136) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L425-L426)

```diff
-     function MR(XX) {
-       return VR(XX.map(ZR.h))
+     function TD(CC, DC) {
+       const lC = CC.replace(BD, "");
+       return DC ? function(CC) {
+         const DC = CC.indexOf("```"),
+           lC = -1 === DC ? CC : CC.slice(0, DC);
+         let oC = -1,
+           aC = -1,
+           PC = 0;
+         for (const AC of lC.matchAll(ZD)) {
+           const CC = AC.index + AC[0].length;
+           UD(lC.slice(PC, CC)) && (oC = -1 === oC ? PC : oC, aC = CC), PC = CC
+         }
+         return -1 === aC ? CC : "" !== lC.slice(aC).trim() ? CC.slice(aC).trimStart() : `${CC.slice(0,oC).trimEnd()}\n${CC.slice(lC.length)}`.trim()
+       }(lC) : "" !== lC.trim() ? lC : CC
```

#### 14. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L429-L434` → after: `L1141-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1141-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1141-L1145) · [Before (L429-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L429-L434)

```diff
-     function UR(XX, RX) {
-       return VR(XX.similarGames.map((XX => {
-         var CX, aX;
-         const nX = null !== (CX = null === (aX = JR.d[XX]) || void 0 === aX ? void 0 : aX.name) && void 0 !== CX ? CX : RX(fX.c[XX].title);
-         return `<a href="${(0,ZR.h)((0,ZR.B)(XX))}">${(0,ZR.h)(nX)}</a>`
-       })))
+     function ID(CC) {
+       const DC = "string" === typeof CC ? CC.split(/[./:]/).pop() : void 0;
+       return function(CC) {
+         return wD.some((DC => DC.name === CC))
+       }(DC) ? DC : null
```

#### 15. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L436-L448` → after: `L1147-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1147-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1147-L1177) · [Before (L436-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L436-L448)

```diff
-     async function FR(XX, RX) {
-       const CX = (0, ZR.H)(XX);
-       if (!CX) return null;
-       const fX = await (0, JR.h)(CX),
-         aX = (0, JR.g)(fX),
-         nX = fX.faq.map((XX => {
-           let {
-             question: RX,
-             answer: CX
-           } = XX;
-           return `<h3>${(0,ZR.h)(RX)}</h3><p>${(0,ZR.h)(CX)}</p>`
-         })).join("");
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,ZR.h)(fX.name)}</h1><p>${(0,ZR.h)(fX.description)}</p></header>`,pR("section",aX.whatIs,BR(fX.whatIs)),pR("section",aX.howToPlay,BR(fX.howToPlay)) … [truncated]
+ 
+     function eD(CC, DC) {
+       return lC => {
+         const oC = [];
+         let aC;
+         for (const LC of lC.matchAll(CC)) {
+           var PC;
+           const CC = ID(LC[1]);
+           if (null === CC) continue;
+           const vC = {};
+           for (const lC of LC[2].matchAll(DC)) {
+             var AC, KC;
+             vC[null !== (AC = lC[1]) && void 0 !== AC ? AC : lC[2]] = null !== (KC = lC[3]) && void 0 !== KC ? KC : lC[4]
+           }(null === (PC = aC) || void 0 === PC ? void 0 : PC.call.name) === CC && "" === lC.slice(aC.index + aC.call.source.length, LC.index).trim() ? oC[oC.length - 1] = {
+             call: {
+               name: CC,
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L475` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1181) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L475)

```diff
-       return XX || "index"
+       return CC.replace(/\\(["\\nt])/g, ((CC, DC) => "n" === DC ? "\n" : "t" === DC ? "\t" : DC))
```

#### 17. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L479` → after: `L1185-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1185-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1185-L1207) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L479)

```diff
-       return `/docs/${LX(XX)}.md`
+       let DC = null !== CC && void 0 !== CC ? CC : {};
+       if ("string" === typeof DC) try {
+         DC = JSON.parse("" === DC ? "{}" : DC)
+       } catch {
+         return null
+       }
+       if ("object" !== typeof DC || null === DC) return null;
+       const lC = {};
+       for (const [oC, aC] of Object.entries(DC)) "string" === typeof aC ? lC[oC] = MD.has(oC) && dD.test(aC) && !aC.includes("\n") ? qD(aC) : aC : "boolean" === typeof aC || "number" === typeof aC ? lC[oC] = String(aC) : "object" !== typeof aC || null === aC || Array.isArray(aC)  … [truncated]
+       return lC
+     }
+ 
+     function FD(CC, DC) {
+       let lC = 0,
+         oC = !1;
+       for (let aC = DC; aC < CC.length; aC++) {
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L483` → after: `L1211-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1211-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1211-L1256) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L483)

```diff
-       return `/docs/${LX(XX)}/${RX+1}.md`
+       let lC = CC;
+       for (const {
+           call: oC,
+           index: aC
+         }
+         of DC) lC = lC.slice(0, aC) + " ".repeat(oC.source.length) + lC.slice(aC + oC.source.length);
+       return lC
+     }
+     const OD = new RegExp(`\\b(${wD.map((CC=>CC.name)).join("|")})\\s*\\(\\s*(?=\\{)`, "g");
+     const VD = {
+         formatCall: (CC, DC) => {
+           const lC = Object.fromEntries(Object.entries(DC).filter((CC => {
+             let [, DC] = CC;
+             return void 0 !== DC
+           })));
+           return `${CC}(${JSON.stringify(lC)})`
+ ... (30 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L488-L491` → after: `L1260-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1260-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1260-L1314) · [Before (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L488-L491)

```diff
-       const RX = hX.exec(XX);
-       return null === RX ? null : {
-         name: RX[1],
-         part: void 0 === RX[2] ? null : Number(RX[2])
+       var DC, lC, oC, aC;
+       let PC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       if ("object" !== typeof CC || null === CC) return [];
+       const AC = CC;
+       if (Array.isArray(AC.tool_calls)) return AC.tool_calls.flatMap((CC => mD(CC, !0)));
+       if (void 0 !== AC.tool_call) return mD(AC.tool_call, !0);
+       if (void 0 !== AC.function) return mD(AC.function, !0);
+       const KC = null !== (DC = null !== (lC = null !== (oC = null !== (aC = AC.arguments) && void 0 !== aC ? aC : AC.params) && void 0 !== oC ? oC : AC.param) && void 0 !== lC ? lC : AC.args) && void 0 !== DC ? DC : AC.input,
+         LC = ID(AC.tool);
+       if (null !== LC) {
+         const {
+           tool: CC,
+           ...DC
+         } = AC, lC = tD(null !== KC && void 0 !== KC ? KC : DC);
+         return null === lC ? [] : [{
+           name: LC,
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L494` → after: `L1318-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1318-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1318-L1369) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L494)

```diff
-     const GX = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+     const gD = {
+         formatCall: (CC, DC) => `<tool_call>\n<function=${CC}>\n${Object.entries(DC).flatMap((CC=>{let[DC,lC]=CC;return void 0===lC?[]:[`<parameter=${DC}>\n${lC}\n</parameter>\n`]})).join("")}</function>\n</tool_call>`,
+         declareTools: (CC, DC, lC) => lC || 0 === DC.length ? CC : `${function(CC){return`# Tools\n\nYou have access to the following functions:\n\n<tools>${CC.map((CC=>`\n${GD({type:"function",function:{name:CC.name,description:CC.description,parameters:CC.inputSchema}})}`)).joi … [truncated]
+         callStyle: "Write each call in your answer as a <tool_call> holding a <function=name> block with a <parameter=name> for each argument, the code inside as it is, not escaped and in full: never as JSON or inside a code fence.",
+         fileResult: (CC, DC, lC) => `<tool_response>\nview_file ${CC}${lC?" (open in the editor)":""}:\n${DC}\n</tool_response>`,
+         editFailure: (CC, DC) => `<tool_response>\nError: ${DC}\n</tool_response>`,
+         lookupResult: (CC, DC, lC) => `<tool_response>\n${CC} ${DC}:\n${lC}\n</tool_response>`
+       },
+       zD = eD(/(?:<tool_call>\s*)?<function=([\w.:/-]+)>((?:(?!<tool_call\b|<function=)[\s\S])*?(?:<\/parameter>(?=\s*(?:<tool_call\b|<function=|$))|(?=<\/function>|<\/tool_call>)))(?:<\/function>(?:\s*<\/tool_call>)?|<\/tool_call>|\s*(?=<tool_call\b|<function=|$))/g, /<parameter … [truncated]
+       YD = new Set(["path", "why", "name", "after", "question", "allow_other", "note"]),
+       ND = {
+         formatCall: (CC, DC) => `<tool_call name="${CC}">\n${Object.entries(DC).flatMap((CC=>{let[DC,lC]=CC;return void 0===lC?[]:[`<param name="${DC}">${YD.has(DC)?lC:`\n${lC}\n`}</param>\n`]})).join("")}</tool_call>`,
+         declareTools: CC => CC,
+         callStyle: "Write each call in your answer as a <tool_call> with a <param> for each argument, the code inside as it is, not escaped and in full: never as JSON, a function call or inside a code fence.",
+         fileResult: (CC, DC, lC) => `<tool_result name="view_file" path="${CC}"${lC?' open_in_editor="true"':""}>\n${DC}\n</tool_result>`,
+         editFailure: (CC, DC) => `<tool_result name="${CC}" is_error="true">\n${DC}\n</tool_result>`,
+ ... (36 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L500` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1372) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L497-L500)

```diff
-       const RX = GX.exec(XX);
-       if (null === RX) return null;
-       const [, CX = "", fX] = RX;
-       return void 0 === fX ? cX(CX) : dX(CX, Number(fX) - 1)
+       return "deepseek" === CC ? "simple" : CC
```

#### 22. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L504` → after: `L1406-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1406-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/108.js#L1406-L1430) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/108.js#L504)

```diff
-       return `/docsHtml/${LX(XX)}.html`
+       return jD(CC.name).inputSchema.required.every((DC => void 0 !== CC.args[DC]))
+     }
+ 
+     function hl(CC, DC) {
+       const lC = ID(CC),
+         oC = tD(DC);
+       return null === lC || null === oC ? null : {
+         name: lC,
+         args: oC
+       }
+     }
+ 
+     function kl(CC, DC) {
+       const lC = [];
+       for (const oC of function(CC) {
+           const DC = ol(CC),
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L3)

```diff
- export const ids = [10, 13, 14, 16, 17, 19, 21, 23, 24, 27, 30, 109, 159];
+ export const ids = [109];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L5-L179` → after: `L4-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L4-L407) · [Before (L5-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L5-L179)

```diff
-   41328: () => {
-     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
-   },
-   41340: (XX, RX, CX) => {
-     var fX = [],
-       aX = [],
-       nX = [],
-       AX = [],
-       oX = [],
-       iX = [],
-       LX = [],
-       cX = [],
-       dX = [],
-       hX = [],
-       PX = [],
-       GX = [],
- ... (159 more removed lines; see GitHub link above)
+   52461: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       DOCS_AGENT_PART_CHARS: () => eD.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => eD.f,
+       DOCS_LLMS_TXT_PATH: () => eD.g,
+       DOCS_LLMS_TXT_URL: () => eD.j,
+       ROOT_LLMS_TXT_PATH: () => eD.n,
+       allGamemodeSettings: () => oC.d,
+       arcadeModeStaticConfig: () => rC.e,
+       arenaStaticConfig: () => aD,
+       backroomsStaticConfig: () => oD.e,
+       battleBoxStaticConfig: () => LD,
+       bedwarsStaticConfig: () => ZC.e,
+       bloxdAggregatorConfig: () => KC.d,
+       bloxdPreprodAggregatorConfig: () => LC.e,
+       bloxdStagingAggregatorConfig: () => vC.c,
+ ... (388 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L182-L288` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L410) · [Before (L182-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L182-L288)

```diff
-       return new Error("BLOXD VOXEL-SWEEP: non-terminating sweep rejected - " + XX + "[" + CX + "]=" + RX[CX] + " " + XX + "=[" + RX[0] + "," + RX[1] + "," + RX[2] + "]")
-     }
-     mX.checkInput = vX, XX.exports = mX
-   },
-   41392: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => iX,
-       h: () => nX,
-       l: () => aX
-     });
-     const fX = 6e3;
- 
-     function aX(XX, RX) {
-       return [Math.floor(XX[0] / RX) * RX, Math.floor(XX[1] / RX) * RX, Math.floor(XX[2] / RX) * RX]
-     }
- 
- ... (91 more removed lines; see GitHub link above)
+       return `<${CC}><h2>${(0,jD.c)(DC)}</h2>${lC}</${CC}>`
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L292-L312` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L414) · [Before (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L292-L312)

```diff
-       for (const RX of XX)
-         if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(RX)) return RX;
-       return null
-     }
- 
-     function GX(XX) {
-       return null !== PX(hX(XX))
-     }
-     var NX = CX(1373);
-     const eX = [{
-       id: "webm",
-       label: "WebM",
-       description: "Usually less screen tearing, but may not play in all media players."
-     }, {
-       id: "mp4",
-       label: "MP4",
- ... (5 more removed lines; see GitHub link above)
+       return CC.map((CC => `<p>${(0,jD.c)(CC)}</p>`)).join("")
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L316-L346` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L418) · [Before (L316-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L316-L346)

```diff
-       let {
-         cards: RX
-       } = XX;
-       return (0, NX.jsx)("div", {
-         className: "ReplayVideoExportOptionCards",
-         children: RX.map((XX => (0, NX.jsxs)("div", {
-           className: "ReplayVideoExportOptionColumn",
-           children: [(0, NX.jsx)("div", {
-             className: oX()("ReplayVideoExportOptionCard", {
-               Selected: XX.selected,
-               Disabled: XX.disabled
-             }),
-             onClick: () => {
-               XX.disabled || XX.onSelect()
-             },
-             children: (0, NX.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       return `<ul>${CC.map((CC=>`<li>${CC}</li>`)).join("")}</ul>`
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L469-L491` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L421-L422) · [Before (L469-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L469-L491)

```diff
-     function WX() {
-       return function() {
-         const XX = (0, SX.e)();
-         for (const {
-             group: RX,
-             dataAttr: CX
-           }
-           of jX.d)
-           if (CX && XX[RX]) return !0;
-         return !1
-       }() ? function() {
-         var XX;
-         return "function" === typeof(null === (XX = navigator.mediaDevices) || void 0 === XX ? void 0 : XX.getDisplayMedia)
-       }() ? {
-         canIncludeUi: !0,
-         includeUiDisabledReason: null
- ... (7 more removed lines; see GitHub link above)
+     function UD(CC) {
+       return ZD(CC.map(jD.c))
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L508-L509` → after: `L425-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L425-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L425-L430) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L508-L509)

```diff
-     function BX(XX) {
-       XX.holdInput(!1), (0, JX.e)(!1)
+     function TD(CC, DC) {
+       return ZD(CC.similarGames.map((CC => {
+         var lC, aC;
+         const PC = null !== (lC = null === (aC = SD.c[CC]) || void 0 === aC ? void 0 : aC.name) && void 0 !== lC ? lC : DC(oC.d[CC].title);
+         return `<a href="${(0,jD.c)((0,jD.t)(CC))}">${(0,jD.c)(PC)}</a>`
+       })))
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L511-L524` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L432-L437) · [Before (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L511-L524)

```diff
-     async function VX(XX) {
-       var RX, CX;
-       if ((0, JX.d)() || pX) return;
-       const nX = XX();
-       if (!nX) return;
-       pX = !0;
-       let AX = null;
-       const oX = nX.playbackMarkInTick,
-         {
-           canIncludeUi: iX,
-           includeUiDisabledReason: LX
-         } = WX();
-       try {
-         AX = await async function(XX) {
+     async function dD(CC, DC) {
+       const lC = (0, jD.x)(CC);
+       if (!lC) return null;
+       const oC = await (0, SD.f)(lC),
+         aC = (0, SD.e)(oC),
+         PC = oC.faq.map((CC => {
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L526-L528` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L439-L440) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L526-L528)

```diff
-             hasPlaybackMark: RX,
-             canIncludeUi: CX,
-             includeUiDisabledReason: fX
+             question: DC,
+             answer: lC
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L530-L679` → after: `L442-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L442-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L442-L444) · [Before (L530-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L530-L679)

```diff
-           const nX = {
-               options: null
-             },
-             AX = aX.NotificationProvider.showCustomPopup({
-               body: XX => (0, NX.jsx)(TX, {
-                 hasPlaybackMark: RX,
-                 canIncludeUi: CX,
-                 includeUiDisabledReason: fX,
-                 selectionRef: nX,
-                 closePopup: XX
-               }),
-               disableExitButton: !0,
-               disablePressBackgroundToClose: !0,
-               unlockPointerKey: "replayVideoExportOptions"
-             });
-           return "notificationTornDown" === await AX.getResult() ? null : nX.options
- ... (134 more removed lines; see GitHub link above)
+           return `<h3>${(0,jD.c)(DC)}</h3><p>${(0,jD.c)(lC)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,jD.c)(oC.name)}</h1><p>${(0,jD.c)(oC.description)}</p></header>`,BD("section",aC.whatIs,sD(oC.whatIs)),BD("section",aC.howToPlay,sD(oC.howToPlay)) … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L682` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L450) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L682)

```diff
-   5590: (XX, RX, CX) => {
+   5956: (CC, DC, lC) => {
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L685-L936` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L454-L455) · [Before (L685-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L685-L936)

```diff
-       f: () => dX
-     });
-     var fX = CX(5599),
-       aX = CX(23);
-     const nX = .25,
-       AX = .85,
-       oX = .02,
-       iX = .01;
- 
-     function LX(XX, RX, CX, fX, aX, nX, oX) {
-       const {
-         waveform: iX,
-         pitchHz: LX,
-         attackMs: cX,
-         releaseMs: dX,
-         lowpassHz: hX
- ... (236 more removed lines; see GitHub link above)
+       f: () => LC,
+       g: () => PC,
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L940` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L458) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L940)

```diff
-       o: () => AX,
+       q: () => yC,
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L942-L1107` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L460-L461) · [Before (L942-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L942-L1107)

```diff
-       t: () => eX
-     });
-     var fX = CX(2165),
-       aX = CX(27),
-       nX = CX(2183);
-     const AX = (0, nX.n)((function() {
-         var XX, RX, CX, aX;
-         return {
-           health: null !== (XX = fX.d.get("_health")) && void 0 !== XX ? XX : null,
-           maxHealth: null !== (RX = fX.d.get("_totalMaxHealth")) && void 0 !== RX ? RX : null,
-           shield: null !== (CX = fX.d.get("_shield")) && void 0 !== CX ? CX : null,
-           maxShield: null !== (aX = fX.d.get("maxShield")) && void 0 !== aX ? aX : null
-         }
-       }), [], (0, nX.m)("_health", "_totalMaxHealth", "_shield", "maxShield")),
-       oX = [{
-         canFly: !1,
- ... (150 more removed lines; see GitHub link above)
+       w: () => cC,
+       z: () => rC
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1109-L1170` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L463-L468) · [Before (L1109-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L1109-L1170)

```diff
-     CX(38032);
-     var aX = CX(37717),
-       nX = CX(5727),
-       AX = CX(37719),
-       oX = CX(395);
- 
-     function iX(XX, RX) {
-       return {
-         item: XX,
-         scale: RX,
-         billboard: arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         thrownRole: !0
-       }
-     }
-     var LX = CX(40328),
-       cX = CX(5691),
- ... (46 more removed lines; see GitHub link above)
+     var oC = lC(1844);
+     const aC = 24e3,
+       PC = "/docs/llms.txt",
+       AC = `${oC.d}${PC}`,
+       KC = "/llms.txt",
+       LC = "/docs/llms-full.txt";
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1173-L1221` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L471) · [Before (L1173-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L1173-L1221)

```diff
-       const RX = new Set,
-         CX = XX => {
-           const fX = [],
-             aX = new Set;
-           for (const nX of XX) {
-             const XX = nX.hasGeometry && 0 === nX.children.length;
-             if (!XX || !aX.has(nX.name)) {
-               if (RX.has(nX.name.toLowerCase())) throw new Error(`Two nodes are named ${nX.name}`);
-               if (RX.add(nX.name.toLowerCase()), XX) aX.add(nX.name), fX.push(nX.name);
-               else {
-                 if (nX.hasGeometry) throw new Error(`Mesh ${nX.name} has nodes under it: put them in a group beside it`);
-                 fX.push(0 === nX.children.length ? {
-                   nodeName: nX.name
-                 } : {
-                   nodeName: nX.name,
-                   children: CX(nX.children)
- ... (33 more removed lines; see GitHub link above)
+       return CC || "index"
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1225-L1228` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L475) · [Before (L1225-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L1225-L1228)

```diff
-       return XX.reduce(((XX, RX) => {
-         var CX;
-         return XX + ("string" === typeof RX ? 1 : (void 0 === RX.collapsesTo ? 0 : 1) + oR(null !== (CX = RX.children) && void 0 !== CX ? CX : []))
-       }), 0)
+       return `/docs/${vC(CC)}.md`
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1232-L2049` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L479) · [Before (L1232-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L1232-L2049)

```diff
-       const CX = XX => XX.getChildren(),
-         fX = XX => {
-           if ("Ix" in XX && !0 === XX.Ix) throw new Error(`${XX.name} is drawn as an instance of another mesh`);
-           return "getTotalVertices" in XX && XX.getTotalVertices() > 0
-         },
-         aX = XX => {
-           var RX, aX;
-           return !fX(XX) || CX(XX).length > 0 ? null : `${null!==(RX=null===(aX=XX.material)||void 0===aX?void 0:aX.uniqueId)&&void 0!==RX?RX:"none"} ${XX.getVerticesDataKinds().sort().join(",")}`
-         };
-       ! function(XX, RX, CX) {
-         const fX = new Set,
-           aX = XX => {
-             for (const CX of XX) fX.add(CX.name.toLowerCase()), aX(RX(CX))
-           };
-         aX(XX);
-         const nX = new Set,
- ... (802 more removed lines; see GitHub link above)
+       return `/docs/${vC(CC)}/${DC+1}.md`
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2051-L2052` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L481) · [Before (L2051-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L2051-L2052)

```diff
-     var qR = XX => {};
-     var lR = CX(41338);
+     const hC = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2055-L2111` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L484-L487) · [Before (L2055-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L2055-L2111)

```diff
-       return XX(new lR([0, 0, 0], [1, 1, 1]), 1, 1, 0, 1, null, !1)
-     }
- 
-     function DR() {
-       this.oP = .1, this.fluidDrag = .4, this.iP = 2, this.gravity = [0, -10, 0], this.minBounceImpulse = .5
-     }
-     class IR {
-       constructor(XX, RX, CX) {
-         XX = Object.assign(new DR, XX), this.gravity = XX.gravity, this.oP = XX.oP, this.iP = XX.iP, this.fluidDrag = XX.fluidDrag, this.minBounceImpulse = XX.minBounceImpulse, this.bodies = [], this._tickNext = 0, this._tickEnd = 0, this.CP = XX.CP, this.IK = XX.IK, this.rollbac … [truncated]
-           return new KR(XX, RX, CX, fX, aX, nX, AX)
-         })), this.testSolid = RX, this.testFluid = CX
-       }
-       aP(XX, RX, CX, fX, aX, nX) {
-         XX = XX || new lR([0, 0, 0], [1, 1, 1]), "undefined" == typeof RX && (RX = 1), "undefined" == typeof CX && (CX = 1), "undefined" == typeof fX && (fX = 0), "undefined" == typeof aX && (aX = 1);
-         var AX = this.hq(XX, RX, CX, fX, aX, nX);
-         return this.bodies.push(AX), AX
- ... (41 more removed lines; see GitHub link above)
+       const DC = hC.exec(CC);
+       return null === DC ? null : {
+         name: DC[1],
+         part: void 0 === DC[2] ? null : Number(DC[2])
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2138-L2148` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L490) · [Before (L2138-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L2138-L2148)

```diff
-     var RC = 10,
-       CC = 14,
-       fC = 15,
-       aC = 12,
-       nC = 15,
-       AC = 18,
-       oC = 128,
-       iC = 256,
-       LC = 1024,
-       cC = 2048,
-       dC = 256;
+     const QC = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2151` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L493-L496) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L2151)

```diff
-       return XX / dC | 0
+       const DC = QC.exec(CC);
+       if (null === DC) return null;
+       const [, lC = "", oC] = DC;
+       return void 0 === oC ? bC(lC) : cC(lC, Number(oC) - 1)
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2155` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L500) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L2155)

```diff
-       return XX % dC * 16
+       return `/docsHtml/${vC(CC)}.html`
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2159-L40545` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/109.js#L510-L511) · [Before (L2159-L40545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/109.js#L2159-L40545)

```diff
-       return XX % dC * 21
-     }
- 
-     function NC() {
-       return !1
-     }
- 
-     function eC(XX, RX) {
-       var CX = (CX, fX, aX) => null !== RX.lK && fX <= RX.lK || XX.testSolid(CX, fX, aX);
-       return CX.solidOwner = XX, CX
-     }
- 
-     function bC(XX, RX) {
-       var CX = RX.testSolid && RX.testSolid.solidOwner;
-       return (!RX.testSolid || void 0 !== CX && CX !== XX) && (RX.testSolid = eC(XX, RX)), RX.testSolid
-     }
- ... (38371 more removed lines; see GitHub link above)
+       var DC, lC;
+       return null !== (DC = null === (lC = (0, oC.h)(CC)) || void 0 === lC ? void 0 : lC.defaultListedVariation) && void 0 !== DC ? DC : CC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [10, 13, 14, 16, 17, 19, 21, 23, 24, 27, 30, 110, 155];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L5-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L5-L1016) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L4)

```diff
-   5599: (XX, RX, CX) => {
+   41386: (CC, DC, lC) => {
+     var oC = {
+       "./bedwars/bedwarsClient": 41394,
+       "./bridgeBattle/bridgeBattleClient": 41402,
+       "./buildAFactory2/buildAFactory2Client": 40554,
+       "./classic/classicClient": 41408,
+       "./classic/smp2/smp2Client": 41415,
+       "./clutch/clutchClient": 41437,
+       "./containmentBreach/containmentBreachClient": 41443,
+       "./cooking/cookingClient": 41592,
+       "./defusal/defusalClient": 41600,
+       "./frontline/frontlineClient": 41602,
+       "./goalRush/goalRushClient": 41639,
+       "./greenville/greenvilleClient": 41646,
+       "./hideseek/hideseekClient": 41689,
+       "./luckyBedwars/luckyBedwarsClient": 41696,
+ ... (996 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6-L9` → after: `L1018-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1018-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L1018-L30266) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L6-L9)

```diff
-       Howl: () => aX.Howl,
-       Howler: () => aX.Howler,
-       musicOutput: () => eX,
-       readyAudioContext: () => bX
+       BloxdWasmFetchError: () => RA.e,
+       BloxdWasmHttpError: () => RA.f,
+       BloxdWasmIntegrityError: () => RA.j,
+       BloxdWasmTimeoutError: () => RA.m,
+       MAX_RETRY_AFTER_MS: () => RA.t,
+       PROMISE_HOOK_CODES: () => EA.c,
+       RETRY_DELAYS_MS: () => RA.u,
+       STALL_TIMEOUT_MS: () => RA.y,
+       WASM_HOOKS_ENFORCED: () => uA.c,
+       WasmBufferView: () => wA.b,
+       bloxdTextureWasmUrl: () => nA.c,
+       bloxdWasmCore: () => XA.e,
+       compileBloxdTextureWasm: () => nA.g,
+       compileBloxdWasmAhead: () => iA.c,
+       compileBloxdWasmBrowser: () => iA.f,
+       describeBloxdWasmFailure: () => rA.j,
+ ... (29233 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11-L14` → after: `L30268-L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30268-L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30268-L30270) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L11-L14)

```diff
-     var fX, aX = CX(5602),
-       nX = CX(4674),
-       AX = CX(5350);
-     const oX = aX.Howler;
+     var oC = lC(368),
+       aC = lC(157),
+       PC = lC(46);
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18-L27` → after: `L30285-L30491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30285-L30491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30285-L30491) · [Before (L18-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L18-L27)

```diff
-       if (oX.ctx || !oX.usingWebAudio || "undefined" === typeof AudioContext || !(0, AX.i)()) return;
-       const CX = navigator.audioSession;
-       let fX;
-       "auto" === (null === CX || void 0 === CX ? void 0 : CX.type) && (CX.type = "ambient");
-       try {
-         fX = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+       const PC = (0, aC.n)(null !== (DC = null === (lC = aC.x.toggleFreeCam) || void 0 === lC ? void 0 : lC[0]) && void 0 !== DC ? DC : null);
+       oC.h.zb("showBottomMessage", {
+         message: `Free Camera ${CC?"Enabled":"Disabled"}${PC?` - Press ${PC} to toggle`:""}`,
+         timeoutLength: 2e3,
+         type: "Warning"
+       })
+     }
+   },
+   7645: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC
+     });
+     const oC = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
+       granularity: "grapheme"
+     }) : null;
+ 
+ ... (191 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L32-L40` → after: `L30494-L30748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30494-L30748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30494-L30748) · [Before (L32-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L32-L40)

```diff
-     oX._mobileUnloaded = !0;
-     const LX = oX.volume.bind(aX.Howler);
-     oX.volume = function() {
-       return iX(), LX(...arguments)
-     };
-     const cX = oX.mute.bind(aX.Howler);
-     oX.mute = XX => (iX(), cX(XX));
-     const dX = aX.Howl.prototype,
-       hX = dX.init;
+     var LC = lC(39266),
+       vC = lC(40844),
+       bC = lC(40851),
+       cC = lC(40854);
+     class hC {
+       constructor() {
+         this.particleEmitterType = new bC.b, this.texture = null, this.blendMode = cC.h, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
+       }
+       get direction1() {
+         var CC;
+         return null !== (CC = kC(this).direction1) && void 0 !== CC ? CC : aC.tQ.Zero()
+       }
+       set direction1(CC) {
+         const DC = kC(this);
+         DC.direction1 && (DC.direction1 = CC)
+       }
+ ... (239 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L43-L45` → after: `L30751-L30762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30751-L30762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30751-L30762) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L43-L45)

```diff
-       for (; oX._html5AudioPool.length < oX.html5PoolSize;) {
-         const XX = new Audio;
-         XX._unlocked = !0, oX._releaseHtml5Audio(XX)
+       return QC
+     }
+ 
+     function iC(CC, DC) {
+       void 0 === DC ? kC.delete(CC) : kC.set(CC, DC), QC++
+     }
+     class XC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aC;
+         this.slots = CC, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.oDC = new Set, this.coords = void 0, this.eK = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
+         const DC = Math.min(CC, 64);
+         this.visible = new Uint8Array(DC).fill(1), this.recorded = new Uint8Array(DC).fill(1), this.keys = new Float64Array(DC).fill(-1), this.coords = new Int32Array(3 * DC), this.eK = new Uint8Array(DC)
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L47-L52` → after: `L30764-L30815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30764-L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30764-L30815) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L47-L52)

```diff
-       for (const RX of oX._howls)
-         if (!RX._webAudio)
-           for (const CX of RX._getSoundIds()) {
-             var XX;
-             const fX = null === (XX = RX._soundById(CX)) || void 0 === XX ? void 0 : XX._node;
-             fX && !fX._unlocked && (fX._unlocked = !0, fX.load())
+       rU(CC) {
+         const DC = CC._objectCullSlot;
+         if (void 0 !== DC) return DC;
+         let lC = this.free.pop();
+         return void 0 === lC && (lC = this.top < this.slots ? this.top++ : 0, this.top > this.eK.length && this.grow()), 0 !== lC && (this.eK[lC] = 1, this.recorded[lC] = 0, this.coords[3 * lC] = CC.i, this.coords[3 * lC + 1] = CC.j, this.coords[3 * lC + 2] = CC.k, this.keys[lC]  … [truncated]
+           const oC = CC + 32768 & 65535,
+             aC = lC + 32768 & 65535;
+           let PC = 0;
+           for (let AC = 15; AC >= 0; AC--) PC = 4 * PC + 2 * (aC >> AC & 1) + (oC >> AC & 1);
+           return 4096 * PC + (DC + 2048 & 4095)
+         }(CC.i, CC.j, CC.k), this.used++), CC._objectCullSlot = lC, lC
+       }
+       release(CC) {
+         const DC = CC._objectCullSlot;
+         CC._objectCullSlot = void 0, DC && (this.eK[DC] = 0, this.visible[DC] = 1, this.used--, this.pending.push(DC))
+       }
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L54-L72` → after: `L30817-L30831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30817-L30831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30817-L30831) · [Before (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L54-L72)

```diff
-     }
-     dX.init = function(XX) {
-       return iX(), hX.call(this, XX)
-     }, (0, AX.i)() && (oX._unlockAudio = () => {
-       const XX = oX.ctx;
-       if (oX._audioUnlocked || !XX) return;
-       oX.autoUnlock = !1;
-       const RX = XX.createBuffer(1, 1, 22050);
-       oX._scratchBuffer = RX;
-       const CX = new AbortController;
-       let fX = "afterPaint";
-       const aX = () => {
-           var fX;
-           if (oX._audioUnlocked) return;
-           null === (fX = oX._autoResume) || void 0 === fX || fX.call(oX);
-           const aX = XX.createBufferSource();
- ... (3 more removed lines; see GitHub link above)
+           LC[AC] = kC, hC += kC & KC[AC], 1 === kC && 0 === vC[AC] && (cC = !0)
+         }
+         if (++this.updates >= 30 && (this.updates = 0, cC ||= 3 * hC < 2 * this.visibleCount && 2 * this.recordedCount > 3 * (hC + 4)), cC) {
+           this.recordedOn = AC, this.updates = 0, this.visibleCount = hC;
+           let oC = 0;
+           const bC = 8;
+           for (let AC = 1; AC < this.top; AC++) {
+             let cC = LC[AC];
+             if (0 === cC) {
+               const oC = PC[3 * AC],
+                 KC = PC[3 * AC + 1],
+                 LC = PC[3 * AC + 2];
+               cC = xC(CC, oC * lC - DC[0] - bC, KC * lC - DC[1] - bC, LC * lC - DC[2] - bC, lC + 2 * bC, .25, lC) && (null === aC || aC.isDrawn(oC, KC, LC)) ? 1 : 0
+             }
+             vC[AC] = cC, oC += cC & KC[AC]
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L75-L76` → after: `L30912-L31001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR30912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L30912-L31001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L30912-L31001) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L75-L76)

```diff
-         iX = () => {
-           PX(), aX()
+         oC = {
+           x: -1 / 0,
+           y: -1 / 0,
+           z: -1 / 0
+         };
+       for (let aC = 0; aC + 2 < DC.length; aC += 3) {
+         const CC = DC[aC],
+           PC = DC[aC + 1],
+           AC = DC[aC + 2];
+         lC.x = Math.min(lC.x, CC), lC.y = Math.min(lC.y, PC), lC.z = Math.min(lC.z, AC), oC.x = Math.max(oC.x, CC), oC.y = Math.max(oC.y, PC), oC.z = Math.max(oC.z, AC)
+       }
+       return {
+         min: lC,
+         max: oC
+       }
+     }
+ ... (74 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L78-L84` → after: `L31003-L31042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31003-L31042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31003-L31042) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L78-L84)

```diff
-         LX = RX => {
-           if (PX(), "inTap" === fX) {
-             if ("running" === XX.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aX()
-           } else "afterPaint" === fX && (fX = "queued", (0, nX.b)(RX.timeStamp, (() => {
-             fX = "inTap", aX()
-           })))
+         sceneDepth: PC.sceneDepth,
+         sunShadow: PC.sunShadow,
+         airShadow: PC.airShadow,
+         movesVertices: PC.movesVertices,
+         discards: PC.discards,
+         reads: PC.reads
+       }
+     }
+   },
+   40896: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => LC,
+       g: () => AC,
+       j: () => PC,
+       k: () => KC,
+       m: () => vC,
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L86-L93` → after: `L31044-L31128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31044-L31128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31044-L31128) · [Before (L86-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L86-L93)

```diff
-       for (const nX of ["touchstart", "touchend"]) document.addEventListener(nX, iX, {
-         capture: !0,
-         signal: CX.signal
-       });
-       for (const nX of AX.d) document.addEventListener(nX, LX, {
-         capture: !0,
-         signal: CX.signal
-       })
+       if (!CC) return [aC];
+       const PC = [];
+       for (let oC = 0; oC < 3; oC++) {
+         const AC = DC[oC] - CC[oC];
+         if (Math.abs(AC) >= lC[oC]) return [aC];
+         if (0 === AC) continue;
+         const KC = [0, 0, 0],
+           LC = [lC[0], lC[1], lC[2]];
+         KC[oC] = AC > 0 ? lC[oC] - AC : 0, LC[oC] = Math.abs(AC), PC.push({
+           lo: KC,
+           size: LC
+         })
+       }
+       return PC
+     }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L95-L96` → after: `L31130-L31145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31130-L31145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31130-L31145) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L95-L96)

```diff
-     let GX = 0;
-     const NX = null === (fX = oX._autoSuspend) || void 0 === fX ? void 0 : fX.bind(aX.Howler);
+     var oC = lC(10709),
+       aC = lC(10729),
+       PC = lC(10749);
+     const AC = [0, 0, 0, 1, 1, 1],
+       KC = (0, aC.e)([
+         [2, 0, 2, 6, 6, 6]
+       ]),
+       LC = (0, aC.e)([
+         [3, 0, 3, 5, 5, 5]
+       ]),
+       vC = (0, aC.e)([
+         [3, 3, 3, 5, 8, 5]
+       ]),
+       bC = [0, 1, 2, 3].map((CC => (0, aC.e)((0, aC.o)([
+         [3, 2, 0, 5, 7, 3]
+       ], CC))));
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L98-L99` → after: `L31147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31147) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L98-L99)

```diff
-     function eX() {
-       bX();
+     function cC(CC) {
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L101-L109` → after: `L31149-L31197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31149-L31197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31149-L31197) · [Before (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L101-L109)

```diff
-         ctx: XX,
-         masterGain: RX
-       } = oX;
-       return XX && RX ? {
-         ctx: XX,
-         destination: RX,
-         holdAwake: XX => {
-           var RX, CX;
-           (GX += XX ? 1 : -1, XX) ? null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX): null === (CX = oX._autoSuspend) || void 0 === CX || CX.call(oX)
+         jy: DC,
+         model: lC,
+         blockModel: aC,
+         meta: cC
+       } = oC.j[CC];
+       return void 0 !== DC ? DC : "CentreCross" === lC ? KC : null !== aC && void 0 !== aC && aC.startsWith("torch") ? cC.halfblockPlacement === PC.b.side ? bC[cC.rot - 1] : cC.halfblockPlacement === PC.b.top ? vC : LC : AC
+     }
+   },
+   41432: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => PC,
+       h: () => oC,
+       l: () => KC,
+       p: () => AC
+     });
+     const oC = ["starter_path", "portal_first"],
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L111-L113` → after: `L31199-L31212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31199-L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31199-L31212) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L111-L113)

```diff
-         wake: () => {
-           var RX;
-           "running" !== XX.state && (null === (RX = oX._autoResume) || void 0 === RX || RX.call(oX), XX.resume().catch((() => {})))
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

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L115` → after: `L31214-L31217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31214-L31217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31214-L31217) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L115)

```diff
-       } : null
+       };
+ 
+     function AC(CC) {
+       return "logs" === CC.goal ? CC.amount : 1
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L118` → after: `L31248-L40687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31248-L40687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L31248-L40687) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L118)

```diff
-     function bX() {
+     function aC(CC) {
+       return oC && PC(CC), CC
+     }
+ 
+     function PC(CC) {
+       if ("object" === typeof CC && null !== CC && !Object.isFrozen(CC)) {
+         Object.freeze(CC);
+         for (const DC of Object.keys(CC)) PC(CC[DC])
+       }
+     }
+   },
+   41354: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC,
+       f: () => AC
+     });
+ ... (9424 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L120` → after: `L40689-L40860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR40689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L40689-L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/110.js#L40689-L40860) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/110.js#L120)

```diff
-       (oX.volume(), oX.ctx && oX.autoUnlock) && (null === (XX = oX._unlockAudio) || void 0 === XX || XX.call(oX))
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : CC
+     }
+   },
+   41366: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC,
+       d: () => KC
+     });
+     var oC = lC(382),
+       aC = lC(5510);
+     const PC = new Set(aC.n),
+       AC = new Map;
+ 
+     function KC(CC, DC) {
+       let lC = AC.get(DC);
+       void 0 === lC && (lC = new Map, AC.set(DC, lC));
+ ... (156 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [110, 111];
+ export const ids = [111];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L4-L77)

```diff
-   37849: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       countDecodesAs: () => dX,
-       decodedAudio: () => hX
-     });
-     var fX = CX(4084),
-       aX = CX(5599);
-     const nX = aX.Howler,
-       AX = new Map;
-     let oX = 0;
-     const iX = {
-         song: 0,
-         sound: 0
-       },
-       LX = new WeakMap,
-       cX = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   5990: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L84-L86` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L11-L13) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L84-L86)

```diff
-     var fX, aX = CX(5602),
-       nX = CX(4674),
-       AX = CX(5350);
+     var oC, aC = lC(5998),
+       PC = lC(4928),
+       AC = lC(5717);
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L91` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L18) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L91)

```diff
-       if (oX.ctx || !oX.usingWebAudio || "undefined" === typeof AudioContext || !(0, AX.i)()) return;
+       if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L103` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L30) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L103)

```diff
-       aX.gain.setValueAtTime(oX._muted ? 0 : null !== (XX = oX._volume) && void 0 !== XX ? XX : 1, fX.currentTime), aX.connect(fX.destination), oX.ctx = fX, oX.masterGain = aX, null === (RX = oX._setup) || void 0 === RX || RX.call(oX)
+       aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L130` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L57) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L130)

```diff
-     }, (0, AX.i)() && (oX._unlockAudio = () => {
+     }, (0, AC.f)() && (KC._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L155` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L82) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L155)

```diff
-           } else "afterPaint" === fX && (fX = "queued", (0, nX.b)(RX.timeStamp, (() => {
+           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L163` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/111.js#L90) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/111.js#L163)

```diff
-       for (const nX of AX.d) document.addEventListener(nX, LX, {
+       for (const PC of AC.b) document.addEventListener(PC, vC, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [110, 111, 112];
+ export const ids = [111, 112];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L4)

```diff
-   37849: (XX, RX, CX) => {
+   38491: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L9-L10)

```diff
-     var fX = CX(4084),
-       aX = CX(5599);
+     var oC = lC(4255),
+       aC = lC(5990);
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L47)

```diff
-               oX += CX - (null !== (fX = AX.get(RX)) && void 0 !== fX ? fX : 0), AX.set(RX, CX);
+               KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L60)

```diff
-     }(0, fX.g)(hX);
+     }(0, oC.d)(hC);
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L77) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L77-L90)

```diff
-   37879: (XX, RX, CX) => {
-     async function fX(XX) {
-       const RX = await fetch(XX, {
-         priority: "low"
-       });
-       if (!RX.ok) throw new Error(`Fetching ${XX} failed: HTTP ${RX.status}`);
-       const CX = RX.body.getReader();
-       for (; !(await CX.read()).done;);
-     }
-     CX.d(RX, {
-       b: () => fX
-     })
-   },
-   5599: (XX, RX, CX) => {
+   5990: (CC, DC, lC) => {
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L97-L99` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L84-L86) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L97-L99)

```diff
-     var fX, aX = CX(5602),
-       nX = CX(4674),
-       AX = CX(5350);
+     var oC, aC = lC(5998),
+       PC = lC(4928),
+       AC = lC(5717);
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L104` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L91) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L104)

```diff
-       if (oX.ctx || !oX.usingWebAudio || "undefined" === typeof AudioContext || !(0, AX.i)()) return;
+       if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L116` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L103) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L116)

```diff
-       aX.gain.setValueAtTime(oX._muted ? 0 : null !== (XX = oX._volume) && void 0 !== XX ? XX : 1, fX.currentTime), aX.connect(fX.destination), oX.ctx = fX, oX.masterGain = aX, null === (RX = oX._setup) || void 0 === RX || RX.call(oX)
+       aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L143` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L130) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L143)

```diff
-     }, (0, AX.i)() && (oX._unlockAudio = () => {
+     }, (0, AC.f)() && (KC._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L168` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L155) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L168)

```diff
-           } else "afterPaint" === fX && (fX = "queued", (0, nX.b)(RX.timeStamp, (() => {
+           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L176` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/112.js#L163) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/112.js#L176)

```diff
-       for (const nX of AX.d) document.addEventListener(nX, LX, {
+       for (const PC of AC.b) document.addEventListener(PC, vC, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L3)

```diff
- export const ids = [113];
+ export const ids = [111, 112, 113];
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L5-L68)

```diff
-   5602: (XX, RX, CX) => {
-     var fX;
-     ! function() {
-       var aX = function() {
-         this.init()
-       };
-       aX.prototype = {
-         init: function() {
-           var XX = this || nX;
-           return XX._counter = 1e3, XX._html5AudioPool = [], XX.html5PoolSize = 10, XX._codecs = {}, XX._howls = [], XX._muted = !1, XX._volume = 1, XX._canPlayEvent = "canplaythrough", XX._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, X … [truncated]
-         },
-         volume: function(XX) {
-           var RX = this || nX;
-           if (XX = parseFloat(XX), RX.ctx || PX(), "undefined" !== typeof XX && XX >= 0 && XX <= 1) {
-             if (RX._volume = XX, RX._muted) return RX;
-             RX.usingWebAudio && RX.masterGain.gain.setValueAtTime(XX, nX.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   38491: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       countDecodesAs: () => cC,
+       decodedAudio: () => hC
+     });
+     var oC = lC(4255),
+       aC = lC(5990);
+     const PC = aC.Howler,
+       AC = new Map;
+     let KC = 0;
+     const LC = {
+         song: 0,
+         sound: 0
+       },
+       vC = new WeakMap,
+       bC = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L70-L327` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L42-L50) · [Before (L70-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L70-L327)

```diff
-             RX = "undefined" !== typeof Audio ? new Audio : null
-           } catch (cX) {
-             return XX
-           }
-           if (!RX || "function" !== typeof RX.canPlayType) return XX;
-           var CX = RX.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             fX = XX._navigator ? XX._navigator.userAgent : "",
-             aX = fX.match(/OPR\/([0-6].)/g),
-             AX = aX && parseInt(aX[0].split("/")[1], 10) < 33,
-             oX = -1 !== fX.indexOf("Safari") && -1 === fX.indexOf("Chrome"),
-             iX = fX.match(/Version\/(.*?) /),
-             LX = oX && iX && parseInt(iX[1], 10) < 15;
-           return XX._codecs = {
-             mp3: !(AX || !CX && !RX.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!CX,
-             opus: !!RX.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (242 more removed lines; see GitHub link above)
+             null === oC || void 0 === oC || oC(CC)
+           } finally {
+             const lC = DC.find((CC => "loaded" === CC._state));
+             void 0 !== lC && "string" === typeof lC._src && function(CC, DC, lC) {
+               var oC;
+               KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
+               const aC = vC.get(CC);
+               void 0 !== aC && LC[aC]++
+             }(lC, lC._src, CC.length * CC.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L330-L688` → after: `L53-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L53-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L53-L138) · [Before (L330-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L330-L688)

```diff
-         },
-         stop: function(XX, RX) {
-           var CX = this;
-           if ("loaded" !== CX._state || CX._playLock) return CX._queue.push({
-             event: "stop",
-             action: function() {
-               CX.stop(XX)
-             }
-           }), CX;
-           for (var fX = CX._getSoundIds(XX), aX = 0; aX < fX.length; aX++) {
-             CX._clearTimer(fX[aX]);
-             var nX = CX._soundById(fX[aX]);
-             nX && (nX._seek = nX._start || 0, nX._rateSeek = 0, nX.Dd = !0, nX._ended = !0, CX._stopFade(fX[aX]), nX._node && (CX._webAudio ? nX._node.bufferSource && ("undefined" === typeof nX._node.bufferSource.stop ? nX._node.bufferSource.noteOff(0) : nX._node.bufferSource.sto … [truncated]
-           }
-           return CX
-         },
- ... (343 more removed lines; see GitHub link above)
+         };
+         if (!DC) return lC(CC, bC, aC);
+         const cC = lC(CC).then(bC);
+         return cC.catch((CC => {
+           null === aC || void 0 === aC || aC(CC)
+         })), cC
+       }
+     }(0, oC.d)(hC);
+     const QC = aC.Howl.prototype,
+       rC = QC.init;
+     QC.init = function(CC) {
+       return aC.Howler.volume(), PC.ctx && kC(PC.ctx), rC.call(this, CC)
+     };
+     const yC = QC.unload;
+     QC.unload = function() {
+       const CC = this._src,
+ ... (70 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L690-L695` → after: `L140-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L140-L158) · [Before (L690-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L690-L695)

```diff
-         },
-         cX = function(XX) {
-           try {
-             XX.send()
-           } catch (RX) {
-             XX.onerror()
+     }
+     cC.init = function(CC) {
+       return LC(), hC.call(this, CC)
+     }, (0, AC.f)() && (KC._unlockAudio = () => {
+       const CC = KC.ctx;
+       if (KC._audioUnlocked || !CC) return;
+       KC.autoUnlock = !1;
+       const DC = CC.createBuffer(1, 1, 22050);
+       KC._scratchBuffer = DC;
+       const lC = new AbortController;
+       let oC = "afterPaint";
+       const aC = () => {
+           var oC;
+           if (KC._audioUnlocked) return;
+           null === (oC = KC._autoResume) || void 0 === oC || oC.call(KC);
+           const aC = CC.createBufferSource();
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L698-L705` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L161-L162) · [Before (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L698-L705)

```diff
-         dX = function(XX, RX) {
-           var CX = function() {
-               RX._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             fX = function(XX) {
-               XX && RX._sounds.length > 0 ? (iX[RX._src] = XX, hX(RX, XX)) : CX()
-             };
-           "undefined" !== typeof Promise && 1 === nX.ctx.decodeAudioData.length ? nX.ctx.decodeAudioData(XX).then(fX).catch(CX) : nX.ctx.decodeAudioData(XX, fX, CX)
+         LC = () => {
+           kC(), aC()
```

#### 7. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L707-L728` → after: `L164-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L164-L170) · [Before (L707-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L707-L728)

```diff
-         hX = function(XX, RX) {
-           RX && !XX._duration && (XX._duration = RX.duration), 0 === Object.keys(XX._sprite).length && (XX._sprite = {
-             __default: [0, 1e3 * XX._duration]
-           }), "loaded" !== XX._state && (XX._state = "loaded", XX._emit("load"), XX._loadQueue())
-         },
-         PX = function() {
-           if (nX.usingWebAudio) {
-             try {
-               "undefined" !== typeof AudioContext ? nX.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? nX.ctx = new webkitAudioContext : nX.usingWebAudio = !1
-             } catch (aX) {
-               nX.usingWebAudio = !1
-             }
-             nX.ctx || (nX.usingWebAudio = !1);
-             var XX = /iP(hone|od|ad)/.test(nX._navigator && nX._navigator.platform),
-               RX = nX._navigator && nX._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
-               CX = RX ? parseInt(RX[1], 10) : null;
- ... (6 more removed lines; see GitHub link above)
+         vC = DC => {
+           if (kC(), "inTap" === oC) {
+             if ("running" === CC.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
+           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
+             oC = "inTap", aC()
+           })))
```

#### 8. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L730-L733` → after: `L172-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L172-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L172-L199) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L730-L733)

```diff
-       void 0 === (fX = function() {
-         return {
-           Howler: nX,
-           Howl: AX
+       for (const PC of ["touchstart", "touchend"]) document.addEventListener(PC, LC, {
+         capture: !0,
+         signal: lC.signal
+       });
+       for (const PC of AC.b) document.addEventListener(PC, vC, {
+         capture: !0,
+         signal: lC.signal
+       })
+     });
+     let QC = 0;
+     const rC = null === (oC = KC._autoSuspend) || void 0 === oC ? void 0 : oC.bind(aC.Howler);
+ 
+     function yC() {
+       iC();
+       const {
+         ctx: CC,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L735-L737` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L201-L204) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L735-L737)

```diff
-       }.apply(RX, [])) || (XX.exports = fX), RX.Howler = nX, RX.Howl = AX, "undefined" !== typeof CX.g ? (CX.g.HowlerGlobal = aX, CX.g.Howler = nX, CX.g.Howl = AX, CX.g.Sound = oX) : "undefined" !== typeof window && (window.HowlerGlobal = aX, window.Howler = nX, window.Howl = AX, … [truncated]
-     }(),
-     function() {
+       } : null
+     }
+ 
+     function iC() {
```

#### 10. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L739-L788` → after: `L206-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L206-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L206-L309) · [Before (L739-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L739-L788)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(XX) {
-         var RX = this;
-         if (!RX.ctx || !RX.ctx.listener) return RX;
-         for (var CX = RX._howls.length - 1; CX >= 0; CX--) RX._howls[CX].stereo(XX);
-         return RX
-       }, HowlerGlobal.prototype.pos = function(XX, RX, CX) {
-         var fX = this;
-         return fX.ctx && fX.ctx.listener ? (RX = "number" !== typeof RX ? fX._pos[1] : RX, CX = "number" !== typeof CX ? fX._pos[2] : CX, "number" !== typeof XX ? fX._pos : (fX._pos = [XX, RX, CX], "undefined" !== typeof fX.ctx.listener.positionX ? (fX.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(XX, RX, CX, fX, aX, nX) {
-         var AX = this;
-         if (!AX.ctx || !AX.ctx.listener) return AX;
-         var oX = AX._orientation;
-         return RX = "number" !== typeof RX ? oX[1] : RX, CX = "number" !== typeof CX ? oX[2] : CX, fX = "number" !== typeof fX ? oX[3] : fX, aX = "number" !== typeof aX ? oX[4] : aX, nX = "number" !== typeof nX ? oX[5] : nX, "number" !== typeof XX ? oX : (AX._orientation = [XX, R … [truncated]
-       }, Howl.prototype.init = (XX = Howl.prototype.init, function(RX) {
-         var CX = this;
-         return CX._orientation = RX.orientation || [1, 0, 0], CX._stereo = RX.stereo || null, CX._pos = RX.pos || null, CX._pannerAttr = {
- ... (34 more removed lines; see GitHub link above)
+       (KC.volume(), KC.ctx && KC.autoUnlock) && (null === (CC = KC._unlockAudio) || void 0 === CC || CC.call(KC))
+     }
+     rC && (KC._autoSuspend = () => QC > 0 ? aC.Howler : rC())
+   },
+   38512: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       let {
+         afterJoin: lC,
+         joining: oC,
+         idle: aC,
+         fetchFile: PC,
+         NC: AC = () => !1
+       } = DC;
+       const KC = DC => {
+         DC >= CC.length || AC() || lC((() => {
+           aC((() => {
+ ... (88 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L791-L803` → after: `L313-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L313-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L313-L347) · [Before (L791-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L791-L803)

```diff
-         return fX
-       }, Howl.prototype.pos = function(XX, CX, fX, aX) {
-         var nX = this;
-         if (!nX._webAudio) return nX;
-         if ("loaded" !== nX._state) return nX._queue.push({
-           event: "pos",
-           action: function() {
-             nX.pos(XX, CX, fX, aX)
-           }
-         }), nX;
-         if (CX = "number" !== typeof CX ? 0 : CX, fX = "number" !== typeof fX ? -.5 : fX, "undefined" === typeof aX) {
-           if ("number" !== typeof XX) return nX._pos;
-           nX._pos = [XX, CX, fX]
+       }({
+         ...bC,
+         fetchFile: AC.d,
+         canPlay: CC => !!KC.Howler.codecs(CC)
+       })
+   },
+   38500: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC,
+       i: () => aC,
+       m: () => oC
+     });
+ 
+     function oC(CC) {
+       return CC.replace(/[_\-\s]*\d+$/, "") || CC
+     }
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L805-L810` → after: `L349-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L349-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L349-L357) · [Before (L805-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L805-L810)

```diff
-         for (var AX = nX._getSoundIds(aX), oX = 0; oX < AX.length; oX++) {
-           var iX = nX._soundById(AX[oX]);
-           if (iX) {
-             if ("number" !== typeof XX) return iX._pos;
-             iX._pos = [XX, CX, fX], iX._node && (iX._panner && !iX._panner.pan || RX(iX, "spatial"), "undefined" !== typeof iX._panner.positionX ? (iX._panner.positionX.setValueAtTime(XX, Howler.ctx.currentTime), iX._panner.positionY.setValueAtTime(CX, Howler.ctx.currentTime), iX … [truncated]
-           }
+         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, CC)) && (this.voices.push(CC), !0)
+       }
+       dropLeastWorth(CC, DC) {
+         let lC = null,
+           oC = 1 / 0;
+         for (const aC of CC) {
+           if (!aC.canStop()) continue;
+           const CC = PC(aC, DC.startMs);
+           CC < oC && (lC = aC, oC = CC)
```

#### 13. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L813-L832` → after: `L442-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L442-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L442-L454) · [Before (L813-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L813-L832)

```diff
-       }, Howl.prototype.orientation = function(XX, CX, fX, aX) {
-         var nX = this;
-         if (!nX._webAudio) return nX;
-         if ("loaded" !== nX._state) return nX._queue.push({
-           event: "orientation",
-           action: function() {
-             nX.orientation(XX, CX, fX, aX)
-           }
-         }), nX;
-         if (CX = "number" !== typeof CX ? nX._orientation[1] : CX, fX = "number" !== typeof fX ? nX._orientation[2] : fX, "undefined" === typeof aX) {
-           if ("number" !== typeof XX) return nX._orientation;
-           nX._orientation = [XX, CX, fX]
-         }
-         for (var AX = nX._getSoundIds(aX), oX = 0; oX < AX.length; oX++) {
-           var iX = nX._soundById(AX[oX]);
-           if (iX) {
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     class aC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = CC
+       }
+       setBooleanType(CC, DC) {
+         const lC = this._getTotalBooleanVal();
+         this.booleans[CC] = !!DC;
+         const oC = this.getTotalBooleanVal();
+         var aC;
+         oC !== lC && (null === (aC = this._onUpdate) || void 0 === aC || aC.call(this, oC, this.booleans));
```

#### 14. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L893` → after: `L457-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L457-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/113.js#L457-L514) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/113.js#L893)

```diff
-     }()
+       removeBoolean(CC) {
+         const DC = this._getTotalBooleanVal();
+         delete this.booleans[CC];
+         const lC = this._getTotalBooleanVal();
+         var oC;
+         null !== lC && lC !== DC && (null === (oC = this._onUpdate) || void 0 === oC || oC.call(this, lC, this.booleans));
+         return null !== lC && void 0 !== lC && lC
+       }
+       getBooleanType(CC) {
+         return this.booleans[CC]
+       }
+       getTotalBooleanVal() {
+         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       }
+       forceUpdate() {
+         var CC;
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L143` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L5-L9) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L4-L143)

```diff
-   5607: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => DX
-     });
-     var fX = CX(58),
-       aX = CX(1676),
-       nX = CX(395),
-       AX = CX(1323),
-       oX = CX(1781),
-       iX = CX(1348),
-       LX = CX(1699),
-       cX = CX(1649),
-       dX = CX(3761);
-     const hX = {
-       retries: 2,
-       minTimeout: 2e3
- ... (124 more removed lines; see GitHub link above)
+   5998: (CC, DC, lC) => {
+     var oC;
+     ! function() {
+       var aC = function() {
+         this.init()
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L145-L166` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L11-L60) · [Before (L145-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L145-L166)

```diff
-       (0, vX.b)(fR), (0, fX.useEffect)((() => {
-         var XX;
-         if (HX) return;
-         if (!lX) return void XR({
-           status: "notFound",
-           playerKey: DX
-         });
-         const RX = "urlId" in lX && (null === (XX = OX.current) || void 0 === XX ? void 0 : XX.urlId) === lX.urlId && gX.current === wX;
-         if (RX && EX.current) return;
-         const CX = RX ? null : WX.b.peek(wX, lX);
-         let fX = !1;
-         const aX = XX => "loaded" === XX.status && (XX.playerKey === DX || "urlId" in lX && XX.profile.urlId === lX.urlId);
-         return CX ? (gX.current = wX, EX.current = !1, XR({
-           status: "loaded",
-           profile: CX,
-           playerKey: DX
- ... (6 more removed lines; see GitHub link above)
+       aC.prototype = {
+         init: function() {
+           var CC = this || PC;
+           return CC._counter = 1e3, CC._html5AudioPool = [], CC.html5PoolSize = 10, CC._codecs = {}, CC._howls = [], CC._muted = !1, CC._volume = 1, CC._canPlayEvent = "canplaythrough", CC._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, C … [truncated]
+         },
+         volume: function(CC) {
+           var DC = this || PC;
+           if (CC = parseFloat(CC), DC.ctx || kC(), "undefined" !== typeof CC && CC >= 0 && CC <= 1) {
+             if (DC._volume = CC, DC._muted) return DC;
+             DC.usingWebAudio && DC.masterGain.gain.setValueAtTime(CC, PC.ctx.currentTime);
+             for (var lC = 0; lC < DC._howls.length; lC++)
+               if (!DC._howls[lC]._webAudio)
+                 for (var oC = DC._howls[lC]._getSoundIds(), aC = 0; aC < oC.length; aC++) {
+                   var AC = DC._howls[lC]._soundById(oC[aC]);
+                   AC && AC._node && (AC._node.volume = AC._volume * CC)
+                 }
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L168-L171` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L62-L70) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L168-L171)

```diff
-             return {
-               status: "loaded",
-               profile: await cX.b.getPlayerProfile(XX, RX, hX)
-             }
+             (new Audio).muted && (CC.noAudio = !0)
+           } catch (DC) {}
+           return CC.noAudio || CC._setupCodecs(), CC
+         },
+         _setupCodecs: function() {
+           var CC = this || PC,
+             DC = null;
+           try {
+             DC = "undefined" !== typeof Audio ? new Audio : null
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L173-L177` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L72) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L173-L177)

```diff
-             return (0, dX.e)(CX) ? {
-               status: "notFound"
-             } : (console.error("Failed to load user profile", CX), {
-               status: "failed"
-             })
+             return CC
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L179-L202` → after: `L74-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L74-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L74-L125) · [Before (L179-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L179-L202)

```diff
-         }(wX, lX).then((XX => {
-           fX || ("loaded" === XX.status && (gX.current = wX, EX.current = !0), XR((RX => "failed" === XX.status && aX(RX) ? RX : {
-             ...XX,
-             playerKey: DX
-           })))
-         })), () => {
-           fX = !0
-         }
-       }), [HX, DX, wX, RR]);
-       const aR = "loading" === rX.status || rX.playerKey === DX || "loaded" === rX.status && !!lX && "urlId" in lX && rX.profile.urlId === lX.urlId ? rX : {
-           status: "loading"
-         },
-         nR = "loaded" === aR.status ? aR.profile : null,
-         AR = "loading" === aR.status ? null : function(XX) {
-           if ("loaded" === XX.status) {
-             const {
- ... (8 more removed lines; see GitHub link above)
+           if (!DC || "function" !== typeof DC.canPlayType) return CC;
+           var lC = DC.canPlayType("audio/mpeg;").replace(/^no$/, ""),
+             oC = CC._navigator ? CC._navigator.userAgent : "",
+             aC = oC.match(/OPR\/([0-6].)/g),
+             AC = aC && parseInt(aC[0].split("/")[1], 10) < 33,
+             KC = -1 !== oC.indexOf("Safari") && -1 === oC.indexOf("Chrome"),
+             LC = oC.match(/Version\/(.*?) /),
+             vC = KC && LC && parseInt(LC[1], 10) < 15;
+           return CC._codecs = {
+             mp3: !(AC || !lC && !DC.canPlayType("audio/mp3;").replace(/^no$/, "")),
+             mpeg: !!lC,
+             opus: !!DC.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
+             ogg: !!DC.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
+             oga: !!DC.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
+             wav: !!(DC.canPlayType('audio/wav; codecs="1"') || DC.canPlayType("audio/wav")).replace(/^no$/, ""),
+             aac: !!DC.canPlayType("audio/aac;").replace(/^no$/, ""),
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L204-L239` → after: `L127-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L127-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L127-L163) · [Before (L204-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L204-L239)

```diff
-           return "notFound" === XX.status ? (0, LX.hb)() : null
-         }(aR),
-         oR = null !== nR && void 0 !== nR && nR.urlId ? (0, AX.i)({
-           urlId: nR.urlId,
-           name: nR.player.name
-         }) : null;
-       (0, GX.h)(oR);
-       const iR = null !== nR && void 0 !== nR && nR.player.cosmetics.profileEffect ? JX.e[nR.player.cosmetics.profileEffect] : void 0,
-         LR = null !== nR && !HX && wX.getPlayerName().toLowerCase() === nR.player.name.toLowerCase(),
-         cR = (0, yX.b)(null === nR || void 0 === nR ? void 0 : nR.player.name),
-         dR = LR && wX.playerHasRank("youtuber");
-       OX.current = nR;
-       const hR = (0, fX.useCallback)((() => {
-           lX && (WX.b.invalidate(lX), WX.b.get(wX, lX).then((XX => {
-             IX.current === DX && (EX.current = !0, XR({
-               status: "loaded",
- ... (20 more removed lines; see GitHub link above)
+         },
+         _obtainHtml5Audio: function() {
+           var CC = this || PC;
+           if (CC._html5AudioPool.length) return CC._html5AudioPool.pop();
+           var DC = (new Audio).play();
+           return DC && "undefined" !== typeof Promise && (DC instanceof Promise || "function" === typeof DC.then) && DC.catch((function() {
+             console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
+           })), new Audio
+         },
+         _releaseHtml5Audio: function(CC) {
+           var DC = this || PC;
+           return CC._unlocked && DC._html5AudioPool.push(CC), DC
+         },
+         _autoSuspend: function() {
+           var CC = this;
+           if (CC.autoSuspend && CC.ctx && "undefined" !== typeof CC.ctx.suspend && PC.usingWebAudio) {
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L241-L252` → after: `L165-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L165-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L165-L206) · [Before (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L241-L252)

```diff
-       }), [nR, PR]), (0, KX.jsxs)("div", {
-         className: BX()("PlayerProfile", {
-           PlayerProfilePortrait: CX
-         }),
-         children: [AR && (0, KX.jsx)(oX.d, {
-           meta: AR
-         }), (0, KX.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [iR && (0, KX.jsx)(iR, {}), !iR && (0, KX.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${tX.current})`
+       };
+       var PC = new aC,
+         AC = function(CC) {
+           CC.src && 0 !== CC.src.length ? this.init(CC) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       AC.prototype = {
+         init: function(CC) {
+           var DC = this;
+           return PC.ctx || kC(), DC._autoplay = CC.autoplay || !1, DC._format = "string" !== typeof CC.format ? CC.format : [CC.format], DC._html5 = CC.html5 || !1, DC._muted = CC.mute || !1, DC._loop = CC.loop || !1, DC._pool = CC.pool || 5, DC._preload = "boolean" !== typeof CC … [truncated]
+             method: CC.xhr && CC.xhr.method ? CC.xhr.method : "GET",
+             headers: CC.xhr && CC.xhr.headers ? CC.xhr.headers : null,
+             withCredentials: !(!CC.xhr || !CC.xhr.withCredentials) && CC.xhr.withCredentials
+           }, DC._duration = 0, DC._state = "unloaded", DC._sounds = [], DC._endTimers = {}, DC._queue = [], DC._playLock = !1, DC._onend = CC.onend ? [{
+             oc: CC.onend
+           }] : [], DC._onfade = CC.onfade ? [{
+             oc: CC.onfade
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L254-L426` → after: `L208-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L208-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L208-L228) · [Before (L254-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L254-L426)

```diff
-           })]
-         }), (0, KX.jsxs)("div", {
-           className: "PlayerProfileHeader",
-           children: [(0, KX.jsx)(jX.b, {
-             onClick: fR,
-             children: XX("general:back")
-           }), nR && !HX && !LR && mX.featureFlags.useSocialFeatures && (0, KX.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, KX.jsx)(kX.b, {
-               playerName: nR.player.name,
-               className: "SmallTextLight"
-             })
-           })]
-         }), "loading" === aR.status && (0, KX.jsx)("div", {
-           className: "PlayerProfileCentredMessage",
-           children: (0, KX.jsx)(uX.c, {})
- ... (157 more removed lines; see GitHub link above)
+           }), DC._preload && "none" !== DC._preload && DC.load(), DC
+         },
+         load: function() {
+           var CC = this,
+             DC = null;
+           if (PC.noAudio) CC._emit("loaderror", null, "No audio support.");
+           else {
+             "string" === typeof CC._src && (CC._src = [CC._src]);
+             for (var lC = 0; lC < CC._src.length; lC++) {
+               var oC, aC;
+               if (CC._format && CC._format[lC]) oC = CC._format[lC];
+               else {
+                 if ("string" !== typeof(aC = CC._src[lC])) {
+                   CC._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
+                   continue
+                 }(oC = /^data:audio\/([^;,]+);/i.exec(aC)) || (oC = /\.([^.]+)$/.exec(aC.split("?", 1)[0])), oC && (oC = oC[1].toLowerCase())
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L428-L437` → after: `L230-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L230-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L230-L693) · [Before (L428-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L428-L437)

```diff
-           },
-           prefixText: nX.y[RX],
-           placeholderText: "playBloxd",
-           initialValue: null !== (XX = null === CX || void 0 === CX ? void 0 : CX.handle) && void 0 !== XX ? XX : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: CX ? "general:remove" : void 0
-         }).getResult().then((async XX => {
-           if ("notificationTornDown" !== XX && null !== XX) try {
-             "submit" === XX.type ? await LX.b.setSocialLink(aX, RX, XX.value) : await LX.b.clearSocialLink(aX, RX), dX()
+             if (DC) return CC._src = DC, CC._state = "loading", "https:" === window.location.protocol && "http:" === DC.slice(0, 5) && (CC._html5 = !0, CC._webAudio = !1), new KC(CC), CC._webAudio && vC(CC), CC;
+             CC._emit("loaderror", null, "No codec support for selected audio sources.")
+           }
+         },
+         play: function(CC, DC) {
+           var lC = this,
+             oC = null;
+           if ("number" === typeof CC) oC = CC, CC = null;
+           else {
+             if ("string" === typeof CC && "loaded" === lC._state && !lC._sprite[CC]) return null;
+             if ("undefined" === typeof CC && (CC = "__default", !lC._playLock)) {
+               for (var aC = 0, AC = 0; AC < lC._sounds.length; AC++) lC._sounds[AC].uc && !lC._sounds[AC]._ended && (aC++, oC = lC._sounds[AC]._id);
+               1 === aC ? CC = null : oC = null
+             }
+           }
+           var KC = oC ? lC._soundById(oC) : lC._inactiveSound();
+ ... (448 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L439-L442` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L695) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L439-L442)

```diff
-             console.error("Failed to update social link", CX), cX.NotificationProvider.showAlertPopup({
-               title: CX.errorMessageForUser,
-               confirmText: "general:ok"
-             })
+             CC.onerror()
```

#### 11. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L444-L474` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L697-L700) · [Before (L444-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L444-L474)

```diff
-         }))
-       }
-       if (CX) {
-         const XX = `@${CX.handle}`;
-         return (0, hX.jsxs)("a", {
-           className: "PlayerProfileSocialLink",
-           style: {
-             background: eX.color
-           },
-           href: CX.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, hX.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, hX.jsx)(GX, {
-               platform: RX
- ... (15 more removed lines; see GitHub link above)
+         },
+         cC = function(CC, DC) {
+           var lC = function() {
+               DC._emit("loaderror", null, "Decoding audio data failed.")
```

#### 12. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L476-L511` → after: `L702-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L702-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L702-L858) · [Before (L476-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L476-L511)

```diff
-             children: (0, hX.jsx)(oX.c, {
-               name: "pen-to-square"
-             })
-           }), !fX && (0, hX.jsx)("span", {
-             className: "PlayerProfileSocialLinkArrow",
-             children: (0, hX.jsx)(oX.c, {
-               name: "arrow-up-right-from-square"
-             })
-           })]
-         })
-       }
-       return (0, hX.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: eX.color
- ... (20 more removed lines; see GitHub link above)
+             oC = function(CC) {
+               CC && DC._sounds.length > 0 ? (LC[DC._src] = CC, hC(DC, CC)) : lC()
+             };
+           "undefined" !== typeof Promise && 1 === PC.ctx.decodeAudioData.length ? PC.ctx.decodeAudioData(CC).then(oC).catch(lC) : PC.ctx.decodeAudioData(CC, oC, lC)
+         },
+         hC = function(CC, DC) {
+           DC && !CC._duration && (CC._duration = DC.duration), 0 === Object.keys(CC._sprite).length && (CC._sprite = {
+             __default: [0, 1e3 * CC._duration]
+           }), "loaded" !== CC._state && (CC._state = "loaded", CC._emit("load"), CC._loadQueue())
+         },
+         kC = function() {
+           if (PC.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? PC.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? PC.ctx = new webkitAudioContext : PC.usingWebAudio = !1
+             } catch (aC) {
+               PC.usingWebAudio = !1
+ ... (141 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L513-L543` → after: `L860-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L860-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/114.js#L860-L893) · [Before (L513-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/114.js#L513-L543)

```diff
-         })]
-       })
-     }
- 
-     function eX(XX) {
-       let {
-         socialLinks: RX,
-         editable: CX = !1,
-         userContext: fX,
-         onLinksUpdated: aX
-       } = XX;
-       if (!CX && 0 === RX.length) return null;
-       const AX = new Map(RX.map((XX => [XX.platform, XX]))),
-         oX = CX ? nX.u : RX.map((XX => XX.platform));
-       return (0, hX.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
- ... (15 more removed lines; see GitHub link above)
+         } else 2 === PC.length && (CC = PC[0], lC = parseInt(PC[1], 10));
+         for (var AC = aC._getSoundIds(lC), KC = 0; KC < AC.length; KC++)
+           if (oC = aC._soundById(AC[KC])) {
+             var LC = oC._pannerAttr;
+             LC = {
+               coneInnerAngle: "undefined" !== typeof CC.coneInnerAngle ? CC.coneInnerAngle : LC.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof CC.coneOuterAngle ? CC.coneOuterAngle : LC.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof CC.coneOuterGain ? CC.coneOuterGain : LC.coneOuterGain,
+               distanceModel: "undefined" !== typeof CC.distanceModel ? CC.distanceModel : LC.distanceModel,
+               maxDistance: "undefined" !== typeof CC.maxDistance ? CC.maxDistance : LC.maxDistance,
+               refDistance: "undefined" !== typeof CC.refDistance ? CC.refDistance : LC.refDistance,
+               rolloffFactor: "undefined" !== typeof CC.rolloffFactor ? CC.rolloffFactor : LC.rolloffFactor,
+               panningModel: "undefined" !== typeof CC.panningModel ? CC.panningModel : LC.panningModel
+             };
+             var vC = oC._panner;
+             vC ? (vC.coneInnerAngle = LC.coneInnerAngle, vC.coneOuterAngle = LC.coneOuterAngle, vC.coneOuterGain = LC.coneOuterGain, vC.distanceModel = LC.distanceModel, vC.maxDistance = LC.maxDistance, vC.refDistance = LC.refDistance, vC.rolloffFactor = LC.rolloffFactor, vC.pann … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L4)

```diff
-   5625: (XX, RX, CX) => {
+   6013: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8-L40` → after: `L8-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L8-L116) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L8-L40)

```diff
-     var fX = CX(1676),
-       aX = CX(58),
-       nX = CX(1275),
-       AX = CX(1213),
-       oX = CX(1200),
-       iX = CX(2306),
-       LX = CX(1665),
-       cX = CX(1479),
-       dX = CX(1192),
-       hX = CX(23),
-       PX = CX(1590),
-       GX = CX(1482),
-       NX = CX(3683),
-       eX = CX(1693),
-       bX = CX(1373);
-     const QX = [{
- ... (17 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(1767),
+       PC = lC(382),
+       AC = lC(1363),
+       KC = lC(1863),
+       LC = lC(1404),
+       vC = lC(1795),
+       bC = lC(1750),
+       cC = lC(3954);
+     const hC = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var kC = lC(1223),
+       QC = lC(1859),
+       rC = lC(1228),
+ ... (93 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L45` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L121-L127) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L45)

```diff
-       } = (0, nX.E)(), RX = (0, LX.useNavigatePreserveSearch)(), CX = (0, fX.r)(), {
+       } = (0, iC.E)(), DC = (0, nC.useNavigatePreserveSearch)(), lC = (0, kC.g)(), {
+         playerName: jC,
+         playerUrlName: BC
+       } = (0, aC.z)(), MC = (0, aC.r)(), OC = (0, AC.g)(MC.pathname), HC = OC && ("urlId" in OC ? `urlId:${OC.urlId}` : `name:${OC.lowerCaseName}`), WC = (0, oC.useRef)(HC);
+       WC.current = HC;
+       const {
+         userContext: mC,
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L47-L53` → after: `L129-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L129-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L129-L243) · [Before (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L47-L53)

```diff
-       } = (0, AX.e)(), jX = (0, iX.e)(), SX = (0, oX.i)(), zX = (WX = CX.pathname).startsWith(eX.y) ? null : WX.startsWith(TX.docs) ? "docs" : WX.startsWith(TX.leaderboard) ? "leaderboard" : "myGames";
-       var WX;
-       const ZX = function(XX) {
-         if (!XX.startsWith(eX.y)) return {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       } = (0, rC.b)(), GC = (0, oC.useRef)(null), gC = (0, oC.useRef)(null), zC = (0, oC.useRef)(null), YC = (0, oC.useRef)(!1), NC = (0, oC.useRef)((0, PC.kc)(JC)), [pC, CD] = (0, oC.useState)((() => {
+         const CC = OC && uC.e.peek(mC, OC);
+         return CC ? {
+           status: "loaded",
+           profile: CC,
+           playerKey: HC
+         } : {
+           status: "loading"
+         }
+       })), [DD, lD] = (0, oC.useState)(0);
+       (0, oC.useEffect)(wC.i, []), (0, oC.useEffect)((() => {
+         dC.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), TC.e.set({
+           gameState: "landingPage",
+           openEverythingMenuName: null,
+ ... (99 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L55-L59` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L245-L246) · [Before (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L55-L59)

```diff
-         const RX = (0, LX.getPreviousLocation)();
-         return {
-           title: "general:back",
-           icon: "arrow-left",
-           to: null !== RX && RX.startsWith(TX.myGames) ? -1 : TX.myGames
+         return lC(), () => {
+           DC = !0, clearTimeout(CC)
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L61-L70` → after: `L248-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L248-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L248-L275) · [Before (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L61-L70)

```diff
-       }(CX.pathname);
-       return (0, aX.useEffect)((() => {
-         hX.d.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, bX.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [jX && (0, bX.jsx)("aside", {
-           className: "StudioLayoutLeft",
+       }), [PD, kD]), (0, FC.jsxs)("div", {
+         className: sC()("PlayerProfile", {
+           PlayerProfilePortrait: lC
+         }),
+         children: [AD && (0, FC.jsx)(KC.c, {
+           meta: AD
+         }), (0, FC.jsxs)("div", {
+           className: "PlayerProfileBackgroundContainer",
+           children: [LD && (0, FC.jsx)(LD, {}), !LD && (0, FC.jsx)("div", {
+             className: "PlayerProfileBackground",
+             style: {
+               backgroundImage: `url(${NC.current})`
+             }
+           })]
+         }), (0, FC.jsxs)("div", {
+           className: "PlayerProfileHeader",
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L72-L73` → after: `L277-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L277-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L277-L293) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L72-L73)

```diff
-         }), (0, bX.jsxs)("div", {
-           className: "StudioLayoutRight",
+         }), ("notFound" === aD.status || "failed" === aD.status) && (0, FC.jsxs)("div", {
+           className: "PlayerProfileCentredMessage PlayerProfileError",
+           children: [(0, FC.jsx)(ZC.b, {
+             name: "face-dizzy"
+           }), (0, FC.jsx)("div", {
+             className: "PlayerProfileErrorText",
+             children: "notFound" === aD.status ? CC("socialBar:playerNotFound", {
+               playerName: null !== BC && void 0 !== BC ? BC : jC
+             }) : CC("playerProfile:loadFailed")
+           }), "failed" === aD.status && (0, FC.jsx)(xC.f, {
+             onClick: () => {
+               lD((CC => CC + 1))
+             },
+             children: CC("general:tryAgain")
+           })]
+         }), PD && (0, FC.jsxs)("div", {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L75-L93` → after: `L295-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L295-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L295-L339) · [Before (L75-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L75-L93)

```diff
-             className: "StudioTop",
-             children: [(0, bX.jsx)(dX.e, {
-               show: !0,
-               socialBarIsDocked: jX
-             }), (0, bX.jsxs)("nav", {
-               className: "StudioNav",
-               children: [(0, bX.jsx)(PX.b, {
-                 icon: ZX.icon,
-                 onClick: () => {
-                   RX(ZX.to)
-                 },
-                 children: XX(ZX.title)
-               }), (0, bX.jsx)("div", {
-                 className: "StudioNavTabs",
-                 children: QX.map((CX => (0, bX.jsxs)(PX.R, {
-                   active: zX === CX.id,
- ... (3 more removed lines; see GitHub link above)
+             className: "PlayerProfileLeft",
+             children: [(0, FC.jsx)("div", {
+               className: "PlayerProfileName FullyFancyText",
+               children: (0, FC.jsx)(yC.b, {
+                 text: (0, XC.u)(PD.player.ranks, PD.player.name, PD.player.nameColour),
+                 friendBadgeFor: bD ? PD.player.name : void 0
+               })
+             }), (0, FC.jsx)("div", {
+               className: "PlayerProfileModel",
+               children: (0, FC.jsx)(oC.Suspense, {
+                 fallback: (0, FC.jsx)("div", {
+                   className: "PlayerProfileModelLoading",
+                   children: (0, FC.jsx)(EC.e, {})
+                 }),
+                 children: (0, FC.jsx)(wC.e, {
+                   ref: GC,
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L95-L98` → after: `L341-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L341-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/115.js#L341-L345) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/115.js#L95-L98)

```diff
-                   children: [(0, bX.jsx)(GX.c, {
-                     name: CX.icon
-                   }), !SX && XX(CX.title)]
-                 }, CX.id)))
+                   gameWidth: "100%",
+                   useLongRatio: !0,
+                   hideFavourites: !0,
+                   entrySource: "other"
+                 }, CC.schematicId)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/116.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/116.js#L4-L47)

```diff
-   5640: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => hX
-     });
-     var fX = CX(1189),
-       aX = CX.n(fX),
-       nX = CX(1482),
-       AX = CX(1479),
-       oX = CX(4750),
-       iX = CX(148),
-       LX = CX(4782),
-       cX = CX(4775),
-       dX = CX(1373);
- 
-     function hX(XX) {
-       let {
- ... (28 more removed lines; see GitHub link above)
+   6030: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L51-L72` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/116.js#L8-L40) · [Before (L51-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/116.js#L51-L72)

```diff
-     CX(5634);
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX),
-       AX = CX(381),
-       oX = CX(1168),
-       iX = CX(1314),
-       LX = CX(1275),
-       cX = CX(1213),
-       dX = CX(1649),
-       hX = CX(5640),
-       PX = CX(1590),
-       GX = CX(5647),
-       NX = CX(1479),
-       eX = CX(1665),
-       bX = CX(5323),
- ... (6 more removed lines; see GitHub link above)
+     var oC = lC(1767),
+       aC = lC(81),
+       PC = lC(1312),
+       AC = lC(1228),
+       KC = lC(1223),
+       LC = lC(2390),
+       vC = lC(1763),
+       bC = lC(1572),
+       cC = lC(1217),
+       hC = lC(22),
+       kC = lC(1700),
+       QC = lC(1581),
+       rC = lC(3873),
+       yC = lC(1790),
+       iC = lC(1431);
+     const XC = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L77-L114` → after: `L45-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L45-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/116.js#L45-L98) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/116.js#L77-L114)

```diff
-       } = (0, LX.E)(), RX = (0, eX.useNavigatePreserveSearch)(), CX = (0, uX.m)(), aX = (0, fX.useMemo)((() => [...TX.b].sort(((RX, fX) => {
-         var aX, nX;
-         const AX = (null !== (aX = (0, uX.e)(fX, CX)) && void 0 !== aX ? aX : 0) - (null !== (nX = (0, uX.e)(RX, CX)) && void 0 !== nX ? nX : 0);
-         return 0 !== AX ? AX : (0, SX.q)(RX, XX).localeCompare((0, SX.q)(fX, XX))
-       }))), [CX, XX]);
-       return (0, zX.jsxs)(zX.Fragment, {
-         children: [(0, zX.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, zX.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: XX("studio:firstPartyGames")
-           })
-         }), (0, zX.jsx)(GX.b, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, PC.E)(), DC = (0, vC.useNavigatePreserveSearch)(), lC = (0, oC.r)(), {
+         isUserContextUpdating: EC
+       } = (0, AC.b)(), xC = (0, LC.b)("studio"), nC = (0, KC.g)(), wC = (uC = lC.pathname).startsWith(yC.t) ? null : uC.startsWith(RC.docs) ? "docs" : uC.startsWith(RC.leaderboard) ? "leaderboard" : "myGames";
+       var uC;
+       const jC = function(CC) {
+         if (!CC.startsWith(yC.t)) return {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         };
+         const DC = (0, vC.getPreviousLocation)();
+         return {
+           title: "general:back",
+           icon: "arrow-left",
+           to: null !== DC && DC.startsWith(RC.myGames) ? -1 : RC.myGames
+         }
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L116-L117` → after: `L100-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/116.js#L100-L110) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/116.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, iC.jsxs)("main", {
+             className: "StudioBottom",
+             children: [EC && (0, iC.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, iC.jsx)(bC.e, {})
+             }), !EC && (0, iC.jsx)("div", {
+               className: "StudioContent",
+               children: (0, iC.jsx)(oC.h, {})
+             })]
+           })]
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L121-L304` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/116.js#L114) · [Before (L121-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/116.js#L121-L304)

```diff
- 
-     function ZX() {
-       const {
-         t: XX
-       } = (0, LX.E)(), RX = (0, eX.useNavigatePreserveSearch)(), {
-         userContext: CX,
-         isUserContextUpdating: aX
-       } = (0, cX.e)(), {
-         isCreating: TX,
-         create: uX
-       } = (0, bX.e)(), [ZX, JX] = (0, fX.useState)(null), [pX, BX] = (0, fX.useState)(null), [VX, MX] = (0, fX.useState)(!1);
-       (0, fX.useEffect)((() => {
-         aX || (MX(!1), dX.b.getPublishedGamePreviews(CX, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
- ... (168 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L4)

```diff
-   5640: (XX, RX, CX) => {
+   6051: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L6)

```diff
-       e: () => hX
+       d: () => hC
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L8)

```diff
-     var fX = CX(1189),
+     var oC = lC(1214),
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L10-L16)

```diff
-       nX = CX(1482),
-       AX = CX(1479),
-       oX = CX(4750),
-       iX = CX(148),
-       LX = CX(4782),
-       cX = CX(4775),
-       dX = CX(1373);
+       PC = lC(1581),
+       AC = lC(1572),
+       KC = lC(5039),
+       LC = lC(157),
+       vC = lC(5103),
+       bC = lC(5075),
+       cC = lC(1431);
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L23-L24)

```diff
-         fX = (0, LX.f)(RX, CX),
-         hX = (0, oX.f)(fX),
+         oC = (0, vC.h)(DC, lC),
+         hC = (0, KC.h)(oC),
```

#### 6. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L28)

```diff
-         children: [hX.isLoading && !PX && (0, dX.jsx)(AX.c, {
+         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L34)

```diff
-           style: (0, cX.h)(hX),
+           style: (0, bC.i)(hC),
```

#### 8. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L40)

```diff
-           children: (0, dX.jsx)(nX.c, {
+           children: (0, cC.jsx)(PC.b, {
```

#### 9. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L47)

```diff
-   7471: (XX, RX, CX) => {
+   6035: (CC, DC, lC) => {
```

#### 10. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L51-L53)

```diff
-     CX(5634);
-     var fX = CX(58),
-       aX = CX(1189),
+     lC(6044);
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 11. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L55-L118` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L55-L74) · [Before (L55-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L55-L118)

```diff
-       AX = CX(381),
-       oX = CX(1168),
-       iX = CX(1314),
-       LX = CX(1151),
-       cX = CX(1275),
-       dX = CX(1649),
-       hX = CX(4793),
-       PX = CX(1213),
-       GX = CX(5640),
-       NX = CX(3702),
-       eX = CX(1590),
-       bX = CX(5258),
-       QX = CX(5647),
-       TX = CX(1479),
-       uX = CX(1665),
-       jX = CX(5251),
- ... (48 more removed lines; see GitHub link above)
+       AC = lC(368),
+       KC = lC(1194),
+       LC = lC(1355),
+       vC = lC(1312),
+       bC = lC(1228),
+       cC = lC(1750),
+       hC = lC(6051),
+       kC = lC(1700),
+       QC = lC(6056),
+       rC = lC(1572),
+       yC = lC(1763),
+       iC = lC(5677),
+       XC = lC(1581),
+       RC = lC(1177),
+       EC = lC(3720),
+       xC = lC(6060),
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L120-L123` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L76-L81) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L120-L123)

```diff
-         playsPerDay: CX,
-         avgPlaytimeMinutes: aX,
-         retention: nX
-       } = null === RX ? xX : (0, hX.o)(RX);
+         t: CC
+       } = (0, vC.E)(), DC = (0, yC.useNavigatePreserveSearch)(), lC = (0, EC.p)(), aC = (0, oC.useMemo)((() => [...RC.b].sort(((DC, oC) => {
+         var aC, PC;
+         const AC = (null !== (aC = (0, EC.e)(oC, lC)) && void 0 !== aC ? aC : 0) - (null !== (PC = (0, EC.e)(DC, lC)) && void 0 !== PC ? PC : 0);
+         return 0 !== AC ? AC : (0, nC.p)(DC, CC).localeCompare((0, nC.p)(oC, CC))
+       }))), [lC, CC]);
```

#### 13. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L125-L130` → after: `L83-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L83-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L83-L117) · [Before (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L125-L130)

```diff
-         children: [(0, JX.jsx)("td", {
-           children: null !== CX ? (0, hX.e)(CX) : "-"
-         }), (0, JX.jsx)("td", {
-           children: null !== aX ? (0, hX.i)(aX) : "-"
-         }), (0, JX.jsx)("td", {
-           children: null !== nX ? (0, hX.k)(nX) : "-"
+         children: [(0, wC.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, wC.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: CC("studio:firstPartyGames")
+           })
+         }), (0, wC.jsx)(QC.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: CC("general:game")
+           }, {
+             key: "ccu",
+             header: CC("studio:metricCcu")
+           }],
+           rows: aC,
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L152-L168` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L128-L131) · [Before (L152-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L152-L168)

```diff
-       } = (0, PX.e)(), xX = (0, SX.m)(), [vX, KX] = (0, jX.l)(), qX = (lX = vX.get(VX), pX.some((XX => XX.scope === lX)) ? lX : UX);
-       var lX;
-       const YX = function(XX) {
-           return AX.W.includes(XX) ? XX : null
-         }(vX.get(MX)),
-         DX = (0, jX.g)(vX.get(jX.d)),
-         [IX, wX] = (0, fX.useState)(null),
-         [HX, sX] = (0, fX.useState)(!1);
- 
-       function OX(XX) {
-         KX((RX => {
-           (0, jX.h)(RX, VX, XX.scope === UX ? null : XX.scope), (0, jX.h)(RX, MX, XX.category), (0, jX.j)(RX, XX.page)
-         }))
-       }
-       const gX = !WX && nX.playerHasRank("developer"),
-         EX = gX && "allGames" === qX,
- ... (1 more removed lines; see GitHub link above)
+       } = (0, bC.b)(), {
+         isCreating: RC,
+         create: EC
+       } = (0, iC.h)(), [jC, SC] = (0, oC.useState)(null), [BC, sC] = (0, oC.useState)(null), [ZC, UC] = (0, oC.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L170-L172` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L133) · [Before (L170-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L170-L172)

```diff
-         if (WX) return;
-         let XX = !1;
-         return wX(null), sX(!1), dX.b.getPublishedGamePreviews(nX, {
+         aC || (UC(!1), cC.e.getPublishedGamePreviews(lC, {
```

#### 16. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L174-L175` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L135-L136) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L174-L175)

```diff
-           pageNumber: DX,
-           pageSize: BX,
+           pageNumber: 1,
+           pageSize: 50,
```

#### 17. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L177` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L138) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L177)

```diff
-           onlyOwnedGames: !1,
+           onlyOwnedGames: !0,
```

#### 18. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L180-L185` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L141-L142) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L180-L185)

```diff
-           gameCategories: null !== YX ? [YX] : [],
-           upAndComing: !1,
-           dormantGames: tX,
-           sortByEngagementScore: !0,
-           firstPartyGameNames: EX ? LX.b : void 0,
-           includeOwners: !0
+           gameCategories: [],
+           upAndComing: !1
```

#### 19. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L187` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L144-L147) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L187)

```diff
-           XX || wX(RX)
+           SC({
+             ...CC,
+             results: (0, AC.cb)(CC.results)
+           })
```

#### 20. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L189-L248` → after: `L149-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L149-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L149-L157) · [Before (L189-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L189-L248)

```diff
-           console.error("Failed to load the studio leaderboard", RX), XX || sX(!0)
-         })), () => {
-           XX = !0
-         }
-       }), [WX, EX, tX, YX, DX, nX]);
-       const rX = null !== (XX = null === IX || void 0 === IX ? void 0 : IX.results) && void 0 !== XX ? XX : null,
-         XR = function(XX, RX, CX) {
-           const [aX, nX] = (0, fX.useState)({}), AX = CX ? (null !== XX && void 0 !== XX ? XX : []).flatMap((XX => "firstPartyGame" === XX.type ? [(0, oX.c)(XX.gameNameWithVariation, !0)] : [])).join(",") : "", iX = (0, fX.useMemo)((() => "" === AX ? [] : AX.split(",")), [AX]);
-           return (0, fX.useEffect)((() => {
-             if (0 === iX.length) return void nX({});
-             let XX = !1;
-             return dX.b.getGamesByAnalyticsIds(RX, iX).then((RX => {
-               XX || nX(RX)
-             })).catch((XX => {
-               console.error("Failed to load first party discoverability for the studio leaderboard", XX)
-             })), () => {
- ... (44 more removed lines; see GitHub link above)
+           console.error("Failed to get owned published games", CC), UC(!0)
+         })), cC.e.getOwnedUnpublishedGames(lC).then((CC => {
+           sC(CC)
+         })).catch((CC => {
+           console.error("Failed to get owned unpublished games", CC), UC(!0)
+         })))
+       }), [aC, lC]);
+       const TC = null !== jC && null !== BC ? [...jC.results, ...BC] : [],
+         dC = !ZC && (null === jC || null === BC),
```

#### 21. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L250` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L159) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L250)

```diff
-         aR = null !== (RX = null === IX || void 0 === IX ? void 0 : IX.totalPages) && void 0 !== RX ? RX : 1;
+         IC = !aC && lC.playerHasRank("developer");
```

#### 22. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L252-L253` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L161-L162) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L252-L253)

```diff
-         className: "StudioPage StudioLeaderboard",
-         children: [(0, JX.jsx)("div", {
+         className: "StudioPage StudioGameList",
+         children: [(0, wC.jsxs)("div", {
```

#### 23. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L255` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L164) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L255)

```diff
-           children: (0, JX.jsx)("h1", {
+           children: [(0, wC.jsx)("h1", {
```

#### 24. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L257-L268` → after: `L166-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L166-L172) · [Before (L257-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L257-L268)

```diff
-             children: CX("studio:leaderboard")
-           })
-         }), (0, JX.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!tX && (0, JX.jsx)("div", {
-             children: CX("studio:leaderboardBanner")
-           }), tX && (0, JX.jsx)("div", {
-             children: CX("studio:leaderboardDormantBanner")
-           }), (0, JX.jsx)("div", {
-             children: CX("studio:leaderboardMetricsBanner", {
-               days: FX
-             })
+             children: CC("studio:myGames")
+           }), (0, wC.jsxs)(kC.k, {
+             onClick: EC,
+             loading: RC,
+             children: [(0, wC.jsx)(XC.b, {
+               name: "plus"
+             }), " ", CC("homePage:createCustomGame")]
```

#### 25. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L308` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L176) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L308)

```diff
-           children: (0, JX.jsx)(TX.c, {})
+           children: (0, wC.jsx)(rC.e, {})
```

#### 26. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L311` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L179) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L311)

```diff
-           children: CX("studio:failedToLoadLeaderboard")
+           children: CC("studio:failedToLoadGames")
```

#### 27. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L314-L352` → after: `L182-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L182-L204) · [Before (L314-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L314-L352)

```diff
-           children: CX("studio:leaderboardEmpty")
-         }), !CR && !HX && !fR && (0, JX.jsx)("div", {
-           className: "StudioLeaderboardTableScroll AnimFadeIn",
-           children: (0, JX.jsx)(QX.b, {
-             className: "StudioTable",
-             columns: [{
-               key: "position",
-               header: "#"
-             }, {
-               key: "game",
-               header: CX("general:game")
-             }, {
-               key: "owner",
-               header: CX("general:owner")
-             }, ...null === YX ? [{
-               key: "category",
- ... (23 more removed lines; see GitHub link above)
+           children: CC("studio:noGamesYet")
+         }), !dC && !ZC && !MC && (0, wC.jsx)(QC.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: CC("general:game")
+           }, {
+             key: "status",
+             header: CC("general:status")
+           }, {
+             key: "ccu",
+             header: CC("studio:metricCcu")
+           }, {
+             key: "favourites",
+             header: CC("general:favourites")
+           }],
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L354` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L206-L207) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L354)

```diff
-                 aX(XX.url)
+                 var CC;
+                 CC = lC.schematicId, DC((0, nC.r)((0, KC.d)(CC)))
```

#### 29. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L356-L360` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L209-L213) · [Before (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L356-L360)

```diff
-               children: [(0, JX.jsx)(yX, {
-                 position: XX.position
-               }), (0, JX.jsx)("td", {
-                 children: (0, JX.jsx)(zX.e, {
-                   thumbnail: XX.thumbnail,
+               children: [(0, wC.jsx)("td", {
+                 children: (0, wC.jsx)(xC.f, {
+                   thumbnail: (0, wC.jsx)(hC.d, {
+                     game: lC
+                   }),
```

#### 30. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L379` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L217-L227) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L379)

```diff
-                 children: null !== XX.favourites ? (0, iX.H)(XX.favourites) : "-"
+                 children: (0, wC.jsx)("span", {
+                   className: PC()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === oC,
+                     StudioGameListStatusChipTakenDown: "takenDown" === oC
+                   }),
+                   children: (0, nC.e)(CC, oC)
+                 })
+               }), (0, wC.jsx)("td", {
+                 children: (0, LC.I)(lC.ccu)
+               }), (0, wC.jsx)("td", {
+                 children: (0, LC.I)(lC.favourites)
```

#### 31. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L394` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L231) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L394)

```diff
-         })]
+         }), IC && (0, wC.jsx)(uC, {})]
```

#### 32. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L398` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L235) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L398)

```diff
-   5653: (XX, RX, CX) => {
+   6060: (CC, DC, lC) => {
```

#### 33. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L400-L401` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L237-L238) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L400-L401)

```diff
-       c: () => AX,
-       e: () => nX
+       b: () => AC,
+       f: () => PC
```

#### 34. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L403-L404` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L240-L241) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L403-L404)

```diff
-     var fX = CX(1693),
-       aX = CX(1373);
+     var oC = lC(1790),
+       aC = lC(1431);
```

#### 35. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L429` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L266) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L429)

```diff
-         src: (0, fX.o)(RX),
+         src: (0, oC.m)(DC),
```

#### 36. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L434` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L271) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L434)

```diff
-   7344: (XX, RX, CX) => {
+   6056: (CC, DC, lC) => {
```

#### 37. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L438-L449` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L275-L276) · [Before (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L438-L449)

```diff
-     const fX = {
-       1: CX(7353),
-       2: CX(7357),
-       3: CX(7360)
-     }
-   },
-   5647: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => oX
-     });
-     var fX = CX(58),
-       aX = CX(1189),
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 38. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L451` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L278) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L451)

```diff
-       AX = CX(1373);
+       AC = lC(1431);
```

#### 39. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L477-L486` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/117.js#L304) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/117.js#L477-L486)

```diff
-   5634: () => {},
-   7353: XX => {
-     XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   7357: XX => {
-     XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   7360: XX => {
-     XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   6044: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L4)

```diff
-   5640: (XX, RX, CX) => {
+   6051: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L6)

```diff
-       e: () => hX
+       d: () => hC
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L8)

```diff
-     var fX = CX(1189),
+     var oC = lC(1214),
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L10-L16)

```diff
-       nX = CX(1482),
-       AX = CX(1479),
-       oX = CX(4750),
-       iX = CX(148),
-       LX = CX(4782),
-       cX = CX(4775),
-       dX = CX(1373);
+       PC = lC(1581),
+       AC = lC(1572),
+       KC = lC(5039),
+       LC = lC(157),
+       vC = lC(5103),
+       bC = lC(5075),
+       cC = lC(1431);
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L23-L24)

```diff
-         fX = (0, LX.f)(RX, CX),
-         hX = (0, oX.f)(fX),
+         oC = (0, vC.h)(DC, lC),
+         hC = (0, KC.h)(oC),
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L28)

```diff
-         children: [hX.isLoading && !PX && (0, dX.jsx)(AX.c, {
+         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L34)

```diff
-           style: (0, cX.h)(hX),
+           style: (0, bC.i)(hC),
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L40)

```diff
-           children: (0, dX.jsx)(nX.c, {
+           children: (0, cC.jsx)(PC.b, {
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L47-L49)

```diff
-   5912: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => eX
+   7739: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => tC
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L51-L52` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L51-L53) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L51-L52)

```diff
-     var fX = CX(58),
-       aX = CX(1189),
+     lC(6044);
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L54-L72` → after: `L55-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L55-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L55-L146) · [Before (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L54-L72)

```diff
-       AX = CX(5821),
-       oX = CX(1479),
-       iX = CX(1275),
-       LX = CX(4394),
-       cX = CX(4522),
-       dX = CX(1482),
-       hX = CX(4399),
-       PX = CX(5915),
-       GX = CX(5935),
-       NX = CX(1373);
- 
-     function eX(XX) {
-       let {
-         folderName: RX,
-         onTexturePackUpdated: aX,
-         disabled: eX = !1,
- ... (3 more removed lines; see GitHub link above)
+       AC = lC(368),
+       KC = lC(1194),
+       LC = lC(1355),
+       vC = lC(1177),
+       bC = lC(1312),
+       cC = lC(1750),
+       hC = lC(5108),
+       kC = lC(1228),
+       QC = lC(6051),
+       rC = lC(3877),
+       yC = lC(1700),
+       iC = lC(5622),
+       XC = lC(6056),
+       RC = lC(1572),
+       EC = lC(1763),
+       xC = lC(5614),
+ ... (76 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L75-L111` → after: `L149-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L149-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L149-L191) · [Before (L75-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L75-L111)

```diff
-       } = (0, iX.E)(), [uX, jX] = (0, fX.useState)(!1), [SX, zX] = (0, fX.useState)(null), [WX, ZX] = (0, fX.useState)(null), JX = (0, fX.useRef)(null);
-       async function pX(XX) {
-         jX(!0);
-         try {
-           const RX = await (0, LX.p)(XX);
-           if ("customGame" === QX && (0, cX.i)(RX)) return void zX(TX(cX.b));
-           if (void 0 !== bX) {
-             const XX = JSON.stringify(RX).length / 1048576;
-             if (XX > bX) return void zX(TX("customTexturePack:packTooBig", {
-               size: XX.toFixed(1),
-               max: bX
-             }))
-           }
-           zX(null), ZX(null), aX(RX), JX.current = RX,
-             function(XX, RX) {
-               const fX = XX.modelOverrides;
- ... (21 more removed lines; see GitHub link above)
+       } = (0, bC.E)(), aC = (0, EC.useNavigatePreserveSearch)(), {
+         userContext: PC,
+         isUserContextUpdating: uC
+       } = (0, kC.b)(), MC = (0, nC.p)(), [tC, FC] = (0, xC.m)(), JC = (OC = tC.get(ZC), BC.some((CC => CC.scope === OC)) ? OC : TC);
+       var OC;
+       const VC = function(CC) {
+           return AC.W.includes(CC) ? CC : null
+         }(tC.get(UC)),
+         HC = (0, xC.e)(tC.get(xC.c)),
+         [WC, mC] = (0, oC.useState)(null),
+         [fC, GC] = (0, oC.useState)(!1);
+ 
+       function gC(CC) {
+         FC((DC => {
+           (0, xC.h)(DC, ZC, CC.scope === TC ? null : CC.scope), (0, xC.h)(DC, UC, CC.category), (0, xC.l)(DC, CC.page)
+         }))
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L113-L125` → after: `L193-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L193-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L193-L250) · [Before (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L113-L125)

```diff
-       }
-       const {
-         getRootProps: BX,
-         getInputProps: VX,
-         isDragActive: MX,
-         open: UX
-       } = (0, AX.b)({
-         onDrop: pX,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: eX
-       });
+       }), [uC, YC, NC, VC, HC, PC]);
+       const pC = null !== (CC = null === WC || void 0 === WC ? void 0 : WC.results) && void 0 !== CC ? CC : null,
+         CD = function(CC, DC, lC) {
+           const [aC, PC] = (0, oC.useState)({}), AC = lC ? (null !== CC && void 0 !== CC ? CC : []).flatMap((CC => "firstPartyGame" === CC.type ? [(0, KC.f)(CC.gameNameWithVariation, !0)] : [])).join(",") : "", LC = (0, oC.useMemo)((() => "" === AC ? [] : AC.split(",")), [AC]);
+           return (0, oC.useEffect)((() => {
+             if (0 === LC.length) return void PC({});
+             let CC = !1;
+             return cC.e.getGamesByAnalyticsIds(DC, LC).then((DC => {
+               CC || PC(DC)
+             })).catch((CC => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", CC)
+             })), () => {
+               CC = !0
+             }
+           }), [LC, DC]), aC
+         }(pC, PC, zC),
+ ... (42 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L127-L141` → after: `L252-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L252-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L252-L258) · [Before (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L127-L141)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, NX.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [TX("settingsMenu:customTextureWarning"), ".", (0, NX.jsx)("br", {}), TX("settingsMenu:viewDocumentation"), ":", " ", (0, NX.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), SX && (0, NX.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [TX("general:error"), ": ", SX]
-         }), WX && (0, NX.jsx)("div", {
-           className: "CustomTextureError",
-           children: WX
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, SC.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, SC.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: lC("studio:leaderboard")
+           })
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L143-L146` → after: `L260-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L260-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L260-L267) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L143-L146)

```diff
-           ...BX({
-             className: nX()("CustomTextureFolderUpload", {
-               ActiveDrag: MX,
-               Disabled: eX
+           className: "StudioLeaderboardBanner",
+           children: [!NC && (0, SC.jsx)("div", {
+             children: lC("studio:leaderboardBanner")
+           }), NC && (0, SC.jsx)("div", {
+             children: lC("studio:leaderboardDormantBanner")
+           }), (0, SC.jsx)("div", {
+             children: lC("studio:leaderboardMetricsBanner", {
+               days: dC
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L298` → after: `L271-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L271-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L271-L417) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L298)

```diff
-           className: "SettingNote",
+           className: "StudioLeaderboardScopes",
+           children: BC.map((CC => (0, SC.jsx)(yC.P, {
+             active: JC === CC.scope,
+             onClick: () => {
+               gC({
+                 scope: CC.scope,
+                 category: VC,
+                 page: 1
+               })
+             },
+             children: lC(CC.title)
+           }, CC.scope)))
+         }), (0, SC.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, SC.jsx)(yC.P, {
+             active: null === VC,
+ ... (131 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L306-L505` → after: `L425-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L425-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L425-L434) · [Before (L306-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L306-L505)

```diff
-         name: RX,
-         onChange: CX,
-         min: aX,
-         max: nX,
-         step: oX,
-         initValue: iX,
-         circleInfoText: cX,
-         format: dX,
-         className: hX,
-         padStep: GX,
-         disabled: NX = !1,
-         selectableMax: eX,
-         cappedNote: bX,
-         note: TX,
-         onChangeComplete: uX
-       } = XX;
- ... (184 more removed lines; see GitHub link above)
+         game: DC
+       } = CC;
+       return (0, aC.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, oC.m)(DC),
+         alt: ""
+       })
+     }
+   },
+   7612: (CC, DC, lC) => {
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L689-L710` → after: `L438-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L438-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L438-L467) · [Before (L689-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L689-L710)

```diff
-     var fX = CX(58);
-     const aX = new WeakMap,
-       nX = XX => {
-         var RX;
-         const CX = XX.closest("[data-pad-slider]");
-         return CX && null !== (RX = aX.get(CX)) && void 0 !== RX ? RX : null
-       },
-       AX = (XX, RX) => {
-         const CX = (0, fX.useRef)(RX);
-         CX.current = RX, (0, fX.useEffect)((() => {
-           if (XX.current) return ((XX, RX) => (aX.set(XX, RX), () => {
-             aX.get(XX) === RX && aX.delete(XX)
-           }))(XX.current, {
-             adjust: XX => {
-               CX.current.adjust(XX)
-             },
- ... (6 more removed lines; see GitHub link above)
+     const oC = {
+       1: lC(7621),
+       2: lC(7627),
+       3: lC(7633)
+     }
+   },
+   6056: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1431);
+ 
+     function KC(CC) {
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L712-L943` → after: `L469-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L469-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/118.js#L469-L485) · [Before (L712-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/118.js#L712-L943)

```diff
-         }), [XX])
-       }
-   },
-   5922: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX.g,
-       d: () => aX,
-       e: () => fX.n
-     });
-     var fX = CX(5929);
-     const aX = [!1, !0].flatMap((XX => ["terrain", "liquid", "model"].map((RX => ({
-       strict: XX,
-       program: RX
-     })))))
-   },
-   5947: (XX, RX, CX) => {
- ... (216 more removed lines; see GitHub link above)
+         }), (0, AC.jsx)("tbody", {
+           children: lC.map(((CC, DC) => (0, AC.jsx)(oC.Fragment, {
+             children: KC(CC, DC)
+           }, aC(CC))))
+         })]
+       })
+     }
+   },
+   6044: () => {},
+   7621: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   7627: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   7633: CC => {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/119.js#L4)

```diff
-   7437: (XX, RX, CX) => {
+   6051: (CC, DC, lC) => {
```
