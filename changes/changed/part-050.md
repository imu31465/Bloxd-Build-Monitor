# Changed — Bundle Modifications Report (Part 050 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `50 / 134` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10-L207` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/273.js#L79-L178) · [Before (L10-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/273.js#L10-L207)

```diff
-     const HF = 1 / 2.2,
-       oF = 2.2;
-     Math.sqrt(5);
-     let vF = .001
-   },
-   39433: (FF, jF, pF) => {
-     function HF(FF) {
-       return parseInt(FF.toString().replace(/\W/g, ""))
-     }
- 
-     function oF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(FF - jF) <= pF
-     }
- 
-     function vF(FF, jF, pF) {
- ... (182 more removed lines; see GitHub link above)
+     const tV = {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L209-L211` → after: `L180-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L180-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/273.js#L180-L235) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/273.js#L209-L211)

```diff
-       }(FF, pF, jF)));
-       return () => {
-         for (const FF of pF) FF?.()
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L3)

```diff
- export const ids = [274, 281];
+ export const ids = [274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L5-L25)

```diff
-   40605: FF => {
-     FF.exports = function(FF) {
-       return null != FF && null != FF.constructor && "function" === typeof FF.constructor.isBuffer && FF.constructor.isBuffer(FF)
-     }
-   },
-   40586: (FF, jF, pF) => {
-     var HF = pF(40595),
-       oF = pF(40598),
-       vF = pF(40605);
-     pF.g.__TYPEDARRAY_POOL || (pF.g.__TYPEDARRAY_POOL = {
-       UINT8: oF([32, 0]),
-       UINT16: oF([32, 0]),
-       UINT32: oF([32, 0]),
-       INT8: oF([32, 0]),
-       INT16: oF([32, 0]),
-       INT32: oF([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   39975: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => fV,
+       h: () => tV,
+       l: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L27-L133` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L10-L13) · [Before (L27-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L27-L133)

```diff
-     var WF = "undefined" !== typeof Uint8ClampedArray,
-       tF = pF.g.__TYPEDARRAY_POOL;
-     tF.UINT8C || (tF.UINT8C = oF([32, 0])), tF.BUFFER || (tF.BUFFER = oF([32, 0]));
-     var KF = tF.DATA,
-       zF = tF.BUFFER;
- 
-     function CF(FF) {
-       if (FF) {
-         var jF = FF.length || FF.byteLength,
-           pF = HF.log2(jF);
-         KF[pF].push(FF)
-       }
-     }
- 
-     function qF(FF) {
-       FF = HF.nextPow2(FF);
- ... (91 more removed lines; see GitHub link above)
+     const tV = 1 / 2.2,
+       pV = 2.2;
+     Math.sqrt(5);
+     let fV = .001
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L135` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L15) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L135)

```diff
-   40595: (FF, jF) => {
+   40003: (VV, XV, PV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L137-L138` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L17) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L137-L138)

```diff
-       var jF = 32;
-       return (FF &= -FF) && jF--, 65535 & FF && (jF -= 16), 16711935 & FF && (jF -= 8), 252645135 & FF && (jF -= 4), 858993459 & FF && (jF -= 2), 1431655765 & FF && (jF -= 1), jF
+       return parseInt(VV.toString().replace(/\W/g, ""))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L210-L212` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L21-L22) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L210-L212)

```diff
-       for (var pF = 0; pF < FF; ++pF)
-         if (!(jF[pF] <= jF[pF + FF])) return !0;
-       return !1
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(VV - XV) <= PV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L215-L245` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L25-L27) · [Before (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L215-L245)

```diff
-     function KF(FF, jF, pF, HF) {
-       for (var oF = 0, vF = 0, WF = 0, KF = FF.length; WF < KF; ++WF) {
-         var zF = FF[WF];
-         if (!tF(jF, zF)) {
-           for (var CF = 0; CF < 2 * jF; ++CF) pF[oF++] = zF[CF];
-           HF[vF++] = WF
-         }
-       }
-       return vF
-     }
- 
-     function zF(FF, jF, pF, HF) {
-       var tF = FF.length,
-         zF = jF.length;
-       if (!(tF <= 0 || zF <= 0)) {
-         var CF = FF[0].length >>> 1;
- ... (15 more removed lines; see GitHub link above)
+     function fV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return VV < XV - tV || VV > PV + tV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L249` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L31) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L249)

```diff
-       HF.push([FF, jF])
+       return VV === XV ? VV : Math.random() * (XV - VV) + VV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L513-L522` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L35) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L513-L522)

```diff
-       for (var HF = 2 * (FF + 1), oF = FF + 1; oF <= jF; ++oF) {
-         for (var vF = pF[HF++], WF = pF[HF++], tF = oF, KF = HF - 2; tF-- > FF;) {
-           var zF = pF[KF - 2],
-             CF = pF[KF - 1];
-           if (zF < vF) break;
-           if (zF === vF && CF < WF) break;
-           pF[KF] = zF, pF[KF + 1] = CF, KF -= 2
-         }
-         pF[KF] = vF, pF[KF + 1] = WF
-       }
+       return VV + (XV - VV) * PV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L526-L529` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L39-L40) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L526-L529)

```diff
-       jF *= 2;
-       var HF = pF[FF *= 2],
-         oF = pF[FF + 1];
-       pF[FF] = pF[jF], pF[FF + 1] = pF[jF + 1], pF[jF] = HF, pF[jF + 1] = oF
+       let tV = wV(XV - VV, 360);
+       return tV > 180 && (tV -= 360), VV + tV * bV(PV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L533-L540` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L44-L45) · [Before (L533-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L533-L540)

```diff
-       jF *= 2, pF[FF *= 2] = pF[jF], pF[FF + 1] = pF[jF + 1]
-     }
- 
-     function vF(FF, jF, pF, HF) {
-       jF *= 2, pF *= 2;
-       var oF = HF[FF *= 2],
-         vF = HF[FF + 1];
-       HF[FF] = HF[jF], HF[FF + 1] = HF[jF + 1], HF[jF] = HF[pF], HF[jF + 1] = HF[pF + 1], HF[pF] = oF, HF[pF + 1] = vF
+       let tV;
+       return tV = VV != XV ? bV((PV - VV) / (XV - VV)) : 0, tV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L544-L1105` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L49-L51) · [Before (L544-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L544-L1105)

```diff
-       jF *= 2, oF[FF *= 2] = oF[jF], oF[jF] = pF, oF[FF + 1] = oF[jF + 1], oF[jF + 1] = HF
-     }
- 
-     function tF(FF, jF, pF) {
-       jF *= 2;
-       var HF = pF[FF *= 2],
-         oF = pF[jF];
-       return !(HF < oF) && (HF !== oF || pF[FF + 1] > pF[jF + 1])
-     }
- 
-     function KF(FF, jF, pF, HF) {
-       var oF = HF[FF *= 2];
-       return oF < jF || oF === jF && HF[FF + 1] < pF
-     }
- 
-     function zF(FF, CF, qF) {
- ... (546 more removed lines; see GitHub link above)
+       const fV = pV * pV,
+         IV = pV * fV;
+       return VV * (2 * IV - 3 * fV + 1) + PV * (-2 * IV + 3 * fV) + XV * (IV - 2 * fV + pV) + tV * (IV - fV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1108-L1113` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L54-L56) · [Before (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1108-L1113)

```diff
-     function cF(FF) {
-       var jF = -1,
-         pF = Array(FF.size);
-       return FF.forEach((function(FF) {
-         pF[++jF] = FF
-       })), pF
+     function cV(VV, XV, PV, tV, pV) {
+       const fV = pV * pV;
+       return 6 * (fV - pV) * VV + (3 * fV - 4 * pV + 1) * XV + 6 * (-fV + pV) * PV + (3 * fV - 2 * pV) * tV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1152-L1157` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L60-L62) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1152-L1157)

```diff
-       var jF = -1,
-         pF = FF ? FF.length : 0;
-       for (this.clear(); ++jF < pF;) {
-         var HF = FF[jF];
-         this.set(HF[0], HF[1])
-       }
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(PV, Math.max(XV, VV))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1161-L1166` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L66) · [Before (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1161-L1166)

```diff
-       var jF = -1,
-         pF = FF ? FF.length : 0;
-       for (this.clear(); ++jF < pF;) {
-         var HF = FF[jF];
-         this.set(HF[0], HF[1])
-       }
+       return VV -= 2 * Math.PI * Math.floor((VV + Math.PI) / (2 * Math.PI))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1170-L1175` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L70-L71) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1170-L1175)

```diff
-       var jF = -1,
-         pF = FF ? FF.length : 0;
-       for (this.clear(); ++jF < pF;) {
-         var HF = FF[jF];
-         this.set(HF[0], HF[1])
-       }
+       const XV = VV.toString(16);
+       return VV <= 15 ? ("0" + XV).toUpperCase() : XV.toUpperCase()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1179-L1195` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L75-L83) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1179-L1195)

```diff
-       this.__data__ = new Ij(FF)
-     }
- 
-     function Lj(FF, jF) {
-       var pF = cj(FF) || function(FF) {
-           return function(FF) {
-             return function(FF) {
-               return !!FF && "object" == typeof FF
-             }(FF) && uj(FF)
-           }(FF) && jj.call(FF, "callee") && (!zj.call(FF, "callee") || pj.call(FF) == vF)
-         }(FF) ? function(FF, jF) {
-           for (var pF = -1, HF = Array(FF); ++pF < FF;) HF[pF] = jF(pF);
-           return HF
-         }(FF.length, String) : [],
-         HF = pF.length,
-         oF = !!HF;
- ... (1 more removed lines; see GitHub link above)
+       if (Math.log2) return Math.floor(Math.log2(VV));
+       if (VV < 0) return NaN;
+       if (0 === VV) return -1 / 0;
+       let XV = 0;
+       if (VV < 1) {
+         for (; VV < 1;) XV++, VV *= 2;
+         XV = -XV
+       } else if (VV > 1)
+         for (; VV > 1;) XV++, VV = Math.floor(VV / 2);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1205-L1320` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L88) · [Before (L1205-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1205-L1320)

```diff
-       for (var pF = FF.length; pF--;)
-         if (wj(FF[pF][0], jF)) return pF;
-       return -1
-     }
- 
-     function aj(FF, jF, pF, HF, oF, iF, JF) {
-       var LF;
-       if (HF && (LF = iF ? HF(FF, oF, iF, JF) : HF(FF)), void 0 !== LF) return LF;
-       if (!Pj(FF)) return FF;
-       var xF = cj(FF);
-       if (xF) {
-         if (LF = function(FF) {
-             var jF = FF.length,
-               pF = FF.constructor(jF);
-             jF && "string" == typeof FF[0] && jj.call(FF, "index") && (pF.index = FF.index, pF.input = FF.input);
-             return pF
- ... (100 more removed lines; see GitHub link above)
+       return VV - Math.floor(VV / XV) * XV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1323-L1325` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L91-L92) · [Before (L1323-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1323-L1325)

```diff
-     function Ej(FF) {
-       var jF = new FF.constructor(FF.byteLength);
-       return new Wj(jF).set(new Wj(FF)), jF
+     function nV(VV, XV, PV) {
+       return (VV - XV) / (PV - XV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1328-L1335` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L95-L96) · [Before (L1328-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1328-L1335)

```diff
-     function dj(FF, jF, pF, HF) {
-       pF || (pF = {});
-       for (var oF = -1, vF = jF.length; ++oF < vF;) {
-         var WF = jF[oF],
-           tF = HF ? HF(pF[WF], FF[WF], WF, pF, FF) : void 0;
-         xj(pF, WF, void 0 === tF ? FF[WF] : tF)
-       }
-       return pF
+     function eV(VV, XV, PV) {
+       return VV * (PV - XV) + XV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1339-L1343` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L100-L101) · [Before (L1339-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1339-L1343)

```diff
-       var pF = FF.__data__;
-       return function(FF) {
-         var jF = typeof FF;
-         return "string" == jF || "number" == jF || "symbol" == jF || "boolean" == jF ? "__proto__" !== FF : null === FF
-       }(jF) ? pF["string" == typeof jF ? "string" : "hash"] : pF.map
+       let PV = wV(XV - VV, 360);
+       return PV > 180 && (PV -= 360), PV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1347-L1350` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L105-L106) · [Before (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1347-L1350)

```diff
-       var pF = function(FF, jF) {
-         return null == FF ? void 0 : FF[jF]
-       }(FF, jF);
-       return Vj(pF) ? pF : void 0
+       const PV = wV(VV, 2 * XV);
+       return XV - Math.abs(PV - XV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1422-L1440` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L109-L111) · [Before (L1422-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1422-L1440)

```diff
-     function ej(FF, jF) {
-       return !!(jF = null == jF ? oF : jF) && ("number" == typeof FF || xF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < jF
-     }
- 
-     function Gj(FF) {
-       var jF = FF && FF.constructor;
-       return FF === ("function" == typeof jF && jF.prototype || kF)
-     }
- 
-     function Sj(FF) {
-       if (null != FF) {
-         try {
-           return Fj.call(FF)
-         } catch (jF) {}
-         try {
-           return FF + ""
- ... (3 more removed lines; see GitHub link above)
+     function UV(VV, XV, PV) {
+       let tV = bV(PV);
+       return tV = -2 * tV * tV * tV + 3 * tV * tV, XV * tV + VV * (1 - tV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1443-L1468` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L114-L116) · [Before (L1443-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1443-L1468)

```diff
-     function wj(FF, jF) {
-       return FF === jF || FF !== FF && jF !== jF
-     }(lj && Uj(new lj(new ArrayBuffer(1))) != DF || sj && Uj(new sj) != CF || Zj && Uj(Zj.resolve()) != iF || yj && Uj(new yj) != sF || Jj && Uj(new Jj) != JF) && (Uj = function(FF) {
-       var jF = pj.call(FF),
-         pF = jF == gF ? FF.constructor : void 0,
-         HF = pF ? Sj(pF) : void 0;
-       if (HF) switch (HF) {
-         case Dj:
-           return DF;
-         case hj:
-           return CF;
-         case bj:
-           return iF;
-         case Oj:
-           return sF;
-         case Yj:
- ... (10 more removed lines; see GitHub link above)
+     function CV(VV, XV, PV) {
+       let tV;
+       return tV = Math.abs(XV - VV) <= PV ? XV : VV + Math.sign(XV - VV) * PV, tV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1474-L1476` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L119-L122) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1474-L1476)

```diff
-     function kj(FF) {
-       var jF = Pj(FF) ? pj.call(FF) : "";
-       return jF == KF || jF == zF
+     function lV(VV, XV, PV) {
+       const tV = sV(VV, XV);
+       let pV;
+       return pV = -PV < tV && tV < PV ? XV : CV(VV, XV = VV + tV, PV), pV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1479-L1481` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L125-L126) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1479-L1481)

```diff
-     function Pj(FF) {
-       var jF = typeof FF;
-       return !!FF && ("object" == jF || "function" == jF)
+     function EV(VV, XV, PV) {
+       return (VV - XV) / (PV - XV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1498-L1508` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L130) · [Before (L1498-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1498-L1508)

```diff
-       for (var HF = FF.length, oF = -1 / 0, vF = 1 / 0, WF = 0; WF < HF; WF++) {
-         var tF = (pF[0][WF] - FF[WF]) / jF[WF],
-           KF = (pF[1][WF] - FF[WF]) / jF[WF];
-         if (tF > KF) {
-           var zF = tF;
-           tF = KF, KF = zF
-         }
-         if (KF < oF || tF > vF) return 1 / 0;
-         tF > oF && (oF = tF), KF < vF && (vF = KF)
-       }
-       return oF > vF ? 1 / 0 : oF
+       return (PV - XV) * VV + XV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1523-L1741` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L133-L135) · [Before (L1523-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1523-L1741)

```diff
-     function oF(FF) {
-       for (var jF, pF, oF = 0, vF = FF.length, WF = 0; WF < FF.length;) {
-         for (jF = FF[WF], pF = 0; WF < vF && FF[WF] === jF;) ++WF, ++pF;
-         oF += HF.log2(pF) / 7 | 0, oF += HF.log2(jF >>> 0) / 7 | 0, oF += 2
-       }
-       return oF
-     }
-     jF.size = oF, jF.encode = function(FF, jF) {
-       jF || (jF = new Uint8Array(oF(FF)));
-       for (var pF, HF, vF = 0, WF = jF.length, tF = 0; tF < FF.length;) {
-         for (pF = FF[tF], HF = 0; tF < FF.length && FF[tF] === pF;) ++tF, ++HF;
-         for (; vF < WF && HF >= 128;) jF[vF++] = 128 + (127 & HF), HF >>>= 7;
-         if (vF >= WF) throw new Error("RLE buffer overflow");
-         for (jF[vF++] = HF, pF >>>= 0; vF < WF && pF >= 128;) jF[vF++] = 128 + (127 & pF), pF >>>= 7;
-         if (vF >= WF) throw new Error("RLE buffer overflow");
-         jF[vF++] = pF
- ... (203 more removed lines; see GitHub link above)
+     function FV(VV, XV) {
+       const PV = VV % XV;
+       return 0 === PV ? XV : FV(XV, PV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1743` → after: `L137-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L137-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L137-L162) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1743)

```diff
-     oF._TmpMatrix = HF.e.Identity()
+     PV.r(XV), PV.d(XV, {
+       Clamp: () => bV,
+       DeltaAngle: () => sV,
+       Denormalize: () => eV,
+       ExtractAsInt: () => tV,
+       Hermite: () => ZV,
+       Hermite1stDerivative: () => cV,
+       HighestCommonFactor: () => FV,
+       ILog2: () => TV,
+       InverseLerp: () => jV,
+       Lerp: () => SV,
+       LerpAngle: () => gV,
+       MoveTowards: () => CV,
+       MoveTowardsAngle: () => lV,
+       Normalize: () => nV,
+       NormalizeRadians: () => kV,
+ ... (10 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1745` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L164) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1745)

```diff
-   39408: (FF, jF, pF) => {
+   39964: (VV, XV, PV) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1747` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L166) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1747)

```diff
-       Matrix: () => HF.e,
+       Matrix: () => tV.b,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1750-L1752` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L169-L171) · [Before (L1750-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1750-L1752)

```diff
-       TmpVectors: () => HF.m,
-       Vector2: () => HF.o,
-       wl: () => HF.q,
+       TmpVectors: () => tV.l,
+       Vector2: () => tV.n,
+       hL: () => tV.o,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1755` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L174) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1755)

```diff
-     var HF = pF(39410);
+     var tV = PV(39969);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1758` → after: `L177-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L177-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L177-L186) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1758)

```diff
-   40411: (FF, jF, pF) => {
+   39982: (VV, XV, PV) => {
+     function tV(VV, XV) {
+       const PV = [];
+       for (let tV = 0; tV < VV; ++tV) PV.push(XV());
+       return PV
+     }
+ 
+     function pV(VV, XV) {
+       return tV(VV, XV)
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1760` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L188-L190) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1760)

```diff
-       b: () => HF
+       b: () => tV,
+       d: () => pV,
+       h: () => IV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1762-L1773` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L192-L211) · [Before (L1762-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1762-L1773)

```diff
-     class HF {
-       constructor(FF, jF, pF, HF) {
-         this.x = FF, this.y = jF, this.width = pF, this.height = HF
-       }
-       toGlobal(FF, jF) {
-         return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
-       }
-       toGlobalToRef(FF, jF, pF) {
-         return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
-       }
-       clone() {
-         return new HF(this.x, this.y, this.width, this.height)
+     const fV = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function IV(VV, XV) {
+       const PV = fV.map((PV => function(VV, XV, PV) {
+         const tV = VV[XV];
+         if ("function" !== typeof tV) return null;
+         const pV = function() {
+           const tV = VV.length,
+             fV = pV.previous.apply(VV, arguments);
+           return PV(XV, tV), fV
+         };
+         return tV.next = pV, pV.previous = tV, VV[XV] = pV, () => {
+           const PV = pV.previous;
+           if (!PV) return;
+           const tV = pV.next;
+           tV ? (PV.next = tV, tV.previous = PV) : (PV.next = void 0, VV[XV] = PV), pV.next = void 0, pV.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1777-L1783` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L215) · [Before (L1777-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1777-L1783)

```diff
-   40227: (FF, jF, pF) => {
-     function HF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const jF = 16 * Math.random() | 0;
-         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
-       }))
-     }
+   40011: (VV, XV, PV) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1785-L1786` → after: `L217-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/274.js#L217-L228) · [Before (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/274.js#L1785-L1786)

```diff
-       b: () => HF
-     })
+       d: () => fV,
+       g: () => pV
+     });
+     const tV = {};
+ 
+     function pV(VV, XV) {
+       tV[VV] = XV
+     }
+ 
+     function fV(VV) {
+       return tV[VV]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [275, 281, 285];
+ export const ids = [275, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L7)

```diff
-   43030: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => WF,
-       g: () => tF
+   41193: VV => {
+     VV.exports = function(VV) {
+       return null != VV && null != VV.constructor && "function" === typeof VV.constructor.isBuffer && VV.constructor.isBuffer(VV)
+     }
+   },
+   41176: (VV, XV, PV) => {
+     var tV = PV(41183),
+       pV = PV(41190),
+       fV = PV(41193);
+     PV.g.__TYPEDARRAY_POOL || (PV.g.__TYPEDARRAY_POOL = {
+       UINT8: pV([32, 0]),
+       UINT16: pV([32, 0]),
+       UINT32: pV([32, 0]),
+       INT8: pV([32, 0]),
+       INT16: pV([32, 0]),
+       INT32: pV([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L9-L19` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L27-L37) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L19)

```diff
-     var HF = pF(41093),
-       oF = pF(42835),
-       vF = pF(43012),
-       WF = {};
-     class tF {
-       constructor(FF) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
-       }
-       add(FF) {
-         const jF = FF.getSimpleName();
-         this.attached[jF] ? HF.e.Warn("camera input of type " + jF + " already exists on camera") : (this.attached[jF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(t … [truncated]
+     var IV = "undefined" !== typeof Uint8ClampedArray,
+       SV = PV.g.__TYPEDARRAY_POOL;
+     SV.UINT8C || (SV.UINT8C = pV([32, 0])), SV.BUFFER || (SV.BUFFER = pV([32, 0]));
+     var gV = SV.DATA,
+       jV = SV.BUFFER;
+ 
+     function ZV(VV) {
+       if (VV) {
+         var XV = VV.length || VV.byteLength,
+           PV = tV.log2(XV);
+         gV[PV].push(VV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L21-L24` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L39-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L39-L220) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L21-L24)

```diff
-       remove(FF) {
-         for (const jF in this.attached) {
-           const pF = this.attached[jF];
-           if (pF === FF) return pF.detachControl(), pF.camera = null, delete this.attached[jF], void this.rebuildInputCheck()
+     }
+ 
+     function cV(VV) {
+       VV = tV.nextPow2(VV);
+       var XV = tV.log2(VV),
+         PV = gV[XV];
+       return PV.length > 0 ? PV.pop() : new ArrayBuffer(VV)
+     }
+ 
+     function bV(VV) {
+       return new Uint8Array(cV(VV), 0, VV)
+     }
+ 
+     function kV(VV) {
+       return new Uint16Array(cV(2 * VV), 0, VV)
+     }
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L27-L30` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L223-L243) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L27-L30)

```diff
-       removeByType(FF) {
-         for (const jF in this.attached) {
-           const pF = this.attached[jF];
-           pF.getClassName() === FF && (pF.detachControl(), pF.camera = null, delete this.attached[jF], this.rebuildInputCheck())
+       return fV
+     }
+ 
+     function jV(VV, XV, PV, tV) {
+       var SV = VV.length,
+         jV = XV.length;
+       if (!(SV <= 0 || jV <= 0)) {
+         var ZV = VV[0].length >>> 1;
+         if (!(ZV <= 0)) {
+           var cV, bV = pV.mallocDouble(2 * ZV * SV),
+             kV = pV.mallocInt32(SV);
+           if ((SV = gV(VV, ZV, bV, kV)) > 0) {
+             if (1 === ZV && tV) fV.init(SV), cV = fV.sweepComplete(ZV, PV, 0, SV, bV, kV, 0, SV, bV, kV);
+             else {
+               var LV = pV.mallocDouble(2 * ZV * jV),
+                 TV = pV.mallocInt32(jV);
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L33-L37` → after: `L246-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L246-L283) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L33-L37)

```diff
-       _addCheckInputs(FF) {
-         const jF = this.checkInputs;
-         return () => {
-           jF(), FF()
-         }
+     }
+ 
+     function ZV(VV, XV) {
+       tV.push([VV, XV])
+     }
+   },
+   41215: (VV, XV) => {
+     var PV = "d",
+       tV = "ax",
+       pV = "fp",
+       fV = "es",
+       IV = "rs",
+       SV = "re",
+       gV = "rb",
+       jV = "bs",
+       ZV = "be",
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L39-L40` → after: `L285-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L285-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L285-L364) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L39-L40)

```diff
-       attachInput(FF) {
-         this.attachedToElement && FF.attachControl(this.noPreventDefault)
+       SV.push("if(re-rs>be-bs){"), VV ? (gV(!0, !1), SV.push("}else{"), gV(!1, !1)) : (SV.push("if(fp){"), gV(!0, !0), SV.push("}else{"), gV(!0, !1), SV.push("}}else{if(fp){"), gV(!1, !0), SV.push("}else{"), gV(!1, !1), SV.push("}")), SV.push("}}return " + XV);
+       var jV = tV.join("") + SV.join("");
+       return new Function(jV)()
+     }
+     XV.partial = kV(!1), XV.full = kV(!0)
+   },
+   41208: (VV, XV, PV) => {
+     VV.exports = function(VV, XV, PV, fV, ZV, KV, rV, WV, dV) {
+       ! function(VV, XV) {
+         var PV = 8 * pV.log2(XV + 1) * (VV + 1) | 0,
+           fV = pV.nextPow2(YV * PV);
+         CV.length < fV && (tV.free(CV), CV = tV.mallocInt32(fV));
+         var IV = pV.nextPow2(UV * PV);
+         lV.length < IV && (tV.free(lV), lV = tV.mallocDouble(IV))
+       }(VV, fV + rV);
+       var aV, iV = 0,
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L42-L46` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L366-L410) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L42-L46)

```diff
-       attachElement() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           FF = !vF.e.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
-           for (const jF in this.attached) this.attached[jF].attachControl(FF)
+     };
+     var tV = PV(41176),
+       pV = PV(41183),
+       fV = PV(41215),
+       IV = fV.partial,
+       SV = fV.full,
+       gV = PV(41198),
+       jV = PV(41224),
+       ZV = PV(41233),
+       cV = 128,
+       bV = 1 << 22,
+       kV = 1 << 22,
+       LV = ZV("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       TV = ZV("lo===p0", ["p0"]),
+       wV = ZV("lo<p0", ["p0"]),
+       nV = ZV("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L49-L52` → after: `L413-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L413-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L413-L434) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L49-L52)

```diff
-       detachElement() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const jF in this.attached) this.attached[jF].detachControl(), FF && (this.attached[jF].camera = null);
-         this.attachedToElement = !1
+     }
+ 
+     function FV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
+       var ZV = 2 * VV,
+         cV = SV * ZV,
+         bV = gV[cV + XV];
+       VV: for (var kV = tV, LV = tV * ZV; kV < pV; ++kV, LV += ZV) {
+         var TV = IV[kV];
+         if (TV !== jV) {
+           var wV = fV[LV + XV],
+             nV = fV[LV + XV + VV];
+           if (!(bV < wV || nV < bV)) {
+             for (var eV = XV + 1; eV < VV; ++eV) {
+               wV = fV[LV + eV], nV = fV[LV + eV + VV];
+               var sV = gV[cV + eV],
+                 YV = gV[cV + eV + VV];
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L54-L58` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L436-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L436-L476) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const FF in this.attached) {
-           const jF = this.attached[FF];
-           jF.checkInputs && (this.checkInputs = this._addCheckInputs(jF.checkInputs.bind(jF)))
+     }
+   },
+   41224: (VV, XV, PV) => {
+     VV.exports = function(VV, XV, PV, IV, SV, gV) {
+       if (IV <= PV + 1) return PV;
+       var jV = PV,
+         ZV = IV,
+         cV = IV + PV >>> 1,
+         bV = 2 * VV,
+         kV = cV,
+         LV = SV[bV * cV + XV];
+       for (; jV < ZV;) {
+         if (ZV - jV < pV) {
+           fV(VV, XV, jV, ZV, SV, gV), LV = SV[bV * cV + XV];
+           break
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L61-L62` → after: `L479-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L479-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L479-L521) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       return tV(VV, XV, PV, cV, SV, gV, SV[bV * cV + XV])
+     };
+     var tV = PV(41233)("lo<p0", ["p0"]),
+       pV = 8;
+ 
+     function fV(VV, XV, PV, tV, pV, fV) {
+       for (var IV = 2 * VV, SV = IV * (PV + 1) + XV, gV = PV + 1; gV < tV; ++gV, SV += IV)
+         for (var jV = pV[SV], ZV = gV, cV = IV * (gV - 1); ZV > PV && pV[cV + XV] > jV; --ZV, cV -= IV) {
+           for (var bV = cV, kV = cV + IV, LV = 0; LV < IV; ++LV, ++bV, ++kV) {
+             var TV = pV[bV];
+             pV[bV] = pV[kV], pV[kV] = TV
+           }
+           var wV = fV[ZV];
+           fV[ZV] = fV[ZV - 1], fV[ZV - 1] = wV
+         }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L64-L69` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L523-L590) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L64-L69)

```diff
-       serialize(FF) {
-         const jF = {};
-         for (const pF in this.attached) {
-           const FF = this.attached[pF],
-             HF = oF.b.Serialize(FF);
-           jF[FF.getClassName()] = HF
+     }
+ 
+     function tV(VV, XV, PV) {
+       XV *= 2;
+       var tV = PV[VV *= 2],
+         pV = PV[VV + 1];
+       PV[VV] = PV[XV], PV[VV + 1] = PV[XV + 1], PV[XV] = tV, PV[XV + 1] = pV
+     }
+ 
+     function pV(VV, XV, PV) {
+       XV *= 2, PV[VV *= 2] = PV[XV], PV[VV + 1] = PV[XV + 1]
+     }
+ 
+     function fV(VV, XV, PV, tV) {
+       XV *= 2, PV *= 2;
+       var pV = tV[VV *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L71-L82` → after: `L592-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L592-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L592-L637) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L71-L82)

```diff
-         FF.inputsmgr = jF
-       }
-       parse(FF) {
-         const jF = FF.inputsmgr;
-         if (jF) {
-           this.clear();
-           for (const FF in jF) {
-             const pF = WF[FF];
-             if (pF) {
-               const HF = jF[FF],
-                 vF = oF.b.Parse((() => new pF), HF, null);
-               this.add(vF)
+       IV(VV, lV - 1, FV, KV, cV), IV(ZV, EV + 1, rV, WV, cV), lV - 2 - VV <= XV ? PV(VV, lV - 2, cV) : jV(VV, lV - 2, cV), ZV - (EV + 2) <= XV ? PV(EV + 2, ZV, cV) : jV(EV + 2, ZV, cV), EV - lV <= XV ? PV(lV, EV, cV) : jV(lV, EV, cV)
+     }
+   },
+   41198: (VV, XV, PV) => {
+     VV.exports = {
+       init: function(VV) {
+         var XV = pV.nextPow2(VV);
+         gV.length < XV && (tV.free(gV), gV = tV.mallocInt32(XV));
+         jV.length < XV && (tV.free(jV), jV = tV.mallocInt32(XV));
+         ZV.length < XV && (tV.free(ZV), ZV = tV.mallocInt32(XV));
+         cV.length < XV && (tV.free(cV), cV = tV.mallocInt32(XV));
+         bV.length < XV && (tV.free(bV), bV = tV.mallocInt32(XV));
+         kV.length < XV && (tV.free(kV), kV = tV.mallocInt32(XV));
+         var PV = 8 * XV;
+         LV.length < PV && (tV.free(LV), LV = tV.mallocDouble(PV))
+       },
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L85-L90` → after: `L641-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L641-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L641-L761) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L85-L90)

```diff
-         } else
-           for (const pF in this.attached) {
-             const jF = WF[this.attached[pF].getClassName()];
-             if (jF) {
-               const HF = oF.b.Parse((() => new jF), FF, null);
-               this.remove(this.attached[pF]), this.add(HF)
+         }
+       },
+       sweepComplete: function(VV, XV, PV, tV, pV, IV, SV, nV, eV, sV) {
+         for (var YV = 0, UV = 2 * VV, CV = VV - 1, lV = UV - 1, EV = PV; EV < tV; ++EV) {
+           var OV = IV[EV] + 1 << 1,
+             FV = UV * EV;
+           LV[YV++] = pV[FV + CV], LV[YV++] = -OV, LV[YV++] = pV[FV + lV], LV[YV++] = OV
+         }
+         for (EV = SV; EV < nV; ++EV) {
+           OV = sV[EV] + 1 << 1;
+           var KV = UV * EV;
+           LV[YV++] = eV[KV + CV], LV[YV++] = 1 | -OV, LV[YV++] = eV[KV + lV], LV[YV++] = 1 | OV
+         }
+         var rV = YV >>> 1;
+         fV(LV, rV);
+         var WV = 0,
+ ... (105 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L96-L101` → after: `L796-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L796-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L796-L820) · [Before (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L96-L101)

```diff
-   43033: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => HF.b
-     });
-     var HF = pF(43039);
-     (0, HF.f)()
+   41190: VV => {
+     function XV(VV, PV, tV) {
+       var pV = 0 | VV[tV];
+       if (pV <= 0) return [];
+       var fV, IV = new Array(pV);
+       if (tV === VV.length - 1)
+         for (fV = 0; fV < pV; ++fV) IV[fV] = PV;
+       else
+         for (fV = 0; fV < pV; ++fV) IV[fV] = XV(VV, PV, tV + 1);
+       return IV
+     }
+     VV.exports = function(VV, PV) {
+       switch ("undefined" === typeof PV && (PV = 0), typeof VV) {
+         case "number":
+           if (VV > 0) return function(VV, XV) {
+             var PV, tV;
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L103-L147` → after: `L822-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L822-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L822-L864) · [Before (L103-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L103-L147)

```diff
-   43039: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => CF,
-       f: () => gF
-     });
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39410),
-       WF = pF(39509),
-       tF = pF(43046),
-       KF = pF(43015),
-       zF = pF(39443);
-     let CF = (() => {
-         var FF;
-         let jF, pF, KF = tF.d,
-           zF = [],
- ... (29 more removed lines; see GitHub link above)
+   41135: (VV, XV, PV) => {
+     VV.exports = function() {
+       var VV = this;
+       this.components = {}, this.comps = this.components;
+       var XV = this.components,
+         PV = 1,
+         pV = {},
+         fV = [],
+         IV = [],
+         SV = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
+ 
+       function gV(VV, PV) {
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L149-L150` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L866-L869) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L149-L150)

```diff
-           getTypeID() {
-             return tF.d.LIGHTTYPEID_HEMISPHERICLIGHT
+           VV.length = 0
+         }(SV.multiComps), SV.removals.length && function(VV) {
+           for (var XV = 0; XV < VV.length; XV++) {
+             VV[XV].flush()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L152-L153` → after: `L871-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L871-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L871-L986) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L152-L153)

```diff
-           prepareLightSpecificDefines(FF, jF) {
-             FF["HEMILIGHT" + jF] = !0
+           VV.length = 0
+         }(SV.removals)
+       }
+       this.ET = pV, this._systems = fV, this._renderSystems = IV, this.y5 = function(XV) {
+         var tV = PV++;
+         return Array.isArray(XV) && XV.forEach((XV => VV.mN(tV, XV))), tV
+       }, this.deleteEntity = function(XV) {
+         return Object.keys(pV).forEach((VV => {
+           pV[VV].hash[XV] && gV(XV, VV)
+         })), VV
+       }, this.AtV = function(VV) {
+         if (!VV) throw new Error("Missing component definition");
+         var PV = VV.name;
+         if (!PV) throw new Error("Component definition must have a name property.");
+         if ("string" !== typeof PV) throw new Error("Component name must be a string.");
+         if ("" === PV) throw new Error("Component name must be a non-empty string.");
+ ... (100 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L155-L191` → after: `L988-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L988-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L988-L1089) · [Before (L155-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L155-L191)

```diff
-         }, (() => {
-           const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(KF[Symbol.metadata] ?? null) : void 0;
-           jF = [(0, oF.h)()], pF = [(0, oF.F)()], (0, HF.i)(null, null, jF, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: FF => "groundColor" in FF,
-               get: FF => FF.groundColor,
-               set: (FF, jF) => {
-                 FF.groundColor = jF
-               }
-             },
-             metadata: vF
-           }, zF, CF), (0, HF.i)(null, null, pF, {
- ... (21 more removed lines; see GitHub link above)
+         }(PV, IV, gV, fV), VV
+       }
+     };
+     var tV = PV(41144)
+   },
+   41144: VV => {
+     function XV(VV, XV) {
+       var PV = VV._map[XV];
+       if (delete VV.hash[XV], delete VV._map[XV], PV === VV.list.length - 1) VV.list.pop(), VV._idList.pop();
+       else {
+         var tV = VV.list.pop();
+         VV.list[PV] = tV;
+         var pV = VV._idList.pop();
+         VV._idList[PV] = pV, VV._map[pV] = PV
+       }
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L193-L194` → after: `L1091-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1091-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1091-L1096) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L193-L194)

```diff
-     function gF() {
-       qF || (qF = !0, KF.d.AddNodeConstructor("Light_Type_3", ((FF, jF) => () => new CF(FF, vF.q.Zero(), jF))), (0, zF.d)("BABYLON.HemisphericLight", CF))
+     function hV(VV, XV) {
+       return VV.set(XV[0], XV[1]), VV
+     }
+ 
+     function qV(VV, XV) {
+       return VV.add(XV), VV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L197` → after: `L1540-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1540-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1540-L1627) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L197)

```diff
-   39503: (FF, jF, pF) => {
+   40605: (VV, XV, PV) => {
+     var tV = PV(40611);
+ 
+     function pV(VV) {
+       for (var XV, PV, pV = 0, fV = VV.length, IV = 0; IV < VV.length;) {
+         for (XV = VV[IV], PV = 0; IV < fV && VV[IV] === XV;) ++IV, ++PV;
+         pV += tV.log2(PV) / 7 | 0, pV += tV.log2(XV >>> 0) / 7 | 0, pV += 2
+       }
+       return pV
+     }
+     XV.size = pV, XV.encode = function(VV, XV) {
+       XV || (XV = new Uint8Array(pV(VV)));
+       for (var PV, tV, fV = 0, IV = XV.length, SV = 0; SV < VV.length;) {
+         for (PV = VV[SV], tV = 0; SV < VV.length && VV[SV] === PV;) ++SV, ++tV;
+         for (; fV < IV && tV >= 128;) XV[fV++] = 128 + (127 & tV), tV >>>= 7;
+         if (fV >= IV) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L199-L200` → after: `L1629-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1629-L1630) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L199-L200)

```diff
-       Color3: () => HF.e,
-       b: () => HF.h
+       Color3: () => tV.d,
+       c: () => tV.e
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L202-L203` → after: `L1632-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1632-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1632-L1633) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L202-L203)

```diff
-     var HF = pF(39509);
-     (0, HF.j)()
+     var tV = PV(40089);
+     (0, tV.h)()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L205` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1635) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L205)

```diff
-   40065: (FF, jF, pF) => {
+   40643: (VV, XV, PV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L207` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1637) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L207)

```diff
-       e: () => oF
+       d: () => pV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L209` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1639) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L209)

```diff
-     var HF = pF(40074);
+     var tV = PV(40651);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L250` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1680) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L250)

```diff
-   40074: (FF, jF, pF) => {
+   40651: (VV, XV, PV) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L254` → after: `L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1684) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L254)

```diff
-     var HF = pF(39410);
+     var tV = PV(39969);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L257` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1687) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L257)

```diff
-         this.normal = new HF.q(FF, jF, pF), this.d = oF
+         this.normal = new tV.o(VV, XV, PV), this.d = pV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L259` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1689) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L259)

```diff
-       RvF() {
+       lfV() {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L306` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1736) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L306)

```diff
-         return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
+         return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L309` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1739) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L309)

```diff
-         return HF.q.Dot(this.normal, FF) <= jF
+         return tV.o.Dot(this.normal, VV) <= XV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L312` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1742) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L312)

```diff
-         return HF.q.Dot(FF, this.normal) + this.d
+         return tV.o.Dot(VV, this.normal) + this.d
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L326` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1756) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L326)

```diff
-         return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
+         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L330` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1760) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L330)

```diff
-         return HF.q.Dot(pF, jF) + oF
+         return tV.o.Dot(PV, XV) + pV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L333` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1763) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L333)

```diff
-     oF._TmpMatrix = HF.e.Identity()
+     pV._TmpMatrix = tV.b.Identity()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L335` → after: `L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1765) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L335)

```diff
-   39408: (FF, jF, pF) => {
+   39964: (VV, XV, PV) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L337` → after: `L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1767) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L337)

```diff
-       Matrix: () => HF.e,
+       Matrix: () => tV.b,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L340-L342` → after: `L1770-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1770-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1770-L1772) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L340-L342)

```diff
-       TmpVectors: () => HF.m,
-       Vector2: () => HF.o,
-       wl: () => HF.q,
+       TmpVectors: () => tV.l,
+       Vector2: () => tV.n,
+       hL: () => tV.o,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L345` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1775) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L345)

```diff
-     var HF = pF(39410);
+     var tV = PV(39969);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L348` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1778) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L348)

```diff
-   40411: (FF, jF, pF) => {
+   40991: (VV, XV, PV) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L367-L751` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1797) · [Before (L367-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L367-L751)

```diff
-   43183: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => zF
-     });
-     var HF = pF(39410),
-       oF = pF(39509),
-       vF = pF(43187),
-       WF = pF(43197),
-       tF = pF(43205);
- 
-     function KF(FF) {
-       let jF = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const pF = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         vF = [],
-         KF = FF.width || FF.size || 1,
-         zF = FF.height || FF.size || 1,
- ... (369 more removed lines; see GitHub link above)
+   40790: (VV, XV, PV) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L755` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/275.js#L1801) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/275.js#L755)

```diff
-         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
+         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276, 281];
+ export const ids = [276, 282, 286];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   55234: (FF, jF, pF) => {
+   43565: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       b: () => WF
+       d: () => IV,
+       h: () => SV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L10` → after: `L9-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L9-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L191) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L10)

```diff
-     var HF = pF(55172),
-       oF = pF(42807);
-     let vF = !1;
+     var tV = PV(41666),
+       pV = PV(43358),
+       fV = PV(43544),
+       IV = {};
+     class SV {
+       constructor(VV) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = VV, this.checkInputs = () => {}
+       }
+       add(VV) {
+         const XV = VV.getSimpleName();
+         this.attached[XV] ? tV.d.Warn("camera input of type " + XV + " already exists on camera") : (this.attached[XV] = VV, VV.camera = this.camera, VV.checkInputs && (this.checkInputs = this._addCheckInputs(VV.checkInputs.bind(VV))), this.attachedToElement && VV.attachControl(t … [truncated]
+       }
+       remove(VV) {
+         for (const XV in this.attached) {
+           const PV = this.attached[XV];
+           if (PV === VV) return PV.detachControl(), PV.camera = null, delete this.attached[XV], void this.rebuildInputCheck()
+ ... (167 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L13-L30` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L194) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L13-L30)

```diff
-       vF || (vF = !0, oF.b.prototype._sphericalPolynomialTargetSize = 0, oF.b.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(oF.b.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = HF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = FF, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(FF) {
-           this._texture && (this._texture._sphericalPolynomial = FF)
-         },
-         enumerable: !0,
- ... (2 more removed lines; see GitHub link above)
+       cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L33` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L197) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L33)

```diff
-   39503: (FF, jF, pF) => {
+   40082: (VV, XV, PV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L35-L36` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L199-L200) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L35-L36)

```diff
-       Color3: () => HF.e,
-       b: () => HF.h
+       Color3: () => tV.d,
+       c: () => tV.e
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L38-L39` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L202-L203) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L38-L39)

```diff
-     var HF = pF(39509);
-     (0, HF.j)()
+     var tV = PV(40089);
+     (0, tV.h)()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L41` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L205) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L41)

```diff
-   40065: (FF, jF, pF) => {
+   40643: (VV, XV, PV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L43` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L207) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L43)

```diff
-       e: () => oF
+       d: () => pV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L45` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L209) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L45)

```diff
-     var HF = pF(40074);
+     var tV = PV(40651);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L86` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L250) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L86)

```diff
-   40074: (FF, jF, pF) => {
+   40651: (VV, XV, PV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L90` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L254) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L90)

```diff
-     var HF = pF(39410);
+     var tV = PV(39969);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L93` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L257) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L93)

```diff
-         this.normal = new HF.q(FF, jF, pF), this.d = oF
+         this.normal = new tV.o(VV, XV, PV), this.d = pV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L95` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L259) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L95)

```diff
-       RvF() {
+       lfV() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L142` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L306) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L142)

```diff
-         return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
+         return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L145` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L309) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L145)

```diff
-         return HF.q.Dot(this.normal, FF) <= jF
+         return tV.o.Dot(this.normal, VV) <= XV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L148` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L312) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L148)

```diff
-         return HF.q.Dot(FF, this.normal) + this.d
+         return tV.o.Dot(VV, this.normal) + this.d
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L162` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L326) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L162)

```diff
-         return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
+         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L166` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L330) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L166)

```diff
-         return HF.q.Dot(pF, jF) + oF
+         return tV.o.Dot(PV, XV) + pV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L169` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L333) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L169)

```diff
-     oF._TmpMatrix = HF.e.Identity()
+     pV._TmpMatrix = tV.b.Identity()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L171` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L335) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L171)

```diff
-   39408: (FF, jF, pF) => {
+   39964: (VV, XV, PV) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L173` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L337) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L173)

```diff
-       Matrix: () => HF.e,
+       Matrix: () => tV.b,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L176-L178` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L340-L342) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L176-L178)

```diff
-       TmpVectors: () => HF.m,
-       Vector2: () => HF.o,
-       wl: () => HF.q,
+       TmpVectors: () => tV.l,
+       Vector2: () => tV.n,
+       hL: () => tV.o,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L181` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L345) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L181)

```diff
-     var HF = pF(39410);
+     var tV = PV(39969);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L184` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L348) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L184)

```diff
-   40411: (FF, jF, pF) => {
+   40991: (VV, XV, PV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L203` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L367) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L203)

