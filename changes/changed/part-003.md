# Changed — Bundle Modifications Report (Part 003 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `3 / 76` (**309** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/102.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/102.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860)

#### 46. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L464-L465` → after: `L25454-L25455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25454-L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25454-L25455) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L464-L465)

```diff
-     function HW() {
-       lW = 0, AW = 0, tW = -1
+     function vC(CC) {
+       return 0 === Object.keys(CC).length
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L469-L472` → after: `L25459-L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25459-L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25459-L25462) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L469-L472)

```diff
-       if ("paced" === WW) return AW += iW, null;
-       if ("drawn" !== WW && "skipped" !== WW) return null;
-       const OW = iW + AW;
-       return AW = 0, OW
+       return Object.entries(CC).every((CC => {
+         let [lC, oC] = CC;
+         return DC[lC] === oC
+       }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L475-L505` → after: `L25465-L25466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25465-L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25465-L25466) · [Before (L475-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L475-L505)

```diff
-     function uW(WW, iW, OW, EW) {
-       const NW = (0, mW.g)(iW),
-         PW = WW > 0 ? performance.now() : 0;
-       for (let mW = 0; mW < WW; mW++)
-         for (const WW of bW) try {
-           WW()
-         } catch (LW) {
-           EW(LW)
-         }
-       if (WW > 0 && yW(performance.now() - PW), null !== OW) {
-         for (const WW of ZW) try {
-           WW(OW)
-         } catch (LW) {
-           EW(LW)
-         }
-         lW += OW
- ... (15 more removed lines; see GitHub link above)
+     function cC(CC, DC) {
+       return bC(CC, DC) && bC(DC, CC)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L517-L522` → after: `L25469-L25475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25469-L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25469-L25475) · [Before (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L517-L522)

```diff
-     function NW(WW) {
-       let {
-         action: iW,
-         flags: OW
-       } = WW;
-       return "mid-fire" === iW && 0 !== (OW & mW.e.AltLeftClick)
+     function hC(CC, DC, lC) {
+       return CC.some(((CC, oC) => oC !== lC && !vC(CC) && cC(CC, DC)))
+     }
+   },
+   38960: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       return null === CC || null === DC ? CC === DC : CC[0] === DC[0] && CC[1] === DC[1] && CC[2] === DC[2]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L527-L529` → after: `L25479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25479) · [Before (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L527-L529)

```diff
-       return PW.add(WW), () => {
-         PW.delete(WW)
-       }
+       return [CC[0] + .5, CC[1] + .5, CC[2] + .5]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L533-L542` → after: `L25493-L25494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25493-L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25493-L25494) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L533-L542)

```diff
-       const iW = EW.e[255 & WW];
-       if (void 0 === iW) return;
-       const OW = WW >>> 8 & 255,
-         NW = {
-           action: iW,
-           down: 0 !== (OW & mW.e.Down),
-           flags: OW,
-           press: WW >>> 16
-         };
-       for (const mW of PW) mW(NW)
+       var DC, lC;
+       return null !== (DC = null === (lC = (0, oC.h)(CC)) || void 0 === lC ? void 0 : lC.defaultListedVariation) && void 0 !== DC ? DC : CC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L545` → after: `L25497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25497) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L545)

```diff
-   5568: (WW, iW, OW) => {
+   38897: (CC, DC, lC) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L548-L551` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25500) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L548-L551)

```diff
-       i: () => NW,
-       m: () => PW,
-       n: () => mW,
-       q: () => LW
+       g: () => KC
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L554-L751` → after: `L25503-L25518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25503-L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25503-L25518) · [Before (L554-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L554-L751)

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

#### 55. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L753-L813` → after: `L25520-L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25520-L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25520-L25528) · [Before (L753-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L753-L813)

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

#### 56. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L816-L821` → after: `L25531-L25541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25531-L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25531-L25541) · [Before (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L816-L821)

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

#### 57. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L823` → after: `L25543-L25600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25543-L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25543-L25600) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L823)

```diff
-       LW = [16]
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

#### 58. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L825` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25602) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L825)

```diff
-   5575: (WW, iW, OW) => {
+   38913: (CC, DC, lC) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L829` → after: `L25607-L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25607-L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25607-L25612) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L829)

```diff
-       j: () => wW
+       i: () => PC,
+       m: () => vC,
+       o: () => bC,
+       r: () => QC,
+       t: () => kC,
+       u: () => hC
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L831-L833` → after: `L25614-L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25614-L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25614-L25615) · [Before (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L831-L833)

```diff
-     var mW = OW(3305),
-       EW = OW(3308);
-     const NW = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var oC = lC(1370);
+     const aC = ["quickjs", "ses"];
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L836` → after: `L25618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25618) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L836)

```diff
-       return WW instanceof HTMLElement && (!!(WW.isContentEditable || WW instanceof HTMLTextAreaElement || WW instanceof HTMLSelectElement) || WW instanceof HTMLInputElement && !NW.has(WW.type))
+       return aC.includes(CC)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L840-L843` → after: `L25622-L25710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25622-L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25622-L25710) · [Before (L840-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L840-L843)

```diff
-       let iW = null;
-       const OW = OW => {
-           const EW = PW(OW);
-           EW !== iW && (iW = EW, WW(mW.k.UiCapture, mW.y.Keyboard, 0, 0, EW ? mW.y.Keyboard : 0))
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

#### 63. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L845-L846` → after: `L25712-L25727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25712-L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25712-L25727) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L845-L846)

```diff
-         EW = WW => {
-           OW(WW.target)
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

#### 64. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L848-L849` → after: `L25729-L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25729-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25729-L25744) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L848-L849)

```diff
-         NW = WW => {
-           OW(WW.relatedTarget)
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

#### 65. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L851-L852` → after: `L25746-L25761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25746-L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25746-L25761) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L851-L852)

```diff
-         LW = () => {
-           OW(document.activeElement)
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

#### 66. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L854-L860` → after: `L25763-L25834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25763-L25834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25763-L25834) · [Before (L854-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L854-L860)

```diff
-         cW = {
-           capture: !0,
-           passive: !0
-         };
-       return document.addEventListener("focusin", EW, cW), document.addEventListener("focusout", NW, cW), document.addEventListener("keydown", LW, cW), OW(document.activeElement), () => {
-         document.removeEventListener("focusin", EW, cW), document.removeEventListener("focusout", NW, cW), document.removeEventListener("keydown", LW, cW)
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

#### 67. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L864-L870` → after: `L25837-L25863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L25837-L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/102.js#L25837-L25863) · [Before (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/102.js#L864-L870)

```diff
-     function wW(WW, iW) {
-       var OW;
-       let mW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       cW.set(mW, (null !== (OW = cW.get(mW)) && void 0 !== OW ? OW : 0) & ~WW | iW & WW);
-       let NW = 0;
-       for (const EW of cW.values()) NW |= EW;
-       return (0, EW.z)(WW, NW & WW)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4` → after: `L4-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L4-L357) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L4)

```diff
-   5533: (WW, iW, OW) => {
+   5907: (CC, DC, lC) => {
+     lC.d(DC, {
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
+ ... (338 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L7` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L360) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L7)

```diff
-       D: () => HW,
+       C: () => AC,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L10-L11` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L363) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L10-L11)

```diff
-       K: () => LW,
-       N: () => TW,
+       d: () => uC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L14` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L367) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L14)

```diff
-       k: () => uW,
+       j: () => iC,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L16-L18` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L369-L370) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L16-L18)

```diff
-       n: () => UW,
-       o: () => SW,
-       r: () => sW,
+       p: () => RC,
+       s: () => xC,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L20` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L372-L373) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L20)

```diff
-       x: () => JW
+       x: () => BC,
+       z: () => sC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L22` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L375) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L22)

```diff
-     var mW = OW(5540);
+     var oC = lC(5920);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L31` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L384) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L31)

```diff
-       NW = null !== WW && void 0 !== WW ? WW : EW
+       PC = null !== CC && void 0 !== CC ? CC : aC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L123` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L476) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L123)

```diff
-       const NW = (0, mW.g)(iW),
+       const PC = (0, oC.e)(DC),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L155` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L508) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L155)

```diff
-   42411: (WW, iW, OW) => {
+   5940: (CC, DC, lC) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L157` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L510-L512) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L157)

```diff
-       c: () => mW
+       b: () => LC,
+       e: () => PC,
+       h: () => KC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L159-L177` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L514-L515) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L159-L177)

```diff
-     const mW = {
-       stop: () => mW,
-       fade: () => mW,
-       rate: () => mW,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => mW,
-       setPannerAttr: () => mW,
-       setPosition: () => mW
-     }
-   },
-   5560: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => cW,
-       f: () => NW,
-       g: () => LW
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(3533),
+       aC = lC(5943);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L184` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L522) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L184)

```diff
-       return "mid-fire" === iW && 0 !== (OW & mW.e.AltLeftClick)
+       return "mid-fire" === DC && 0 !== (lC & oC.b.AltLeftClick)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L200` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L538) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L200)

```diff
-           down: 0 !== (OW & mW.e.Down),
+           down: 0 !== (lC & oC.b.Down),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L207` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L545) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L207)

```diff
-   5568: (WW, iW, OW) => {
+   5943: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L210-L211` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L548-L549) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L210-L211)

```diff
-       i: () => NW,
-       m: () => PW,
+       h: () => PC,
+       l: () => AC,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L213` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L551) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L213)

```diff
-       q: () => LW
+       o: () => KC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L487` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L825) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L487)

```diff
-   42429: (WW, iW, OW) => {
+   5949: (CC, DC, lC) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L490-L491` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L828-L829) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L490-L491)

```diff
-       f: () => wW,
-       i: () => cW
+       d: () => AC,
+       h: () => vC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L493-L539` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L831-L832) · [Before (L493-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L493-L539)

```diff
-     var mW = OW(5551),
-       EW = OW(3305),
-       NW = OW(5575);
-     let PW = !1,
-       LW = !1;
- 
-     function cW(WW) {
-       PW = !0;
-       try {
-         WW()
-       } finally {
-         PW = !1
-       }
-     }
- 
-     function wW(WW, iW) {
- ... (31 more removed lines; see GitHub link above)
+     var oC = lC(3533),
+       aC = lC(3541);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L550` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L843) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L550)

```diff
-           EW !== iW && (iW = EW, WW(mW.k.UiCapture, mW.y.Keyboard, 0, 0, EW ? mW.y.Keyboard : 0))
+           aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L574` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L867) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L574)

```diff
-       cW.set(mW, (null !== (OW = cW.get(mW)) && void 0 !== OW ? OW : 0) & ~WW | iW & WW);
+       LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L577-L623` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/103.js#L870) · [Before (L577-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/103.js#L577-L623)

```diff
-       return (0, EW.z)(WW, NW & WW)
-     }
-   },
-   42482: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => mW
-     });
-     const mW = 2e3
-   },
-   42491: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW,
-       f: () => NW,
-       i: () => EW
-     });
-     let mW = null;
- ... (31 more removed lines; see GitHub link above)
+       return (0, aC.u)(CC, PC & CC)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L216` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L19) · [Before (L4-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L216)

```diff
-   42056: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       startWasmPadGameplay: () => pW
-     });
-     OW(42060);
-     var mW = OW(42067),
-       EW = OW(42086),
-       NW = OW(2061),
-       PW = OW(42094),
-       LW = OW(5551),
-       cW = OW(5533),
-       wW = OW(42103),
-       tW = OW(42109),
-       ZW = OW(5568),
-       xW = OW(42185),
-       lW = OW(3308),
- ... (197 more removed lines; see GitHub link above)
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
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L219` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L22) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L219)

```diff
-       D: () => HW,
+       C: () => AC,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L222-L223` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L25) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L222-L223)

```diff
-       K: () => LW,
-       N: () => TW,
+       d: () => uC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L226` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L29) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L226)

```diff
-       k: () => uW,
+       j: () => iC,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L228-L230` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L31-L32) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L228-L230)

```diff
-       n: () => UW,
-       o: () => SW,
-       r: () => sW,
+       p: () => RC,
+       s: () => xC,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L232-L234` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L34-L37) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L232-L234)

```diff
-       x: () => JW
-     });
-     var mW = OW(5540);
+       x: () => BC,
+       z: () => sC
+     });
+     var oC = lC(5920);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L243` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L46) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L243)

```diff
-       NW = null !== WW && void 0 !== WW ? WW : EW
+       PC = null !== CC && void 0 !== CC ? CC : aC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L335` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L138) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L335)

```diff
-       const NW = (0, mW.g)(iW),
+       const PC = (0, oC.e)(DC),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L367-L368` → after: `L170-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L170-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L170-L187) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L367-L368)

```diff
-   5568: (WW, iW, OW) => {
-     OW.d(iW, {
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
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L370-L371` → after: `L189-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L189-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L189-L226) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L370-L371)

```diff
-       i: () => NW,
-       m: () => PW,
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
+       return AC.add(CC), () => {
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L373` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L228) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L373)

```diff
-       q: () => LW
+       o: () => KC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L647-L669` → after: `L502-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L502-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L502-L549) · [Before (L647-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L647-L669)

```diff
-   42185: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW,
-       h: () => NW,
-       i: () => EW
-     });
-     let mW = null;
- 
-     function EW(WW) {
-       mW = WW
-     }
- 
-     function NW(WW) {
-       mW === WW && (mW = null)
-     }
- 
- ... (7 more removed lines; see GitHub link above)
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L671-L675` → after: `L551-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L551-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L551-L554) · [Before (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L671-L675)

```diff
-       h: () => PW,
-       j: () => wW
-     });
-     var mW = OW(3305),
-       EW = OW(3308);
+       h: () => vC
+     });
+     var oC = lC(3533),
+       aC = lC(3541);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L686` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L565) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L686)

```diff
-           EW !== iW && (iW = EW, WW(mW.k.UiCapture, mW.y.Keyboard, 0, 0, EW ? mW.y.Keyboard : 0))
+           aC !== DC && (DC = aC, CC(oC.f.UiCapture, oC.v.Keyboard, 0, 0, aC ? oC.v.Keyboard : 0))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L710` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L589) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L710)

```diff
-       cW.set(mW, (null !== (OW = cW.get(mW)) && void 0 !== OW ? OW : 0) & ~WW | iW & WW);
+       LC.set(oC, (null !== (lC = LC.get(oC)) && void 0 !== lC ? lC : 0) & ~CC | DC & CC);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L713-L736` → after: `L592-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L592-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L592-L628) · [Before (L713-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L713-L736)

```diff
-       return (0, EW.z)(WW, NW & WW)
-     }
-   },
-   38097: (WW, iW, OW) => {
-     function mW(WW) {
-       return WW.includes("Leaf Bed")
-     }
- 
-     function EW(WW) {
-       return / Bed(?: Head)?(?:\||$)/.test(WW) && !mW(WW)
-     }
- 
-     function NW(WW) {
-       return WW.includes(" Strongbed")
-     }
- 
- ... (8 more removed lines; see GitHub link above)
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
+       e: () => PC,
+       f: () => aC
+     });
+     let oC = null;
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L739-L790` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/104.js#L631-L639) · [Before (L739-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/104.js#L739-L790)

```diff
-   38088: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => wW
-     });
-     var mW = OW(38097),
-       EW = OW(5725);
-     const NW = [],
-       PW = [],
-       LW = [],
-       cW = [];
-     for (const tW of Object.keys(EW.p))(0, mW.f)(tW) ? NW.push(tW) : (0, mW.l)(tW) && PW.push(tW), (0, mW.j)(tW) && LW.push(tW), (tW.includes(" Bed Head") || tW.includes(" Strongbed Head")) && cW.push(tW);
-     const wW = {
-       leafBeds: NW,
-       woolBeds: PW,
-       strongBeds: LW,
-       beds: [...NW, ...PW, ...LW],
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L2)

```diff
- export const ids = [105, 106];
+ export const ids = [105];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L4-L216) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L4)

```diff
-   5551: (WW, iW, OW) => {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6-L7` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L218) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L6-L7)

```diff
-       $b: () => qW,
-       Bb: () => eW,
+       B: () => XC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9-L32` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L220-L222) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L9-L32)

```diff
-       D: () => PW,
-       Db: () => RW,
-       Eb: () => BW,
-       H: () => LW,
-       Hb: () => fW,
-       Jb: () => vW,
-       K: () => mW,
-       M: () => NW,
-       N: () => MW,
-       Nb: () => VW,
-       Ob: () => gW,
-       Qb: () => jW,
-       R: () => FW,
-       Rb: () => HW,
-       T: () => ZW,
-       U: () => xW,
- ... (8 more removed lines; see GitHub link above)
+       F: () => KC,
+       G: () => jC,
+       d: () => uC,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L34-L50` → after: `L224-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L224-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L224-L230) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L34-L50)

```diff
-       gb: () => bW,
-       gc: () => CW,
-       h: () => rW,
-       ic: () => XW,
-       k: () => sW,
-       kb: () => AW,
-       kc: () => TW,
-       lc: () => JW,
-       nb: () => nW,
-       nc: () => GW,
-       o: () => aW,
-       pb: () => oW,
-       q: () => lW,
-       rc: () => EW,
-       tb: () => dW,
-       u: () => yW,
- ... (1 more removed lines; see GitHub link above)
+       f: () => UC,
+       g: () => ZC,
+       j: () => iC,
+       m: () => nC,
+       p: () => RC,
+       s: () => xC,
+       v: () => SC,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L55-L56` → after: `L234-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L234-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L234-L573) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L55-L56)

```diff
-     const mW = 32,
-       EW = 33.333333333333336,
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
+ ... (324 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L58-L89` → after: `L575-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L575-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L575-L635) · [Before (L58-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L58-L89)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L92-L580` → after: `L638-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L638-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L638-L645) · [Before (L92-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L92-L580)

```diff
-         NotYet: 0,
-         Drawn: 1,
-         Backstop: 2,
-         HeldBackstop: 3
-       },
-       LW = {
-         NotDrawn: 0,
-         Drawn: 1,
-         Paced: 2
-       },
-       cW = {
-         AheadMask: 15,
-         Defaulted: 128,
-         LagsShift: 8,
-         CountMask: 4095
-       },
- ... (473 more removed lines; see GitHub link above)
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
+       },
+       KC = [16]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L582` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L647) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L582)

```diff
-   5546: (WW, iW, OW) => {
+   43174: (CC, DC, lC) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L584-L650` → after: `L649-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L649-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L649-L764) · [Before (L584-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L584-L650)

```diff
-       $d: () => GW,
-       A: () => bi,
-       Ac: () => mW.pb,
-       Bb: () => Ei,
-       Be: () => AW,
-       C: () => FW,
-       Cd: () => mW.kc,
-       D: () => mW.o,
-       Dc: () => mW.tb,
-       E: () => wW,
-       Eb: () => mW.U,
-       Ed: () => mW.lc,
-       G: () => mW.q,
-       Hb: () => EW.h,
-       Hc: () => mW.xb,
-       Ic: () => mW.Bb,
- ... (51 more removed lines; see GitHub link above)
+       c: () => AC,
+       g: () => PC,
+       i: () => aC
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
+ ... (100 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L654-L679` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L767) · [Before (L654-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L654-L679)

```diff
-       kd: () => mW.Yb,
-       lc: () => EW.n,
-       ld: () => mW.dc,
-       mb: () => ii,
-       me: () => gW,
-       n: () => yW,
-       ne: () => vW,
-       o: () => mW.h,
-       pc: () => kW,
-       pd: () => mW.gc,
-       qb: () => zW,
-       r: () => Ai,
-       re: () => eW,
-       tb: () => mW.T,
-       tc: () => Ni,
-       td: () => mW.ic,
- ... (10 more removed lines; see GitHub link above)
+       l: () => KC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L681-L977` → after: `L769-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L769-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/105.js#L769-L790) · [Before (L681-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/105.js#L681-L977)

```diff
-     var mW = OW(5551),
-       EW = OW(3305);
-     const NW = Math.round(1e3 / mW.rc),
-       PW = 4,
-       LW = 2;
- 
-     function cW() {
-       return crypto.getRandomValues(new Uint32Array(LW))
-     }
-     const wW = {
-         Ok: 0,
-         Errors: 1,
-         Fatal: 2
-       },
-       tW = 16,
-       ZW = {
- ... (281 more removed lines; see GitHub link above)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L4)

```diff
-   5551: (WW, iW, OW) => {
+   5932: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L6-L12` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L6-L10) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L6-L12)

```diff
-       $b: () => qW,
-       Bb: () => eW,
-       C: () => SW,
-       D: () => PW,
-       Db: () => RW,
-       Eb: () => BW,
-       H: () => LW,
+       A: () => AC,
+       Ab: () => WC,
+       Cb: () => OC,
+       E: () => KC,
+       Gb: () => eC,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L17)

```diff
-       N: () => MW,
+       Mb: () => ZC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L19-L21` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L19-L20) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L19-L21)

```diff
-       Ob: () => gW,
-       Qb: () => jW,
-       R: () => FW,
+       O: () => pC,
+       Pb: () => tC,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L23` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L22) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L23)

```diff
-       T: () => ZW,
+       S: () => hC,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L26-L27` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L25) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L26-L27)

```diff
-       V: () => tW,
-       Y: () => wW,
+       X: () => cC,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L30-L34` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L31-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L31-L38) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L30-L34)

```diff
-       c: () => kW,
-       cb: () => cW,
-       dc: () => pW,
-       e: () => UW,
-       gb: () => bW,
+       b: () => RC,
+       bb: () => nC,
+       bc: () => BC,
+       d: () => XC,
+       db: () => vC,
+       f: () => YC,
+       fb: () => yC,
+       fc: () => GC,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L37-L39` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L41) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L37-L39)

```diff
-       ic: () => XW,
-       k: () => sW,
-       kb: () => AW,
+       hb: () => rC,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L41-L44` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L43-L45) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L41-L44)

```diff
-       lc: () => JW,
-       nb: () => nW,
-       nc: () => GW,
-       o: () => aW,
+       l: () => zC,
+       lb: () => UC,
+       m: () => QC,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L47-L52` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/106.js#L48-L53) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/106.js#L47-L52)

```diff
-       rc: () => EW,
-       tb: () => dW,
-       u: () => yW,
-       uc: () => zW,
-       x: () => IW,
-       xb: () => uW,
+       sb: () => MC,
+       t: () => gC,
+       ub: () => TC,
+       vb: () => IC,
+       w: () => uC,
+       yb: () => fC,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107, 711];
+ export const ids = [107];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L23` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L4) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L23)

```diff
-   53658: (WW, iW, OW) => {
-     async function mW(WW, iW) {
-       const [{
-         clientSideServerUrls: mW
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: EW
-       }, {
-         gameBridge: NW
-       }] = await Promise.all([Promise.resolve().then((() => OW(1185))), Promise.resolve().then((() => OW(1111))), Promise.resolve().then((() => OW(2037)))]), PW = NW.latest("connectedGame").websocketUrl;
-       if (!PW) throw new Error("AI Helper: not connected to a game server");
-       const LW = `${mW.getHttpUrlFromWebSocketUrl(PW)}${WW}`;
-       return await EW(LW, iW, {
-         retries: 0
-       })
-     }
-     OW.r(iW), OW.d(iW, {
- ... (4 more removed lines; see GitHub link above)
+   38441: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L25-L49` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L6-L10) · [Before (L25-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L25-L49)

```diff
-       d: () => EW
-     });
-     var mW = OW(1283);
- 
-     function EW(WW) {
-       let {
-         href: iW,
-         children: OW
-       } = WW;
-       return (0, mW.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: iW,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [OW, " ", (0, mW.jsx)("span", {
-           "aria-hidden": "true",
- ... (9 more removed lines; see GitHub link above)
+       c: () => bC,
+       g: () => KC,
+       i: () => vC,
+       k: () => LC,
+       l: () => RC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L51-L108` → after: `L12-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L12-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L12-L38) · [Before (L51-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L51-L108)

```diff
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(1283);
- 
-     function LW(WW) {
-       let {
-         title: iW,
-         children: OW,
-         isCalm: EW = !1,
-         isElsewhere: LW = !1,
-         defaultOpen: cW = !1,
-         isOpen: wW,
-         onToggle: tW,
-         className: ZW
-       } = WW;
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L138-L140` → after: `L41-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L41-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L41-L77) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L138-L140)