```diff
-   55172: (FF, jF, pF) => {
+   43713: (VV, XV, PV) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L205` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L369) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L205)

```diff
-       c: () => zF
+       b: () => jV
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L207-L214` → after: `L371-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L371-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L371-L425) · [Before (L207-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L207-L214)

```diff
-     var HF = pF(39410),
-       oF = pF(39433),
-       vF = pF(42805),
-       WF = pF(39416),
-       tF = pF(39509);
-     class KF {
-       constructor(FF, jF, pF, HF) {
-         this.name = FF, this.worldAxisForNormal = jF, this.worldAxisForFileX = pF, this.worldAxisForFileY = HF
+     var tV = PV(39969),
+       pV = PV(40089),
+       fV = PV(43717),
+       IV = PV(43730),
+       SV = PV(43751);
+ 
+     function gV(VV) {
+       let XV = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const PV = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         fV = [],
+         gV = VV.width || VV.size || 1,
+         jV = VV.height || VV.size || 1,
+         ZV = VV.depth || VV.size || 1,
+         cV = VV.wrap || !1;
+       let bV = void 0 === VV.topBaseAt ? 1 : VV.topBaseAt,
+         kV = void 0 === VV.bottomBaseAt ? 0 : VV.bottomBaseAt;
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L217-L283` → after: `L429-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L429-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L429-L480) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L217-L283)

```diff
-     class zF {
-       static _NearestPow2Floor(FF) {
-         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
-         if (!FF.isCube) return null;
-         FF.TE()?.Gl().flushFramebuffer();
-         const jF = FF.getSize().width,
-           pF = FF._sphericalPolynomialTargetSize,
-           HF = pF > 0 ? this._NearestPow2Floor(pF) : 0,
-           oF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
-           vF = HF > 0 && HF < jF && oF,
-           WF = vF ? Math.max(0, Math.round(Math.log2(jF / HF))) : 0,
-           tF = vF ? Math.max(1, Math.floor(jF / Math.pow(2, WF))) : jF,
-           KF = FF.readPixels(0, WF, void 0, !1),
-           zF = FF.readPixels(1, WF, void 0, !1);
- ... (51 more removed lines; see GitHub link above)
+ 
+     function jV(VV) {
+       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const tV = new fV.e(VV, PV);
+       XV.sideOrientation = fV.e._GetDefaultSideOrientation(XV.sideOrientation), tV._originalBuilderSideOrientation = XV.sideOrientation;
+       return gV(XV).applyToMesh(tV, XV.updatable), tV
+     }
+     let ZV = !1;
+     ZV || (ZV = !0, IV.c.CreateBox = gV, fV.e.CreateBox = function(VV, XV) {
+       return jV(VV, {
+         size: XV,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+ ... (36 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L291-L338` → after: `L485-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L485-L523) · [Before (L291-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L291-L338)

```diff
-       static ConvertCubeMapToSphericalPolynomial(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const pF = jF > 0 ? this._NearestPow2Floor(jF) : 0;
-         if (pF > 0 && FF.size > pF) {
-           const jF = 5 === FF.format ? 4 : 3,
-             HF = ["right", "left", "up", "down", "front", "back"],
-             oF = {};
-           for (const vF of HF) oF[vF] = this._DownsampleFace(FF[vF], FF.size, pF, jF);
-           FF = {
-             ...FF,
-             ...oF,
-             size: pF
-           }
-         }
-         const HF = new vF.c;
-         let KF = 0;
- ... (32 more removed lines; see GitHub link above)
+       const gV = new fV.c;
+       return gV.indices = XV, gV.positions = PV, pV && (gV.colors = IV), gV
+     }
+ 
+     function ZV(VV) {
+       const XV = VV.dashSize || 3,
+         PV = VV.gapSize || 1,
+         pV = VV.dashNb || 200,
+         IV = VV.points,
+         SV = [],
+         gV = [],
+         jV = tV.o.Zero();
+       let ZV, cV, bV, kV = 0,
+         LV = 0;
+       for (bV = 0; bV < IV.length - 1; bV++) IV[bV + 1].subtractToRef(IV[bV], jV), kV += jV.length();
+       const TV = kV / pV,
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L340-L341` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L525) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L340-L341)

```diff
-         const iF = 6 * (4 * Math.PI) / 6 / KF;
-         return HF.scaleInPlace(iF), HF.convertIncidentRadianceToIrradiance(), HF.convertIrradianceToLambertianRadiance(), vF.f.FromHarmonics(HF)
+         return tV.updateVerticesData(SV.k.PositionKind, VV, !1, !1), fV && XV && tV.updateVerticesData(SV.k.ColorKind, XV, !1, !1), tV.refreshBoundingInfo(), tV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L344-L359` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L531-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L531-L542) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L344-L359)

```diff
-     zF._FileFaces = [new KF("right", new HF.q(1, 0, 0), new HF.q(0, 0, -1), new HF.q(0, -1, 0)), new KF("left", new HF.q(-1, 0, 0), new HF.q(0, 0, 1), new HF.q(0, -1, 0)), new KF("up", new HF.q(0, 1, 0), new HF.q(1, 0, 0), new HF.q(0, 0, 1)), new KF("down", new HF.q(0, -1, 0), ne … [truncated]
-   },
-   55030: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => HF.j,
-       e: () => HF.u
-     });
-     var HF = pF(42853);
-     (0, HF.B)()
-   },
-   40227: (FF, jF, pF) => {
-     function HF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const jF = 16 * Math.random() | 0;
-         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
-       }))
+ 
+     function bV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const tV = XV.colors ? [XV.colors] : null;
+       return cV(VV, {
+         lines: [XV.points],
+         updatable: XV.updatable,
+         instance: XV.instance,
+         colors: tV,
+         useVertexAlpha: XV.useVertexAlpha,
+         material: XV.material
+       }, PV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L361-L400` → after: `L544-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L544-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L544-L563) · [Before (L361-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L361-L400)

```diff
-     pF.d(jF, {
-       b: () => HF
-     })
-   },
-   55212: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => vF
-     });
-     var HF = pF(55202),
-       oF = pF(55217);
-     class vF {
-       static ExpandRGBDTexture(FF) {
-         const jF = FF._texture;
-         if (!jF || !FF.isRGBD) return;
-         const oF = jF.Gl(),
-           vF = oF.getCaps(),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function kV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const fV = XV.points,
+         SV = XV.instance,
+         jV = XV.gapSize || 1,
+         cV = XV.dashSize || 3;
+       if (SV) {
+         const VV = VV => {
+           const XV = tV.o.Zero(),
+             PV = VV.length / 6;
+           let pV, IV, gV, jV, ZV = 0,
+             cV = 0;
+           for (gV = 0; gV < fV.length - 1; gV++) fV[gV + 1].subtractToRef(fV[gV], XV), ZV += XV.length();
+           const bV = ZV / PV,
+             kV = SV._creationDataStorage.dashSize,
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L402-L406` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L565) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L402-L406)