```diff
- 
-     function hW(WW) {
-       return WW.replace(/^\s*\/\/.*$/, "").replace(/\s+/g, "").replace(/['`]/g, '"').replace(/[;,]+$/, "")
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L142-L157` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L79-L81) · [Before (L142-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L142-L157)

```diff
- 
-     function HW(WW, iW, OW) {
-       if (0 === iW.length) return null;
-       let mW = null;
-       for (let EW = 0; EW + iW.length <= WW.length; EW++) {
-         if (iW.every(((iW, mW) => OW(WW[EW + mW].text) === iW))) {
-           if (mW) return {
-             ...mW,
-             isOnly: !1
-           };
-           const OW = WW[EW + iW.length - 1];
-           mW = {
-             from: WW[EW].from,
-             to: OW.from + OW.text.length
-           }
-         }
+     class XC {
+       constructor() {
+         this.steps = new AC(KC, cC), this.events = new AC(kC.length, cC), this.frames = new AC(QC.length, cC), this.cameraSets = new AC(PC.d, 256), this.changes = new AC(yC.length, 256)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L164-L186` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L84-L86) · [Before (L164-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L164-L186)

```diff
- 
-     function nW(WW, iW) {
-       if ("" === iW.trim()) return null;
-       const OW = JW(WW),
-         mW = function(WW) {
-           return WW.split("\n").map((WW => WW.trim())).filter(((WW, iW, OW) => "" !== WW || iW > 0 && iW < OW.length - 1))
-         }(iW),
-         EW = HW(OW, mW, (WW => WW.trim()));
-       if (null !== EW) return {
-         from: EW.from,
-         to: EW.to,
-         isLoose: !EW.isOnly
-       };
-       const NW = WW => WW.trim().replace(/;+$/, ""),
-         PW = HW(OW, mW.map(NW), NW);
-       if (null !== PW) {
- ... (7 more removed lines; see GitHub link above)
+     const RC = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(kC.length), this.startedClient = null, this.startedAtMs = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L188-L196` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L88-L89) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L188-L196)

```diff
-       const LW = WW.indexOf(iW);
-       if (-1 !== LW) {
-         var cW, wW, tW;
-         const OW = /\w/.test(iW[0]) && /\w/.test(null !== (cW = WW[LW - 1]) && void 0 !== cW ? cW : "") || /\w/.test(null !== (wW = iW.at(-1)) && void 0 !== wW ? wW : "") && /\w/.test(null !== (tW = WW[LW + iW.length]) && void 0 !== tW ? tW : "");
-         return {
-           from: LW,
-           to: LW + iW.length,
-           isLoose: OW || -1 !== WW.indexOf(iW, LW + 1)
-         }
+       get client() {
+         return this.startedClient
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L198-L203` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L91-L92) · [Before (L198-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L198-L203)

```diff
-       const ZW = iW.split("\n").map(hW).filter(Boolean),
-         xW = HW(OW.filter((WW => "" !== hW(WW.text))), ZW, hW);
-       return null === xW ? null : {
-         from: xW.from,
-         to: xW.to,
-         isLoose: !0
+       start(CC, DC) {
+         this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(iC(CC)) : DC && this.allocate()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L205-L242` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L94-L95) · [Before (L205-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L205-L242)

```diff
-     }
- 
-     function uW(WW) {
-       var iW, OW;
-       return null !== (iW = null === (OW = /^[ \t]*/.exec(WW)) || void 0 === OW ? void 0 : OW[0]) && void 0 !== iW ? iW : ""
-     }
- 
-     function oW(WW, iW, OW, mW) {
-       if (iW.from > 0 && "\n" !== WW[iW.from - 1]) return mW;
-       const EW = WW.slice(iW.from, iW.to).split("\n").filter((WW => "" !== WW.trim())),
-         NW = OW.split("\n").filter((WW => "" !== WW.trim()));
-       if (0 === EW.length || 0 === NW.length) return mW;
-       const PW = uW(EW[0]),
-         LW = uW(NW[0]);
-       if (PW === LW) return mW;
-       const cW = NW.length > 1 && NW.length === EW.length && NW.slice(1).every(((WW, iW) => uW(WW) === uW(EW[iW + 1]))),
- ... (22 more removed lines; see GitHub link above)
+       lockGained() {
+         this.allocate(), this.change(bC.lockGained)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L244-L266` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L97-L100) · [Before (L244-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L244-L266)

```diff
-       const EW = iW.split("\n");
-       let NW = !1;
-       const PW = EW.map(((WW, iW) => {
-         var PW, LW, cW;
-         const wW = NW;
-         (null !== (PW = null === (LW = WW.replace(/\\`/g, "").match(/`/g)) || void 0 === LW ? void 0 : LW.length) && void 0 !== PW ? PW : 0) % 2 === 1 && (NW = !NW);
-         const tW = WW.trim(),
-           ZW = mW.get(tW.replace(/;$/, ""));
-         if (void 0 === ZW || ZW === tW || wW || NW) return WW;
-         const xW = null !== (cW = EW.slice(iW + 1).find((WW => "" !== WW.trim()))) && void 0 !== cW ? cW : OW;
-         return /^(?:[([`+-]|\/(?![/*]))/.test(xW.trim()) ? WW : WW.slice(0, WW.length - WW.trimStart().length) + ZW
-       })).join("\n");
-       return PW.trim() === WW.trim() && iW.trim() !== WW.trim() ? iW : PW
-     }
- 
-     function eW(WW) {
- ... (7 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new XC, null !== this.startedClient && this.changeAt(this.startedAtMs, iC(this.startedClient), 1))
+       }
+       step(CC, DC) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L268` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L102) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L268)

```diff
-         OW.set(PW, (null !== (mW = OW.get(PW)) && void 0 !== mW ? mW : 0) + 1)
+         CC[DC + 6] !== LC.Uy && (null === (lC = this.rings) || void 0 === lC || lC.steps.push(CC, DC))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L270-L271` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L104) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L270-L271)

```diff
-       let EW = 0;
-       for (const PW of iW) {
+       cameraSet(CC, DC) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L273-L274` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L106) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L273-L274)

```diff
-         const WW = null !== (NW = OW.get(PW)) && void 0 !== NW ? NW : 0;
-         WW > 0 && (OW.set(PW, WW - 1), EW++)
+         null === (lC = this.rings) || void 0 === lC || lC.cameraSets.push(CC, DC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L276-L284` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L108-L112) · [Before (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L276-L284)

```diff
-       return EW
-     }
- 
-     function gW(WW) {
-       return {
-         text: WW,
-         pieces: Array.from({
-           length: WW.length - 1
-         }, ((iW, OW) => WW.slice(OW, OW + 2)))
+       mouseMove(CC, DC) {
+         const lC = this.rings;
+         if (null === lC) return;
+         const oC = this.sample;
+         oC[0] = CC.timeStamp, oC[1] = performance.now(), oC[2] = CC.movementX, oC[3] = CC.movementY, oC[4] = DC ? 1 : 0, lC.events.push(oC)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L286-L302` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L114-L118) · [Before (L286-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L286-L302)

```diff
-     }
- 
-     function DW(WW, iW) {
-       const OW = iW.split("\n").map(hW).filter(Boolean),
-         mW = JW(WW).filter((WW => "" !== hW(WW.text)));
-       if (0 === OW.length || 0 === mW.length) return null;
-       const EW = Math.min(OW.length, mW.length),
-         NW = OW.map(gW),
-         PW = mW.map((WW => gW(hW(WW.text))));
-       let LW = null;
-       for (let ZW = 0; ZW + EW <= mW.length; ZW++) {
-         let WW = 0;
-         for (let iW = 0; iW < EW; iW++) WW += (cW = PW[ZW + iW], wW = NW[iW], cW.text === wW.text ? 1 : 0 === cW.pieces.length || 0 === wW.pieces.length ? 0 : 2 * vW(cW.pieces, wW.pieces) / (cW.pieces.length + wW.pieces.length));
-         WW /= OW.length, (null === LW || WW > LW.score) && (LW = {
-           start: ZW,
-           score: WW
- ... (1 more removed lines; see GitHub link above)
+       frame(CC, DC, lC, oC) {
+         const aC = this.rings;
+         if (null === aC || oC === vC.none) return;
+         const PC = this.sample;
+         PC[0] = performance.now(), PC[1] = CC, PC[2] = DC, PC[3] = lC, PC[4] = oC, aC.frames.push(PC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L304-L310` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L120-L122) · [Before (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L304-L310)

```diff
-       var cW, wW;
-       if (null === LW || LW.score < .5) return null;
-       const tW = mW.slice(LW.start, LW.start + EW);
-       return {
-         line: tW[0].index + 1,
-         lastLine: tW[tW.length - 1].index + 1,
-         text: tW.map((WW => WW.text.trim())).join("\n")
+       change(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), CC, DC)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L312-L329` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L124-L128) · [Before (L312-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L312-L329)

```diff
-     }
- 
-     function VW(WW) {
-       return TW().isFunctionExpression(WW) || TW().isArrowFunction(WW)
-     }
- 
-     function pW(WW) {
-       return TW().isExpressionStatement(WW) && TW().isBinaryExpression(WW.expression) && TW().isPropertyAccessExpression(WW.expression.left) && ! function(WW) {
-         return TW().isIdentifier(WW) && ("globalThis" === WW.text || "window" === WW.text || "self" === WW.text)
-       }(WW.expression.left.expression)
-     }
- 
-     function fW(WW, iW, OW) {
-       let mW = OW;
-       for (const NW of (null !== (EW = TW().getLeadingCommentRanges(WW, iW.getFullStart())) && void 0 !== EW ? EW : []).reverse()) {
-         var EW;
- ... (2 more removed lines; see GitHub link above)
+       changeAt(CC, DC, lC) {
+         const oC = this.rings;
+         if (null === oC) return;
+         const aC = this.sample;
+         aC[0] = CC, aC[1] = DC, aC[2] = lC, oC.changes.push(aC)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L331-L355` → after: `L130-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L130-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L130-L146) · [Before (L331-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L331-L355)

```diff
-       return mW
-     }
- 
-     function CW(WW) {
-       var iW;
-       const {
-         parseDiagnostics: OW
-       } = WW;
-       return (null !== (iW = null === OW || void 0 === OW ? void 0 : OW.length) && void 0 !== iW ? iW : 0) > 0
-     }
- 
-     function XW(WW) {
-       const iW = TW().createSourceFile("worldCode.js", WW, TW().ScriptTarget.Latest, !1, TW().ScriptKind.JS),
-         OW = [],
-         mW = (EW, NW) => {
-           const PW = function(WW) {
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L357-L377` → after: `L148-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L148-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L148-L179) · [Before (L357-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L357-L377)

```diff
-             return null
-           }(EW);
-           if (null !== PW) {
-             const mW = EW.getStart(iW);
-             OW.push({
-               name: PW,
-               from: mW,
-               to: EW.getEnd(),
-               commentFrom: fW(WW, EW, mW),
-               topLevel: NW,
-               isProperty: pW(EW)
-             })
-           }
-           TW().forEachChild(EW, (WW => {
-             mW(WW, !1)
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L382-L452` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L200) · [Before (L382-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L382-L452)

```diff
-       return XW(WW).functions
-     }
- 
-     function qW(WW) {
-       return WW.trim().replace(/^(?:callback:|function\s+)/, "").replace(/\s*\(.*$/s, "").trim()
-     }
- 
-     function RW(WW, iW) {
-       var OW;
-       const mW = WW.filter((WW => WW.name === iW)),
-         EW = mW.filter((WW => !WW.isProperty)),
-         NW = EW.length > 0 ? EW : mW;
-       return null !== (OW = NW.find((WW => WW.topLevel))) && void 0 !== OW ? OW : NW[0]
-     }
- 
-     function GW(WW, iW) {
- ... (55 more removed lines; see GitHub link above)
+       return (0, PC.H)(CC).toFixed(1)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L456-L465` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L204) · [Before (L456-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L456-L465)

```diff
-       let OW = iW;
-       for (; OW > 0 && (" " === WW[OW - 1] || "\t" === WW[OW - 1]);) OW--;
-       return 0 === OW || "\n" === WW[OW - 1] ? OW : iW
-     }
- 
-     function Wi(WW, iW, OW) {
-       const mW = iW.trim().toLowerCase();
-       if ("" !== WW.trim() && ("top" === mW || "start" === mW)) return `${OW.trim()}\n\n${WW.replace(/^\s+/,"")}`;
-       const EW = "end" === mW ? void 0 : RW(BW(WW), qW(iW));
-       return EW ? `${WW.slice(0,EW.to)}\n\n${OW.trim()}${WW.slice(EW.to)}` : GW(WW, OW)
+       return `camera set by ${AC.get(CC[DC+1])}: heading ${`${KC(CC[DC+2])} -> ${KC(CC[DC+4])}`} deg, pitch ${`${KC(CC[DC+3])} -> ${KC(CC[DC+5])}`} deg, at ${CC[DC].toFixed(1)} ms`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L469` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L210) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L469)

```diff
-       return [...new Set(BW(WW).filter((WW => WW.topLevel)).map((WW => WW.name)))]
+       return Number.isFinite(CC) ? String(Math.round(10 * CC) / 10) : String(CC)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L475-L481` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L214) · [Before (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L475-L481)

```diff
-       let iW = WW.replace(/\s+/g, " ").trim();
-       if ("" === iW || mi.test(iW)) return null;
-       if (iW.length > Oi) {
-         const WW = iW.slice(0, Oi);
-         iW = `${WW.slice(0,Math.max(WW.lastIndexOf(" "),60)).trimEnd()}\u2026`
-       }
-       return iW.charAt(0).toUpperCase() + iW.slice(1)
+       return Number.isFinite(CC) ? CC.toFixed(1) : String(CC)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L483-L488` → after: `L216-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L216-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L216-L225) · [Before (L483-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L483-L488)

```diff
-     const Ni = /(?:===?\s*|\bcase\s+|startsWith\(\s*)["'`]\/?([a-zA-Z][\w-]{0,20})/g;
- 
-     function Pi(WW) {
-       var iW, OW;
-       const mW = null === (iW = /\(([^)]*)\)/.exec(WW)) || void 0 === iW || null === (OW = iW[1].split(",")[1]) || void 0 === OW ? void 0 : OW.trim();
-       return mW && /^[A-Za-z_$][\w$]*$/.test(mW) ? [...WW.matchAll(/\b([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g)].flatMap((WW => WW[2].split(",").some((WW => WW.trim() === mW)) ? [WW[1]] : [])) : []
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L490-L513` → after: `L227-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L227-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L227-L292) · [Before (L490-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L490-L513)

```diff
- 
-     function Li(WW, iW) {
-       const OW = new Set,
-         mW = new Set,
-         EW = new Set,
-         NW = Object.values(WW).map((WW => {
-           const iW = BW(WW),
-             OW = iW.filter((WW => "playerCommand" === WW.name)).map((iW => WW.slice(iW.from, iW.to)));
-           return {
-             text: WW,
-             found: iW,
-             own: OW
-           }
-         })),
-         PW = new Set(NW.flatMap((WW => {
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L515-L520` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L294-L297) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L515-L520)

```diff
-         of NW) {
-         for (const EW of ii(cW)) iW.has(EW) ? OW.add(EW) : mW.add(EW);
-         const WW = [...tW, ...wW.filter((WW => "playerCommand" !== WW.name && PW.has(WW.name))).map((WW => cW.slice(WW.from, WW.to)))],
-           NW = WW.length > 0 || !/\bplayerCommand\b/.test(cW) ? WW : [cW];
-         for (const iW of NW)
-           for (const WW of iW.matchAll(Ni)) EW.add(`/${WW[1].split(/\s/)[0]}`)
+         this.started || (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+           capture: !0,
+           passive: !0
+         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L522-L526` → after: `L299-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L299-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L299-L330) · [Before (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L522-L526)

```diff
-       const LW = WW => [...WW].slice(0, 12);
-       return {
-         callbacks: LW(OW),
-         commands: LW(EW),
-         functions: LW(mW)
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L529-L578` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L333) · [Before (L529-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L529-L578)

```diff
-     const ci = new Map([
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L581-L582` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L336-L337) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L581-L582)

```diff
-       const iW = WW.split(/\n|\|/).map((WW => WW.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((WW => "" !== WW)).slice(0, 5).map((WW => WW.length > 90 ? `${WW.slice(0,89).trimEnd()}\u2026` : WW));
-       return iW.length >= 2 ? iW : []
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return rC ??= new QC, rC.start(CC, DC), rC.record
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L586-L587` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L340-L342) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L586-L587)

```diff
-     function ji(WW) {
-       return WW.replace(/^on/, "").replace(/^player/i, "").toLowerCase()
+     function iC() {
+       var CC;
+       null === (CC = rC) || void 0 === CC || CC.endTake()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L590-L594` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L345-L347) · [Before (L590-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L590-L594)

```diff
-     function Ui(WW) {
-       const iW = new Set;
-       for (const OW of WW.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm)) iW.add(OW[1]);
-       for (const OW of WW.matchAll(/^([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[A-Za-z_$][\w$]*\s*=>)/gm)) iW.add(OW[1]);
-       return [...iW]
+     function XC() {
+       var CC;
+       null === (CC = rC) || void 0 === CC || CC.droppedCopy()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L596-L622` → after: `L349-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L349-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L349-L359) · [Before (L596-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L596-L622)

```diff
- 
-     function ki(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const mW = new Set(iW),
-         EW = new Map;
-       for (const ZW of iW) {
-         var NW;
-         const WW = ji(ZW);
-         EW.set(WW, [...null !== (NW = EW.get(WW)) && void 0 !== NW ? NW : [], ZW])
-       }
-       const PW = Ui(WW),
-         LW = new Set(Ui(OW)),
-         cW = [];
-       let wW = WW;
-       for (const ZW of PW) {
-         var tW;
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

#### 34. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L624-L627` → after: `L361-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L361-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L361-L448) · [Before (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L624-L627)

```diff
-     const si = {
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L631-L632` → after: `L451-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L451-L454) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L631-L632)

```diff
-         type: "string",
-         description: "A few plain words for the creator on what this change does, under 80 characters"
+         NotYet: 0,
+         Drawn: 1,
+         Backstop: 2,
+         HeldBackstop: 3
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L635-L638` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L457-L459) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L635-L638)

```diff
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
+         NotDrawn: 0,
+         Drawn: 1,
+         Paced: 2
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L640-L12963` → after: `L461-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L461-L465) · [Before (L640-L12963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L640-L12963)

```diff
-       Yi = [{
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
-             why: Ki,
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

#### 38. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L12965-L12972` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L467-L471) · [Before (L12965-L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L12965-L12972)

```diff
-       setItem: async (iW, OW) => {
-         if (!await PW()) return WW.setItem(iW, OW);
-         try {
-           const WW = await NW("readwrite");
-           return WW.objectStore(dw).put(OW, iW), await ew(WW), !0
-         } catch {
-           return !1
-         }
+       vC = {
+         AheadMask: 15,
+         Defaulted: 128,
+         LagsShift: 8,
+         CountMask: 4095
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L12974-L13815` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L473-L478) · [Before (L12974-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L12974-L13815)

```diff
-       update: async (iW, OW) => {
-         if (!await PW()) throw new Error("No IndexedDB: read and write localforage instead");
-         const mW = await WW.getItem(iW).catch((() => null)),
-           EW = await NW("readwrite"),
-           LW = EW.objectStore(dw);
-         let cW;
-         const wW = LW.get(iW);
-         return wW.onsuccess = () => {
-           cW = OW(void 0 === wW.result ? mW : wW.result), LW.put(cW, iW)
-         }, await ew(EW), cW
-       }
-     }
-   }(cP.f),
-   zZ = new class {
-     constructor(WW, iW) {
-       this.store = WW, this.signal = iW, this.EZ = new Map
- ... (826 more removed lines; see GitHub link above)
+       bC = {
+         TerrainDrawn: 1,
+         ChunkRequested: 2,
+         ChunkStored: 4,
+         MeshLanded: 8,
+         PlayerChunk: 16
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13817-L13819` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L480-L482) · [Before (L13817-L13819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L13817-L13819)

```diff
-       AO = () => {
-         for (const WW of EO.current) clearTimeout(WW);
-         EO.current = [], PO(0), cO(null)
+       cC = {
+         PlayerBound: 32,
+         JoinPreload: 64
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13821-L13962` → after: `L484-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L484-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L484-L499) · [Before (L13821-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L13821-L13962)

```diff
-       bO = (0, mW.useRef)(null),
-       UO = (0, mW.useRef)(null),
-       kO = () => mi.nextId++,
-       sO = (0, mW.useRef)(0),
-       MO = (0, mW.useRef)(uW);
-     MO.current = uW;
-     const KO = (0, mW.useCallback)((WW => {
-         null === WW || void 0 === WW || WW.focus()
-       }), []),
-       SO = (0, mW.useRef)(vW);
-     SO.current = vW;
-     const YO = (0, mW.useRef)(Bi);
-     YO.current = Bi;
-     const yO = (0, mW.useRef)(Ni.length);
-     (0, mW.useEffect)((() => {
-       const WW = bO.current;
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

#### 42. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13964-L13969` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L501-L504) · [Before (L13964-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L13964-L13969)

```diff
-       oO = WW => WW.target.key === CW.key,
-       dO = (WW, iW) => {
-         wi((OW => OW.map((OW => OW.id === WW ? {
-           ...OW,
-           ..."function" === typeof iW ? iW(OW) : iW
-         } : OW))))
+       QC = {
+         Look: 0,
+         Remesh: 1,
+         CameraSet: 2
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13971-L13974` → after: `L506-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L506-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L506-L524) · [Before (L13971-L13974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L13971-L13974)

```diff
-       eO = (WW, iW) => {
-         dO(WW, {
-           status: iW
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

#### 44. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13976-L13984` → after: `L526-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L526-L552) · [Before (L13976-L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L13976-L13984)

```diff
-       vO = dL();
- 
-     function gO(WW) {
-       return !!fL(oL.getState()) && (Wc().then((iW => {
-         iW || WW()
-       })), !0)
-     }
-     const DO = WW => {
-         !yi && gO(WW) || WW()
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

#### 45. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L13986-L15111` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L554-L557) · [Before (L13986-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L13986-L15111)

```diff
-       VO = async function(WW, iW) {
-         var mW;
-         let EW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: NW = void 0 === iW,
-           about: PW = (null !== iW && void 0 !== iW ? iW : WW.trim()),
-           planStep: LW,
-           wordsOnly: cW = !1,
-           asked: wW,
-           failedEdits: tW,
-           isAutoFix: ZW = !1,
-           autoFixRound: xW = 0,
-           useFree: lW,
-           retryOf: jW,
-           continueFrom: UW,
-           lookups: sW = [],
- ... (1110 more removed lines; see GitHub link above)
+       nC = {
+         Frame: 1,
+         Open: 2,
+         Close: 3
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L15113-L15248` → after: `L559-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L559-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L559-L611) · [Before (L15113-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L15113-L15248)

```diff
-       FO = (0, mW.useRef)(new Set),
-       QO = async function(WW, iW) {
-         let {
-           tryAgainLater: OW = !1
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const mW = MO.current;
-         if (WW.changes.some((WW => {
-             var iW;
-             return (null !== (iW = mW[WW.path]) && void 0 !== iW ? iW : "") !== WW.before
-           }))) return eO(WW.id, "stale"), !1;
-         FO.current.add(WW.id);
-         if (!await gW(WW.changes.map((WW => ({
-             path: WW.path,
-             text: WW.after
-           })))).finally((() => {
-             FO.current.delete(WW.id)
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

#### 47. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L15250-L15270` → after: `L613-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L613-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L613-L637) · [Before (L15250-L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L15250-L15270)

```diff
-       Em = (WW, iW) => {
-         let {
-           leavesChangeBehind: OW,
-           hasWorldCodePart: mW
-         } = iW;
-         OW ? uO({
-           role: "assistant",
-           text: bx(mW),
-           changes: [],
-           status: "offered",
-           isNotice: !0
-         }) : (uO({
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

#### 48. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L15272-L15293` → after: `L639-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L639-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L639-L661) · [Before (L15272-L15293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L15272-L15293)

```diff
-       Nm = (WW, iW) => {
-         !iW && aW ? (uO({
-           role: "assistant",
-           text: "Moving to World Code\u2026",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), lO((() => {
-           mi.pendingApply = {
-             entryId: WW,
-             targetKey: tZ.f.key,
-             until: Date.now() + IZ,
-             byItself: !0
-           }, aW(tZ.f)
-         }), jx)) : uO({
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

#### 49. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L15295-L15313` → after: `L663-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L663-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L663-L667) · [Before (L15295-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L15295-L15313)

```diff
-       Pm = WW => ii && "direct" === WW && dW && !!aW,
-       Lm = (WW, iW, OW) => {
-         aW && (uO({
-           role: "assistant",
-           text: "Moving to World Code\u2026",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), lO((() => {
-           null !== WW && (mi.pendingInsert = {
-             targetKey: tZ.f.key,
-             request: WW,
-             options: iW,
-             code: OW,
-             readyBy: Date.now() + 4e3,
- ... (3 more removed lines; see GitHub link above)
+       qC = {
+         ToggleRecording: 0,
+         SaveClip: 1,
+         ViewerOpened: 2,
+         ViewerClosed: 3
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L15315-L15598` → after: `L669-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L669-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L669-L672) · [Before (L15315-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L15315-L15598)

```diff
-       cm = async function(WW, iW) {
-         var OW, mW, EW;
-         let {
-           replaced: NW,
-           signal: PW
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const LW = await async function(WW, iW) {
-           const OW = [];
-           let mW = null;
-           for (const NW of WW) {
-             var EW;
-             const WW = await CE(NW, iW);
-             OW.push(NW.call ? {
-               ...WW.result,
-               call: NW.call
-             } : WW.result), mW = null !== (EW = WW.worldCodeFiles) && void 0 !== EW ? EW : mW
- ... (268 more removed lines; see GitHub link above)
+       tC = {
+         Clip: 0,
+         Recording: 1,
+         Edited: 2
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L15600-L16792` → after: `L674-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L674-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/107.js#L674-L945) · [Before (L15600-L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/107.js#L15600-L16792)

```diff
-       onCheckKey: Cm
-     }), Gm = pL(vO) ? vO.status : null, Im = null !== Gm && void 0 !== Gm && Gm.isSuper ? Gm.resetsAt : null, am = (0, mW.useRef)({
-       resetsAt: 0,
-       count: 0,
-       nextAt: 0
-     });
-     (0, mW.useEffect)((() => {
-       if (null === Im) return;
-       if (Im <= WO) {
-         am.current.resetsAt !== Im && (am.current = {
-           resetsAt: Im,
-           count: 0,
-           nextAt: 0
-         });
-         const WW = am.current,
-           iW = [15e3, 6e4, 24e4];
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108];
+ export const ids = [108, 717];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L46) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L4)

```diff
-   44879: (WW, iW, OW) => {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6-L130` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L48-L49) · [Before (L6-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L6-L130)

```diff
-       DOCS_AGENT_PART_CHARS: () => Di.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Di.g,
-       DOCS_LLMS_TXT_PATH: () => Di.k,
-       DOCS_LLMS_TXT_URL: () => Di.o,
-       ROOT_LLMS_TXT_PATH: () => Di.s,
-       allGamemodeSettings: () => mW.d,
-       arcadeModeStaticConfig: () => bW.b,
-       arenaStaticConfig: () => Ei,
-       backroomsStaticConfig: () => mi.d,
-       battleBoxStaticConfig: () => ci,
-       bedwarsStaticConfig: () => nW.c,
-       bloxdAggregatorConfig: () => LW.d,
-       bloxdPreprodAggregatorConfig: () => cW.e,
-       bloxdStagingAggregatorConfig: () => wW.d,
-       bridgeBattleStaticConfig: () => fW.b,
-       captureTheFlagStaticConfig: () => li,
- ... (109 more removed lines; see GitHub link above)
+       WorldCodeAiPanel: () => Bh,
+       default: () => sh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L132` → after: `L51-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L51-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L51-L570) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L132)

```diff
-     var mW = OW(805);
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L136-L188` → after: `L574-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L574-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L574-L623) · [Before (L136-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L136-L188)

```diff
-       return null !== (iW = null === (OW = (0, mW.o)(WW)) || void 0 === OW ? void 0 : OW.defaultListedVariation) && void 0 !== iW ? iW : WW
-     }
-     var NW = OW(1049),
-       PW = OW(1078),
-       LW = OW(803),
-       cW = OW(791),
-       wW = OW(798),
-       tW = OW(789),
-       ZW = OW(782),
-       xW = OW(810),
-       lW = OW(839),
-       AW = OW(813),
-       bW = OW(818),
-       jW = OW(824),
-       UW = OW(830),
-       kW = OW(842),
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L190-L214` → after: `L625-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L625-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L625-L627) · [Before (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L190-L214)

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
-       Ni = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
- ... (9 more removed lines; see GitHub link above)
+         functions: "api",
+         callbacks: "callback",
+         "client options": "clientOption"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L217-L225` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L631-L632) · [Before (L217-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L217-L225)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L228-L244` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L635-L638) · [Before (L228-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L228-L244)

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

#### 9. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L246-L411` → after: `L640-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L640-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L640-L1101) · [Before (L246-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L246-L411)

```diff
-       ci = {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L413-L414` → after: `L1103-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1103-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1103-L1105) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L413-L414)

```diff
-     function Hi(WW, iW, OW) {
-       return `<${WW}><h2>${(0,Ti.c)(iW)}</h2>${OW}</${WW}>`
+     function uD(CC) {
+       var DC;
+       return !0 === (null === (DC = jD(CC)._meta) || void 0 === DC ? void 0 : DC.isLookup)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L418` → after: `L1109-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1109-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1109-L1111) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L418)

```diff
-       return WW.map((WW => `<p>${(0,Ti.c)(WW)}</p>`)).join("")
+       const DC = wD.find((DC => DC.name === CC));
+       if (!DC) throw new Error(`No AI Helper tool ${CC}`);
+       return DC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L422` → after: `L1119-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1119-L1120) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L422)

```diff
-       return `<ul>${WW.map((WW=>`<li>${WW}</li>`)).join("")}</ul>`
+       const DC = CC.trim();
+       return sD.some((CC => CC.test(DC)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L425-L426` → after: `L1123-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1123-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1123-L1136) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L425-L426)

```diff
-     function oi(WW) {
-       return ui(WW.map(Ti.c))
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L429-L434` → after: `L1141-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1141-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1141-L1145) · [Before (L429-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L429-L434)

```diff
-     function di(WW, iW) {
-       return ui(WW.similarGames.map((WW => {
-         var OW, EW;
-         const NW = null !== (OW = null === (EW = Ji.c[WW]) || void 0 === EW ? void 0 : EW.name) && void 0 !== OW ? OW : iW(mW.d[WW].title);
-         return `<a href="${(0,Ti.c)((0,Ti.w)(WW))}">${(0,Ti.c)(NW)}</a>`
-       })))
+     function ID(CC) {
+       const DC = "string" === typeof CC ? CC.split(/[./:]/).pop() : void 0;
+       return function(CC) {
+         return wD.some((DC => DC.name === CC))
+       }(DC) ? DC : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L436-L448` → after: `L1147-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1147-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1147-L1177) · [Before (L436-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L436-L448)

```diff
-     async function ei(WW, iW) {
-       const OW = (0, Ti.B)(WW);
-       if (!OW) return null;
-       const mW = await (0, Ji.g)(OW),
-         EW = (0, Ji.d)(mW),
-         NW = mW.faq.map((WW => {
-           let {
-             question: iW,
-             answer: OW
-           } = WW;
-           return `<h3>${(0,Ti.c)(iW)}</h3><p>${(0,Ti.c)(OW)}</p>`
-         })).join("");
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,Ti.c)(mW.name)}</h1><p>${(0,Ti.c)(mW.description)}</p></header>`,Hi("section",EW.whatIs,ni(mW.whatIs)),Hi("section",EW.howToPlay,ni(mW.howToPlay)) … [truncated]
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L475` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1181) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L475)

```diff
-       return WW || "index"
+       return CC.replace(/\\(["\\nt])/g, ((CC, DC) => "n" === DC ? "\n" : "t" === DC ? "\t" : DC))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L479` → after: `L1185-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1185-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1185-L1207) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L479)

```diff
-       return `/docs/${wW(WW)}.md`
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L483` → after: `L1211-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1211-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1211-L1256) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L483)

```diff
-       return `/docs/${wW(WW)}/${iW+1}.md`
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L488-L491` → after: `L1260-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1260-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1260-L1314) · [Before (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L488-L491)

```diff
-       const iW = xW.exec(WW);
-       return null === iW ? null : {
-         name: iW[1],
-         part: void 0 === iW[2] ? null : Number(iW[2])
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L494` → after: `L1318-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1318-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1318-L1369) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L494)

```diff
-     const AW = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L500` → after: `L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1372) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L497-L500)

```diff
-       const iW = AW.exec(WW);
-       if (null === iW) return null;
-       const [, OW = "", mW] = iW;
-       return void 0 === mW ? tW(OW) : ZW(OW, Number(mW) - 1)
+       return "deepseek" === CC ? "simple" : CC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L504` → after: `L1406-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L1406-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/108.js#L1406-L1430) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/108.js#L504)

```diff
-       return `/docsHtml/${wW(WW)}.html`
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L3)

```diff
- export const ids = [10, 13, 14, 16, 17, 19, 21, 23, 24, 27, 30, 109, 159];
+ export const ids = [109];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L5-L320` → after: `L4-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L407) · [Before (L5-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L5-L320)

```diff
-   40498: (WW, iW, OW) => {
-     var mW = {
-       "./bedwars/bedwarsClient": 40505,
-       "./bridgeBattle/bridgeBattleClient": 40513,
-       "./buildAFactory2/buildAFactory2Client": 39669,
-       "./classic/classicClient": 40522,
-       "./classic/smp2/smp2Client": 40525,
-       "./clutch/clutchClient": 40548,
-       "./containmentBreach/containmentBreachClient": 40552,
-       "./cooking/cookingClient": 40694,
-       "./defusal/defusalClient": 40699,
-       "./frontline/frontlineClient": 40701,
-       "./goalRush/goalRushClient": 40728,
-       "./greenville/greenvilleClient": 40736,
-       "./hideseek/hideseekClient": 40765,
-       "./luckyBedwars/luckyBedwarsClient": 40771,
- ... (300 more removed lines; see GitHub link above)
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L323-L435` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L410) · [Before (L323-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L323-L435)

```diff
-       return new Error("BLOXD VOXEL-SWEEP: non-terminating sweep rejected - " + WW + "[" + OW + "]=" + iW[OW] + " " + WW + "=[" + iW[0] + "," + iW[1] + "," + iW[2] + "]")
-     }
-     DW.checkInput = VW, WW.exports = DW
-   },
-   40976: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => cW,
-       e: () => NW,
-       i: () => EW
-     });
-     const mW = 6e3;
- 
-     function EW(WW, iW) {
-       return [Math.floor(WW[0] / iW) * iW, Math.floor(WW[1] / iW) * iW, Math.floor(WW[2] / iW) * iW]
-     }
- 
- ... (97 more removed lines; see GitHub link above)
+       return `<${CC}><h2>${(0,jD.c)(DC)}</h2>${lC}</${CC}>`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L439-L453` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L414) · [Before (L439-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L439-L453)

```diff
-       return null !== lW(xW(WW))
-     }
-     var bW = OW(1283);
-     const jW = [{
-       id: "webm",
-       label: "WebM",
-       description: "Usually less screen tearing, but may not play in all media players."
-     }, {
-       id: "mp4",
-       label: "MP4",
-       description: "Works in more players, but may show graphical glitches on some devices."
-     }];
- 
-     function UW() {
-       return AW("webm") ? "webm" : AW("mp4") ? "mp4" : "webm"
+       return CC.map((CC => `<p>${(0,jD.c)(CC)}</p>`)).join("")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L457-L487` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L418) · [Before (L457-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L457-L487)

```diff
-       let {
-         cards: iW
-       } = WW;
-       return (0, bW.jsx)("div", {
-         className: "ReplayVideoExportOptionCards",
-         children: iW.map((WW => (0, bW.jsxs)("div", {
-           className: "ReplayVideoExportOptionColumn",
-           children: [(0, bW.jsx)("div", {
-             className: LW()("ReplayVideoExportOptionCard", {
-               Selected: WW.selected,
-               Disabled: WW.disabled
-             }),
-             onClick: () => {
-               WW.disabled || WW.onSelect()
-             },
-             children: (0, bW.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       return `<ul>${CC.map((CC=>`<li>${CC}</li>`)).join("")}</ul>`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L610-L632` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L421-L422) · [Before (L610-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L610-L632)

```diff
-     function yW() {
-       return function() {
-         const WW = (0, SW.e)();
-         for (const {
-             group: iW,
-             dataAttr: OW
-           }
-           of KW.c)
-           if (OW && WW[iW]) return !0;
-         return !1
-       }() ? function() {
-         var WW;
-         return "function" === typeof(null === (WW = navigator.mediaDevices) || void 0 === WW ? void 0 : WW.getDisplayMedia)
-       }() ? {
-         canIncludeUi: !0,
-         includeUiDisabledReason: null
- ... (7 more removed lines; see GitHub link above)
+     function UD(CC) {
+       return ZD(CC.map(jD.c))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L649-L650` → after: `L425-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L425-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L425-L430) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L649-L650)

```diff
-     function HW(WW) {
-       WW.holdInput(!1), (0, JW.d)(!1)
+     function TD(CC, DC) {
+       return ZD(CC.similarGames.map((CC => {
+         var lC, aC;
+         const PC = null !== (lC = null === (aC = SD.c[CC]) || void 0 === aC ? void 0 : aC.name) && void 0 !== lC ? lC : DC(oC.d[CC].title);
+         return `<a href="${(0,jD.c)((0,jD.t)(CC))}">${(0,jD.c)(PC)}</a>`
+       })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L652-L665` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L432-L437) · [Before (L652-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L652-L665)

```diff
-     async function nW(WW) {
-       var iW, OW;
-       if ((0, JW.b)() || hW) return;
-       const NW = WW();
-       if (!NW) return;
-       hW = !0;
-       let PW = null;
-       const LW = NW.playbackMarkInTick,
-         {
-           canIncludeUi: cW,
-           includeUiDisabledReason: wW
-         } = yW();
-       try {
-         PW = await async function(WW) {
+     async function dD(CC, DC) {
+       const lC = (0, jD.x)(CC);
+       if (!lC) return null;
+       const oC = await (0, SD.f)(lC),
+         aC = (0, SD.e)(oC),
+         PC = oC.faq.map((CC => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L667-L669` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L439-L440) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L667-L669)

```diff
-             hasPlaybackMark: iW,
-             canIncludeUi: OW,
-             includeUiDisabledReason: mW
+             question: DC,
+             answer: lC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L671-L820` → after: `L442-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L442-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L442-L444) · [Before (L671-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L671-L820)

```diff
-           const NW = {
-               options: null
-             },
-             PW = EW.NotificationProvider.showCustomPopup({
-               body: WW => (0, bW.jsx)(sW, {
-                 hasPlaybackMark: iW,
-                 canIncludeUi: OW,
-                 includeUiDisabledReason: mW,
-                 selectionRef: NW,
-                 closePopup: WW
-               }),
-               disableExitButton: !0,
-               disablePressBackgroundToClose: !0,
-               unlockPointerKey: "replayVideoExportOptions"
-             });
-           return "notificationTornDown" === await PW.getResult() ? null : NW.options
- ... (134 more removed lines; see GitHub link above)
+           return `<h3>${(0,jD.c)(DC)}</h3><p>${(0,jD.c)(lC)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,jD.c)(oC.name)}</h1><p>${(0,jD.c)(oC.description)}</p></header>`,BD("section",aC.whatIs,sD(oC.whatIs)),BD("section",aC.howToPlay,sD(oC.howToPlay)) … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L823` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L450) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L823)

```diff
-   5610: (WW, iW, OW) => {
+   5956: (CC, DC, lC) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L825-L900` → after: `L452-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L452-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L452-L461) · [Before (L825-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L825-L900)

```diff
-       e: () => tW,
-       h: () => ZW
-     });
-     var mW = OW(5615),
-       EW = OW(25);
-     const NW = .25,
-       PW = .85,
-       LW = .02,
-       cW = .01;
- 
-     function wW(WW, iW, OW, mW, EW, NW, LW) {
-       const {
-         waveform: cW,
-         pitchHz: wW,
-         attackMs: tW,
-         releaseMs: ZW,
- ... (60 more removed lines; see GitHub link above)
+       A: () => kC,
+       c: () => aC,
+       f: () => LC,
+       g: () => PC,
+       j: () => AC,
+       n: () => KC,
+       q: () => yC,
+       s: () => bC,
+       w: () => cC,
+       z: () => rC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L902-L918` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L463-L468) · [Before (L902-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L902-L918)

```diff
-     var mW = OW(5551),
-       EW = OW(3866),
-       NW = OW(2012);
-     const PW = new Map(Object.entries(mW.k).map((WW => {
-       let [iW, OW] = WW;
-       return [OW, iW]
-     })));
- 
-     function LW(WW) {
-       return (0, NW.x)(WW).toFixed(1)
-     }
- 
-     function cW(WW, iW) {
-       return `camera set by ${PW.get(WW[iW+1])}: heading ${`${LW(WW[iW+2])} -> ${LW(WW[iW+4])}`} deg, pitch ${`${LW(WW[iW+3])} -> ${LW(WW[iW+5])}`} deg, at ${WW[iW].toFixed(1)} ms`
-     }
-     var wW = OW(37527);
- ... (1 more removed lines; see GitHub link above)
+     var oC = lC(1844);
+     const aC = 24e3,
+       PC = "/docs/llms.txt",
+       AC = `${oC.d}${PC}`,
+       KC = "/llms.txt",
+       LC = "/docs/llms-full.txt";
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L921-L1042` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L471) · [Before (L921-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L921-L1042)

```diff
-       return Number.isFinite(WW) ? String(Math.round(10 * WW) / 10) : String(WW)
-     }
- 
-     function xW(WW) {
-       return Number.isFinite(WW) ? WW.toFixed(1) : String(WW)
-     }
-     class lW {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.mD = 0, this.pastLimit = 0, this.lockSkips = 0, this.Yj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.mD > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       hasEvent() {
-         return this.mD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
- ... (106 more removed lines; see GitHub link above)
+       return CC || "index"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1047-L1048` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L475) · [Before (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1047-L1048)

```diff
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return bW ??= new AW, bW.start(WW, iW), bW.record
+       return `/docs/${vC(CC)}.md`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1112` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L479) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1112)

```diff
-       return LW[(WW ? 2 : 0) + (iW ? 1 : 0)]
+       return `/docs/${vC(CC)}/${DC+1}.md`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1114-L1117` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L481) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1114-L1117)

```diff
-     const wW = (0, NW.r)((function() {
-       var WW;
-       return null !== (WW = mW.d.get("_aura")) && void 0 !== WW ? WW : null
-     }), [], (0, NW.o)("_aura"));
+     const hC = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1120-L1163` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L484-L487) · [Before (L1120-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1120-L1163)

```diff
-       return {
-         watch: iW => (0, EW.n)("shotPlayer", (OW => {
-           let {
-             playerId: mW,
-             damage: EW,
-             wasCrit: NW,
-             distance: PW
-           } = OW;
-           WW(mW) && iW({
-             damage: EW,
-             wasCrit: NW,
-             distance: PW
-           })
-         }))
-       }
-     }
- ... (28 more removed lines; see GitHub link above)
+       const DC = hC.exec(CC);
+       return null === DC ? null : {
+         name: DC[1],
+         part: void 0 === DC[2] ? null : Number(DC[2])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1168-L1170` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L493-L496) · [Before (L1168-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1168-L1170)

```diff
-       return [{
-         translationKey: `touchKeys:${WW}`
-       }]
+       const DC = QC.exec(CC);
+       if (null === DC) return null;
+       const [, lC = "", oC] = DC;
+       return void 0 === oC ? bC(lC) : cC(lC, Number(oC) - 1)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1183-L1187` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L500) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1183-L1187)

```diff
-       return [{
-         translationKey: "touchKeys:tameWith"
-       }, " ", {
-         icon: WW
-       }]
+       return `/docsHtml/${vC(CC)}.html`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1190` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L503) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1190)

```diff
-   39904: (WW, iW, OW) => {
+   38629: (CC, DC, lC) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1192-L1248` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L505) · [Before (L1192-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1192-L1248)

```diff
-       e: () => tb
-     });
-     var mW = {};
-     OW.r(mW), OW.d(mW, {
-       BloxdWasmFetchError: () => jP.d,
-       BloxdWasmHttpError: () => jP.h,
-       BloxdWasmIntegrityError: () => jP.k,
-       BloxdWasmTimeoutError: () => jP.m,
-       MAX_RETRY_AFTER_MS: () => jP.r,
-       PROMISE_HOOK_CODES: () => UP.d,
-       RETRY_DELAYS_MS: () => jP.t,
-       STALL_TIMEOUT_MS: () => jP.u,
-       WASM_HOOKS_ENFORCED: () => KP.b,
-       WasmBufferView: () => MP.d,
-       bloxdTextureWasmUrl: () => sP.b,
-       bloxdWasmCore: () => bP.e,
- ... (41 more removed lines; see GitHub link above)
+       d: () => aC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1250-L2193` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L507) · [Before (L1250-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L1250-L2193)

```diff
-     OW(37752);
-     var EW = OW(37415),
-       NW = OW(5754),
-       PW = OW(37423),
-       LW = OW(344);
- 
-     function cW(WW, iW) {
-       return {
-         item: WW,
-         scale: iW,
-         billboard: arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         thrownRole: !0
-       }
-     }
-     var wW = OW(39955),
-       tW = OW(5725),
- ... (928 more removed lines; see GitHub link above)
+     var oC = lC(907);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L2196-L41118` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/109.js#L510-L511) · [Before (L2196-L41118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/109.js#L2196-L41118)

```diff
-       return WW(new Bi([0, 0, 0], [1, 1, 1]), 1, 1, 0, 1, null, !1)
-     }
- 
-     function Ri() {
-       this.zx = .1, this.fluidDrag = .4, this.Fx = 2, this.gravity = [0, -10, 0], this.minBounceImpulse = .5
-     }
-     class Gi {
-       constructor(WW, iW, OW) {
-         WW = Object.assign(new Ri, WW), this.gravity = WW.gravity, this.zx = WW.zx, this.Fx = WW.Fx, this.fluidDrag = WW.fluidDrag, this.minBounceImpulse = WW.minBounceImpulse, this.bodies = [], this._tickNext = 0, this._tickEnd = 0, this.Bx = WW.Bx, this.uC = WW.uC, this.rollbac … [truncated]
-           return new Ci(WW, iW, OW, mW, EW, NW, PW)
-         })), this.testSolid = iW, this.testFluid = OW
-       }
-       Rx(WW, iW, OW, mW, EW, NW) {
-         WW = WW || new Bi([0, 0, 0], [1, 1, 1]), "undefined" == typeof iW && (iW = 1), "undefined" == typeof OW && (OW = 1), "undefined" == typeof mW && (mW = 0), "undefined" == typeof EW && (EW = 1);
-         var PW = this.rC(WW, iW, OW, mW, EW, NW);
-         return this.bodies.push(PW), PW
- ... (38907 more removed lines; see GitHub link above)
+       var DC, lC;
+       return null !== (DC = null === (lC = (0, oC.h)(CC)) || void 0 === lC ? void 0 : lC.defaultListedVariation) && void 0 !== DC ? DC : CC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [10, 13, 14, 16, 17, 19, 21, 23, 24, 27, 30, 110, 155];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L5-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L5-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L5-L1016) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L4)

```diff
-   5615: (WW, iW, OW) => {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L6-L9` → after: `L1018-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1018-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L1018-L30266) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L6-L9)

```diff
-       Howl: () => EW.Howl,
-       Howler: () => EW.Howler,
-       musicOutput: () => jW,
-       readyAudioContext: () => UW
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L11-L14` → after: `L30268-L30270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30268-L30270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30268-L30270) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L11-L14)

```diff
-     var mW, EW = OW(5618),
-       NW = OW(4653),
-       PW = OW(5356);
-     const LW = EW.Howler;
+     var oC = lC(368),
+       aC = lC(157),
+       PC = lC(46);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L18-L27` → after: `L30285-L30491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30285-L30491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30285-L30491) · [Before (L18-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L18-L27)

```diff
-       if (LW.ctx || !LW.usingWebAudio || "undefined" === typeof AudioContext || !(0, PW.k)()) return;
-       const OW = navigator.audioSession;
-       let mW;
-       "auto" === (null === OW || void 0 === OW ? void 0 : OW.type) && (OW.type = "ambient");
-       try {
-         mW = new AudioContext({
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L32-L40` → after: `L30494-L30748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30494-L30748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30494-L30748) · [Before (L32-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L32-L40)

```diff
-     LW._mobileUnloaded = !0;
-     const wW = LW.volume.bind(EW.Howler);
-     LW.volume = function() {
-       return cW(), wW(...arguments)
-     };
-     const tW = LW.mute.bind(EW.Howler);
-     LW.mute = WW => (cW(), tW(WW));
-     const ZW = EW.Howl.prototype,
-       xW = ZW.init;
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L43-L45` → after: `L30751-L30762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30751-L30762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30751-L30762) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L43-L45)

```diff
-       for (; LW._html5AudioPool.length < LW.html5PoolSize;) {
-         const WW = new Audio;
-         WW._unlocked = !0, LW._releaseHtml5Audio(WW)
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L47-L52` → after: `L30764-L30815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30764-L30815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30764-L30815) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L47-L52)

```diff
-       for (const iW of LW._howls)
-         if (!iW._webAudio)
-           for (const OW of iW._getSoundIds()) {
-             var WW;
-             const mW = null === (WW = iW._soundById(OW)) || void 0 === WW ? void 0 : WW._node;
-             mW && !mW._unlocked && (mW._unlocked = !0, mW.load())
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L54-L72` → after: `L30817-L30831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30817-L30831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30817-L30831) · [Before (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L54-L72)

```diff
-     }
-     ZW.init = function(WW) {
-       return cW(), xW.call(this, WW)
-     }, (0, PW.k)() && (LW._unlockAudio = () => {
-       const WW = LW.ctx;
-       if (LW._audioUnlocked || !WW) return;
-       LW.autoUnlock = !1;
-       const iW = WW.createBuffer(1, 1, 22050);
-       LW._scratchBuffer = iW;
-       const OW = new AbortController;
-       let mW = "afterPaint";
-       const EW = () => {
-           var mW;
-           if (LW._audioUnlocked) return;
-           null === (mW = LW._autoResume) || void 0 === mW || mW.call(LW);
-           const EW = WW.createBufferSource();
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L75-L76` → after: `L30912-L31001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR30912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L30912-L31001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L30912-L31001) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L75-L76)

```diff
-         cW = () => {
-           lW(), EW()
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L78-L84` → after: `L31003-L31042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31003-L31042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31003-L31042) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L78-L84)

```diff
-         wW = iW => {
-           if (lW(), "inTap" === mW) {
-             if ("running" === WW.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), EW()
-           } else "afterPaint" === mW && (mW = "queued", (0, NW.b)(iW.timeStamp, (() => {
-             mW = "inTap", EW()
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L86-L93` → after: `L31044-L31128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31044-L31128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31044-L31128) · [Before (L86-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L86-L93)

```diff
-       for (const NW of ["touchstart", "touchend"]) document.addEventListener(NW, cW, {
-         capture: !0,
-         signal: OW.signal
-       });
-       for (const NW of PW.d) document.addEventListener(NW, wW, {
-         capture: !0,
-         signal: OW.signal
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L95-L96` → after: `L31130-L31145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31130-L31145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31130-L31145) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L95-L96)

```diff
-     let AW = 0;
-     const bW = null === (mW = LW._autoSuspend) || void 0 === mW ? void 0 : mW.bind(EW.Howler);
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L98-L99` → after: `L31147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31147) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L98-L99)

```diff
-     function jW() {
-       UW();
+     function cC(CC) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L101-L109` → after: `L31149-L31197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31149-L31197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31149-L31197) · [Before (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L101-L109)

```diff
-         ctx: WW,
-         masterGain: iW
-       } = LW;
-       return WW && iW ? {
-         ctx: WW,
-         destination: iW,
-         holdAwake: WW => {
-           var iW, OW;
-           (AW += WW ? 1 : -1, WW) ? null === (iW = LW._autoResume) || void 0 === iW || iW.call(LW): null === (OW = LW._autoSuspend) || void 0 === OW || OW.call(LW)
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L111-L113` → after: `L31199-L31212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31199-L31212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31199-L31212) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L111-L113)

```diff
-         wake: () => {
-           var iW;
-           "running" !== WW.state && (null === (iW = LW._autoResume) || void 0 === iW || iW.call(LW), WW.resume().catch((() => {})))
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L115` → after: `L31214-L31217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31214-L31217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31214-L31217) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L115)

```diff
-       } : null
+       };
+ 
+     function AC(CC) {
+       return "logs" === CC.goal ? CC.amount : 1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L118` → after: `L31248-L40687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31248-L40687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L31248-L40687) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L118)

```diff
-     function UW() {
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L120` → after: `L40689-L40860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR40689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L40689-L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/110.js#L40689-L40860) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/110.js#L120)

```diff
-       (LW.volume(), LW.ctx && LW.autoUnlock) && (null === (WW = LW._unlockAudio) || void 0 === WW || WW.call(LW))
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [110, 111];
+ export const ids = [111];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L77)

```diff
-   37569: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       countDecodesAs: () => ZW,
-       decodedAudio: () => xW
-     });
-     var mW = OW(4020),
-       EW = OW(5615);
-     const NW = EW.Howler,
-       PW = new Map;
-     let LW = 0;
-     const cW = {
-         song: 0,
-         sound: 0
-       },
-       wW = new WeakMap,
-       tW = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   5990: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L84-L86` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L11-L13) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L84-L86)

```diff
-     var mW, EW = OW(5618),
-       NW = OW(4653),
-       PW = OW(5356);
+     var oC, aC = lC(5998),
+       PC = lC(4928),
+       AC = lC(5717);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L91` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L18) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L91)

```diff
-       if (LW.ctx || !LW.usingWebAudio || "undefined" === typeof AudioContext || !(0, PW.k)()) return;
+       if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L103` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L30) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L103)

```diff
-       EW.gain.setValueAtTime(LW._muted ? 0 : null !== (WW = LW._volume) && void 0 !== WW ? WW : 1, mW.currentTime), EW.connect(mW.destination), LW.ctx = mW, LW.masterGain = EW, null === (iW = LW._setup) || void 0 === iW || iW.call(LW)
+       aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L130` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L57) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L130)

```diff
-     }, (0, PW.k)() && (LW._unlockAudio = () => {
+     }, (0, AC.f)() && (KC._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L155` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L82) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L155)

```diff
-           } else "afterPaint" === mW && (mW = "queued", (0, NW.b)(iW.timeStamp, (() => {
+           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L163` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/111.js#L90) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/111.js#L163)

```diff
-       for (const NW of PW.d) document.addEventListener(NW, wW, {
+       for (const PC of AC.b) document.addEventListener(PC, vC, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [110, 111, 112];
+ export const ids = [111, 112];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L4)

```diff
-   37569: (WW, iW, OW) => {
+   38491: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L9-L10)

```diff
-     var mW = OW(4020),
-       EW = OW(5615);
+     var oC = lC(4255),
+       aC = lC(5990);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L47)

```diff
-               LW += OW - (null !== (mW = PW.get(iW)) && void 0 !== mW ? mW : 0), PW.set(iW, OW);
+               KC += lC - (null !== (oC = AC.get(DC)) && void 0 !== oC ? oC : 0), AC.set(DC, lC);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L60)

```diff
-     }(0, mW.h)(xW);
+     }(0, oC.d)(hC);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L77) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L77-L90)

```diff
-   37606: (WW, iW, OW) => {
-     async function mW(WW) {
-       const iW = await fetch(WW, {
-         priority: "low"
-       });
-       if (!iW.ok) throw new Error(`Fetching ${WW} failed: HTTP ${iW.status}`);
-       const OW = iW.body.getReader();
-       for (; !(await OW.read()).done;);
-     }
-     OW.d(iW, {
-       d: () => mW
-     })
-   },
-   5615: (WW, iW, OW) => {
+   5990: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L97-L99` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L84-L86) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L97-L99)

```diff
-     var mW, EW = OW(5618),
-       NW = OW(4653),
-       PW = OW(5356);
+     var oC, aC = lC(5998),
+       PC = lC(4928),
+       AC = lC(5717);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L104` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L91) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L104)

```diff
-       if (LW.ctx || !LW.usingWebAudio || "undefined" === typeof AudioContext || !(0, PW.k)()) return;
+       if (KC.ctx || !KC.usingWebAudio || "undefined" === typeof AudioContext || !(0, AC.f)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L116` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L103) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L116)

```diff
-       EW.gain.setValueAtTime(LW._muted ? 0 : null !== (WW = LW._volume) && void 0 !== WW ? WW : 1, mW.currentTime), EW.connect(mW.destination), LW.ctx = mW, LW.masterGain = EW, null === (iW = LW._setup) || void 0 === iW || iW.call(LW)
+       aC.gain.setValueAtTime(KC._muted ? 0 : null !== (CC = KC._volume) && void 0 !== CC ? CC : 1, oC.currentTime), aC.connect(oC.destination), KC.ctx = oC, KC.masterGain = aC, null === (DC = KC._setup) || void 0 === DC || DC.call(KC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L143` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L130) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L143)

```diff
-     }, (0, PW.k)() && (LW._unlockAudio = () => {
+     }, (0, AC.f)() && (KC._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L168` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L155) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L168)

```diff
-           } else "afterPaint" === mW && (mW = "queued", (0, NW.b)(iW.timeStamp, (() => {
+           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L176` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/112.js#L163) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/112.js#L176)

```diff
-       for (const NW of PW.d) document.addEventListener(NW, wW, {
+       for (const PC of AC.b) document.addEventListener(PC, vC, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L3)

```diff
- export const ids = [113];
+ export const ids = [111, 112, 113];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L5-L68)

```diff
-   5618: (WW, iW, OW) => {
-     var mW;
-     ! function() {
-       var EW = function() {
-         this.init()
-       };
-       EW.prototype = {
-         init: function() {
-           var WW = this || NW;
-           return WW._counter = 1e3, WW._html5AudioPool = [], WW.html5PoolSize = 10, WW._codecs = {}, WW._howls = [], WW._muted = !1, WW._volume = 1, WW._canPlayEvent = "canplaythrough", WW._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, W … [truncated]
-         },
-         volume: function(WW) {
-           var iW = this || NW;
-           if (WW = parseFloat(WW), iW.ctx || lW(), "undefined" !== typeof WW && WW >= 0 && WW <= 1) {
-             if (iW._volume = WW, iW._muted) return iW;
-             iW.usingWebAudio && iW.masterGain.gain.setValueAtTime(WW, NW.ctx.currentTime);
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L70-L327` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L42-L50) · [Before (L70-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L70-L327)

```diff
-             iW = "undefined" !== typeof Audio ? new Audio : null
-           } catch (tW) {
-             return WW
-           }
-           if (!iW || "function" !== typeof iW.canPlayType) return WW;
-           var OW = iW.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             mW = WW._navigator ? WW._navigator.userAgent : "",
-             EW = mW.match(/OPR\/([0-6].)/g),
-             PW = EW && parseInt(EW[0].split("/")[1], 10) < 33,
-             LW = -1 !== mW.indexOf("Safari") && -1 === mW.indexOf("Chrome"),
-             cW = mW.match(/Version\/(.*?) /),
-             wW = LW && cW && parseInt(cW[1], 10) < 15;
-           return WW._codecs = {
-             mp3: !(PW || !OW && !iW.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!OW,
-             opus: !!iW.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L330-L688` → after: `L53-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L53-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L53-L138) · [Before (L330-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L330-L688)

```diff
-         },
-         stop: function(WW, iW) {
-           var OW = this;
-           if ("loaded" !== OW._state || OW._playLock) return OW._queue.push({
-             event: "stop",
-             action: function() {
-               OW.stop(WW)
-             }
-           }), OW;
-           for (var mW = OW._getSoundIds(WW), EW = 0; EW < mW.length; EW++) {
-             OW._clearTimer(mW[EW]);
-             var NW = OW._soundById(mW[EW]);
-             NW && (NW._seek = NW._start || 0, NW._rateSeek = 0, NW.JZ = !0, NW._ended = !0, OW._stopFade(mW[EW]), NW._node && (OW._webAudio ? NW._node.bufferSource && ("undefined" === typeof NW._node.bufferSource.stop ? NW._node.bufferSource.noteOff(0) : NW._node.bufferSource.sto … [truncated]
-           }
-           return OW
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L690-L695` → after: `L140-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L140-L158) · [Before (L690-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L690-L695)

```diff
-         },
-         tW = function(WW) {
-           try {
-             WW.send()
-           } catch (iW) {
-             WW.onerror()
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L698-L705` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L161-L162) · [Before (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L698-L705)

```diff
-         ZW = function(WW, iW) {
-           var OW = function() {
-               iW._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             mW = function(WW) {
-               WW && iW._sounds.length > 0 ? (cW[iW._src] = WW, xW(iW, WW)) : OW()
-             };
-           "undefined" !== typeof Promise && 1 === NW.ctx.decodeAudioData.length ? NW.ctx.decodeAudioData(WW).then(mW).catch(OW) : NW.ctx.decodeAudioData(WW, mW, OW)
+         LC = () => {
+           kC(), aC()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L707-L728` → after: `L164-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L164-L170) · [Before (L707-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L707-L728)

```diff
-         xW = function(WW, iW) {
-           iW && !WW._duration && (WW._duration = iW.duration), 0 === Object.keys(WW._sprite).length && (WW._sprite = {
-             __default: [0, 1e3 * WW._duration]
-           }), "loaded" !== WW._state && (WW._state = "loaded", WW._emit("load"), WW._loadQueue())
-         },
-         lW = function() {
-           if (NW.usingWebAudio) {
-             try {
-               "undefined" !== typeof AudioContext ? NW.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? NW.ctx = new webkitAudioContext : NW.usingWebAudio = !1
-             } catch (EW) {
-               NW.usingWebAudio = !1
-             }
-             NW.ctx || (NW.usingWebAudio = !1);
-             var WW = /iP(hone|od|ad)/.test(NW._navigator && NW._navigator.platform),
-               iW = NW._navigator && NW._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
-               OW = iW ? parseInt(iW[1], 10) : null;
- ... (6 more removed lines; see GitHub link above)
+         vC = DC => {
+           if (kC(), "inTap" === oC) {
+             if ("running" === CC.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), aC()
+           } else "afterPaint" === oC && (oC = "queued", (0, PC.e)(DC.timeStamp, (() => {
+             oC = "inTap", aC()
+           })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L730-L733` → after: `L172-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L172-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L172-L199) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L730-L733)

```diff
-       void 0 === (mW = function() {
-         return {
-           Howler: NW,
-           Howl: PW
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L735-L737` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L201-L204) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L735-L737)

```diff
-       }.apply(iW, [])) || (WW.exports = mW), iW.Howler = NW, iW.Howl = PW, "undefined" !== typeof OW.g ? (OW.g.HowlerGlobal = EW, OW.g.Howler = NW, OW.g.Howl = PW, OW.g.Sound = LW) : "undefined" !== typeof window && (window.HowlerGlobal = EW, window.Howler = NW, window.Howl = PW, … [truncated]
-     }(),
-     function() {
+       } : null
+     }
+ 
+     function iC() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L739-L788` → after: `L206-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L206-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L206-L309) · [Before (L739-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L739-L788)

```diff
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(WW) {
-         var iW = this;
-         if (!iW.ctx || !iW.ctx.listener) return iW;
-         for (var OW = iW._howls.length - 1; OW >= 0; OW--) iW._howls[OW].stereo(WW);
-         return iW
-       }, HowlerGlobal.prototype.pos = function(WW, iW, OW) {
-         var mW = this;
-         return mW.ctx && mW.ctx.listener ? (iW = "number" !== typeof iW ? mW._pos[1] : iW, OW = "number" !== typeof OW ? mW._pos[2] : OW, "number" !== typeof WW ? mW._pos : (mW._pos = [WW, iW, OW], "undefined" !== typeof mW.ctx.listener.positionX ? (mW.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(WW, iW, OW, mW, EW, NW) {
-         var PW = this;
-         if (!PW.ctx || !PW.ctx.listener) return PW;
-         var LW = PW._orientation;
-         return iW = "number" !== typeof iW ? LW[1] : iW, OW = "number" !== typeof OW ? LW[2] : OW, mW = "number" !== typeof mW ? LW[3] : mW, EW = "number" !== typeof EW ? LW[4] : EW, NW = "number" !== typeof NW ? LW[5] : NW, "number" !== typeof WW ? LW : (PW._orientation = [WW, i … [truncated]
-       }, Howl.prototype.init = (WW = Howl.prototype.init, function(iW) {
-         var OW = this;
-         return OW._orientation = iW.orientation || [1, 0, 0], OW._stereo = iW.stereo || null, OW._pos = iW.pos || null, OW._pannerAttr = {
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L791-L803` → after: `L313-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L313-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L313-L347) · [Before (L791-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L791-L803)

```diff
-         return mW
-       }, Howl.prototype.pos = function(WW, OW, mW, EW) {
-         var NW = this;
-         if (!NW._webAudio) return NW;
-         if ("loaded" !== NW._state) return NW._queue.push({
-           event: "pos",
-           action: function() {
-             NW.pos(WW, OW, mW, EW)
-           }
-         }), NW;
-         if (OW = "number" !== typeof OW ? 0 : OW, mW = "number" !== typeof mW ? -.5 : mW, "undefined" === typeof EW) {
-           if ("number" !== typeof WW) return NW._pos;
-           NW._pos = [WW, OW, mW]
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L805-L810` → after: `L349-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L349-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L349-L357) · [Before (L805-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L805-L810)

```diff
-         for (var PW = NW._getSoundIds(EW), LW = 0; LW < PW.length; LW++) {
-           var cW = NW._soundById(PW[LW]);
-           if (cW) {
-             if ("number" !== typeof WW) return cW._pos;
-             cW._pos = [WW, OW, mW], cW._node && (cW._panner && !cW._panner.pan || iW(cW, "spatial"), "undefined" !== typeof cW._panner.positionX ? (cW._panner.positionX.setValueAtTime(WW, Howler.ctx.currentTime), cW._panner.positionY.setValueAtTime(OW, Howler.ctx.currentTime), cW … [truncated]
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L813-L832` → after: `L442-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L442-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L442-L454) · [Before (L813-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L813-L832)

```diff
-       }, Howl.prototype.orientation = function(WW, OW, mW, EW) {
-         var NW = this;
-         if (!NW._webAudio) return NW;
-         if ("loaded" !== NW._state) return NW._queue.push({
-           event: "orientation",
-           action: function() {
-             NW.orientation(WW, OW, mW, EW)
-           }
-         }), NW;
-         if (OW = "number" !== typeof OW ? NW._orientation[1] : OW, mW = "number" !== typeof mW ? NW._orientation[2] : mW, "undefined" === typeof EW) {
-           if ("number" !== typeof WW) return NW._orientation;
-           NW._orientation = [WW, OW, mW]
-         }
-         for (var PW = NW._getSoundIds(EW), LW = 0; LW < PW.length; LW++) {
-           var cW = NW._soundById(PW[LW]);
-           if (cW) {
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L893` → after: `L457-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L457-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/113.js#L457-L514) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/113.js#L893)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L143` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L5-L9) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L143)

```diff
-   5627: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => BW
-     });
-     var mW = OW(62),
-       EW = OW(1616),
-       NW = OW(344),
-       PW = OW(1223),
-       LW = OW(1713),
-       cW = OW(1259),
-       wW = OW(1642),
-       tW = OW(1584),
-       ZW = OW(3682);
-     const xW = {
-       retries: 2,
-       minTimeout: 2e3
- ... (124 more removed lines; see GitHub link above)
+   5998: (CC, DC, lC) => {
+     var oC;
+     ! function() {
+       var aC = function() {
+         this.init()
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L145-L166` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L11-L60) · [Before (L145-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L145-L166)

```diff
-       (0, VW.c)(mi), (0, mW.useEffect)((() => {
-         var WW;
-         if (GW) return;
-         if (!CW) return void Wi({
-           status: "notFound",
-           playerKey: BW
-         });
-         const iW = "urlId" in CW && (null === (WW = aW.current) || void 0 === WW ? void 0 : WW.urlId) === CW.urlId && rW.current === RW;
-         if (iW && zW.current) return;
-         const OW = iW ? null : yW.c.peek(RW, CW);
-         let mW = !1;
-         const EW = WW => "loaded" === WW.status && (WW.playerKey === BW || "urlId" in CW && WW.profile.urlId === CW.urlId);
-         return OW ? (rW.current = RW, zW.current = !1, Wi({
-           status: "loaded",
-           profile: OW,
-           playerKey: BW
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L168-L171` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L62-L70) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L168-L171)

```diff
-             return {
-               status: "loaded",
-               profile: await tW.e.getPlayerProfile(WW, iW, xW)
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L173-L177` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L72) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L173-L177)

```diff
-             return (0, ZW.c)(OW) ? {
-               status: "notFound"
-             } : (console.error("Failed to load user profile", OW), {
-               status: "failed"
-             })
+             return CC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L179-L202` → after: `L74-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L74-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L74-L125) · [Before (L179-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L179-L202)

```diff
-         }(RW, CW).then((WW => {
-           mW || ("loaded" === WW.status && (rW.current = RW, zW.current = !0), Wi((iW => "failed" === WW.status && EW(iW) ? iW : {
-             ...WW,
-             playerKey: BW
-           })))
-         })), () => {
-           mW = !0
-         }
-       }), [GW, BW, RW, ii]);
-       const Ei = "loading" === QW.status || QW.playerKey === BW || "loaded" === QW.status && !!CW && "urlId" in CW && QW.profile.urlId === CW.urlId ? QW : {
-           status: "loading"
-         },
-         Ni = "loaded" === Ei.status ? Ei.profile : null,
-         Pi = "loading" === Ei.status ? null : function(WW) {
-           if ("loaded" === WW.status) {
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L204-L239` → after: `L127-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L127-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L127-L163) · [Before (L204-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L204-L239)

```diff
-           return "notFound" === WW.status ? (0, wW.gb)() : null
-         }(Ei),
-         Li = null !== Ni && void 0 !== Ni && Ni.urlId ? (0, PW.i)({
-           urlId: Ni.urlId,
-           name: Ni.player.name
-         }) : null;
-       (0, AW.f)(Li);
-       const ci = null !== Ni && void 0 !== Ni && Ni.player.cosmetics.profileEffect ? JW.d[Ni.player.cosmetics.profileEffect] : void 0,
-         wi = null !== Ni && !GW && RW.getPlayerName().toLowerCase() === Ni.player.name.toLowerCase(),
-         ti = (0, vW.c)(null === Ni || void 0 === Ni ? void 0 : Ni.player.name),
-         Zi = wi && RW.playerHasRank("youtuber");
-       aW.current = Ni;
-       const xi = (0, mW.useCallback)((() => {
-           CW && (yW.c.invalidate(CW), yW.c.get(RW, CW).then((WW => {
-             qW.current === BW && (zW.current = !0, Wi({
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L241-L252` → after: `L165-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L165-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L165-L206) · [Before (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L241-L252)

```diff
-       }), [Ni, li]), (0, pW.jsxs)("div", {
-         className: HW()("PlayerProfile", {
-           PlayerProfilePortrait: OW
-         }),
-         children: [Pi && (0, pW.jsx)(LW.c, {
-           meta: Pi
-         }), (0, pW.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [ci && (0, pW.jsx)(ci, {}), !ci && (0, pW.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${FW.current})`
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L254-L426` → after: `L208-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L208-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L208-L228) · [Before (L254-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L254-L426)

```diff
-           })]
-         }), (0, pW.jsxs)("div", {
-           className: "PlayerProfileHeader",
-           children: [(0, pW.jsx)(KW.b, {
-             onClick: mi,
-             children: WW("general:back")
-           }), Ni && !GW && !wi && DW.featureFlags.useSocialFeatures && (0, pW.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, pW.jsx)(gW.d, {
-               playerName: Ni.player.name,
-               className: "SmallTextLight"
-             })
-           })]
-         }), "loading" === Ei.status && (0, pW.jsx)("div", {
-           className: "PlayerProfileCentredMessage",
-           children: (0, pW.jsx)(MW.d, {})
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L428-L437` → after: `L230-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L230-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L230-L693) · [Before (L428-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L428-L437)

```diff
-           },
-           prefixText: NW.u[iW],
-           placeholderText: "playBloxd",
-           initialValue: null !== (WW = null === OW || void 0 === OW ? void 0 : OW.handle) && void 0 !== WW ? WW : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: OW ? "general:remove" : void 0
-         }).getResult().then((async WW => {
-           if ("notificationTornDown" !== WW && null !== WW) try {
-             "submit" === WW.type ? await wW.e.setSocialLink(EW, iW, WW.value) : await wW.e.clearSocialLink(EW, iW), ZW()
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L439-L442` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L695) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L439-L442)

```diff
-             console.error("Failed to update social link", OW), tW.NotificationProvider.showAlertPopup({
-               title: OW.errorMessageForUser,
-               confirmText: "general:ok"
-             })
+             CC.onerror()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L444-L474` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L697-L700) · [Before (L444-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L444-L474)

```diff
-         }))
-       }
-       if (OW) {
-         const WW = `@${OW.handle}`;
-         return (0, xW.jsxs)("a", {
-           className: "PlayerProfileSocialLink",
-           style: {
-             background: jW.color
-           },
-           href: OW.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, xW.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, xW.jsx)(AW, {
-               platform: iW
- ... (15 more removed lines; see GitHub link above)
+         },
+         cC = function(CC, DC) {
+           var lC = function() {
+               DC._emit("loaderror", null, "Decoding audio data failed.")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L476-L511` → after: `L702-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L702-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L702-L858) · [Before (L476-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L476-L511)

```diff
-             children: (0, xW.jsx)(LW.c, {
-               name: "pen-to-square"
-             })
-           }), !mW && (0, xW.jsx)("span", {
-             className: "PlayerProfileSocialLinkArrow",
-             children: (0, xW.jsx)(LW.c, {
-               name: "arrow-up-right-from-square"
-             })
-           })]
-         })
-       }
-       return (0, xW.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: jW.color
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L513-L543` → after: `L860-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L860-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/114.js#L860-L893) · [Before (L513-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/114.js#L513-L543)

```diff
-         })]
-       })
-     }
- 
-     function jW(WW) {
-       let {
-         socialLinks: iW,
-         editable: OW = !1,
-         userContext: mW,
-         onLinksUpdated: EW
-       } = WW;
-       if (!OW && 0 === iW.length) return null;
-       const PW = new Map(iW.map((WW => [WW.platform, WW]))),
-         LW = OW ? NW.t : iW.map((WW => WW.platform));
-       return (0, xW.jsx)("div", {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L4)

```diff
-   5651: (WW, iW, OW) => {
+   6013: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8-L40` → after: `L8-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L8-L116) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L8-L40)

```diff
-     var mW = OW(1616),
-       EW = OW(62),
-       NW = OW(1172),
-       PW = OW(1107),
-       LW = OW(1095),
-       cW = OW(2192),
-       wW = OW(1605),
-       tW = OW(1383),
-       ZW = OW(1091),
-       xW = OW(25),
-       lW = OW(1532),
-       AW = OW(1391),
-       bW = OW(3591),
-       jW = OW(1638),
-       UW = OW(1283);
-     const kW = [{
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L45` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L121-L127) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L45)

```diff
-       } = (0, NW.B)(), iW = (0, wW.useNavigatePreserveSearch)(), OW = (0, mW.u)(), {
+       } = (0, iC.E)(), DC = (0, nC.useNavigatePreserveSearch)(), lC = (0, kC.g)(), {
+         playerName: jC,
+         playerUrlName: BC
+       } = (0, aC.z)(), MC = (0, aC.r)(), OC = (0, AC.g)(MC.pathname), HC = OC && ("urlId" in OC ? `urlId:${OC.urlId}` : `name:${OC.lowerCaseName}`), WC = (0, oC.useRef)(HC);
+       WC.current = HC;
+       const {
+         userContext: mC,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L47-L53` → after: `L129-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L129-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L129-L243) · [Before (L47-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L47-L53)

```diff
-       } = (0, PW.e)(), KW = (0, cW.e)(), SW = (0, LW.h)(), YW = (yW = OW.pathname).startsWith(jW.z) ? null : yW.startsWith(sW.docs) ? "docs" : yW.startsWith(sW.leaderboard) ? "leaderboard" : "myGames";
-       var yW;
-       const TW = function(WW) {
-         if (!WW.startsWith(jW.z)) return {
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L55-L59` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L245-L246) · [Before (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L55-L59)

```diff
-         const iW = (0, wW.getPreviousLocation)();
-         return {
-           title: "general:back",
-           icon: "arrow-left",
-           to: null !== iW && iW.startsWith(sW.myGames) ? -1 : sW.myGames
+         return lC(), () => {
+           DC = !0, clearTimeout(CC)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L61-L71` → after: `L248-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L248-L253) · [Before (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L61-L71)

```diff
-       }(OW.pathname);
-       return (0, EW.useEffect)((() => {
-         xW.d.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, UW.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [KW && (0, UW.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, UW.jsx)(bW.b, {})
+       }), [PD, kD]), (0, FC.jsxs)("div", {
+         className: sC()("PlayerProfile", {
+           PlayerProfilePortrait: lC
+         }),
+         children: [AD && (0, FC.jsx)(KC.c, {
+           meta: AD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L73` → after: `L255-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L255-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L255-L293) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L73)

```diff
-           className: "StudioLayoutRight",
+           className: "PlayerProfileBackgroundContainer",
+           children: [LD && (0, FC.jsx)(LD, {}), !LD && (0, FC.jsx)("div", {
+             className: "PlayerProfileBackground",
+             style: {
+               backgroundImage: `url(${NC.current})`
+             }
+           })]
+         }), (0, FC.jsxs)("div", {
+           className: "PlayerProfileHeader",
+           children: [(0, FC.jsx)(xC.c, {
+             onClick: oD,
+             children: CC("general:back")
+           }), PD && !fC && !vD && qC.featureFlags.useSocialFeatures && (0, FC.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+             children: (0, FC.jsx)(eC.e, {
+               playerName: PD.player.name,
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L75-L93` → after: `L295-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L295-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L295-L339) · [Before (L75-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L75-L93)

```diff
-             className: "StudioTop",
-             children: [(0, UW.jsx)(ZW.d, {
-               show: !0,
-               socialBarIsDocked: KW
-             }), (0, UW.jsxs)("nav", {
-               className: "StudioNav",
-               children: [(0, UW.jsx)(lW.b, {
-                 icon: TW.icon,
-                 onClick: () => {
-                   iW(TW.to)
-                 },
-                 children: WW(TW.title)
-               }), (0, UW.jsx)("div", {
-                 className: "StudioNavTabs",
-                 children: kW.map((OW => (0, UW.jsxs)(lW.Z, {
-                   active: YW === OW.id,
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L95-L98` → after: `L341-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L341-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/115.js#L341-L345) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/115.js#L95-L98)

```diff
-                   children: [(0, UW.jsx)(AW.c, {
-                     name: OW.icon
-                   }), !SW && WW(OW.title)]
-                 }, OW.id)))
+                   gameWidth: "100%",
+                   useLongRatio: !0,
+                   hideFavourites: !0,
+                   entrySource: "other"
+                 }, CC.schematicId)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/116.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L47)

```diff
-   5668: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => xW
-     });
-     var mW = OW(1089),
-       EW = OW.n(mW),
-       NW = OW(1391),
-       PW = OW(1383),
-       LW = OW(4746),
-       cW = OW(136),
-       wW = OW(4787),
-       tW = OW(4776),
-       ZW = OW(1283);
- 
-     function xW(WW) {
-       let {
- ... (28 more removed lines; see GitHub link above)
+   6030: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L51-L56` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/116.js#L8-L15) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/116.js#L51-L56)

```diff
-     OW(5662);
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(327),
-       LW = OW(1065),
+     var oC = lC(1767),
+       aC = lC(81),
+       PC = lC(1312),
+       AC = lC(1228),
+       KC = lC(1223),
+       LC = lC(2390),
+       vC = lC(1763),
+       bC = lC(1572),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L58-L72` → after: `L17-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L17-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/116.js#L17-L40) · [Before (L58-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/116.js#L58-L72)

```diff
-       wW = OW(1172),
-       tW = OW(1107),
-       ZW = OW(1584),
-       xW = OW(5668),
-       lW = OW(1532),
-       AW = OW(5673),
-       bW = OW(1383),
-       jW = OW(1605),
-       UW = OW(5325),
-       kW = OW(1391),
-       sW = OW(1049),
-       MW = OW(3488),
-       KW = OW(5676),
-       SW = OW(1638),
-       YW = OW(1283);
+       hC = lC(22),
+       kC = lC(1700),
+       QC = lC(1581),
+       rC = lC(3873),
+       yC = lC(1790),
+       iC = lC(1431);
+     const XC = [{
+         id: "myGames",
+         icon: "joystick",
+         title: "studio:myGames"
+       }, {
+         id: "leaderboard",
+         icon: "trophy",
+         title: "studio:leaderboard"
+       }, {
+         id: "docs",
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L77-L114` → after: `L45-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L45-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/116.js#L45-L98) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/116.js#L77-L114)

```diff
-       } = (0, wW.B)(), iW = (0, jW.useNavigatePreserveSearch)(), OW = (0, MW.m)(), EW = (0, mW.useMemo)((() => [...sW.e].sort(((iW, mW) => {
-         var EW, NW;
-         const PW = (null !== (EW = (0, MW.e)(mW, OW)) && void 0 !== EW ? EW : 0) - (null !== (NW = (0, MW.e)(iW, OW)) && void 0 !== NW ? NW : 0);
-         return 0 !== PW ? PW : (0, SW.s)(iW, WW).localeCompare((0, SW.s)(mW, WW))
-       }))), [OW, WW]);
-       return (0, YW.jsxs)(YW.Fragment, {
-         children: [(0, YW.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, YW.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: WW("studio:firstPartyGames")
-           })
-         }), (0, YW.jsx)(AW.b, {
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L116-L117` → after: `L100-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/116.js#L100-L110) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/116.js#L116-L117)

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

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L121-L304` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/116.js#L114) · [Before (L121-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/116.js#L121-L304)

```diff
- 
-     function TW() {
-       const {
-         t: WW
-       } = (0, wW.B)(), iW = (0, jW.useNavigatePreserveSearch)(), {
-         userContext: OW,
-         isUserContextUpdating: EW
-       } = (0, tW.e)(), {
-         isCreating: sW,
-         create: MW
-       } = (0, UW.h)(), [TW, JW] = (0, mW.useState)(null), [hW, HW] = (0, mW.useState)(null), [nW, uW] = (0, mW.useState)(!1);
-       (0, mW.useEffect)((() => {
-         EW || (uW(!1), ZW.e.getPublishedGamePreviews(OW, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
- ... (168 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L4)

```diff
-   5668: (WW, iW, OW) => {
+   6051: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L6)

```diff
-       b: () => xW
+       d: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L8)

```diff
-     var mW = OW(1089),
+     var oC = lC(1214),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L10-L16)

```diff
-       NW = OW(1391),
-       PW = OW(1383),
-       LW = OW(4746),
-       cW = OW(136),
-       wW = OW(4787),
-       tW = OW(4776),
-       ZW = OW(1283);
+       PC = lC(1581),
+       AC = lC(1572),
+       KC = lC(5039),
+       LC = lC(157),
+       vC = lC(5103),
+       bC = lC(5075),
+       cC = lC(1431);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L23-L24)

```diff
-         mW = (0, wW.f)(iW, OW),
-         xW = (0, LW.f)(mW),
+         oC = (0, vC.h)(DC, lC),
+         hC = (0, KC.h)(oC),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L28)

```diff
-         children: [xW.isLoading && !lW && (0, ZW.jsx)(PW.d, {
+         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L34-L35)

```diff
-           style: (0, tW.f)(xW),
-           children: (0, ZW.jsx)(tW.b, {
+           style: (0, bC.i)(hC),
+           children: (0, cC.jsx)(bC.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L40)

```diff
-           children: (0, ZW.jsx)(NW.c, {
+           children: (0, cC.jsx)(PC.b, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L47)

```diff
-   7511: (WW, iW, OW) => {
+   6035: (CC, DC, lC) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L51-L53)

```diff
-     OW(5662);
-     var mW = OW(62),
-       EW = OW(1089),
+     lC(6044);
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L55-L143` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L55-L72) · [Before (L55-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L55-L143)

```diff
-       PW = OW(327),
-       LW = OW(1065),
-       cW = OW(1217),
-       wW = OW(1049),
-       tW = OW(1172),
-       ZW = OW(1584),
-       xW = OW(4792),
-       lW = OW(1107),
-       AW = OW(5668),
-       bW = OW(3610),
-       jW = OW(1532),
-       UW = OW(5271),
-       kW = OW(5673),
-       sW = OW(1383),
-       MW = OW(1605),
-       KW = OW(5268),
- ... (73 more removed lines; see GitHub link above)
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
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L149-L252` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L77-L82) · [Before (L149-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L149-L252)

```diff
-       } = (0, tW.B)(), EW = (0, MW.useNavigatePreserveSearch)(), {
-         userContext: NW,
-         isUserContextUpdating: yW
-       } = (0, lW.e)(), eW = (0, SW.m)(), [VW, pW] = (0, KW.q)(), fW = (CW = VW.get(nW), hW.some((WW => WW.scope === CW)) ? CW : oW);
-       var CW;
-       const XW = function(WW) {
-           return PW.T.includes(WW) ? WW : null
-         }(VW.get(uW)),
-         BW = (0, KW.f)(VW.get(KW.b)),
-         [qW, RW] = (0, mW.useState)(null),
-         [GW, IW] = (0, mW.useState)(!1);
- 
-       function aW(WW) {
-         pW((iW => {
-           (0, KW.j)(iW, nW, WW.scope === oW ? null : WW.scope), (0, KW.j)(iW, uW, WW.category), (0, KW.m)(iW, WW.page)
-         }))
- ... (88 more removed lines; see GitHub link above)
+       } = (0, vC.E)(), DC = (0, yC.useNavigatePreserveSearch)(), lC = (0, EC.p)(), aC = (0, oC.useMemo)((() => [...RC.b].sort(((DC, oC) => {
+         var aC, PC;
+         const AC = (null !== (aC = (0, EC.e)(oC, lC)) && void 0 !== aC ? aC : 0) - (null !== (PC = (0, EC.e)(DC, lC)) && void 0 !== PC ? PC : 0);
+         return 0 !== AC ? AC : (0, nC.p)(DC, CC).localeCompare((0, nC.p)(oC, CC))
+       }))), [lC, CC]);
+       return (0, wC.jsxs)(wC.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L257-L352` → after: `L87-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L87-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L87-L102) · [Before (L257-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L257-L352)

```diff
-             children: OW("studio:leaderboard")
-           })
-         }), (0, JW.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!FW && (0, JW.jsx)("div", {
-             children: OW("studio:leaderboardBanner")
-           }), FW && (0, JW.jsx)("div", {
-             children: OW("studio:leaderboardDormantBanner")
-           }), (0, JW.jsx)("div", {
-             children: OW("studio:leaderboardMetricsBanner", {
-               days: dW
-             })
-           })]
-         }), rW && (0, JW.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: hW.map((WW => (0, JW.jsx)(jW.Z, {
- ... (80 more removed lines; see GitHub link above)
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
+           getRowKey: CC => CC,
+           renderRow: oC => {
+             var aC;
+             return (0, wC.jsxs)("tr", {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L354` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L104) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L354)

```diff
-                 EW(WW.url)
+                 DC((0, nC.r)((0, KC.f)(oC, !0)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L356-L357` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L106-L112) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L356-L357)

```diff
-               children: [(0, JW.jsx)(vW, {
-                 position: WW.position
+               children: [(0, wC.jsx)("td", {
+                 children: (0, wC.jsx)(xC.f, {
+                   thumbnail: (0, wC.jsx)(xC.b, {
+                     game: oC
+                   }),
+                   name: (0, nC.p)(oC, CC)
+                 })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L359-L379` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L114) · [Before (L359-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L359-L379)

```diff
-                 children: (0, JW.jsx)(YW.e, {
-                   thumbnail: WW.thumbnail,
-                   name: WW.name
-                 })
-               }), (0, JW.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === WW.owner && "-", null !== WW.owner && (0, JW.jsx)(bW.g, {
-                   playerSocialPreview: WW.owner,
-                   showLocation: !1,
-                   opensProfileCard: !1
-                 })]
-               }), null === XW && (0, JW.jsx)("td", {
-                 children: (0, PW.gb)(WW.category)
-               }), rW && (0, JW.jsx)(DW, {
-                 discoverability: WW.discoverability
-               }), (0, JW.jsx)(gW, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, LC.I)(null !== (aC = (0, EC.e)(oC, lC)) && void 0 !== aC ? aC : 0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L398` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L235) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L398)

```diff
-   5676: (WW, iW, OW) => {
+   6060: (CC, DC, lC) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L400-L401` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L237-L238) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L400-L401)

```diff
-       c: () => PW,
-       e: () => NW
+       b: () => AC,
+       f: () => PC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L403-L404` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L240-L241) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L403-L404)

```diff
-     var mW = OW(1638),
-       EW = OW(1283);
+     var oC = lC(1790),
+       aC = lC(1431);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L429` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L266) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L429)

```diff
-         src: (0, mW.o)(iW),
+         src: (0, oC.m)(DC),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L434` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L271) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L434)

```diff
-   7392: (WW, iW, OW) => {
+   6056: (CC, DC, lC) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L436` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L273) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L436)

```diff
-       e: () => mW
+       c: () => KC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L438-L449` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L275-L276) · [Before (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L438-L449)

```diff
-     const mW = {
-       1: OW(7401),
-       2: OW(7406),
-       3: OW(7411)
-     }
-   },
-   5673: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => LW
-     });
-     var mW = OW(62),
-       EW = OW(1089),
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L451` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L278) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L451)

```diff
-       PW = OW(1283);
+       AC = lC(1431);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L477-L486` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/117.js#L304) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/117.js#L477-L486)

```diff
-   5662: () => {},
-   7401: WW => {
-     WW.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   7406: WW => {
-     WW.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   7411: WW => {
-     WW.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   6044: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L4)

```diff
-   5668: (WW, iW, OW) => {
+   6051: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L6)

```diff
-       b: () => xW
+       d: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L8)

```diff
-     var mW = OW(1089),
+     var oC = lC(1214),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L10-L16)

```diff
-       NW = OW(1391),
-       PW = OW(1383),
-       LW = OW(4746),
-       cW = OW(136),
-       wW = OW(4787),
-       tW = OW(4776),
-       ZW = OW(1283);
+       PC = lC(1581),
+       AC = lC(1572),
+       KC = lC(5039),
+       LC = lC(157),
+       vC = lC(5103),
+       bC = lC(5075),
+       cC = lC(1431);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L23-L24)

```diff
-         mW = (0, wW.f)(iW, OW),
-         xW = (0, LW.f)(mW),
+         oC = (0, vC.h)(DC, lC),
+         hC = (0, KC.h)(oC),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L28)

```diff
-         children: [xW.isLoading && !lW && (0, ZW.jsx)(PW.d, {
+         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L34-L35)

```diff
-           style: (0, tW.f)(xW),
-           children: (0, ZW.jsx)(tW.b, {
+           style: (0, bC.i)(hC),
+           children: (0, cC.jsx)(bC.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L40)

```diff
-           children: (0, ZW.jsx)(NW.c, {
+           children: (0, cC.jsx)(PC.b, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L47` → after: `L47-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L47-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L47-L444) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L47)

```diff
-   5947: (WW, iW, OW) => {
+   7739: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => tC
+     });
+     lC(6044);
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(368),
+       KC = lC(1194),
+       LC = lC(1355),
+       vC = lC(1177),
+       bC = lC(1312),
+       cC = lC(1750),
+       hC = lC(5108),
+       kC = lC(1228),
+ ... (382 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L51-L52` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L448-L449) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L51-L52)

```diff
-     var mW = OW(62),
-       EW = OW(1089),
+     var oC = lC(81),
+       aC = lC(1214),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L54-L182` → after: `L451-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L451-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L451-L472) · [Before (L54-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L54-L182)

```diff
-       PW = OW(5864),
-       LW = OW(1383),
-       cW = OW(1172),
-       wW = OW(4344),
-       tW = OW(4464),
-       ZW = OW(1391),
-       xW = OW(4349),
-       lW = OW(5952),
-       AW = OW(5978),
-       bW = OW(1283);
- 
-     function jW(WW) {
-       let {
-         folderName: iW,
-         onTexturePackUpdated: EW,
-         disabled: jW = !1,
- ... (113 more removed lines; see GitHub link above)
+       AC = lC(1431);
+ 
+     function KC(CC) {
+       let {
+         columns: DC,
+         rows: lC,
+         getRowKey: aC,
+         renderRow: KC,
+         className: LC
+       } = CC;
+       return (0, AC.jsxs)("table", {
+         className: PC()("Table", LC),
+         children: [(0, AC.jsx)("thead", {
+           children: (0, AC.jsx)("tr", {
+             children: DC.map((CC => (0, AC.jsx)("th", {
+               children: CC.header
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L187-L943` → after: `L477-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L477-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/118.js#L477-L485) · [Before (L187-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/118.js#L187-L943)

```diff
-   5978: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => tW,
-       e: () => wW
-     });
-     var mW = OW(62),
-       EW = OW(1532),
-       NW = OW(1172),
-       PW = OW(100),
-       LW = OW(4304),
-       cW = OW(1283);
- 
-     function wW() {
-       return !(0, PW.isMobile)()
-     }
- 
- ... (741 more removed lines; see GitHub link above)
+   6044: () => {},
+   7621: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   7627: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   7633: CC => {
+     CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L4)

```diff
-   7485: (WW, iW, OW) => {
+   6051: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L6)

```diff
-       c: () => kW
+       d: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L8-L16` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L8) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L8-L16)

```diff
-     var mW = OW(62),
-       EW = OW(1532),
-       NW = OW(1584),
-       PW = OW(4723),
-       LW = OW(1107),
-       cW = OW(1383),
-       wW = OW(1434),
-       tW = OW(1391),
-       ZW = OW(1089),
+     var oC = lC(1214),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L18-L19` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L10-L16) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L18-L19)

```diff
-       lW = OW(7482),
-       AW = OW(1283);
+       PC = lC(1581),
+       AC = lC(1572),
+       KC = lC(5039),
+       LC = lC(157),
+       vC = lC(5103),
+       bC = lC(5075),
+       cC = lC(1431);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L23-L24` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L20) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L23-L24)

```diff
-         info: iW,
-         className: OW
+         game: DC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26-L29` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L22-L25) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L26-L29)

```diff
-       const {
-         statusText: mW,
-         rowText: EW
-       } = (0, lW.h)();
+       const lC = (0, LC.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         oC = (0, vC.h)(DC, lC),
+         hC = (0, KC.h)(oC),
+         kC = void 0 !== hC.blurhash;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L31-L61` → after: `L27-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L27-L42) · [Before (L31-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L31-L61)

```diff
-         className: xW()("GameApprovalInfoDetails", OW),
-         children: [(0, AW.jsxs)("div", {
-           className: xW()("GameApprovalInfoSummary", iW.overallPassed ? "Passed" : "Failed"),
-           children: [(0, AW.jsx)(tW.c, {
-             name: iW.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, AW.jsx)("span", {
-             children: mW(iW.status)
-           })]
-         }), iW.rows.length > 0 && (0, AW.jsx)("div", {
-           className: "GameApprovalInfoRows",
-           children: iW.rows.map((WW => {
-             const {
-               label: iW,
-               value: OW
-             } = EW(WW);
-             return (0, AW.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+         className: "SchematicImageContainer",
+         children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
+           loaderType: "Secondary"
+         }), !hC.failed && (null !== hC.src || kC) && (0, cC.jsx)("div", {
+           className: aC()("SchematicImage", bC.j, {
+             SchematicImageFadeIn: hC.fadeIn && !kC
+           }),
+           style: (0, bC.i)(hC),
+           children: (0, cC.jsx)(bC.e, {
+             image: hC
+           })
+         }), hC.failed && (0, cC.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, cC.jsx)(PC.b, {
+             name: "face-dizzy"
+           })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L65-L77` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L46-L63) · [Before (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L65-L77)

```diff
-     var jW = OW(1172),
-       UW = OW(1422);
- 
-     function kW(WW) {
-       UW.NotificationProvider.showCustomPopup({
-         body: () => (0, AW.jsx)(sW, {
-           ...WW
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
-     }
+   },
+   6183: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => yC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(6126),
+       KC = lC(1572),
+       LC = lC(1312),
+       vC = lC(4603),
+       bC = lC(4755),
+       cC = lC(1581),
+       hC = lC(4609),
+       kC = lC(6189),
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L81-L83` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L67-L71) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L81-L83)

```diff
-         schematicId: iW,
-         canOverride: OW,
-         onApprovalChanged: ZW
+         folderName: DC,
+         onTexturePackUpdated: aC,
+         disabled: yC = !1,
+         maxFileSizeMb: iC,
+         packOwner: XC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L87-L107` → after: `L75-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L75-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/119.js#L75-L125) · [Before (L87-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/119.js#L87-L107)

```diff
-       } = (0, jW.B)(), {
-         userContext: lW
-       } = (0, LW.e)(), UW = (0, PW.c)(), [kW, sW] = (0, mW.useState)(null), [MW, KW] = (0, mW.useState)(null), [SW, YW] = (0, mW.useState)(!1), yW = (0, mW.useCallback)((() => {
-         KW(null), NW.e.getGameApprovalInfo(lW, iW).then((WW => {
-           UW.current && sW(WW)
-         })).catch((WW => {
-           console.error("Failed to get game approval info", WW), UW.current && KW(xW("studio:approvalLoadFailed"))
-         }))
-       }), [lW, iW, UW, xW]);
-       (0, mW.useEffect)((() => {
-         yW()
-       }), [yW]);
-       const TW = WW => {
-         SW || (YW(!0), NW.e.setGameApproval(lW, iW, WW).then((() => {
-           null === ZW || void 0 === ZW || ZW(), UW.current && yW()
-         })).catch((WW => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, LC.E)(), [EC, xC] = (0, oC.useState)(!1), [nC, wC] = (0, oC.useState)(null), [uC, jC] = (0, oC.useState)(null), SC = (0, oC.useRef)(null);
+       async function BC(CC) {
+         xC(!0);
+         try {
+           const DC = await (0, vC.l)(CC);
+           if ("customGame" === XC && (0, bC.l)(DC)) return void wC(RC(bC.e));
+           if (void 0 !== iC) {
+             const CC = JSON.stringify(DC).length / 1048576;
+             if (CC > iC) return void wC(RC("customTexturePack:packTooBig", {
+               size: CC.toFixed(1),
+               max: iC
+             }))
+           }
+           wC(null), jC(null), aC(DC), SC.current = DC,
+             function(CC, DC) {
+               const oC = CC.modelOverrides;
+ ... (35 more added lines; see GitHub link above)
```