```diff
-         tF && (WF ? KF() : FF.onLoadObservable.addOnce(KF))
-       }
-       static async EncodeTextureToRGBD(FF, jF) {
-         let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return jF.Gl().isWebGPU ? await pF.e(677).then((() => pF(65871))) : await pF.e(659).then((() => pF(65862))), await (0, oF.d)("rgbdEncode", FF, jF, HF, 1, 5)
+         return (XV.dashNb || XV.dashSize || XV.gapSize || XV.useVertexAlpha || XV.material) && gV.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), SV.updateMeshPositions(VV, !1), SV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L410-L420` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L588) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L410-L420)

```diff
-   65687: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       AsyncLoop: () => HF.e,
-       RegisterTools: () => HF.h,
-       Tools: () => HF.l,
-       className: () => HF.m
-     });
-     var HF = pF(42910);
-     (0, HF.h)()
-   },
-   55242: (FF, jF, pF) => {
+   43776: (VV, XV, PV) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L422` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L590-L591) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L422)

```diff
-       e: () => oF
+       e: () => bV,
+       f: () => TV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L424-L429` → after: `L593-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L593-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L593-L631) · [Before (L424-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L424-L429)

```diff
-     class HF {
-       constructor(FF) {
-         this._pendingActions = new Array, this._workerInfos = FF.map((FF => ({
-           workerPromise: Promise.resolve(FF),
-           idle: !0
-         })))
+     var tV, pV, fV = PV(40089),
+       IV = PV(43483),
+       SV = PV(43717),
+       gV = PV(43778),
+       jV = PV(43615),
+       ZV = PV(43787),
+       cV = PV(43221);
+     class bV extends SV.e {
+       _isShaderMaterial(VV) {
+         return !!VV && "ShaderMaterial" === VV.getClassName()
+       }
+       constructor(VV) {
+         let XV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           tV = arguments.length > 5 ? arguments[5] : void 0,
+           pV = arguments.length > 6 ? arguments[6] : void 0,
+           SV = arguments.length > 7 ? arguments[7] : void 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L431-L435` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L633-L637) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L431-L435)

```diff
-       dispose() {
-         for (const FF of this._workerInfos) FF.workerPromise.then((FF => {
-           FF.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
+       set material(VV) {
+         const XV = this.material;
+         if (XV === VV) return;
+         const PV = XV && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(VV), PV && XV?.dispose()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L437-L438` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L639-L640) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L437-L438)

```diff
-       push(FF) {
-         this._executeOnIdleWorker(FF) || this._pendingActions.push(FF)
+       _setInternalMaterial(VV) {
+         this._setMaterial(VV), this.material && (this.material.fillMode = jV.e.LineListDrawMode, this.material.disableLighting = !0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L440-L442` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L642) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L440-L442)

```diff
-       _executeOnIdleWorker(FF) {
-         for (const jF of this._workerInfos)
-           if (jF.idle) return this._execute(jF, FF), !0;
+       get checkCollisions() {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L445-L451` → after: `L645-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L645-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L645-L662) · [Before (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L445-L451)

```diff
-       _execute(FF, jF) {
-         FF.idle = !1, FF.workerPromise.then((pF => {
-           jF(pF, (() => {
-             const jF = this._pendingActions.shift();
-             jF ? this._execute(FF, jF) : FF.idle = !0
-           }))
-         }))
+       set checkCollisions(VV) {}
+       _bind(VV, XV) {
+         if (!this._geometry) return this;
+         const PV = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(XV, PV) : this._geometry._bind(XV, PV, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: VV,
+             g: XV,
+             b: PV
+           } = this.color;
+           this._color4.set(VV, XV, PV, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
+       }
+       _draw(VV, XV, PV) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L453-L457` → after: `L664-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L664-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L664-L683) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L453-L457)

```diff
-     }
-     class oF extends HF {
-       constructor(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oF.DefaultOptions;
-         super([]), this._maxWorkers = FF, this._createWorkerAsync = jF, this._options = pF
+       dispose(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || XV) && this.material?.dispose(!1, !1, !0), super.dispose(VV)
+       }
+       clone(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         if (XV && void 0 === XV._addToSceneRootNodes) {
+           const PV = XV;
+           return PV.source = this, new bV(VV, this.xJ(), PV.parent, PV.source, PV.doNotCloneChildren)
+         }
+         return new bV(VV, this.xJ(), XV, this, PV)
+       }
+       createInstance(VV) {
+         const XV = new kV(VV, this);
+         if (this.uR) {
+ ... (4 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L459-L467` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L685-L686) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L459-L467)

```diff
-       push(FF) {
-         if (!this._executeOnIdleWorker(FF))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const jF = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(jF), this._execute(jF, FF)
-           } else this._pendingActions.push(FF)
+       serialize(VV) {
+         super.serialize(VV), VV.color = this.color.lfV(), VV.alpha = this.alpha
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L469-L479` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L688-L690) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L469-L479)

```diff
-       _execute(FF, jF) {
-         FF.timeoutId && (clearTimeout(FF.timeoutId), delete FF.timeoutId), super._execute(FF, ((pF, HF) => {
-           jF(pF, (() => {
-             HF(), FF.idle && (FF.timeoutId = setTimeout((() => {
-               FF.workerPromise.then((FF => {
-                 FF.terminate()
-               }));
-               const jF = this._workerInfos.indexOf(FF); - 1 !== jF && this._workerInfos.splice(jF, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+       static Parse(VV, XV) {
+         const PV = new bV(VV.name, XV);
+         return PV.color = fV.d.FromArray(VV.color), PV.alpha = VV.alpha, PV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L482-L483` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L693-L700) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L482-L483)

```diff
-     oF.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     bV.ForceGLSL = !1;
+     class kV extends gV.c {
+       constructor(VV, XV) {
+         super(VV, XV), this.intersectionThreshold = XV.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L486-L613` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L708-L710) · [Before (L486-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L486-L613)

```diff
-   65719: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       AbstractThreeMfSerializer: () => rt,
-       BVHExporter: () => IW,
-       ContentTypeFileName: () => Zt,
-       DefaultXmlSerializerFormatOptions: () => GW,
-       DefaultXmlSerializerNumberOptions: () => eW,
-       EXT_lights_area: () => Jo,
-       EXT_mesh_gpu_instancing: () => nH,
-       EXT_texture_avif: () => tW,
-       EXT_texture_webp: () => HW,
-       GLTF2Export: () => VH,
-       GLTFData: () => zF,
-       GetXmlFieldMeta: () => dW,
-       GetXmlName: () => nW,
-       IsQualifiedName: () => MW,
- ... (112 more removed lines; see GitHub link above)
+   41663: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => fV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L615-L617` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L712-L715) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L615-L617)

```diff
-     var HF = pF(39408),
-       oF = pF(65687),
-       vF = pF(43073);
+     var tV = PV(41666);
+     const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
+       ...VV
+     } : null : VV.clone(XV) : null;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L619-L624` → after: `L717-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L717-L730) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L619-L624)

```diff
-       static OBJ(FF, jF, pF, WF) {
-         const tF = [];
-         let KF = 1,
-           zF = 1;
-         jF && (pF || (pF = "mat"), tF.push("mtllib " + pF + ".mtl"));
-         for (let CF = 0; CF < FF.length; CF++) {
+       static DeepCopy(VV, XV, PV, fV) {
+         let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const SV = function(VV) {
+           const XV = [];
+           do {
+             const PV = Object.getOwnPropertyNames(VV);
+             for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
+           } while (VV = Object.getPrototypeOf(VV));
+           return XV
+         }(VV);
+         for (const jV of SV) {
+           if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
+           if (jV.endsWith("Observable")) continue;
+           if (PV && -1 !== PV.indexOf(jV)) continue;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L626-L667` → after: `L732-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L732-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L732-L745) · [Before (L626-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L626-L667)

```diff
-             qF = pF.name || `mesh${CF}}`;
-           tF.push(`o ${qF}`);
-           let gF = null;
-           if (WF) {
-             const FF = pF.computeWorldMatrix(!0);
-             gF = new HF.Matrix, FF.invertToRef(gF), pF.bakeTransformIntoVertices(FF)
-           }
-           if (jF) {
-             const FF = pF.material;
-             FF && tF.push("usemtl " + FF.id)
-           }
-           const iF = pF.geometry;
-           if (!iF) {
-             oF.Tools.Warn("No geometry is present on the mesh");
-             continue
-           }
- ... (26 more removed lines; see GitHub link above)
+             ZV = typeof SV;
+           if ("function" !== ZV) try {
+             if ("object" === ZV)
+               if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
+               else if (SV instanceof Array) {
+               if (XV[jV] = [], SV.length > 0)
+                 if ("object" == typeof SV[0])
+                   for (let VV = 0; VV < SV.length; VV++) {
+                     const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
+                   } else XV[jV] = SV.slice(0)
+             } else XV[jV] = pV(SV, XV, IV);
+             else XV[jV] = SV
+           } catch (gV) {
+             tV.d.Warn(gV.message)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L701-L763` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L750-L756) · [Before (L701-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L701-L763)

```diff
-     var CF = pF(43764),
-       qF = pF(43708),
-       gF = pF(55021),
-       iF = pF(43720),
-       lF = pF(42626),
-       sF = pF(39427),
-       ZF = pF(39503),
-       yF = pF(39433);
-     const JF = yF.HighestCommonFactor,
-       RF = {
-         ...yF,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: JF
-       };
- ... (47 more removed lines; see GitHub link above)
+   },
+   40790: (VV, XV, PV) => {
+     function tV() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
+         const XV = 16 * Math.random() | 0;
+         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
+       }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L765-L16076` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L758-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L758-L765) · [Before (L765-L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L765-L16076)

```diff
-     let eF = (() => {
-       var FF, jF, pF, HF, oF, vF, WF, tF, KF, zF;
-       let CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF = AF.d,
-         DF = [],
-         hF = [],
-         bF = [],
-         OF = [],
-         YF = [],
-         mF = [],
-         IF = [],
-         MF = [],
-         TF = [],
-         LF = [],
-         xF = [],
-         fF = [],
-         aF = [],
- ... (15296 more removed lines; see GitHub link above)
+     PV.d(XV, {
+       b: () => tV
+     })
+   },
+   41666: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => tV
+     });
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L16078-L16197` → after: `L767-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L767-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/276.js#L767-L838) · [Before (L16078-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/276.js#L16078-L16197)

```diff
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = FF, this._to = jF, this._step = pF, this._i = FF
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const FF = this._i;
-         return this._i += this._step, FF
-       }
-       reset() {
-         return this._i = this._from, this
-       }
-     }
-     class FK extends rt {
- ... (104 more removed lines; see GitHub link above)
+       static _CheckLimit(VV, XV) {
+         let PV = tV._LogLimitOutputs[VV];
+         return PV ? PV.current++ : (PV = {
+           limit: XV,
+           current: 1
+         }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
+       }
+       static _GenerateLimitMessage(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const PV = tV._LogLimitOutputs[VV];
+         if (!PV || !tV.MessageLimitReached) return;
+         const pV = this._Levels[XV];
+         PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
+       }
+       static _AddLogEntry(VV) {
+         tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (268 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277];
+ export const ids = [277, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   39427: (FF, jF, pF) => {
+   55587: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6-L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L6) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L21)

```diff
-       e: () => oF
-     });
-     var HF = pF(39429);
-     class oF {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     oF.Instances = [], oF.OnEnginesDisposedObservable = new HF.d, oF._LastCreatedScene = null, oF.UseFallbackTexture = !0, oF.FallbackTexture = ""
-   },
-   39424: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => HF
+       b: () => IV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L23-L30` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L21) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L23-L30)

```diff
-     class HF {
-       static SetMatrixPrecision(FF) {
-         if (HF.MatrixTrackPrecisionChange = !1, FF && !HF.MatrixUse64Bits && HF.MatrixTrackedMatrices)
-           for (let jF = 0; jF < HF.MatrixTrackedMatrices.length; ++jF) {
-             const FF = HF.MatrixTrackedMatrices[jF],
-               pF = FF._m;
-             FF._m = new Array(16);
-             for (let jF = 0; jF < 16; ++jF) FF._m[jF] = pF[jF]
+     var tV = PV(55521),
+       pV = PV(43328);
+     let fV = !1;
+ 
+     function IV() {
+       fV || (fV = !0, pV.b.prototype._sphericalPolynomialTargetSize = 0, pV.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(pV.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tV.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = VV, this._texture._sphericalPolynomialComputed = !0
+             }))), null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L32-L33` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L23-L30) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L32-L33)

```diff
-         HF.MatrixUse64Bits = FF, HF.MatrixCurrentType = HF.MatrixUse64Bits ? Array : Float32Array, HF.MatrixTrackedMatrices = null
-       }
+           return null
+         },
+         set: function(VV) {
+           this._texture && (this._texture._sphericalPolynomial = VV)
+         },
+         enumerable: !0,
+         configurable: !0
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L37` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L33) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L37)

```diff
-   39437: (FF, jF, pF) => {
+   40082: (VV, XV, PV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L39-L44` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L35-L36) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L39-L44)

```diff
-       e: () => tF,
-       i: () => zF,
-       m: () => KF,
-       n: () => HF,
-       p: () => vF,
-       t: () => WF
+       Color3: () => tV.d,
+       c: () => tV.e
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L46-L164` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L38-L39) · [Before (L46-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L46-L164)

```diff
-     class HF {}
- 
-     function oF(FF) {
-       FF.updateFlag = HF._UpdateFlagSeed++
-     }
- 
-     function vF(FF, jF, pF) {
-       let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const oF = FF.RvF(),
-         vF = jF.RvF(),
-         WF = oF[0],
-         tF = oF[1],
-         KF = oF[2],
-         zF = oF[3],
-         CF = oF[4],
-         qF = oF[5],
- ... (103 more removed lines; see GitHub link above)
+     var tV = PV(40089);
+     (0, tV.h)()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L166` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L41) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L166)

```diff
-   39410: (FF, jF, pF) => {
+   40643: (VV, XV, PV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L168-L174` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L43) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L168-L174)

```diff
-       e: () => sF,
-       f: () => lF,
-       i: () => DF,
-       m: () => yF,
-       o: () => qF,
-       q: () => gF,
-       r: () => iF
+       d: () => pV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L176-L183` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L45) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L176-L183)

```diff
-     var HF = pF(39416),
-       oF = pF(39420),
-       vF = pF(39424),
-       WF = pF(39427),
-       tF = pF(39433),
-       KF = pF(39437),
-       zF = pF(39443);
-     const CF = FF => parseInt(FF.toString().replace(/\W/g, ""));
+     var tV = PV(40651);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L185-L438` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L47-L50) · [Before (L185-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L185-L438)

```diff
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = FF, this.y = jF
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
-       }
-       getClassName() {
-         return "Vector2"
-       }
-       getHashCode() {
-         let FF = CF(this.x);
-         return FF = 397 * FF ^ CF(this.y), FF
-       }
-       toArray(FF) {
- ... (238 more removed lines; see GitHub link above)
+       static GetPlanes(VV) {
+         const XV = [];
+         for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
+         return pV.GetPlanesToRef(VV, XV), XV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L440-L451` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L52-L54) · [Before (L440-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L440-L451)

```diff
-       static Minimize(FF, jF) {
-         const pF = FF.x < jF.x ? FF.x : jF.x,
-           HF = FF.y < jF.y ? FF.y : jF.y;
-         return new qF(pF, HF)
-       }
-       static Maximize(FF, jF) {
-         const pF = FF.x > jF.x ? FF.x : jF.x,
-           HF = FF.y > jF.y ? FF.y : jF.y;
-         return new qF(pF, HF)
-       }
-       static Transform(FF, jF) {
-         return qF.TransformToRef(FF, jF, new qF)
+       static GetNearPlaneToRef(VV, XV) {
+         const PV = VV.m;
+         XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L453-L457` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L56-L58) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L453-L457)

```diff
-       static TransformToRef(FF, jF, pF) {
-         const HF = jF.m,
-           oF = FF.x * HF[0] + FF.y * HF[4] + HF[12],
-           vF = FF.x * HF[1] + FF.y * HF[5] + HF[13];
-         return pF.x = oF, pF.y = vF, pF
+       static GetFarPlaneToRef(VV, XV) {
+         const PV = VV.m;
+         XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L459-L464` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L60-L62) · [Before (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L459-L464)

```diff
-       static PointInTriangle(FF, jF, pF, HF) {
-         const oF = .5 * (-pF.y * HF.x + jF.y * (-pF.x + HF.x) + jF.x * (pF.y - HF.y) + pF.x * HF.y),
-           vF = oF < 0 ? -1 : 1,
-           WF = (jF.y * HF.x - jF.x * HF.y + (HF.y - jF.y) * FF.x + (jF.x - HF.x) * FF.y) * vF,
-           tF = (jF.x * pF.y - jF.y * pF.x + (jF.y - pF.y) * FF.x + (pF.x - jF.x) * FF.y) * vF;
-         return WF > 0 && tF > 0 && WF + tF < 2 * oF * vF
+       static GetLeftPlaneToRef(VV, XV) {
+         const PV = VV.m;
+         XV.normal.x = PV[3] + PV[0], XV.normal.y = PV[7] + PV[4], XV.normal.z = PV[11] + PV[8], XV.d = PV[15] + PV[12], XV.normalize()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L466-L467` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L64-L66) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L466-L467)

```diff
-       static Distance(FF, jF) {
-         return Math.sqrt(qF.DistanceSquared(FF, jF))
+       static GetRightPlaneToRef(VV, XV) {
+         const PV = VV.m;
+         XV.normal.x = PV[3] - PV[0], XV.normal.y = PV[7] - PV[4], XV.normal.z = PV[11] - PV[8], XV.d = PV[15] - PV[12], XV.normalize()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L469-L472` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L68-L70) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L469-L472)

```diff
-       static DistanceSquared(FF, jF) {
-         const pF = FF.x - jF.x,
-           HF = FF.y - jF.y;
-         return pF * pF + HF * HF
+       static GetTopPlaneToRef(VV, XV) {
+         const PV = VV.m;
+         XV.normal.x = PV[3] - PV[1], XV.normal.y = PV[7] - PV[5], XV.normal.z = PV[11] - PV[9], XV.d = PV[15] - PV[13], XV.normalize()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L474-L475` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L72-L74) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L474-L475)

```diff
-       static Center(FF, jF) {
-         return qF.CenterToRef(FF, jF, new qF)
+       static GetBottomPlaneToRef(VV, XV) {
+         const PV = VV.m;
+         XV.normal.x = PV[3] + PV[1], XV.normal.y = PV[7] + PV[5], XV.normal.z = PV[11] + PV[9], XV.d = PV[15] + PV[13], XV.normalize()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L477-L478` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L76-L77) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L477-L478)

```diff
-       static CenterToRef(FF, jF, pF) {
-         return pF.FpF((FF.x + jF.x) / 2, (FF.y + jF.y) / 2)
+       static GetPlanesToRef(VV, XV) {
+         pV.GetNearPlaneToRef(VV, XV[0]), pV.GetFarPlaneToRef(VV, XV[1]), pV.GetLeftPlaneToRef(VV, XV[2]), pV.GetRightPlaneToRef(VV, XV[3]), pV.GetTopPlaneToRef(VV, XV[4]), pV.GetBottomPlaneToRef(VV, XV[5])
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L480-L486` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L79-L82) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L480-L486)

```diff
-       static DistanceOfPointFromSegment(FF, jF, pF) {
-         const HF = qF.DistanceSquared(jF, pF);
-         if (0 === HF) return qF.Distance(FF, jF);
-         const oF = pF.subtract(jF),
-           vF = Math.max(0, Math.min(1, qF.Dot(FF.subtract(jF), oF) / HF)),
-           WF = jF.add(oF.multiplyByFloats(vF, vF));
-         return qF.Distance(FF, WF)
+       static IsPointInFrustum(VV, XV) {
+         for (let PV = 0; PV < 6; PV++)
+           if (XV[PV].dotCoordinate(VV) < 0) return !1;
+         return !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L489` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L85-L90) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L489)

```diff
-     qF._V8PerformanceHack = new qF(.5, .5), qF._ZeroReadOnly = qF.Zero();
+   },
+   40651: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => pV
+     });
+     var tV = PV(39969);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L491-L501` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L92-L93) · [Before (L491-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L491-L501)

```diff
-       get x() {
-         return this._x
-       }
-       set x(FF) {
-         this._x = FF, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(FF) {
-         this._y = FF, this._isDirty = !0
+       constructor(VV, XV, PV, pV) {
+         this.normal = new tV.o(VV, XV, PV), this.d = pV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L503-L513` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L95-L96) · [Before (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L503-L513)

```diff
-       get z() {
-         return this._z
-       }
-       set z(FF) {
-         this._z = FF, this._isDirty = !0
-       }
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this._isDirty = !0, this._x = FF, this._y = jF, this._z = pF
+       lfV() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L515-L516` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L98-L99) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L515-L516)

```diff
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
+       clone() {
+         return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L519` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L102) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L519)

```diff
-         return "wl"
+         return "Plane"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L522-L534` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L105-L106) · [Before (L522-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L522-L534)

```diff
-         let FF = CF(this._x);
-         return FF = 397 * FF ^ CF(this._y), FF = 397 * FF ^ CF(this._z), FF
-       }
-       RvF() {
-         return [this._x, this._y, this._z]
-       }
-       toArray(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return FF[jF] = this._x, FF[jF + 1] = this._y, FF[jF + 2] = this._z, this
-       }
-       vq(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return gF.FromArrayToRef(FF, jF, this), this
+         let VV = this.normal.getHashCode();
+         return VV = 397 * VV ^ this.d, VV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L536-L555` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L108-L111) · [Before (L536-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L536-L555)

```diff
-       toQuaternion() {
-         return lF.RotationYawPitchRoll(this._y, this._x, this._z)
-       }
-       addInPlace(FF) {
-         return this._x += FF._x, this._y += FF._y, this._z += FF._z, this._isDirty = !0, this
-       }
-       addInPlaceFromFloats(FF, jF, pF) {
-         return this._x += FF, this._y += jF, this._z += pF, this._isDirty = !0, this
-       }
-       add(FF) {
-         return new gF(this._x + FF._x, this._y + FF._y, this._z + FF._z)
-       }
-       addToRef(FF, jF) {
-         return jF._x = this._x + FF._x, jF._y = this._y + FF._y, jF._z = this._z + FF._z, jF._isDirty = !0, jF
-       }
-       ZKF(FF) {
- ... (4 more removed lines; see GitHub link above)
+       normalize() {
+         const VV = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let XV = 0;
+         return 0 !== VV && (XV = 1 / VV), this.normal.x *= XV, this.normal.y *= XV, this.normal.z *= XV, this.d *= XV, this
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L557-L558` → after: `L113-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L113-L125) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L557-L558)

```diff
-       subtractToRef(FF, jF) {
-         return this.subtractFromFloatsToRef(FF._x, FF._y, FF._z, jF)
+       transform(VV) {
+         const XV = pV._TmpMatrix;
+         VV.invertToRef(XV);
+         const PV = XV.m,
+           tV = this.normal.x,
+           fV = this.normal.y,
+           IV = this.normal.z,
+           SV = this.d,
+           gV = tV * PV[0] + fV * PV[1] + IV * PV[2] + SV * PV[3],
+           jV = tV * PV[4] + fV * PV[5] + IV * PV[6] + SV * PV[7],
+           ZV = tV * PV[8] + fV * PV[9] + IV * PV[10] + SV * PV[11],
+           cV = tV * PV[12] + fV * PV[13] + IV * PV[14] + SV * PV[15];
+         return new pV(gV, jV, ZV, cV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L560-L561` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L127-L128) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L560-L561)

```diff
-       subtractFromFloats(FF, jF, pF) {
-         return new gF(this._x - FF, this._y - jF, this._z - pF)
+       dotCoordinate(VV) {
+         return this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z + this.d
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L563-L564` → after: `L130-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L130-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L130-L142) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L563-L564)

```diff
-       subtractFromFloatsToRef(FF, jF, pF, HF) {
-         return HF._x = this._x - FF, HF._y = this._y - jF, HF._z = this._z - pF, HF._isDirty = !0, HF
+       copyFromPoints(VV, XV, PV) {
+         const tV = XV.x - VV.x,
+           pV = XV.y - VV.y,
+           fV = XV.z - VV.z,
+           IV = PV.x - VV.x,
+           SV = PV.y - VV.y,
+           gV = PV.z - VV.z,
+           jV = pV * gV - fV * SV,
+           ZV = fV * IV - tV * gV,
+           cV = tV * SV - pV * IV,
+           bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
+         let kV;
+         return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L566-L567` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L144-L145) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L566-L567)

```diff
-       wi() {
-         return new gF(-this._x, -this._y, -this._z)
+       isFrontFacingTo(VV, XV) {
+         return tV.o.Dot(this.normal, VV) <= XV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L569-L570` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L147-L148) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L569-L570)

```diff
-       negateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       signedDistanceTo(VV) {
+         return tV.o.Dot(VV, this.normal) + this.d
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L572-L573` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L150-L151) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L572-L573)

```diff
-       negateToRef(FF) {
-         return FF._x = -1 * this._x, FF._y = -1 * this._y, FF._z = -1 * this._z, FF._isDirty = !0, FF
+       static FromArray(VV) {
+         return new pV(VV[0], VV[1], VV[2], VV[3])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L575-L576` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L153-L155) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L575-L576)

```diff
-       scaleInPlace(FF) {
-         return this._x *= FF, this._y *= FF, this._z *= FF, this._isDirty = !0, this
+       static FromPoints(VV, XV, PV) {
+         const tV = new pV(0, 0, 0, 0);
+         return tV.copyFromPoints(VV, XV, PV), tV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L578-L579` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L157-L159) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L578-L579)

```diff
-       scale(FF) {
-         return new gF(this._x * FF, this._y * FF, this._z * FF)
+       static FromPositionAndNormal(VV, XV) {
+         const PV = new pV(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(VV, XV, PV)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L581-L582` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L161-L162) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L581-L582)

```diff
-       scaleToRef(FF, jF) {
-         return jF._x = this._x * FF, jF._y = this._y * FF, jF._z = this._z * FF, jF._isDirty = !0, jF
+       static FromPositionAndNormalToRef(VV, XV, PV) {
+         return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L584-L592` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L164-L166) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L584-L592)

```diff
-       getNormalToRef(FF) {
-         const jF = this.length();
-         let pF = Math.acos(this._y / jF);
-         const HF = Math.atan2(this._z, this._x);
-         pF > Math.PI / 2 ? pF -= Math.PI / 2 : pF += Math.PI / 2;
-         const oF = jF * Math.sin(pF) * Math.cos(HF),
-           vF = jF * Math.cos(pF),
-           WF = jF * Math.sin(pF) * Math.sin(HF);
-         return FF.set(oF, vF, WF), FF
+       static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
+         const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
+         return tV.o.Dot(PV, XV) + pV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L594-L605` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L168-L190) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L594-L605)

```diff
-       applyRotationQuaternionToRef(FF, jF) {
-         const pF = this._x,
-           HF = this._y,
-           oF = this._z,
-           vF = FF._x,
-           WF = FF._y,
-           tF = FF._z,
-           KF = FF._w,
-           zF = 2 * (WF * oF - tF * HF),
-           CF = 2 * (tF * pF - vF * oF),
-           qF = 2 * (vF * HF - WF * pF);
-         return jF._x = pF + KF * zF + WF * qF - tF * CF, jF._y = HF + KF * CF + tF * zF - vF * qF, jF._z = oF + KF * qF + vF * CF - WF * zF, jF._isDirty = !0, jF
+     }
+     pV._TmpMatrix = tV.b.Identity()
+   },
+   39964: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       Matrix: () => tV.b,
+       Quaternion: () => tV.f,
+       RegisterMathVector: () => tV.i,
+       TmpVectors: () => tV.l,
+       Vector2: () => tV.n,
+       hL: () => tV.o,
+       Vector4: () => tV.r
+     });
+     var tV = PV(39969);
+     (0, tV.i)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L607-L608` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L192-L193) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L607-L608)

```diff
-       applyRotationQuaternionInPlace(FF) {
-         return this.applyRotationQuaternionToRef(FF, this)
+       toGlobal(VV, XV) {
+         return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L610-L611` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L195-L196) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L610-L611)

```diff
-       applyRotationQuaternion(FF) {
-         return this.applyRotationQuaternionToRef(FF, new gF)
+       toGlobalToRef(VV, XV, PV) {
+         return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L613-L614` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L198-L199) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L613-L614)

```diff
-       scaleAndAddToRef(FF, jF) {
-         return jF._x += this._x * FF, jF._y += this._y * FF, jF._z += this._z * FF, jF._isDirty = !0, jF
+       clone() {
+         return new tV(this.x, this.y, this.width, this.height)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L616-L617` → after: `L201-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L201-L214) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L616-L617)

```diff
-       projectOnPlane(FF, jF) {
-         return this.projectOnPlaneToRef(FF, jF, new gF)
+     }
+   },
+   55521: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => jV
+     });
+     var tV = PV(39969),
+       pV = PV(40003),
+       fV = PV(43320),
+       IV = PV(39975),
+       SV = PV(40089);
+     class gV {
+       constructor(VV, XV, PV, tV) {
+         this.name = VV, this.worldAxisForNormal = XV, this.worldAxisForFileX = PV, this.worldAxisForFileY = tV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L619-L629` → after: `L216-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L216-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L216-L284) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L619-L629)

```diff
-       projectOnPlaneToRef(FF, jF, pF) {
-         const HF = FF.normal,
-           oF = FF.d,
-           vF = ZF.wl[0];
-         this.subtractToRef(jF, vF), vF.normalize();
-         const WF = gF.Dot(vF, HF);
-         if (Math.abs(WF) < 1e-10) pF.OjF(1 / 0);
-         else {
-           const FF = -(gF.Dot(jF, HF) + oF) / WF,
-             tF = vF.scaleInPlace(FF);
-           jF.addToRef(tF, pF)
+     }
+     class jV {
+       static _NearestPow2Floor(VV) {
+         return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(VV) {
+         if (!VV.isCube) return null;
+         VV.xJ()?.QL().flushFramebuffer();
+         const XV = VV.getSize().width,
+           PV = VV._sphericalPolynomialTargetSize,
+           tV = PV > 0 ? this._NearestPow2Floor(PV) : 0,
+           pV = !VV.noMipmap && !0 === VV._texture?.generateMipMaps,
+           fV = tV > 0 && tV < XV && pV,
+           IV = fV ? Math.max(0, Math.round(Math.log2(XV / tV))) : 0,
+           SV = fV ? Math.max(1, Math.floor(XV / Math.pow(2, IV))) : XV,
+           gV = VV.readPixels(0, IV, void 0, !1),
+ ... (53 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L633-L653` → after: `L291-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L291-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L291-L341) · [Before (L633-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L633-L653)

```diff
-       equals(FF) {
-         return FF && this._x === FF._x && this._y === FF._y && this._z === FF._z
-       }
-       equalsWithEpsilon(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HF.b;
-         return FF && (0, tF.WithinEpsilon)(this._x, FF._x, jF) && (0, tF.WithinEpsilon)(this._y, FF._y, jF) && (0, tF.WithinEpsilon)(this._z, FF._z, jF)
-       }
-       wKF(FF, jF, pF) {
-         return this._x === FF && this._y === jF && this._z === pF
-       }
-       multiplyInPlace(FF) {
-         return this._x *= FF._x, this._y *= FF._y, this._z *= FF._z, this._isDirty = !0, this
-       }
-       multiply(FF) {
-         return this.multiplyByFloats(FF._x, FF._y, FF._z)
-       }
- ... (5 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const PV = XV > 0 ? this._NearestPow2Floor(XV) : 0;
+         if (PV > 0 && VV.size > PV) {
+           const XV = 5 === VV.format ? 4 : 3,
+             tV = ["right", "left", "up", "down", "front", "back"],
+             pV = {};
+           for (const fV of tV) pV[fV] = this._DownsampleFace(VV[fV], VV.size, PV, XV);
+           VV = {
+             ...VV,
+             ...pV,
+             size: PV
+           }
+         }
+         const tV = new fV.c;
+         let gV = 0;
+ ... (35 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L655-L656` → after: `L343-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L343-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L343-L402) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L655-L656)

```diff
-       divide(FF) {
-         return new gF(this._x / FF._x, this._y / FF._y, this._z / FF._z)
+     }
+     jV._FileFaces = [new gV("right", new tV.o(1, 0, 0), new tV.o(0, 0, -1), new tV.o(0, -1, 0)), new gV("left", new tV.o(-1, 0, 0), new tV.o(0, 0, 1), new tV.o(0, -1, 0)), new gV("up", new tV.o(0, 1, 0), new tV.o(1, 0, 0), new tV.o(0, 0, 1)), new gV("down", new tV.o(0, -1, 0), ne … [truncated]
+   },
+   55422: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV.h,
+       f: () => tV.o
+     });
+     var tV = PV(43377);
+     (0, tV.s)()
+   },
+   40790: (VV, XV, PV) => {
+     function tV() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
+         const XV = 16 * Math.random() | 0;
+         return ("x" === VV ? XV : 3 & XV | 8).toString(16)
+ ... (44 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L658-L659` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L404-L406) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L658-L659)

```diff
-       divideToRef(FF, jF) {
-         return jF._x = this._x / FF._x, jF._y = this._y / FF._y, jF._z = this._z / FF._z, jF._isDirty = !0, jF
+       static async EncodeTextureToRGBD(VV, XV) {
+         let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return XV.QL().isWebGPU ? await PV.e(679).then((() => PV(66012))) : await PV.e(661).then((() => PV(66008))), await (0, pV.d)("rgbdEncode", VV, XV, tV, 1, 5)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L661-L662` → after: `L408-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L408-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L408-L443) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L661-L662)

```diff
-       divideInPlace(FF) {
-         return this._x = this._x / FF._x, this._y = this._y / FF._y, this._z = this._z / FF._z, this._isDirty = !0, this
+     }
+   },
+   65846: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       AsyncLoop: () => tV.d,
+       RegisterTools: () => tV.h,
+       Tools: () => tV.i,
+       className: () => tV.l
+     });
+     var tV = PV(43439);
+     (0, tV.h)()
+   },
+   55605: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => pV
+     });
+ ... (20 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L664-L665` → after: `L445-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L445-L451) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L664-L665)

```diff
-       minimizeInPlace(FF) {
-         return this.minimizeInPlaceFromFloats(FF._x, FF._y, FF._z)
+       _execute(VV, XV) {
+         VV.idle = !1, VV.workerPromise.then((PV => {
+           XV(PV, (() => {
+             const XV = this._pendingActions.shift();
+             XV ? this._execute(VV, XV) : VV.idle = !0
+           }))
+         }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L667-L668` → after: `L453-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L453-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L453-L479) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L667-L668)

```diff
-       maximizeInPlace(FF) {
-         return this.maximizeInPlaceFromFloats(FF._x, FF._y, FF._z)
+     }
+     class pV extends tV {
+       constructor(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pV.DefaultOptions;
+         super([]), this._maxWorkers = VV, this._createWorkerAsync = XV, this._options = PV
+       }
+       push(VV) {
+         if (!this._executeOnIdleWorker(VV))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const XV = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(XV), this._execute(XV, VV)
+           } else this._pendingActions.push(VV)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L670-L671` → after: `L481-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L481-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L481-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L670-L671)

```diff
-       minimizeInPlaceFromFloats(FF, jF, pF) {
-         return FF < this._x && (this.x = FF), jF < this._y && (this.y = jF), pF < this._z && (this.z = pF), this
+     }
+     pV.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     }
+   },
+   65881: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       AbstractThreeMfSerializer: () => yS,
+       BVHExporter: () => WI,
+       ContentTypeFileName: () => nS,
+       DefaultXmlSerializerFormatOptions: () => NI,
+       DefaultXmlSerializerNumberOptions: () => JI,
+       EXT_lights_area: () => np,
+       EXT_mesh_gpu_instancing: () => Qt,
+       EXT_texture_avif: () => gI,
+       EXT_texture_webp: () => pI,
+ ... (175 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L673-L674` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L673-L679) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L673-L674)

```diff
-       maximizeInPlaceFromFloats(FF, jF, pF) {
-         return FF > this._x && (this.x = FF), jF > this._y && (this.y = jF), pF > this._z && (this.z = pF), this
+       static MTL(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const PV = [],
+           tV = VV.material;
+         PV.push("newmtl " + XV), PV.push("  Ns " + tV.specularPower.toFixed(4)), PV.push("  Ni 1.5000"), PV.push("  d " + tV.alpha.toFixed(4)), PV.push("  Tr 0.0000"), PV.push("  Tf 1.0000 1.0000 1.0000"), PV.push("  illum 2"), PV.push("  Ka " + tV.ambientColor.r.toFixed(4) + " " … [truncated]
+         tV.ambientTexture && PV.push("  map_Ka " + tV.ambientTexture.name), tV.diffuseTexture && PV.push("  map_Kd " + tV.diffuseTexture.name), tV.specularTexture && PV.push("  map_Ks " + tV.specularTexture.name), tV.bumpTexture && PV.push("  map_bump -imfchan z " + tV.bumpTextur … [truncated]
+         return PV.join("\n")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L676-L681` → after: `L681-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L681-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L681-L698) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L676-L681)

```diff
-       isNonUniformWithinEpsilon(FF) {
-         const jF = Math.abs(this._x),
-           pF = Math.abs(this._y);
-         if (!(0, tF.WithinEpsilon)(jF, pF, FF)) return !0;
-         const HF = Math.abs(this._z);
-         return !(0, tF.WithinEpsilon)(jF, HF, FF) || !(0, tF.WithinEpsilon)(pF, HF, FF)
+     }
+     var SV = 0,
+       gV = PV(55422);
+     class jV {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const VV in this.files) {
+           const XV = this.files[VV],
+             PV = new Blob([XV], {
+               type: (0, gV.c)(VV)
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L683-L686` → after: `L700-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L700-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L700-L762) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L683-L686)

```diff
-       get isNonUniform() {
-         const FF = Math.abs(this._x);
-         if (FF !== Math.abs(this._y)) return !0;
-         return FF !== Math.abs(this._z)
+     }
+     var ZV = PV(44255),
+       cV = PV(44214),
+       bV = PV(55414),
+       kV = PV(44225),
+       LV = PV(43156),
+       TV = PV(39991),
+       wV = PV(40082),
+       nV = PV(40003);
+     const eV = nV.HighestCommonFactor,
+       sV = {
+         ...nV,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: eV
+ ... (47 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L688-L689` → after: `L764-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L764-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L764-L994) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L688-L689)

```diff
-       floorToRef(FF) {
-         return FF._x = Math.floor(this._x), FF._y = Math.floor(this._y), FF._z = Math.floor(this._z), FF._isDirty = !0, FF
+     }
+     let GV = (() => {
+       var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV;
+       let ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV = hV.c,
+         YV = [],
+         UV = [],
+         CV = [],
+         lV = [],
+         EV = [],
+         KV = [],
+         rV = [],
+         WV = [],
+         dV = [],
+         aV = [],
+         iV = [],
+         zV = [],
+ ... (215 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L691-L692` → after: `L996-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L996-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L996-L1392) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L691-L692)

```diff
-       floor() {
-         return new gF(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
+     }
+     let VX = (() => {
+       var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV;
+       let ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV = hV.c,
+         KV = [],
+         rV = [],
+         WV = [],
+         dV = [],
+         aV = [],
+         iV = [],
+         zV = [],
+         uV = [],
+         vV = [],
+         DV = [],
+         BV = [],
+         QV = [],
+ ... (381 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L694-L695` → after: `L1394-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1394-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L1394-L1602) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L694-L695)

```diff
-       fractToRef(FF) {
-         return FF._x = this._x - Math.floor(this._x), FF._y = this._y - Math.floor(this._y), FF._z = this._z - Math.floor(this._z), FF._isDirty = !0, FF
+     }
+     let PX = (() => {
+       var VV, XV, PV, tV;
+       let pV, fV, IV, SV, gV, jV, ZV, cV = hV.c,
+         bV = [],
+         kV = [],
+         LV = [],
+         TV = [],
+         wV = [],
+         nV = [],
+         eV = [],
+         sV = [],
+         YV = [],
+         UV = [],
+         CV = [],
+         lV = [],
+ ... (193 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L697-L698` → after: `L1604-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1604-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L1604-L1785) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L697-L698)

```diff
-       fract() {
-         return new gF(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
+     }
+     let pX = (() => {
+       var VV, XV, PV, tV;
+       let pV, fV, IV, SV, gV, jV = hV.c,
+         ZV = [],
+         cV = [],
+         bV = [],
+         kV = [],
+         LV = [],
+         TV = [],
+         wV = [],
+         nV = [],
+         eV = [],
+         sV = [];
+       return VV = class extends jV {
+         get isEnabled() {
+ ... (166 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L700-L701` → after: `L1787-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1787-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L1787-L2054) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L700-L701)

```diff
-       length() {
-         return Math.sqrt(this.lengthSquared())
+     }
+     let IX = (() => {
+       var VV, XV, PV, tV, pV, fV, IV, SV;
+       let gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV = hV.c,
+         eV = [],
+         sV = [],
+         YV = [],
+         UV = [],
+         CV = [],
+         lV = [],
+         EV = [],
+         KV = [],
+         rV = [],
+         WV = [],
+         dV = [],
+         aV = [],
+ ... (252 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L703-L704` → after: `L2056-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2056-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L2056-L2841) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L703-L704)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z
+     }
+     let gX = (() => {
+       var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV;
+       let nV, eV, sV, YV, UV, CV, lV, EV, KV, rV, WV, dV, aV, iV, zV, uV, vV, DV, QV, oV, qV, GV, JV, RV, MV, AV, xV, mV, VX, XX, PX = hV.c,
+         tX = [],
+         pX = [],
+         fX = [],
+         IX = [],
+         gX = [],
+         jX = [],
+         ZX = [],
+         cX = [],
+         bX = [],
+         kX = [],
+         LX = [],
+         TX = [],
+ ... (770 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L706-L707` → after: `L2843-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2843-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L2843-L2844) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L706-L707)

```diff
-       get hasAZeroComponent() {
-         return this._x * this._y * this._z === 0
+       reset() {
+         super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L709-L710` → after: `L2846-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2846-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L2846-L3409) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L709-L710)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+     }
+     class UX extends((0, wX.d)(AV.b)) {}
+     let CX = (() => {
+       var VV, XV;
+       let tV, pV = UX,
+         IV = [],
+         SV = [];
+       return VV = class extends pV {
+         get realTimeFiltering() {
+           return this._realTimeFiltering
+         }
+         set realTimeFiltering(VV) {
+           this._realTimeFiltering = VV, this.NtV(1)
+         }
+         get realTimeFilteringQuality() {
+           return this._realTimeFilteringQuality
+ ... (548 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L712-L715` → after: `L3411-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3411-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3411-L3423) · [Before (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L712-L715)

```diff
-       reorderInPlace(FF) {
-         if ("xyz" === (FF = FF.toLowerCase())) return this;
-         const jF = ZF.wl[0].wT(this);
-         return this.x = jF[FF[0]], this.y = jF[FF[1]], this.z = jF[FF[2]], this
+       _rebuild() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         if (this._count < 1 || VV) return;
+         const tV = this._createInternaTextureIndexMapping();
+         this.releaseInternalTextures(), this._createInternalTextures(), XV && (this._releaseTextures(), this._createTextures(PV));
+         const pV = this._renderTarget.textures;
+         for (let fV = 0; fV < pV.length; fV++) {
+           const VV = this._textures[fV];
+           void 0 !== tV[fV] && this._renderTarget.setTexture(pV[tV[fV]], fV), VV._texture = pV[fV], VV._texture && (VV._noMipmap = !VV._texture.useMipMaps, VV._useSRGBBuffer = VV._texture._useSRGBBuffer)
+         }
+         1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L717-L718` → after: `L3425-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3425-L3426) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L717-L718)

```diff
-       rotateByQuaternionToRef(FF, jF) {
-         return FF.toRotationMatrix(ZF.Matrix[0]), gF.TransformCoordinatesToRef(this, ZF.Matrix[0], jF), jF
+       _createInternalTextures() {
+         this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L720-L721` → after: `L3428-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3428-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3428-L3430) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L720-L721)

```diff
-       rotateByQuaternionAroundPointToRef(FF, jF, pF) {
-         return this.subtractToRef(jF, ZF.wl[0]), ZF.wl[0].rotateByQuaternionToRef(FF, ZF.wl[0]), jF.addToRef(ZF.wl[0], pF), pF
+       _releaseTextures() {
+         if (this._textures)
+           for (let VV = 0; VV < this._textures.length; VV++) this._textures[VV]._texture = null, this._textures[VV].dispose()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L723-L724` → after: `L3432-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3432-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3432-L3438) · [Before (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L723-L724)

```diff
-       cross(FF) {
-         return gF.CrossToRef(this, FF, new gF)
+       _createTextures(VV) {
+         const XV = this._renderTarget.textures;
+         this._textures = [];
+         for (let PV = 0; PV < XV.length; PV++) {
+           const tV = new WV.g(null, this.xJ());
+           VV?.[PV] && (tV.name = VV[PV]), tV._texture = XV[PV], tV._texture && (tV._noMipmap = !tV._texture.useMipMaps, tV._useSRGBBuffer = tV._texture._useSRGBBuffer), this._textures.push(tV)
+         }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L726-L727` → after: `L3440-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3440-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3440-L3445) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L726-L727)

```diff
-       normalizeFromLength(FF) {
-         return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
+       setInternalTexture(VV, XV) {
+         let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this.renderTarget && (0 === XV && (this._texture = VV), this.renderTarget.setTexture(VV, XV, PV), this.textures[XV] || (this.textures[XV] = new WV.g(null, this.xJ()), this.textures[XV].name = this._textureNames?.[XV] ?? this.textures[XV].name), this.textures[XV]._text … [truncated]
+           let PV;
+           PV = VV.is2DArray ? 35866 : VV.isCube ? 34067 : VV.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[XV] = PV
+         }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L729-L730` → after: `L3447-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3447-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3447-L3483) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L729-L730)

```diff
-       normalizeToNew() {
-         return this.normalizeToRef(new gF)
+       setLayerAndFaceIndex(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+         this.textures[VV] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[VV] = XV), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[VV] = PV), this.renderTarget.setLayerAndFace … [truncated]
+       }
+       setLayerAndFaceIndices(VV, XV) {
+         this.renderTarget && (this._multiRenderTargetOptions.layerIndex = VV, this._multiRenderTargetOptions.faceIndex = XV, this.renderTarget.setLayerAndFaceIndices(VV, XV))
+       }
+       get samples() {
+         return this._samples
+       }
+       set samples(VV) {
+         this._renderTarget ? this._samples = this._renderTarget.setSamples(VV) : this._samples = VV
+       }
+       resize(VV) {
+         this._processSizeParameter(VV), this._rebuild(!1, void 0, this._textureNames)
+ ... (21 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L732-L1109` → after: `L3485-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3485-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3485-L3490) · [Before (L732-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L732-L1109)

```diff
-       normalizeToRef(FF) {
-         const jF = this.length();
-         return 0 === jF || 1 === jF ? (FF._x = this._x, FF._y = this._y, FF._z = this._z, FF._isDirty = !0, FF) : this.scaleToRef(1 / jF, FF)
-       }
-       clone() {
-         return new gF(this._x, this._y, this._z)
-       }
-       wT(FF) {
-         return this.FpF(FF._x, FF._y, FF._z)
-       }
-       FpF(FF, jF, pF) {
-         return this._x = FF, this._y = jF, this._z = pF, this._isDirty = !0, this
-       }
-       set(FF, jF, pF) {
-         return this.FpF(FF, jF, pF)
-       }
- ... (362 more removed lines; see GitHub link above)
+       releaseInternalTextures() {
+         const VV = this._renderTarget?.textures;
+         if (VV) {
+           for (let XV = VV.length - 1; XV >= 0; XV--) this._textures[XV]._texture = null;
+           this._renderTarget?.dispose(), this._renderTarget = null
+         }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1112` → after: `L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3493) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1112)

```diff
-     gF._V8PerformanceHack = new gF(.5, .5, .5), gF._UpReadOnly = gF.Up(), gF._DownReadOnly = gF.Down(), gF._LeftHandedForwardReadOnly = gF.Forward(!1), gF._RightHandedForwardReadOnly = gF.Forward(!0), gF._LeftHandedBackwardReadOnly = gF.Backward(!1), gF._RightHandedBackwardReadOn … [truncated]
+     var zX = PV(43501);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1114-L1405` → after: `L3495-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3495-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3495-L3496) · [Before (L1114-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1114-L1405)

```diff
-       get x() {
-         return this._x
-       }
-       set x(FF) {
-         this._x = FF, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(FF) {
-         this._y = FF, this._isDirty = !0
-       }
-       get z() {
-         return this._z
-       }
-       set z(FF) {
- ... (276 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.name = zX.b.NAME_GEOMETRYBUFFERRENDERER, this.RT = VV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1407-L1409` → after: `L3498-L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3498-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3498-L3499) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1407-L1409)

```diff
-       static FromVector3(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new iF(FF._x, FF._y, FF._z, jF)
+       register() {
+         this.RT._gatherRenderTargetsStage.registerStep(zX.b.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1411-L1412` → after: `L3501-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3501-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3501-L3504) · [Before (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1411-L1412)

```diff
-       static Dot(FF, jF) {
-         return FF.x * jF.x + FF.y * jF.y + FF.z * jF.z + FF.w * jF.w
+       rebuild() {}
+       dispose() {}
+       _gatherRenderTargets(VV) {
+         this.RT._geometryBufferRenderer && VV.push(this.RT._geometryBufferRenderer.getGBuffer())
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1415` → after: `L3507-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3507-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3507-L3513) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1415)

```diff
-     iF._V8PerformanceHack = new iF(.5, .5, .5, .5), iF._ZeroReadOnly = iF.Zero();
+     let vX = !1;
+     var DX;
+     ! function(VV) {
+       VV[VV.Small = 0] = "Small", VV[VV.Medium = 1] = "Medium", VV[VV.Large = 2] = "Large", VV[VV.ExtraLarge = 3] = "ExtraLarge"
+     }(DX || (DX = {}));
+     const BX = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
+       QX = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", … [truncated]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1417-L1508` → after: `L3515-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3515-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3515-L3577) · [Before (L1417-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1417-L1508)

```diff
-       get x() {
-         return this._x
-       }
-       set x(FF) {
-         this._x = FF, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(FF) {
-         this._y = FF, this._isDirty = !0
-       }
-       get z() {
-         return this._z
-       }
-       set z(FF) {
- ... (76 more removed lines; see GitHub link above)
+       get renderTransparentMeshes() {
+         return this._renderTransparentMeshes
+       }
+       set renderTransparentMeshes(VV) {
+         if (VV && this._enableMeshBlendTag && !this._scene.QL().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
+         this._renderTransparentMeshes = VV
+       }
+       get normalsAreUnsigned() {
+         return this._normalsAreUnsigned
+       }
+       _linkPrePassRenderer(VV) {
+         if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
+         this._linkedWithPrePass = !0, this._prePassRenderer = VV, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
+       }
+       _unlinkPrePassRenderer() {
+         this._linkedWithPrePass = !1, this._createRenderTargets()
+ ... (47 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1510-L1511` → after: `L3579-L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3579-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3579-L3580) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1510-L1511)

```diff
-       subtractFromFloats(FF, jF, pF, HF) {
-         return this.subtractFromFloatsToRef(FF, jF, pF, HF, new lF)
+       get enableDepth() {
+         return this._enableDepth
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1513-L1514` → after: `L3582-L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3582-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3582-L3583) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1513-L1514)

```diff
-       subtractFromFloatsToRef(FF, jF, pF, HF, oF) {
-         return oF._x = this._x - FF, oF._y = this._y - jF, oF._z = this._z - pF, oF._w = this._w - HF, oF._isDirty = !0, oF
+       set enableDepth(VV) {
+         this._enableDepth = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1516-L1517` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3585-L3586) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1516-L1517)

```diff
-       subtract(FF) {
-         return new lF(this._x - FF._x, this._y - FF._y, this._z - FF._z, this._w - FF._w)
+       get enableNormal() {
+         return this._enableNormal
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1519-L1520` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3588-L3589) · [Before (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1519-L1520)

```diff
-       ZKF(FF) {
-         return this._x -= FF._x, this._y -= FF._y, this._z -= FF._z, this._w -= FF._w, this._isDirty = !0, this
+       set enableNormal(VV) {
+         this._enableNormal = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1522-L1523` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3591-L3592) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1522-L1523)

```diff
-       scale(FF) {
-         return new lF(this._x * FF, this._y * FF, this._z * FF, this._w * FF)
+       get enablePosition() {
+         return this._enablePosition
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1525-L1526` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3594-L3595) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1525-L1526)

```diff
-       scaleToRef(FF, jF) {
-         return jF._x = this._x * FF, jF._y = this._y * FF, jF._z = this._z * FF, jF._w = this._w * FF, jF._isDirty = !0, jF
+       set enablePosition(VV) {
+         this._enablePosition = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1528-L1529` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3597-L3598) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1528-L1529)

```diff
-       scaleInPlace(FF) {
-         return this._x *= FF, this._y *= FF, this._z *= FF, this._w *= FF, this._isDirty = !0, this
+       get enableVelocity() {
+         return this._enableVelocity
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1531-L1532` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3600-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3600-L3601) · [Before (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1531-L1532)

```diff
-       scaleAndAddToRef(FF, jF) {
-         return jF._x += this._x * FF, jF._y += this._y * FF, jF._z += this._z * FF, jF._w += this._w * FF, jF._isDirty = !0, jF
+       set enableVelocity(VV) {
+         this._enableVelocity = VV, VV || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = VV
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1534-L1536` → after: `L3603-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3603-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3603-L3604) · [Before (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1534-L1536)

```diff
-       multiply(FF) {
-         const jF = new lF(0, 0, 0, 1);
-         return this.multiplyToRef(FF, jF), jF
+       get enableVelocityLinear() {
+         return this._enableVelocityLinear
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1538-L1543` → after: `L3606-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3606-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3606-L3607) · [Before (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1538-L1543)

```diff
-       multiplyToRef(FF, jF) {
-         const pF = this._x * FF._w + this._y * FF._z - this._z * FF._y + this._w * FF._x,
-           HF = -this._x * FF._z + this._y * FF._w + this._z * FF._x + this._w * FF._y,
-           oF = this._x * FF._y - this._y * FF._x + this._z * FF._w + this._w * FF._z,
-           vF = -this._x * FF._x - this._y * FF._y - this._z * FF._z + this._w * FF._w;
-         return jF.FpF(pF, HF, oF, vF), jF
+       set enableVelocityLinear(VV) {
+         this._enableVelocityLinear = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1545-L1546` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3609-L3610) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1545-L1546)

```diff
-       multiplyInPlace(FF) {
-         return this.multiplyToRef(FF, this)
+       get enableReflectivity() {
+         return this._enableReflectivity
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1548-L1549` → after: `L3612-L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3612-L3613) · [Before (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1548-L1549)

```diff
-       multiplyByFloats(FF, jF, pF, HF) {
-         return this._x *= FF, this._y *= jF, this._z *= pF, this._w *= HF, this._isDirty = !0, this
+       set enableReflectivity(VV) {
+         this._enableReflectivity = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1551-L1552` → after: `L3615-L3616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3615-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3615-L3616) · [Before (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1551-L1552)

```diff
-       divide(FF) {
-         throw new ReferenceError("Can not divide a quaternion")
+       get enableScreenspaceDepth() {
+         return this._enableScreenspaceDepth
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1554-L1555` → after: `L3618-L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3618-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3618-L3619) · [Before (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1554-L1555)

```diff
-       divideToRef(FF, jF) {
-         throw new ReferenceError("Can not divide a quaternion")
+       set enableScreenspaceDepth(VV) {
+         this._enableScreenspaceDepth = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1557-L1558` → after: `L3621-L3622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3621-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3621-L3622) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1557-L1558)

```diff
-       divideInPlace(FF) {
-         throw new ReferenceError("Can not divide a quaternion")
+       get enableIrradiance() {
+         return this._enableIrradiance
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1560-L1561` → after: `L3624-L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3624-L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3624-L3625) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1560-L1561)

```diff
-       minimizeInPlace() {
-         throw new ReferenceError("Can not minimize a quaternion")
+       set enableIrradiance(VV) {
+         this._enableIrradiance = VV, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1563-L1564` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3627-L3628) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1563-L1564)

```diff
-       minimizeInPlaceFromFloats() {
-         throw new ReferenceError("Can not minimize a quaternion")
+       get enableObjectId() {
+         return this._enableObjectId
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1566-L1567` → after: `L3630-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3630-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3630-L3661) · [Before (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1566-L1567)

```diff
-       maximizeInPlace() {
-         throw new ReferenceError("Can not maximize a quaternion")
+       set enableObjectId(VV) {
+         if (VV && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
+         if (VV && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
+         if (VV && !this._enableObjectId && !this._linkedWithPrePass) {
+           const VV = this._scene.QL(),
+             XV = Math.min(VV.getCaps().maxDrawBuffers ?? 1, 8),
+             PV = this._assignRenderTargetIndices()[0] + 1;
+           if (VV.getCaps().drawBuffersExtension && PV > XV) throw new Error(`GeometryBufferRenderer: ${PV} color attachments were requested, but this engine supports at most ${XV}`)
+         }
+         this._enableObjectId = VV, VV || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
+       }
+       get enableMeshBlendingTag() {
+         return this._enableMeshBlendTag
+       }
+       set enableMeshBlendingTag(VV) {
+         if (this._enableMeshBlendTag !== VV) {
+ ... (16 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1569-L1570` → after: `L3663-L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3663-L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3663-L3664) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1569-L1570)

```diff
-       maximizeInPlaceFromFloats() {
-         throw new ReferenceError("Can not maximize a quaternion")
+       get RT() {
+         return this._scene
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1572-L1573` → after: `L3666-L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3666-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3666-L3667) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1572-L1573)

```diff
-       wi() {
-         return this.negateToRef(new lF)
+       get ratio() {
+         return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1575-L1576` → after: `L3669-L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3669-L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3669-L3670) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1575-L1576)

```diff
-       negateInPlace() {
-         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
+       get shaderLanguage() {
+         return this._shaderLanguage
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1578-L1579` → after: `L3672-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3672-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3672-L3958) · [Before (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1578-L1579)

```diff
-       negateToRef(FF) {
-         return FF._x = -this._x, FF._y = -this._y, FF._z = -this._z, FF._w = -this._w, FF._isDirty = !0, FF
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
+           tV = arguments.length > 3 ? arguments[3] : void 0;
+         var pV;
+         this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, t … [truncated]
+           get: function() {
+             return this._geometryBufferRenderer
+           },
+           set: function(VV) {
+             VV && VV.isSupported && (this._geometryBufferRenderer = VV)
+           },
+           enumerable: !0,
+           configurable: !0
+         }), DV.f.prototype.enableGeometryBufferRenderer = function() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+ ... (271 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1581-L1582` → after: `L3960-L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3960-L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3960-L3969) · [Before (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1581-L1582)

```diff
-       wKF(FF, jF, pF, HF) {
-         return this._x === FF && this._y === jF && this._z === pF && this._w === HF
+       _getRenderTargetDimensions() {
+         if ("object" === typeof this._ratioOrDimensions) return {
+           width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
+           height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
+         };
+         const VV = this._scene.QL();
+         return {
+           width: Math.max(1, Math.floor(VV.getRenderWidth() * this._ratioOrDimensions)),
+           height: Math.max(1, Math.floor(VV.getRenderHeight() * this._ratioOrDimensions))
+         }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1584-L1585` → after: `L3971-L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3971-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3971-L3973) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1584-L1585)

```diff
-       floorToRef(FF) {
-         throw new ReferenceError("Can not floor a quaternion")
+       _copyBonesTransformationMatrices(VV, XV) {
+         for (let PV = 0; PV < VV.length; PV++) XV[PV] = VV[PV];
+         return XV
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1587-L1588` → after: `L3975-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L3975-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L3975-L4001) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1587-L1588)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a quaternion")
+     }
+     oX.ForceGLSL = !1, oX.DEPTH_TEXTURE_TYPE = 0, oX.NORMAL_TEXTURE_TYPE = 1, oX.POSITION_TEXTURE_TYPE = 2, oX.VELOCITY_TEXTURE_TYPE = 3, oX.REFLECTIVITY_TEXTURE_TYPE = 4, oX.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, oX.VELOCITY_LINEAR_TEXTURE_TYPE = 6, oX.IRRADIANCE_TEXTURE_TYPE = 7,  … [truncated]
+       throw (0, nX.l)("GeometryBufferRendererSceneComponent")
+     };
+     var hX = PV(40011);
+     const qX = {
+       effect: null,
+       subMesh: null
+     };
+ 
+     function GX(VV) {
+       if ("number" === typeof VV) return 1;
+       if (VV instanceof BV.n) return 2;
+       if (VV instanceof BV.o || VV instanceof NV.d) return 3;
+       if (VV instanceof BV.r || VV instanceof NV.e) return 4;
+       throw new Error("Unsupported OpenPBR property type.")
+ ... (11 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1590-L1591` → after: `L4003-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4003-L4004) · [Before (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1590-L1591)

```diff
-       fractToRef(FF) {
-         throw new ReferenceError("Can not fract a quaternion")
+       constructor(VV, XV) {
+         this.linkedProperties = {}, this.firstLinkedKey = "", this.name = VV, this.numComponents = XV
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1593-L1594` → after: `L4006-L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4006-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4006-L4012) · [Before (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1593-L1594)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a quaternion")
+     }
+     JX._tmpArray = [0, 0, 0, 0];
+     class NX {
+       constructor(VV, XV, PV, tV) {
+         let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+           fV = arguments.length > 5 ? arguments[5] : void 0;
+         this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = VV, this.targetUniformName = PV, this.defaultValue = XV, this.value = XV, this.targetUniformComponentNum = tV, this.targetUniformComponentOffset = pV, this.requiredDefine = fV
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1596-L1597` → after: `L4014-L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4014-L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4014-L4015) · [Before (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1596-L1597)

```diff
-       conjugateToRef(FF) {
-         return FF.FpF(-this._x, -this._y, -this._z, this._w), FF
+       get numComponents() {
+         return "number" === typeof this.defaultValue ? 1 : GX(this.defaultValue)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1599-L1600` → after: `L4017-L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4017-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4017-L4020) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1599-L1600)

```diff
-       conjugateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+     }
+     class RX {
+       get samplerName() {
+         return this.samplerPrefix + "Sampler"
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1602-L1603` → after: `L4022-L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4022-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4022-L4023) · [Before (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1602-L1603)

```diff
-       conjugate() {
-         return new lF(-this._x, -this._y, -this._z, this._w)
+       get samplerInfoName() {
+         return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1605-L1608` → after: `L4025-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4025-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4025-L4026) · [Before (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1605-L1608)

```diff
-       invert() {
-         const FF = this.conjugate(),
-           jF = this.lengthSquared();
-         return 0 == jF || 1 == jF || FF.scaleInPlace(1 / jF), FF
+       get samplerMatrixName() {
+         return this.samplerPrefix + "Matrix"
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1610-L1613` → after: `L4028-L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4028-L4029) · [Before (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1610-L1613)

```diff
-       invertInPlace() {
-         this.conjugateInPlace();
-         const FF = this.lengthSquared();
-         return 0 == FF || 1 == FF || this.scaleInPlace(1 / FF), this
+       constructor(VV, XV, PV) {
+         this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = VV, this.samplerPrefix = XV, this.textureDefine = PV
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1615-L1616` → after: `L4031-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4031-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4031-L4037) · [Before (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1615-L1616)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
+     }
+     class MX extends((0, TX.b)((0, LX.d)(oV.d))) {}
+     class AX extends(function(VV) {
+       return class extends VV {
+         constructor() {
+           super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBO … [truncated]
+         }
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1618-L1619` → after: `L4039-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4039-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4039-L4042) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1618-L1619)

```diff
-       length() {
-         return Math.sqrt(this.lengthSquared())
+     }(MX)) {}
+     class yX extends((0, RV.e)(AX)) {
+       constructor(VV) {
+         super(VV), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, th … [truncated]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1621-L1622` → after: `L4044-L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4044-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4044-L4045) · [Before (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1621-L1622)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       reset() {
+         super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1624-L1625` → after: `L4047-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4047-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L4047-L9339) · [Before (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1624-L1625)

```diff
-       normalizeFromLength(FF) {
-         return 0 === FF || 1 === FF ? this : this.scaleInPlace(1 / FF)
+     }
+     class xX extends((0, wX.d)(AV.b)) {}
+     let HX = (() => {
+         var VV, XV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, dV, aV, iV, zV, DV, oV, hV, qV, GV, RV, AV, mV, VX, XX, PX, tX, pX, fX, IX, SX, gX, jX, LX, TX, wX, nX, eX, sX, YX, UX, CX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX,  … [truncated]
+         let WP, dP, aP, iP, zP, uP, vP, DP, BP, QP, oP, hP, qP, GP, JP, NP, RP, MP, AP, yP, xP, HP, mP, Vt, Xt, Pt, tt, pt, ft, It, St, gt, jt, Zt, ct, bt, kt, Lt, Tt, wt, nt, et, st, Yt, Ut, Ct, lt, Et, Ot, Ft, Kt, rt, Wt, dt, it, zt, ut, vt, Dt, Bt, Qt, ot, ht, qt, Gt, Jt, Nt,  … [truncated]
+           ip = [],
+           zp = [],
+           vp = [],
+           Dp = [],
+           Bp = [],
+           Qp = [],
+           op = [],
+           hp = [],
+           qp = [],
+           Gp = [],
+           Jp = [],
+ ... (5277 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1627-L1629` → after: `L9341-L9342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9341-L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9341-L9342) · [Before (L1627-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1627-L1629)

```diff
-       normalizeToNew() {
-         const FF = new lF(0, 0, 0, 1);
-         return this.normalizeToRef(FF), FF
+       set sizeAttenuation(VV) {
+         this._sizeAttenuation = VV, this.markAllDefinesAsDirty()
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1631-L1633` → after: `L9344-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9344-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9344-L9345) · [Before (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1631-L1633)

```diff
-       normalizeToRef(FF) {
-         const jF = this.length();
-         return 0 === jF || 1 === jF ? FF.FpF(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / jF, FF)
+       get color() {
+         return this._color
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1635-L1637` → after: `L9347-L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9347-L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9347-L9348) · [Before (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1635-L1637)

```diff
-       toEulerAngles() {
-         const FF = gF.Zero();
-         return this.toEulerAnglesToRef(FF), FF
+       set color(VV) {
+         this.setColor(VV)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1639-L1653` → after: `L9350-L9429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9350-L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9350-L9429) · [Before (L1639-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1639-L1653)

```diff
-       toEulerAnglesToRef(FF) {
-         const jF = this._z,
-           pF = this._x,
-           HF = this._y,
-           oF = this._w,
-           vF = HF * jF - pF * oF,
-           WF = .4999999;
-         if (vF < -WF) FF._y = 2 * Math.atan2(HF, oF), FF._x = Math.PI / 2, FF._z = 0, FF._isDirty = !0;
-         else if (vF > WF) FF._y = 2 * Math.atan2(HF, oF), FF._x = -Math.PI / 2, FF._z = 0, FF._isDirty = !0;
-         else {
-           const WF = oF * oF,
-             tF = jF * jF,
-             KF = pF * pF,
-             zF = HF * HF;
-           FF._z = Math.atan2(2 * (pF * HF + jF * oF), -tF - KF + zF + WF), FF._x = Math.asin(-2 * vF), FF._y = Math.atan2(2 * (jF * pF + HF * oF), tF - KF - zF + WF), FF._isDirty = !0
+       setColor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         null === this._color && null !== VV || null !== this._color && null === VV ? (this._color = VV, XV || this.markAllDefinesAsDirty()) : this._color = VV
+       }
+       get colorsDistributionType() {
+         return this._colorsDistributionType
+       }
+       set colorsDistributionType(VV) {
+         this._colorsDistributionType = VV, this.markAllDefinesAsDirty()
+       }
+       get resolution() {
+         return this._resolution
+       }
+       set resolution(VV) {
+         this._aspect = VV.x / VV.y, this._resolution = VV
+       }
+ ... (64 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1655` → after: `L9431-L9635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9431-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9431-L9635) · [Before (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1655)

```diff
-         return FF
+         pV.HJ.add((() => {
+           st.DisposeEmptyColorsTexture()
+         }))
+       }
+       dispose() {
+         this._colorsTexture && this._colorsTexture !== Lt.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
+       }
+       _setColorModeAndColorDistributionType() {
+         this.setVector2("grl_colorModeAndColorDistributionType", new BV.n(this._colorMode, this._colorsDistributionType))
+       }
+       updateLazy() {
+         this._colors && this.setColors(this._colors, !1, !0)
+       }
+       get colors() {
+         return this._colors
+       }
+ ... (189 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1657-L1681` → after: `L9637-L9655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9637-L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9637-L9655) · [Before (L1657-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1657-L1681)

```diff
-       toAlphaBetaGammaToRef(FF) {
-         const jF = this._z,
-           pF = this._x,
-           HF = this._y,
-           oF = this._w,
-           vF = Math.sqrt(pF * pF + HF * HF),
-           WF = Math.sqrt(jF * jF + oF * oF),
-           tF = 2 * Math.atan2(vF, WF),
-           KF = 2 * Math.atan2(jF, oF),
-           zF = 2 * Math.atan2(HF, pF),
-           CF = (KF + zF) / 2,
-           qF = (KF - zF) / 2;
-         return FF.set(qF, tF, CF), FF
-       }
-       toRotationMatrix(FF) {
-         return sF.FromQuaternionToRef(this, FF), FF
- ... (9 more removed lines; see GitHub link above)
+       set colorPointers(VV) {
+         this._colorPointers = VV, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(VV)
+       }
+       get greasedLineMaterial() {
+         if (this.material && this.material instanceof Kt) return this.material;
+         const VV = this.material?.pluginManager?.getPlugin(Ut.GREASED_LINE_MATERIAL_NAME);
+         return VV || void 0
+       }
+       get points() {
+         const VV = [];
+         return Et.d.DeepCopy(this._points, VV), VV
+       }
+       setPoints(VV, XV) {
+         this._points = st.ConvertPoints(VV, XV?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), XV?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, XV)
+       }
+       _initGreasedLine() {
+ ... (3 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1683-L1684` → after: `L9657-L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9657-L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9657-L9663) · [Before (L1683-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1683-L1684)

```diff
-           axis: FF,
-           angle: this.toAxisAngleToRef(FF)
+           points: this._points,
+           colorPointers: this._colorPointers,
+           lazy: this._lazy,
+           updatable: this._updatable,
+           uvs: this._uvs,
+           widths: this._widths,
+           ribbonOptions: this._options.ribbonOptions
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1687-L1691` → after: `L9666-L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9666-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9666-L9877) · [Before (L1687-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1687-L1691)

```diff
-       toAxisAngleToRef(FF) {
-         let jF;
-         const pF = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
-           HF = this._w;
-         return pF > 0 ? (jF = 2 * Math.atan2(pF, HF), FF.set(this._x / pF, this._y / pF, this._z / pF)) : (jF = 0, FF.set(1, 0, 0)), jF
+       serialize(VV) {
+         super.serialize(VV), VV.type = this.getClassName(), VV.lineOptions = this._createLineOptions()
+       }
+       _createVertexBuffers() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const XV = new lt.c;
+         return XV.positions = this._vertexPositions, XV.indices = this._indices, XV.uvs = this._uvs, VV && (XV.normals = [], lt.c.ComputeNormals(this._vertexPositions, this._indices, XV.normals)), XV.applyToMesh(this, this._options.updatable), XV
+       }
+       _createOffsetsBuffer(VV) {
+         const XV = this._scene.QL(),
+           PV = new QV.b(XV, VV, this._updatable, 3);
+         this.setVerticesBuffer(PV.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = PV
+       }
+     }
+     class zt {
+       constructor(VV, XV) {
+ ... (196 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1693` → after: `L9879-L9910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9879-L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9879-L9910) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1693)

```diff
-       static FromRotationMatrix(FF) {
+       async _generateBinaryAsync() {
+         return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
+       }
+       _getPadding(VV) {
+         const XV = VV % 4;
+         return 0 === XV ? XV : 4 - XV
+       }
+       async generateGLBAsync(VV) {
+         this._shouldUseGlb = !0;
+         const XV = await this._generateBinaryAsync();
+         this._extensionsOnExporting();
+         const PV = this._generateJSON(XV.byteLength),
+           tV = VV + ".glb";
+         let pV, fV = PV.length;
+         if ("undefined" !== typeof TextEncoder) {
+           pV = (new TextEncoder).encode(PV), fV = pV.length
+ ... (16 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1695` → after: `L9912-L9957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9912-L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9912-L9957) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1695)

```diff
-         return lF.FromRotationMatrixToRef(FF, jF), jF
+         return cV.files[tV] = new Blob([ZV.getOutputData()], {
+           type: "application/octet-stream"
+         }), cV
+       }
+       _setNodeTransformation(VV, XV, PV) {
+         if (XV.getPivotPoint().equalsWithEpsilon(vP, iP.e) || pV.Tools.Warn("Pivot points are not supported in the glTF serializer"), !XV.position.equalsWithEpsilon(vP, iP.e)) {
+           const pV = tV.TmpVectors.hL[0].oB(XV.position);
+           PV && JP(pV), VV.translation = pV.lfV()
+         }
+         XV.Ec.equalsWithEpsilon(BP, iP.e) || (VV.scale = XV.Ec.lfV());
+         const fV = XV.rotationQuaternion?.clone() || tV.Quaternion.FromEulerAngles(XV.rotation.x, XV.rotation.y, XV.rotation.z);
+         fV.equalsWithEpsilon(DP, iP.e) || (PV && NP(fV), VV.rotation = fV.normalize().lfV())
+       }
+       _setCameraTransformation(VV, XV, PV) {
+         const pV = tV.TmpVectors.hL[0],
+           fV = tV.TmpVectors.Quaternion[0],
+ ... (30 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1697-L1708` → after: `L9959-L10027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9959-L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L9959-L10027) · [Before (L1697-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1697-L1708)

```diff
-       static FromRotationMatrixToRef(FF, jF) {
-         const pF = FF.m,
-           HF = pF[0],
-           oF = pF[4],
-           vF = pF[8],
-           WF = pF[1],
-           tF = pF[5],
-           KF = pF[9],
-           zF = pF[2],
-           CF = pF[6],
-           qF = pF[10],
-           gF = HF + tF + qF;
+       _exportAndAssignCameras() {
+         const VV = Array.from(this._camerasMap.values());
+         for (const XV of VV) {
+           const VV = this._nodesCameraMap.get(XV);
+           if (void 0 !== VV) {
+             this._cameras.push(XV);
+             for (const XV of VV) XV.camera = this._cameras.length - 1
+           }
+         }
+       }
+       _listAvailableSkeletons() {
+         for (const VV of this._babylonScene.skeletons) {
+           if (VV.bones.length <= 0) continue;
+           const XV = {
+             joints: []
+           };
+ ... (53 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1710` → after: `L10029-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10029-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10029-L10100) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1710)

```diff
-         return gF > 0 ? (iF = .5 / Math.sqrt(gF + 1), jF._w = .25 / iF, jF._x = (CF - KF) * iF, jF._y = (vF - zF) * iF, jF._z = (WF - oF) * iF, jF._isDirty = !0) : HF > tF && HF > qF ? (iF = 2 * Math.sqrt(1 + HF - tF - qF), jF._w = (CF - KF) / iF, jF._x = .25 * iF, jF._y = (oF +  … [truncated]
+         if (pV && !this._options.includeCoordinateSystemConversionNodes)
+           for (const jV of this._babylonScene.animationGroups)
+             for (const VV of jV.targetedAnimations) {
+               const XV = VV.target;
+               XV instanceof cV.c && !XV.parent && (fV ?? (fV = new Set)).add(XV)
+             }
+         for (const jV of this._babylonScene.rootNodes) {
+           const VV = jV.animations,
+             IV = !!VV && VV.length > 0 || fV?.has(jV);
+           pV && !this._options.includeCoordinateSystemConversionNodes && uP(jV, this._babylonScene.useRightHandedSystem) && !IV ? tV.push(...jV.getChildren()) : this._babylonScene.useRightHandedSystem ? XV.push(jV) : PV.push(jV)
+         }
+         this._listAvailableCameras(), this._listAvailableSkeletons();
+         const IV = new zt(!0, !1);
+         VV.nodes.push(...await this._exportNodesAsync(PV, IV));
+         const SV = new zt(!1, !1);
+         VV.nodes.push(...await this._exportNodesAsync(XV, SV));
+ ... (56 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1712-L1713` → after: `L10102-L10105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10102-L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10102-L10105) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1712-L1713)

```diff
-       static Dot(FF, jF) {
-         return FF._x * jF._x + FF._y * jF._y + FF._z * jF._z + FF._w * jF._w
+       _setNodeExtension(VV, XV, PV) {
+         const tV = this._nodes[VV];
+         if (!tV) throw new Error(`Cannot write ${XV}: glTF node ${VV} does not exist.`);
+         tV.extensions || (tV.extensions = {}), tV.extensions[XV] = PV
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1715-L1718` → after: `L10107-L10109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10107-L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10107-L10109) · [Before (L1715-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1715-L1718)

```diff
-       static AreClose(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
-         const HF = lF.Dot(FF, jF);
-         return 1 - HF * HF <= pF
+       _shouldExportNode(VV) {
+         let XV = this._shouldExportNodeMap.get(VV);
+         return void 0 === XV && (XV = this._options.shouldExportNode(VV), this._shouldExportNodeMap.set(VV, XV)), XV
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1720-L1722` → after: `L10111-L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10111-L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10111-L10115) · [Before (L1720-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1720-L1722)

```diff
-       static SmoothToRef(FF, jF, pF, HF, oF) {
-         let vF = 0 === HF ? 1 : pF / HF;
-         return vF = (0, tF.Clamp)(vF, 0, 1), lF.SlerpToRef(FF, jF, vF, oF), oF
+       async _exportNodesAsync(VV, XV) {
+         const PV = new Array;
+         this._exportBuffers(VV, XV);
+         for (const tV of VV) await this._exportNodeAsync(tV, PV, XV);
+         return PV
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1724-L1725` → after: `L10117-L10852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10117-L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10117-L10852) · [Before (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1724-L1725)

```diff
-       static Zero() {
-         return new lF(0, 0, 0, 0)
+       _collectBuffers(VV, XV, PV, tV, pV) {
+         if (this._shouldExportNode(VV) && VV instanceof bV.c && VV.geometry) {
+           const fV = VV.geometry.getVertexBuffers();
+           if (fV)
+             for (const tV in fV) {
+               if (!qP(tV)) continue;
+               const IV = fV[tV];
+               pV.setHasVertexColorAlpha(IV, VV.hasVertexAlpha);
+               const SV = IV._buffer,
+                 gV = XV.get(SV) || [];
+               XV.set(SV, gV), -1 === gV.indexOf(IV) && gV.push(IV);
+               const jV = PV.get(IV) || [];
+               PV.set(IV, jV), -1 === jV.indexOf(VV) && jV.push(VV)
+             }
+           const IV = VV.morphTargetManager;
+           if (IV)
+ ... (720 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1727-L1728` → after: `L10854-L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10854-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10854-L10904) · [Before (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1727-L1728)

```diff
-       static Inverse(FF) {
-         return new lF(-FF._x, -FF._y, -FF._z, FF._w)
+       constructor(VV) {
+         this.name = xt, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === VV.options.meshCompressionMethod && yt.DefaultAvailable
+       }
+       dispose() {}
+       postExportMeshPrimitive(VV, XV, PV) {
+         if (!this.enabled) return;
+         if (4 !== VV.mode && 5 !== VV.mode) return void KV.d.Warn("Cannot compress primitive with mode " + VV.mode + ".");
+         const tV = [],
+           pV = [];
+         let fV = null;
+         if (void 0 !== VV.indices) {
+           const IV = PV[VV.indices],
+             SV = XV.getBufferView(IV);
+           fV = XV.getData(SV).slice(), tV.push(SV), pV.push(IV)
+         }
+         const IV = [];
+ ... (35 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1730-L1731` → after: `L10906-L10928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10906-L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10906-L10928) · [Before (L1730-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1730-L1731)

```diff
-       static InverseToRef(FF, jF) {
-         return jF.set(-FF._x, -FF._y, -FF._z, FF._w), jF
+     }
+     let mt = !1;
+ 
+     function Vp() {
+       mt || (mt = !0, ut.RegisterExtension(xt, (VV => new Ht(VV))))
+     }
+     Vp();
+     var Xp = PV(55363);
+     const Pp = "KHR_lights_punctual",
+       tp = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         range: Number.MAX_VALUE
+       },
+       pp = {
+ ... (7 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1733-L1734` → after: `L10930-L10931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10930-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10930-L10931) · [Before (L1733-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1733-L1734)

```diff
-       static Identity() {
-         return new lF(0, 0, 0, 1)
+       dispose() {
+         this._lights = null
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1736-L1737` → after: `L10933-L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10933-L10934) · [Before (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1736-L1737)

```diff
-       static IsIdentity(FF) {
-         return FF && 0 === FF._x && 0 === FF._y && 0 === FF._z && 1 === FF._w
+       get wasUsed() {
+         return !!this._lights
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1739-L1740` → after: `L10936-L10937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10936-L10937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10936-L10937) · [Before (L1739-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1739-L1740)

```diff
-       static RotationAxis(FF, jF) {
-         return lF.RotationAxisToRef(FF, jF, new lF)
+       onExporting() {
+         this._exporter._glTF.extensions[Pp] = this._lights
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1742-L1745` → after: `L10939-L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10939-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10939-L10983) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1742-L1745)

```diff
-       static RotationAxisToRef(FF, jF, pF) {
-         pF._w = Math.cos(jF / 2);
-         const HF = Math.sin(jF / 2) / FF.length();
-         return pF._x = FF._x * HF, pF._y = FF._y * HF, pF._z = FF._z * HF, pF._isDirty = !0, pF
+       async postExportNodeAsync(VV, XV, PV, tV, pV) {
+         return await new Promise((fV => {
+           if (!(PV instanceof Zt.e)) return void fV(XV);
+           const IV = PV.getTypeID() == Zt.e.LIGHTTYPEID_POINTLIGHT ? "point" : PV.getTypeID() == Zt.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : PV.getTypeID() == Zt.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
+           if (!IV || !(PV instanceof Xp.d)) return KV.d.Warn(`${VV}: Light ${PV.name} is not supported in ${Pp}`), void fV(XV);
+           if (PV.falloffType !== Zt.e.FALLOFF_GLTF && KV.d.Warn(`${VV}: Light falloff for ${PV.name} does not match the ${Pp} specification!`), !PV.position.mgV(0, 0, 0)) {
+             const VV = BV.l.hL[0].oB(PV.position);
+             pV && JP(VV), XV.translation = VV.lfV()
+           }
+           if ("point" !== IV) {
+             const VV = PV.direction.normalizeToRef(BV.l.hL[0]);
+             pV && JP(VV);
+             const tV = BV.f.FromUnitVectorsToRef(fp, VV, BV.l.Quaternion[0]);
+             BV.f.IsIdentity(tV) || (XV.rotation = tV.lfV())
+           }
+           const SV = {
+ ... (29 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1747-L1748` → after: `L10985-L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10985-L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L10985-L11018) · [Before (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1747-L1748)

```diff
-       static FromArray(FF, jF) {
-         return jF || (jF = 0), new lF(FF[jF], FF[jF + 1], FF[jF + 2], FF[jF + 3])
+     }
+     let Sp = !1;
+ 
+     function gp() {
+       Sp || (Sp = !0, ut.RegisterExtension(Pp, (VV => new Ip(VV))))
+     }
+     gp();
+     const jp = "KHR_interactivity";
+     class Zp {
+       constructor(VV) {
+         this._exporter = VV, this.name = jp, this.enabled = !!VV.options.khrInteractivity, this.required = VV.options.khrInteractivity?.required ?? !1
+       }
+       dispose() {
+         this._exporter = null
+       }
+       get wasUsed() {
+ ... (18 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1750-L1751` → after: `L11020-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11020-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11020-L11090) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1750-L1751)

```diff
-       static FromArrayToRef(FF, jF, pF) {
-         return pF._x = FF[jF], pF._y = FF[jF + 1], pF._z = FF[jF + 2], pF._w = FF[jF + 3], pF._isDirty = !0, pF
+     }
+     let cp = !1;
+ 
+     function bp() {
+       cp || (cp = !0, ut.RegisterExtension(jp, (VV => new Zp(VV)), 200))
+     }
+     bp();
+     const kp = "EXT_lights_area",
+       Lp = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         size: 1
+       },
+       Tp = {
+         aspect: 1
+ ... (55 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1753-L1754` → after: `L11092-L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11092-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11092-L11183) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1753-L1754)

```diff
-       static FromFloatsToRef(FF, jF, pF, HF, oF) {
-         return oF.FpF(FF, jF, pF, HF), oF
+     }
+     let ep = !1;
+ 
+     function sp() {
+       ep || (ep = !0, ut.RegisterExtension(kp, (VV => new np(VV))))
+     }
+     sp();
+     const Yp = "KHR_materials_anisotropy";
+     class Up {
+       constructor(VV) {
+         this.name = Yp, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = VV
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1756-L1758` → after: `L11185-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11185-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11185-L11200) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1756-L1758)

```diff
-       static FromEulerAngles(FF, jF, pF) {
-         const HF = new lF;
-         return lF.RotationYawPitchRollToRef(jF, FF, pF, HF), HF
+     }
+     let Cp = !1;
+ 
+     function lp() {
+       Cp || (Cp = !0, ut.RegisterExtension(Yp, (VV => new Up(VV))))
+     }
+     lp();
+     const Ep = "KHR_materials_clearcoat";
+ 
+     function Op(VV, XV) {
+       const PV = new WV.g(XV.name, XV.xJ());
+       return PV._texture = VV, PV.coordinatesIndex = XV.coordinatesIndex, XV instanceof WV.g && (PV.uOffset = XV.uOffset, PV.vOffset = XV.vOffset, PV.uScale = XV.uScale, PV.vScale = XV.vScale, PV.wAng = XV.wAng), PV.wrapU = XV.wrapU, PV.wrapV = XV.wrapV, PV
+     }
+     class Fp {
+       constructor(VV) {
+         this.name = Ep, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = VV
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1760-L1761` → after: `L11202-L11275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11202-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11202-L11275) · [Before (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1760-L1761)

```diff
-       static FromEulerAnglesToRef(FF, jF, pF, HF) {
-         return lF.RotationYawPitchRollToRef(jF, FF, pF, HF), HF
+       dispose() {
+         for (const VV of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[VV].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const VV of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[VV].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
+         const tV = [];
+         if (PV instanceof CX) {
+ ... (58 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1763-L1765` → after: `L11277-L11298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11277-L11298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11277-L11298) · [Before (L1763-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1763-L1765)

```diff
-       static FromEulerVector(FF) {
-         const jF = new lF;
-         return lF.RotationYawPitchRollToRef(FF._y, FF._x, FF._z, jF), jF
+     }
+     let Kp = !1;
+ 
+     function rp() {
+       Kp || (Kp = !0, ut.RegisterExtension(Ep, (VV => new Fp(VV))))
+     }
+     rp();
+     const Wp = "KHR_materials_coat";
+ 
+     function dp(VV) {
+       const XV = VV.coatRoughnessAnisotropyTexture,
+         PV = VV.geometryCoatTangentTexture;
+       return `${XV&&XV.getInternalTexture()?XV.getInternalTexture().uniqueId:"NoStrength"}_${PV&&PV.getInternalTexture()?PV.getInternalTexture().uniqueId:"NoTangent"}`
+     }
+ 
+     function ap(VV, XV) {
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1767-L1768` → after: `L11300-L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11300-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11300-L11430) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1767-L1768)

```diff
-       static FromEulerVectorToRef(FF, jF) {
-         return lF.RotationYawPitchRollToRef(FF._y, FF._x, FF._z, jF), jF
+       dispose() {
+         for (const VV of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[VV].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const VV of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[VV].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
+         const tV = [];
+         if (PV instanceof CX) {
+ ... (115 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1770-L1773` → after: `L11432-L12927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R11432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L11432-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L11432-L12927) · [Before (L1770-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1770-L1773)

```diff
-       static FromUnitVectorsToRef(FF, jF, pF) {
-         let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HF.b;
-         const vF = gF.Dot(FF, jF) + 1;
-         return vF < oF ? Math.abs(FF.x) > Math.abs(FF.z) ? pF.set(-FF.y, FF.x, 0, 0) : pF.set(0, -FF.z, FF.y, 0) : (gF.CrossToRef(FF, jF, yF.wl[0]), pF.set(yF.wl[0].x, yF.wl[0].y, yF.wl[0].z, vF)), pF.normalize()
+     }
+     let zp = !1;
+ 
+     function vp() {
+       zp || (zp = !0, ut.RegisterExtension(Wp, (VV => new ip(VV))))
+     }
+     vp();
+     let Dp = (() => {
+       var VV, XV, PV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, KV, rV, WV, dV, aV, iV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, RV, MV, AV, yV, xV, HV, mV, VX, XX, PX, tX, pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX;
+       let YX, UX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP, lP, EP, OP, FP, KP, rP, WP, dP, aP, iP, zP, uP, vP, DP, BP … [truncated]
+         oP = [],
+         hP = [],
+         qP = [],
+         GP = [],
+         JP = [],
+         NP = [],
+ ... (1480 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1775-L1777` → after: `L12929-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L12929-L12931) · [Before (L1775-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1775-L1777)

```diff
-       static RotationYawPitchRoll(FF, jF, pF) {
-         const HF = new lF;
-         return lF.RotationYawPitchRollToRef(FF, jF, pF, HF), HF
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1779-L1793` → after: `L12933-L12939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L12933-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L12933-L12939) · [Before (L1779-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1779-L1793)

```diff
-       static RotationYawPitchRollToRef(FF, jF, pF, HF) {
-         const oF = .5 * pF,
-           vF = .5 * jF,
-           WF = .5 * FF,
-           tF = Math.sin(oF),
-           KF = Math.cos(oF),
-           zF = Math.sin(vF),
-           CF = Math.cos(vF),
-           qF = Math.sin(WF),
-           gF = Math.cos(WF);
-         return HF._x = gF * zF * KF + qF * CF * tF, HF._y = qF * CF * KF - gF * zF * tF, HF._z = gF * CF * tF - qF * zF * KF, HF._w = gF * CF * KF + qF * zF * tF, HF._isDirty = !0, HF
-       }
-       static RotationAlphaBetaGamma(FF, jF, pF) {
-         const HF = new lF;
-         return lF.RotationAlphaBetaGammaToRef(FF, jF, pF, HF), HF
+       async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
+         const tV = [];
+         if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
+           const XV = Qp(VV, PV);
+           return XV && tV.push(XV), PV.subSurface.translucencyColorTexture && tV.push(PV.subSurface.translucencyColorTexture), tV
+         }
+         return tV
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1795-L1799` → after: `L12941-L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R12941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L12941-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L12941-L12965) · [Before (L1795-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1795-L1799)

```diff
-       static RotationAlphaBetaGammaToRef(FF, jF, pF, HF) {
-         const oF = .5 * (pF + FF),
-           vF = .5 * (pF - FF),
-           WF = .5 * jF;
-         return HF._x = Math.cos(vF) * Math.sin(WF), HF._y = Math.sin(vF) * Math.sin(WF), HF._z = Math.sin(oF) * Math.cos(WF), HF._w = Math.cos(oF) * Math.cos(WF), HF._isDirty = !0, HF
+       _isExtensionEnabled(VV) {
+         if (VV.unlit) return !1;
+         const XV = VV.subSurface;
+         return !!XV.isTranslucencyEnabled && (!VV.unlit && !XV.useAlbedoToTintTranslucency && XV.useGltfStyleTextures && 1 === XV.volumeIndexOfRefraction && 0 === XV.minimumThickness && 0 === XV.maximumThickness)
+       }
+       postExportMaterialAsync(VV, XV, PV) {
+         return new Promise((tV => {
+           if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
+             this._wasUsed = !0;
+             const tV = PV.subSurface,
+               pV = Qp(VV, PV),
+               fV = 0 == tV.translucencyIntensity ? void 0 : tV.translucencyIntensity,
+               IV = this._exporter._materialExporter.getTextureInfo(pV) ?? void 0,
+               SV = !tV.translucencyColor || tV.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : tV.translucencyColor.lfV(),
+               gV = this._exporter._materialExporter.getTextureInfo(tV.translucencyColorTexture) ?? void 0,
+               jV = {
+ ... (9 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1801-L1803` → after: `L12967-L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R12967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L12967-L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L12967-L12998) · [Before (L1801-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1801-L1803)

```diff
-       static RotationQuaternionFromAxis(FF, jF, pF) {
-         const HF = new lF(0, 0, 0, 0);
-         return lF.RotationQuaternionFromAxisToRef(FF, jF, pF, HF), HF
+     }
+     let hp = !1;
+ 
+     function qp() {
+       hp || (hp = !0, ut.RegisterExtension(Bp, (VV => new op(VV))))
+     }
+     qp();
+     const Gp = "KHR_materials_dispersion";
+     class Jp {
+       constructor() {
+         this.name = Gp, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1805-L1807` → after: `L13000-L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13000-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13000-L13029) · [Before (L1805-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1805-L1807)

```diff
-       static RotationQuaternionFromAxisToRef(FF, jF, pF, HF) {
-         const oF = ZF.Matrix[0];
-         return FF = FF.normalizeToRef(ZF.wl[0]), jF = jF.normalizeToRef(ZF.wl[1]), pF = pF.normalizeToRef(ZF.wl[2]), sF.FromXYZAxesToRef(FF, jF, pF, oF), lF.FromRotationMatrixToRef(oF, HF), HF
+     }
+     let Np = !1;
+ 
+     function Rp() {
+       Np || (Np = !0, ut.RegisterExtension(Gp, (() => new Jp)))
+     }
+     Rp();
+     const Mp = "KHR_materials_emissive_strength";
+     class Ap {
+       constructor() {
+         this.name = Mp, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1809-L1811` → after: `L13031-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13031-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13031-L13066) · [Before (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1809-L1811)

```diff
-       static FromLookDirectionLH(FF, jF) {
-         const pF = new lF;
-         return lF.FromLookDirectionLHToRef(FF, jF, pF), pF
+     }
+     let yp = !1;
+ 
+     function xp() {
+       yp || (yp = !0, ut.RegisterExtension(Mp, (() => new Ap)))
+     }
+     xp();
+     const Hp = "KHR_materials_ior";
+     class mp {
+       constructor() {
+         this.name = Hp, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1813-L1815` → after: `L13068-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13068-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13068-L13123) · [Before (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1813-L1815)

```diff
-       static FromLookDirectionLHToRef(FF, jF, pF) {
-         const HF = ZF.Matrix[0];
-         return sF.LookDirectionLHToRef(FF, jF, HF), lF.FromRotationMatrixToRef(HF, pF), pF
+     }
+     let Vf = !1;
+ 
+     function Xf() {
+       Vf || (Vf = !0, ut.RegisterExtension(Hp, (() => new mp)))
+     }
+     Xf();
+     const Pf = "KHR_materials_iridescence";
+     class tf {
+       constructor(VV) {
+         this.name = Pf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1817-L1819` → after: `L13125-L13156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13125-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13125-L13156) · [Before (L1817-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1817-L1819)

```diff
-       static FromLookDirectionRH(FF, jF) {
-         const pF = new lF;
-         return lF.FromLookDirectionRHToRef(FF, jF, pF), pF
+     }
+     let pf = !1;
+ 
+     function ff() {
+       pf || (pf = !0, ut.RegisterExtension(Pf, (VV => new tf(VV))))
+     }
+     ff();
+     const If = "KHR_materials_sheen";
+     class Sf {
+       constructor(VV) {
+         this.name = If, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1821-L1823` → after: `L13158-L13173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13158-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13158-L13173) · [Before (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1821-L1823)

```diff
-       static FromLookDirectionRHToRef(FF, jF, pF) {
-         const HF = ZF.Matrix[0];
-         return sF.LookDirectionRHToRef(FF, jF, HF), lF.FromRotationMatrixToRef(HF, pF)
+     }
+     let gf = !1;
+ 
+     function jf() {
+       gf || (gf = !0, ut.RegisterExtension(If, (VV => new Sf(VV))))
+     }
+     jf();
+     const Zf = "KHR_materials_fuzz";
+ 
+     function bf(VV, XV) {
+       const PV = new WV.g(XV.name, XV.xJ());
+       return PV._texture = VV, PV.coordinatesIndex = XV.coordinatesIndex, XV instanceof WV.g && (PV.uOffset = XV.uOffset, PV.vOffset = XV.vOffset, PV.uScale = XV.uScale, PV.vScale = XV.vScale, PV.wAng = XV.wAng), PV.wrapU = XV.wrapU, PV.wrapV = XV.wrapV, PV
+     }
+     class kf {
+       constructor(VV) {
+         this.name = Zf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = VV
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1825-L1827` → after: `L13175-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13175-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13175-L13231) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1825-L1827)

```diff
-       static Slerp(FF, jF, pF) {
-         const HF = lF.Identity();
-         return lF.SlerpToRef(FF, jF, pF, HF), HF
+       dispose() {
+         for (const VV of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[VV].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const VV of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[VV].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
+         if (PV instanceof HX) {
+           const VV = [];
+ ... (41 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1829-L1851` → after: `L13233-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13233-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13233-L13294) · [Before (L1829-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1829-L1851)

```diff
-       static SlerpToRef(FF, jF, pF, HF) {
-         let oF, vF, WF = FF._x * jF._x + FF._y * jF._y + FF._z * jF._z + FF._w * jF._w,
-           tF = !1;
-         if (WF < 0 && (tF = !0, WF = -WF), WF > .999999) vF = 1 - pF, oF = tF ? -pF : pF;
-         else {
-           const FF = Math.acos(WF),
-             jF = 1 / Math.sin(FF);
-           vF = Math.sin((1 - pF) * FF) * jF, oF = tF ? -Math.sin(pF * FF) * jF : Math.sin(pF * FF) * jF
-         }
-         return HF._x = vF * FF._x + oF * jF._x, HF._y = vF * FF._y + oF * jF._y, HF._z = vF * FF._z + oF * jF._z, HF._w = vF * FF._w + oF * jF._w, HF._isDirty = !0, HF
-       }
-       static Hermite(FF, jF, pF, HF, oF) {
-         const vF = oF * oF,
-           WF = oF * vF,
-           tF = 2 * WF - 3 * vF + 1,
-           KF = -2 * WF + 3 * vF,
- ... (7 more removed lines; see GitHub link above)
+     }
+     let Lf = !1;
+ 
+     function Tf() {
+       Lf || (Lf = !0, ut.RegisterExtension(Zf, (VV => new kf(VV))))
+     }
+     Tf();
+     const wf = "KHR_materials_specular";
+     class nf {
+       constructor(VV) {
+         this.name = wf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1853-L1855` → after: `L13296-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13296-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13296-L13306) · [Before (L1853-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1853-L1855)

```diff
-       static Hermite1stDerivative(FF, jF, pF, HF, oF) {
-         const vF = new lF;
-         return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
+     }
+     let ef = !1;
+ 
+     function sf() {
+       ef || (ef = !0, ut.RegisterExtension(wf, (VV => new nf(VV))))
+     }
+     sf();
+     const Yf = "KHR_materials_transmission";
+     class Uf {
+       constructor(VV) {
+         this.name = Yf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1857-L1859` → after: `L13308-L13310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13308-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13308-L13310) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1857-L1859)

```diff
-       static Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF) {
-         const WF = oF * oF;
-         return vF._x = 6 * (WF - oF) * FF._x + (3 * WF - 4 * oF + 1) * jF._x + 6 * (-WF + oF) * pF._x + (3 * WF - 2 * oF) * HF._x, vF._y = 6 * (WF - oF) * FF._y + (3 * WF - 4 * oF + 1) * jF._y + 6 * (-WF + oF) * pF._y + (3 * WF - 2 * oF) * HF._y, vF._z = 6 * (WF - oF) * FF._z + ( … [truncated]
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1861-L1863` → after: `L13312-L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13312-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13312-L13317) · [Before (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1861-L1863)

```diff
-       static Normalize(FF) {
-         const jF = lF.Zero();
-         return lF.NormalizeToRef(FF, jF), jF
+       async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
+         const tV = [];
+         if (PV instanceof Dp) {
+           if (this._isExtensionEnabled(PV)) return PV.subSurface.refractionIntensityTexture && PV.subSurface.useGltfStyleTextures && tV.push(PV.subSurface.refractionIntensityTexture), tV
+         } else PV instanceof HX && (PV.transmissionWeight > 0 && PV.transmissionWeightTexture && (tV.push(PV.transmissionWeightTexture), PV.transmissionColorTexture && tV.push(PV.transmissionColorTexture)), PV.subsurfaceWeight > 0 && PV.subsurfaceWeightTexture && tV.push(PV.subsu … [truncated]
+         return tV
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1865-L1866` → after: `L13319-L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13319-L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13319-L13325) · [Before (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1865-L1866)

```diff
-       static NormalizeToRef(FF, jF) {
-         return FF.normalizeToRef(jF), jF
+       _isExtensionEnabled(VV) {
+         if (VV instanceof HX && !VV.unlit) return VV.transmissionWeight > 0 || VV.subsurfaceWeight > 0;
+         if (VV instanceof Dp && !VV.unlit) {
+           const XV = VV.subSurface;
+           return XV.isRefractionEnabled && void 0 != XV.refractionIntensity && 0 != XV.refractionIntensity || null != XV.refractionIntensityTexture && XV.useGltfStyleTextures
+         }
+         return !1
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1868-L1870` → after: `L13327-L13362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13327-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13327-L13362) · [Before (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1868-L1870)

```diff
-       static Clamp(FF, jF, pF) {
-         const HF = new lF;
-         return lF.ClampToRef(FF, jF, pF, HF), HF
+       async postExportMaterialAsync(VV, XV, PV) {
+         if (!this._isExtensionEnabled(PV)) return XV;
+         if (PV instanceof Dp) {
+           this._wasUsed = !0;
+           const tV = PV.subSurface,
+             pV = {
+               transmissionFactor: 0 === tV.refractionIntensity ? void 0 : tV.refractionIntensity
+             };
+           if (tV.refractionIntensityTexture)
+             if (tV.useGltfStyleTextures) {
+               this._exporter._materialNeedsUVsSet.add(PV);
+               const VV = this._exporter._materialExporter.getTextureInfo(tV.refractionIntensityTexture);
+               VV && (pV.transmissionTexture = VV)
+             } else KV.d.Warn(`${VV}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
+           XV.extensions || (XV.extensions = {}), XV.extensions[Yf] = pV
+         } else if (PV instanceof HX) {
+ ... (20 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1872-L1873` → after: `L13364-L13375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13364-L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13364-L13375) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1872-L1873)

```diff
-       static ClampToRef(FF, jF, pF, HF) {
-         return HF.FpF((0, tF.Clamp)(FF.x, jF.x, pF.x), (0, tF.Clamp)(FF.y, jF.y, pF.y), (0, tF.Clamp)(FF.z, jF.z, pF.z), (0, tF.Clamp)(FF.w, jF.w, pF.w))
+     }
+     let Cf = !1;
+ 
+     function lf() {
+       Cf || (Cf = !0, ut.RegisterExtension(Yf, (VV => new Uf(VV))))
+     }
+     lf();
+     var Ef = PV(43594);
+     const Of = "KHR_materials_unlit";
+     class Ff {
+       constructor() {
+         this.name = Of, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1875-L1878` → after: `L13377-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13377-L13378) · [Before (L1875-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1875-L1878)

```diff
-       static Random() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new lF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
+       get wasUsed() {
+         return this._wasUsed
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1880-L1883` → after: `L13380-L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13380-L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13380-L13385) · [Before (L1880-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1880-L1883)

```diff
-       static RandomToRef() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return (arguments.length > 2 ? arguments[2] : void 0).FpF((0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF), (0, tF.RandomRange)(FF, jF))
+       dispose() {}
+       postExportMaterialAsync(VV, XV, PV) {
+         return new Promise((VV => {
+           let tV = !1;
+           PV instanceof Dp ? tV = PV.unlit : PV instanceof Ef.h && (tV = PV.disableLighting), tV && (this._wasUsed = !0, null == XV.extensions && (XV.extensions = {}), XV.extensions[Of] = {}), VV(XV)
+         }))
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1885-L1886` → after: `L13387-L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13387-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13387-L13397) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1885-L1886)

```diff
-       static Minimize() {
-         throw new ReferenceError("Quaternion.Minimize does not make sense")
+     }
+     let Kf = !1;
+ 
+     function rf() {
+       Kf || (Kf = !0, ut.RegisterExtension(Of, (() => new Ff)))
+     }
+     rf();
+     const Wf = "KHR_materials_volume";
+     class df {
+       constructor(VV) {
+         this.name = Wf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1888-L1889` → after: `L13399-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13399-L13401) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1888-L1889)

```diff
-       static Maximize() {
-         throw new ReferenceError("Quaternion.Maximize does not make sense")
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1891-L1892` → after: `L13403-L13408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13403-L13408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13403-L13408) · [Before (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1891-L1892)

```diff
-       static Distance(FF, jF) {
-         return Math.sqrt(lF.DistanceSquared(FF, jF))
+       async postExportMaterialAdditionalTexturesAsync(VV, XV, PV) {
+         const tV = [];
+         if (PV instanceof Dp) {
+           if (this._isExtensionEnabled(PV)) return PV.subSurface.thicknessTexture && tV.push(PV.subSurface.thicknessTexture), tV
+         } else PV instanceof HX && (PV.transmissionWeight > 0 || PV.subsurfaceWeight > 0) && PV.geometryThicknessTexture && tV.push(PV.geometryThicknessTexture);
+         return tV
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1894-L1899` → after: `L13410-L13474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13410-L13474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13410-L13474) · [Before (L1894-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1894-L1899)

```diff
-       static DistanceSquared(FF, jF) {
-         const pF = FF.x - jF.x,
-           HF = FF.y - jF.y,
-           oF = FF.z - jF.z,
-           vF = FF.w - jF.w;
-         return pF * pF + HF * HF + oF * oF + vF * vF
+       _isExtensionEnabled(VV) {
+         if (VV.unlit) return !1;
+         const XV = VV.subSurface;
+         return !(!XV.isRefractionEnabled && !XV.isTranslucencyEnabled) && (void 0 != XV.maximumThickness && 0 != XV.maximumThickness || void 0 != XV.tintColorAtDistance && XV.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != XV.tintColor && XV.tintColor != NV.d.White() … [truncated]
+       }
+       _hasTexturesExtension(VV) {
+         return null != VV.subSurface.thicknessTexture
+       }
+       postExportMaterialAsync(VV, XV, PV) {
+         return new Promise((VV => {
+           if (PV instanceof Dp && this._isExtensionEnabled(PV)) {
+             this._wasUsed = !0;
+             const VV = PV.subSurface,
+               tV = {
+                 thicknessFactor: 0 == VV.maximumThickness ? void 0 : VV.maximumThickness,
+                 thicknessTexture: this._exporter._materialExporter.getTextureInfo(VV.thicknessTexture) ?? void 0,
+ ... (49 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1901-L1902` → after: `L13476-L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13476-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13476-L13542) · [Before (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1901-L1902)

```diff
-       static Center(FF, jF) {
-         return lF.CenterToRef(FF, jF, lF.Zero())
+     }
+     let af = !1;
+ 
+     function zf() {
+       af || (af = !0, ut.RegisterExtension(Wf, (VV => new df(VV))))
+     }
+     zf();
+     const uf = "KHR_materials_volume_scatter";
+     class vf {
+       constructor(VV) {
+         this.name = uf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1904-L1905` → after: `L13544-L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13544-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13544-L13578) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1904-L1905)

```diff
-       static CenterToRef(FF, jF, pF) {
-         return pF.FpF((FF.x + jF.x) / 2, (FF.y + jF.y) / 2, (FF.z + jF.z) / 2, (FF.w + jF.w) / 2)
+     }
+     let Df = !1;
+ 
+     function Bf() {
+       Df || (Df = !0, ut.RegisterExtension(uf, (VV => new vf(VV)), 101))
+     }
+     Bf();
+     const Qf = "KHR_materials_diffuse_roughness";
+     class of {
+       constructor(VV) {
+         this.name = Qf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1908` → after: `L13581-L13587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13581-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13581-L13587) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1908)

```diff
-     lF._V8PerformanceHack = new lF(.5, .5, .5, .5);
+     let hf = !1;
+ 
+     function qf() {
+       hf || (hf = !0, ut.RegisterExtension(Qf, (VV => new of(VV))))
+     }
+     qf();
+     const Gf = "KHR_materials_openpbr";
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1910-L1914` → after: `L13589-L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13589-L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13589-L13590) · [Before (L1910-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1910-L1914)

```diff
-       static get Use64Bits() {
-         return vF.d.MatrixUse64Bits
-       }
-       get m() {
-         return this._m
+       constructor() {
+         this.name = Gf, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1916-L1917` → after: `L13592-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13592-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13592-L13594) · [Before (L1916-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1916-L1917)

```diff
-       markAsUpdated() {
-         this.updateFlag = KF.n._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1919-L1923` → after: `L13596-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13596-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13596-L13599) · [Before (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1919-L1923)

```diff
-       _updateIdentityStatus(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._isIdentity = FF, this._isIdentity3x2 = FF || pF, this._isIdentityDirty = !this._isIdentity && jF, this._isIdentity3x2Dirty = !this._isIdentity3x2 && HF
+       postExportMaterialAsync(VV, XV, PV) {
+         return new Promise((VV => {
+           PV instanceof HX && (this._wasUsed = !0, XV.extensions = XV.extensions || {}, XV.extensions[Gf] = {}), VV(XV)
+         }))
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1926-L1964` → after: `L13611-L13639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13611-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13611-L13639) · [Before (L1926-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1926-L1964)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, vF.d.MatrixTrackPrecisionChange && vF.d.MatrixTrackedMatrices.push(this), this._m = new vF.d.MatrixCurrentType(16), this.markAsUpdated()
-       }
-       isIdentity() {
-         if (this._isIdentityDirty) {
-           this._isIdentityDirty = !1;
-           const FF = this._m;
-           this._isIdentity = 1 === FF[0] && 0 === FF[1] && 0 === FF[2] && 0 === FF[3] && 0 === FF[4] && 1 === FF[5] && 0 === FF[6] && 0 === FF[7] && 0 === FF[8] && 0 === FF[9] && 1 === FF[10] && 0 === FF[11] && 0 === FF[12] && 0 === FF[13] && 0 === FF[14] && 1 === FF[15]
-         }
-         return this._isIdentity
-       }
-       isIdentityAs3x2() {
-         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
-       }
-       determinant() {
-         if (!0 === this._isIdentity) return 1;
-         const FF = this._m,
- ... (23 more removed lines; see GitHub link above)
+         this.name = Mf, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(VV, XV, PV) {
+         if (PV.xJ() || EX.i.Warn(`${VV}: "scene" is not defined for Babylon texture ${PV.name}!`), (0 !== PV.uAng || 0 !== PV.vAng) && (EX.i.Warn(`${VV}: Texture ${PV.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== PV.uRotationCenter || 0 !== PV.vRotatio … [truncated]
+         const tV = {};
+         let pV = !1;
+         if (0 === PV.uOffset && 0 === PV.vOffset || (tV.offset = [PV.uOffset, PV.vOffset], pV = !0), 1 === PV.uScale && 1 === PV.vScale || (tV.scale = [PV.uScale, PV.vScale], pV = !0), 0 !== PV.wAng) {
+           if (0 !== PV.uRotationCenter || 0 !== PV.vRotationCenter) {
+             if (PV.homogeneousRotationInUVTransform && PV.uScale !== PV.vScale) return void EX.i.Warn(`${VV}: Texture ${PV.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Mf}.`);
+             EX.i.Warn(`${VV}: Texture ${PV.name} with non-origin rotation center will be exported using an adjusted offset with ${Mf}.`), tV.offset = function(VV) {
+               const {
+                 uOffset: XV,
+ ... (13 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1966-L1975` → after: `L13641-L13652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13641-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13641-L13652) · [Before (L1966-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1966-L1975)

```diff
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!FF) return this._m;
-         const pF = this._m;
-         for (let HF = 0; HF < 16; HF++) FF[jF + HF] = pF[HF];
-         return this
+     }
+     let yf = !1;
+ 
+     function xf() {
+       yf || (yf = !0, ut.RegisterExtension(Mf, (() => new Af)))
+     }
+     xf();
+     var Hf = PV(43377);
+     const mf = "KHR_texture_basisu";
+     class VI {
+       get wasUsed() {
+         return this._wasUsed
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1977-L1978` → after: `L13654-L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13654-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13654-L13665) · [Before (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1977-L1978)

```diff
-       RvF() {
-         return this._m
+       constructor(VV) {
+         this.name = mf, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       postExportTexture(VV, XV) {
+         const PV = this._exporter._textures[XV.index],
+           tV = PV.source;
+         if (void 0 === tV) return;
+         const pV = this._exporter._images[tV];
+         "image/ktx2" === (pV.mimeType || (0, Hf.h)(pV.uri)) && (PV.source = void 0, PV.extensions || (PV.extensions = {}), PV.extensions[mf] = {
+           source: tV
+         }, this._wasUsed = !0)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1980-L1982` → after: `L13667-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13667-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13667-L13677) · [Before (L1980-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1980-L1982)

```diff
-       vq(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return sF.FromArrayToRef(FF, jF, this)
+     }
+     let XI = !1;
+ 
+     function PI() {
+       XI || (XI = !0, ut.RegisterExtension(mf, (VV => new VI(VV))))
+     }
+     PI();
+     const tI = "EXT_texture_webp";
+     class pI {
+       get wasUsed() {
+         return this._wasUsed
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1984-L1986` → after: `L13679-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13679-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13679-L13690) · [Before (L1984-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1984-L1986)

```diff
-       FpF() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         return sF.FromArrayToRef(jF, 0, this)
+       constructor(VV) {
+         this.name = tI, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       postExportTexture(VV, XV) {
+         const PV = this._exporter._textures[XV.index],
+           tV = PV.source;
+         if (void 0 === tV) return;
+         const pV = this._exporter._images[tV];
+         "image/webp" === (pV.mimeType || (0, Hf.h)(pV.uri)) && (PV.source = void 0, PV.extensions || (PV.extensions = {}), PV.extensions[tI] = {
+           source: tV
+         }, this._wasUsed = !0)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1988-L1991` → after: `L13692-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13692-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13692-L13702) · [Before (L1988-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1988-L1991)

```diff
-       set() {
-         const FF = this._m;
-         for (let jF = 0; jF < 16; jF++) FF[jF] = jF < 0 || arguments.length <= jF ? void 0 : arguments[jF];
-         return this.markAsUpdated(), this
+     }
+     let fI = !1;
+ 
+     function II() {
+       fI || (fI = !0, ut.RegisterExtension(tI, (VV => new pI(VV))))
+     }
+     II();
+     const SI = "EXT_texture_avif";
+     class gI {
+       get wasUsed() {
+         return this._wasUsed
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1993-L1996` → after: `L13704-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13704-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13704-L13715) · [Before (L1993-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1993-L1996)

```diff
-       OjF(FF) {
-         const jF = this._m;
-         for (let pF = 0; pF < 16; pF++) jF[pF] = FF;
-         return this.markAsUpdated(), this
+       constructor(VV) {
+         this.name = SI, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = VV
+       }
+       dispose() {}
+       postExportTexture(VV, XV) {
+         const PV = this._exporter._textures[XV.index],
+           tV = PV.source;
+         if (void 0 === tV) return;
+         const pV = this._exporter._images[tV];
+         "image/avif" === (pV.mimeType || (0, Hf.h)(pV.uri)) && (PV.source = void 0, PV.extensions || (PV.extensions = {}), PV.extensions[SI] = {
+           source: tV
+         }, this._wasUsed = !0)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1998-L1999` → after: `L13717-L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13717-L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13717-L13791) · [Before (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L1998-L1999)

```diff
-       invert() {
-         return this.invertToRef(this), this
+     }
+     let jI = !1;
+ 
+     function ZI() {
+       jI || (jI = !0, ut.RegisterExtension(SI, (VV => new gI(VV))))
+     }
+     ZI();
+     class cI {
+       static CreateSTL(VV) {
+         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           fV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           SV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+ ... (59 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2001-L2002` → after: `L13793-L13813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13793-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13793-L13813) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2001-L2002)

```diff
-       reset() {
-         return sF.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
+     }
+ 
+     function bI(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const pV = [];
+       for (let fV = 0; fV < VV.length / PV; fV++) {
+         const IV = VV[fV * PV] * (tV ? -1 : 1),
+           SV = VV[fV * PV + 1],
+           gV = VV[fV * PV + 2];
+         pV.push(`(${IV.toPrecision(XV.precision)}, ${SV.toPrecision(XV.precision)}, ${gV.toPrecision(XV.precision)})`)
+       }
+       return pV.join(", ")
+     }
+ 
+     function kI(VV, XV) {
+ ... (5 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2004-L2052` → after: `L13815-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13815-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13815-L13860) · [Before (L2004-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2004-L2052)

```diff
-       add(FF) {
-         const jF = new sF;
-         return this.addToRef(FF, jF), jF
-       }
-       addToRef(FF, jF) {
-         const pF = this._m,
-           HF = jF._m,
-           oF = FF.m;
-         for (let vF = 0; vF < 16; vF++) HF[vF] = pF[vF] + oF[vF];
-         return jF.markAsUpdated(), jF
-       }
-       addToSelf(FF) {
-         const jF = this._m,
-           pF = FF.m;
-         return jF[0] += pF[0], jF[1] += pF[1], jF[2] += pF[2], jF[3] += pF[3], jF[4] += pF[4], jF[5] += pF[5], jF[6] += pF[6], jF[7] += pF[7], jF[8] += pF[8], jF[9] += pF[9], jF[10] += pF[10], jF[11] += pF[11], jF[12] += pF[12], jF[13] += pF[13], jF[14] += pF[14], jF[15] += pF[15 … [truncated]
-       }
- ... (33 more removed lines; see GitHub link above)
+       return PV.join(", ")
+     }
+ 
+     function LI(VV, XV, PV, tV) {
+       const pV = VV.getVerticesData(ZV.e.PositionKind),
+         fV = VV.getVerticesData(ZV.e.NormalKind);
+       if (pV && fV) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${PV}"\n\t\tint[] faceVertexCounts = [${function(VV){const XV=VV.EfV()?.length?VV.getTotalIndices():VV.getTotalVertices();return Array(XV/3).fill(3).join(", ")}(VV)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         bI(tV, XV, tV.length / VV.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),PV}(VV,XV)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
+     }
+ 
+     function TI(VV, XV, PV, tV) {
+       return `\n        def "Geometry"\n        {\n        ${LI(VV,XV,PV,tV)}\n        }\n        `
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2054-L2061` → after: `L13862-L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13862-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13862-L13997) · [Before (L2054-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2054-L2061)

```diff
-       subtractFromFloatsToRef() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         const HF = jF.pop(),
-           oF = this._m,
-           vF = HF._m,
-           WF = jF;
-         for (let tF = 0; tF < 16; tF++) vF[tF] = oF[tF] - WF[tF];
-         return HF.markAsUpdated(), HF
+     }
+ 
+     function UI(VV) {
+       return `(${VV.x}, ${VV.y})`
+     }
+ 
+     function CI(VV) {
+       return `(${VV.r}, ${VV.g}, ${VV.b})`
+     }
+ 
+     function lI(VV) {
+       return "image/jpeg" === VV || "image/png" === VV
+     }
+ 
+     function EI(VV, XV, PV, pV, fV, IV) {
+       const SV = VV.getInternalTexture().uniqueId + "_" + VV.invertY,
+ ... (120 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2063-L2064` → after: `L13999-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13999-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/277.js#L13999-L14002) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/277.js#L2063-L2064)

```diff
-       invertToRef(FF) {
-         return !0 === this._isIdentity ? (sF.IdentityToRef(FF), FF) : ((0, KF.i)(this, FF.RvF()) ? FF.markAsUpdated() : FF.wT(this), FF)
+       return XV.determinant() < 0 && pV.Tools.Warn(`Mesh ${VV.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: XV,
+         windingOrder: tV === fV.e.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+         convertToRightHanded: IV
```
