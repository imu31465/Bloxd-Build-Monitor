# Changed — Bundle Modifications Report (Part 008 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `8 / 80` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L97-L100` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L995-L996) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L97-L100)

```diff
-     function sD(DD) {
-       let JD = 4294967295;
-       for (const FD of DD) JD = kD[255 & (JD ^ FD)] ^ JD >>> 8;
-       return (4294967295 ^ JD) >>> 0
+     function mI(II, JI) {
+       return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => JI(II))) : II : Array.from(II, (II => JI(II)))
```

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L104-L121` → after: `L1000-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1000-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L1000-L1003) · [Before (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L104-L121)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const FD = new TextEncoder,
-         kD = {
-           time: (UD = JD).getHours() << 11 | UD.getMinutes() << 5 | Math.floor(UD.getSeconds() / 2),
-           date: Math.max(1980, UD.getFullYear()) - 1980 << 9 | UD.getMonth() + 1 << 5 | UD.getDate()
-         };
-       var UD;
-       const xD = [],
-         dD = [];
-       let uD = 0;
-       for (const eD of DD) {
-         const DD = FD.encode(eD.name),
-           JD = FD.encode(eD.text),
-           UD = sD(JD),
-           pD = new DataView(new ArrayBuffer(30));
-         pD.setUint32(0, 67324752, !0), pD.setUint16(4, 20, !0), pD.setUint16(6, 2048, !0), pD.setUint16(8, 0, !0), pD.setUint16(10, kD.time, !0), pD.setUint16(12, kD.date, !0), pD.setUint32(14, UD, !0), pD.setUint32(18, JD.length, !0), pD.setUint32(22, JD.length, !0), pD.setUint1 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+       if ("string" !== typeof II) return II;
+       for (let JI = 0; JI < II.length; JI++) {
+         const iI = II.charCodeAt(JI);
+         if (iI >= 55296 && iI <= 57343) return wI.decode(gI.encode(II))
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L131-L181` → after: `L1007-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1007-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L1007-L1061) · [Before (L131-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L131-L181)

```diff
-   },
-   42799: (DD, JD, FD) => {
-     var kD = {
-       "./bloxd-api.wgsl": 7483,
-       "./clouds/clouds.wgsl": 42804,
-       "./clouds/pack.json": 42806,
-       "./clouds/pack.wgsl": 42808,
-       "./crack/pack.json": 42816,
-       "./crack/pack.wgsl": 42822,
-       "./default/pack.json": 42827,
-       "./default/pack.wgsl": 7493,
-       "./dissolve/pack.json": 42835,
-       "./dissolve/pack.wgsl": 42843,
-       "./invert/pack.json": 42852,
-       "./invert/pack.wgsl": 42854,
-       "./preset_high/clouds.wgsl": 42862,
- ... (35 more removed lines; see GitHub link above)
+     const gI = new TextEncoder,
+       wI = new TextDecoder;
+ 
+     function MI(II) {
+       return II
+     }
+     let uI;
+ 
+     function xI(II) {
+       return null === II || "object" !== typeof II ? II : [EI(II.policy), EI(II.SE)]
+     }
+ 
+     function kI(II) {
+       return null === II || "object" !== typeof II ? II : [mI(II.LI, MI), mI(II.mu, MI)]
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L189-L193` → after: `L1068-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1068-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L1068-L1129) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L189-L193)

```diff
-       if (!FD.o(kD, DD)) {
-         var JD = new Error("Cannot find module '" + DD + "'");
-         throw JD.code = "MODULE_NOT_FOUND", JD
-       }
-       return kD[DD]
+       return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.xu), EI(JI.ku), EI(JI.policy), EI(JI.SE), mI(JI.eu, (II => EI(II)))];
+       var JI
+     }
+ 
+     function yI(II) {
+       return xI(II)
+     }
+ 
+     function cI(II) {
+       return xI(II)
+     }
+ 
+     function nI(II) {
+       return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.Qg)];
+       var JI
+     }
+ ... (46 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L322-L323` → after: `L1132-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1132-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L1132-L1153) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L322-L323)

```diff
-   43039: DD => {
-     DD.exports = "// Higher colour saturation, cooler shadows and warmer highlights.\n\nconst CONTRAST = 0.4;                     // 0 = normal contrast. 1 = extreme.\nconst SATURATION = 1.3;                   // Colour saturation multiplier.\nconst SHADOW = vec3f(0.0, 0.03, 0.12 … [truncated]
+   42755: (II, JI, iI) => {
+     function pI(II) {
+       return II.includes("Leaf Bed")
+     }
+ 
+     function rI(II) {
+       return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
+     }
+ 
+     function mI(II) {
+       return II.includes(" Strongbed")
+     }
+ 
+     function EI(II) {
+       return pI(II) || rI(II) || mI(II)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L325-L326` → after: `L1155-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1155-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L1155-L1195) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L325-L326)

```diff
-   43044: DD => {
-     DD.exports = '{ "apiVersion": 5, "name": "Water", "author": "Bloxd" }\n'
+   42747: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => gI
+     });
+     var pI = iI(42755),
+       rI = iI(12989);
+     let mI = null;
+ 
+     function EI() {
+       if (null !== mI) return mI;
+       const II = [],
+         JI = [],
+         iI = [],
+         EI = [];
+       for (const mI of Object.keys(rI.i))(0, pI.g)(mI) ? II.push(mI) : (0, pI.k)(mI) && JI.push(mI), (0, pI.i)(mI) && iI.push(mI), (mI.includes(" Bed Head") || mI.includes(" Strongbed Head")) && EI.push(mI);
+       return mI = {
+ ... (25 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L328-L329` → after: `L1197-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L1197-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/168.js#L1197-L1228) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/168.js#L328-L329)

```diff
-   43053: DD => {
-     DD.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   9606: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       e: () => rI,
+       f: () => wI,
+       i: () => mI,
+       k: () => MI,
+       o: () => pI,
+       s: () => gI
+     });
+     let pI = function(II) {
+         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
+       }({}),
+       rI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
+       }({}),
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   41642: (DD, JD, FD) => {
+   10003: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L6)

```diff
-       e: () => SD
+       e: () => EI,
+       f: () => gI
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L24` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L9-L11) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L8-L24)

```diff
-     var kD = FD(1530),
-       sD = FD(1313),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(66),
-       uD = FD(1927),
-       pD = FD(4801),
-       zD = FD(1447),
-       jD = FD(3945),
-       tD = FD(1875),
-       eD = FD(4724),
-       yD = FD(4467),
-       hD = FD(4850),
-       rD = FD(1385),
-       GD = FD(1349);
-     const BD = 15e3,
- ... (1 more removed lines; see GitHub link above)
+     var pI = iI(114);
+     const rI = "AW-16469618203",
+       mI = !(0, pI.isMobileApp)();
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L26-L242` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L13-L14) · [Before (L26-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L26-L242)

```diff
-     function SD(DD) {
-       var JD;
-       let {
-         eventName: FD,
-         inPlace: UD = !1,
-         children: SD
-       } = DD;
-       const {
-         t: nD
-       } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
-         const {
-           userContext: FD,
-           isUserContextUpdating: kD
-         } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
-           requestKey: sD,
-           leaderboard: {
- ... (201 more removed lines; see GitHub link above)
+     function EI() {
+       mI && window.gtag("config", rI)
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L245-L290` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L17-L20) · [Before (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L245-L290)

```diff
-     function fD(DD) {
-       let {
-         event: JD,
-         progress: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, zD.I)(), sD = null !== FD && JD.prizeGoals.some(((DD, JD) => FD[JD] >= DD.target));
-       let UD = 1 === JD.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return sD && (UD = "gameEvents:prizeEarned"), (0, GD.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, GD.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: kD(UD)
-         }), (0, GD.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function gI() {
+       mI && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L293-L295` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L23-L27) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L293-L295)

```diff
-   41633: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => EJ
+   42223: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => mI,
+       i: () => EI,
+       m: () => gI
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L297-L324` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L29-L34) · [Before (L297-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L297-L324)

```diff
-     var kD = FD(1530),
-       sD = FD(414),
-       UD = FD(4987),
-       xD = FD(4928),
-       dD = FD(5e3),
-       uD = FD(6306),
-       pD = FD(1447),
-       zD = FD(27),
-       jD = FD(2481),
-       tD = FD(1761),
-       eD = FD(1862),
-       yD = FD(1319),
-       hD = FD.n(yD),
-       rD = FD(2204),
-       GD = FD(66),
-       BD = FD(84),
- ... (12 more removed lines; see GitHub link above)
+     let pI = !1;
+     const rI = [];
+ 
+     function mI() {
+       return pI
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L327-L338` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L37-L40) · [Before (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L327-L338)

```diff
-       var JD;
-       let {
-         leaderboard: FD,
-         children: kD
-       } = DD;
-       const sD = null === (JD = (0, bD.g)()) || void 0 === JD ? void 0 : JD.gameSide;
-       return void 0 === sD ? (0, TD.jsx)(TD.Fragment, {
-         children: kD
-       }) : (0, TD.jsx)(sD, {
-         leaderboard: FD,
-         children: kD
-       })
+       if (pI === II) return !1;
+       pI = II;
+       for (const JI of rI) JI();
+       return !0
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L347-L440` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L44) · [Before (L347-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L347-L440)

```diff
-       let {
-         gameNameWithVariation: JD
-       } = DD;
-       const FD = (0, mD.y)(JD),
-         [kD, sD] = (0, GD.useState)(null);
-       if ((0, GD.useEffect)((() => {
-           if (!FD) return;
-           let DD = !0;
-           return (0, KD.h)(FD).then((JD => {
-             DD && sD(JD)
-           })).catch((DD => {
-             console.error(`Failed to load the page copy for ${FD.name}`, DD)
-           })), () => {
-             DD = !1
-           }
-         }), [FD]), !FD || !kD || kD.name !== FD.name) return null;
- ... (78 more removed lines; see GitHub link above)
+       rI.push(II)
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L442-L470` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L46-L55) · [Before (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L442-L470)

```diff
-     var aD = FD(1875),
-       RD = FD(1788),
-       HD = FD(105),
-       oD = FD(1927),
-       gD = FD(1393),
-       vD = FD(38871),
-       PD = FD(2157),
-       lD = FD(1952),
-       OD = FD(1942),
-       QD = FD(2068),
-       XD = FD(1887),
-       wD = FD(1748),
-       WD = FD(3086),
-       AD = FD(4724),
-       DJ = FD(748),
-       JJ = FD(734),
- ... (13 more removed lines; see GitHub link above)
+   },
+   42205: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       f: () => EI,
+       h: () => wI
+     });
+     var pI = iI(42210);
+     let rI = 0;
+     const mI = new Set;
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L473-L494` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L58-L68) · [Before (L473-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L473-L494)

```diff
-       let {
-         preview: JD,
-         isBroken: FD
-       } = DD;
-       const kD = null === JD ? null : (0, xD.f)(JD, "small"),
-         sD = (0, UD.e)(null !== kD && void 0 !== kD ? kD : xD.p);
-       return null === JD ? (0, TD.jsx)("div", {
-         className: hD()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: FD
-         }),
-         children: (0, TD.jsx)(RD.e, {
-           name: FD ? "triangle-exclamation" : "star"
-         })
-       }) : (0, TD.jsx)("div", {
-         className: hD()("FeaturedGamesPopupSlotThumbnail", uD.i),
-         style: (0, uD.h)(sD),
- ... (6 more removed lines; see GitHub link above)
+       rI++;
+       const JI = (0, pI.f)(),
+         iI = () => {
+           if (JI(), rI--, 0 === rI)
+             for (const II of [...mI]) II()
+         };
+       return II.then(iI, iI), II
+     }
+ 
+     function gI() {
+       return rI > 0
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L498-L604` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L72-L79) · [Before (L498-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L498-L604)

```diff
-       let {
-         schematicId: JD,
-         gameName: FD
-       } = DD;
-       const {
-         userContext: kD
-       } = (0, nD.b)(), UD = (0, eJ.b)(), [xD, dD] = (0, GD.useState)(null), [uD, pD] = (0, GD.useState)(null), [zD, jD] = (0, GD.useState)(!1), tD = (0, GD.useCallback)((() => {
-         pD(null), oD.b.getFeaturedGames(kD).then((DD => {
-           UD.current && dD(DD.slots)
-         })).catch((DD => {
-           console.error("Failed to get featured games", DD), UD.current && pD("Failed to load featured games")
-         }))
-       }), [kD, UD]);
-       (0, GD.useEffect)((() => {
-         tD()
-       }), [tD]);
- ... (91 more removed lines; see GitHub link above)
+       return new Promise((JI => {
+         let iI = !1;
+         const pI = () => {
+             iI || (iI = !0, clearTimeout(EI), mI.delete(pI), setTimeout(JI, 0))
+           },
+           EI = setTimeout(pI, II);
+         0 !== rI ? mI.add(pI) : pI()
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L606-L611` → after: `L81-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L81-L87) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L606-L611)

```diff
-     var GJ = FD(7039),
-       BJ = FD(2224),
-       LJ = FD(6813),
-       SJ = FD(6184);
-     const fJ = 8,
-       nJ = 12;
+   },
+   42183: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI,
+       g: () => mI
+     });
+     const pI = 2;
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L614-L636` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L90-L91) · [Before (L614-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L614-L636)

```diff
-       let {
-         customLobbies: JD,
-         favouriteLobbies: FD,
-         toggleLikeLobby: kD,
-         showReport: sD
-       } = DD;
-       const [UD, xD] = (0, GD.useState)(fJ);
-       return (0, GD.useEffect)((() => {
-         if (UD >= JD.length) return;
-         let DD = !0;
-         return (0, SJ.g)().then((() => {
-           DD && xD(UD + nJ)
-         })), () => {
-           DD = !1
-         }
-       }), [UD, JD.length]), (0, TD.jsx)(TD.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       var JI;
+       return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (JI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== JI ? JI : "")
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L650-L657` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L95) · [Before (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L650-L657)

```diff
-       const {
-         gameNameWithVariation: DD
-       } = (0, lD.u)();
-       if ((0, GD.useEffect)(ZJ.l, []), DD && (0, DJ.v)(DD)) return (0, TD.jsx)(YJ, {
-         urlId: DD
-       }, DD);
-       const JD = DD && (0, JJ.n)(DD) ? DD : "firstParty";
-       return (0, TD.jsx)(NJ, {}, JD)
+       return rI(navigator.connection)
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L661-L697` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L99-L101) · [Before (L661-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L661-L697)

```diff
-       let {
-         urlId: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, pD.I)(), {
-         userContext: kD,
-         isUserContextUpdating: sD
-       } = (0, nD.b)(), UD = (0, GD.useMemo)((() => (0, PD.i)(JD)), [JD]);
-       (0, GD.useMemo)((() => {
-         if (null === UD) return;
-         const DD = gD.userContextManager.peekCurrentUserContext();
-         (null !== DD ? oD.b.getGame(DD, UD.schematicId) : gD.userContextManager.getCurrentUserContext().then((DD => oD.b.getGame(DD, UD.schematicId)))).catch((DD => {
-           null === (0, oD.h)(DD) && console.error(`Failed to get the custom game ${UD.schematicId}`, DD), (0, PD.f)(JD)
-         }))
-       }), [UD, JD]);
- ... (21 more removed lines; see GitHub link above)
+       return function(II, JI, iI) {
+         return void 0 !== II && rI(II) && "cellular" !== II.type && (iI || void 0 !== JI && JI > 0 && JI <= pI)
+       }(navigator.connection, navigator.hardwareConcurrency, II)
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L701-L709` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L182) · [Before (L701-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L701-L709)

```diff
-       (0, OD.navigateToHomePage)(), (0, iJ.e)(DD, JD)
-     }
- 
-     function NJ(DD) {
-       var JD, FD, xD, dD, zD, yD, LD, bD;
-       let {
-         gameNameWithVariation: KD,
-         knownCustomGame: ED = null
-       } = DD;
+       if (!II.isError() || JI.direct || JI.review) return null;
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L711-L743` → after: `L184-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L184-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L184-L207) · [Before (L711-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L711-L743)

```diff
-         t: YD
-       } = (0, pD.I)();
-       (0, uJ.k)();
-       const MD = (0, uJ.q)(),
-         {
-           userContext: aD,
-           isUserContextUpdating: gD
-         } = (0, nD.b)(),
-         vD = (0, CJ.g)(),
-         PD = (0, OD.useNavigatePreserveSearch)(),
-         XD = (0, lD.u)(),
-         DJ = (0, GD.useMemo)((() => KD ? {
-           gameNameWithVariation: KD
-         } : XD), [KD, XD]),
-         zJ = (0, UJ.o)(DJ),
-         eJ = (0, GD.useMemo)((() => {
- ... (17 more removed lines; see GitHub link above)
+         code: iI,
+         debugResult: pI
+       } = II.asError(), {
+         lJ: mI,
+         gameRefused: EI,
+         rematch: gI,
+         gameServerUnreachable: wI,
+         joinFailure: MI,
+         error: uI
+       } = pI;
+       return !0 === mI || !0 === EI || !0 === gI ? null : iI === rI.n.REQUEST_TO_MATCHMAKING ? (0, QI.f)(uI) && !JI.updateRejoin && !0 !== pI.serverWaitEnded ? "matchmake" : null : iI !== rI.n.CONNECT_TO_GAME_SERVER || void 0 === MI ? null : "refused" === MI.at ? MI.code === aI.e … [truncated]
+     }
+     const zI = {
+       readFlag: () => (0, RI.j)(OI.c, {
+         timeoutMs: 2e3,
+         maxAgeMs: 3e4
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L745-L887` → after: `L209-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L209-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L209-L225) · [Before (L745-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L745-L887)

```diff
-       hJ = zJ.gameNameWithVariation, (0, GD.useEffect)((() => (TJ.c.setViewingGame(hJ), () => {
-         TJ.c.setViewingGame(null)
-       })), [hJ]);
-       const [SJ, fJ] = (0, GD.useState)(""), nJ = GD.useRef(null), [ZJ, iJ] = (0, GD.useState)(), EJ = (0, JJ.n)(eJ.gameNameWithVariation), YJ = (0, GD.useMemo)((() => EJ ? null : (0, mJ.j)(eJ.gameNameWithVariation, MD, YD)), [EJ, eJ.gameNameWithVariation, MD, YD]), [NJ, RJ] = (0 … [truncated]
-         keepPrevious: !0,
-         decode: !0
-       }), {
-         recentlyPlayedPublicLobbies: QJ,
-         recentlyPlayedCustomLobbies: XJ
-       } = (0, GD.useMemo)((() => (0, mJ.o)(eJ.gameNameWithVariation, vD, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies)), [eJ.gameNameWithVariation, vD, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies]), [wJ, WJ] = (0, GD.useState)(!0), [AJ, DF] =  … [truncated]
-         (0, BD.unstable_batchedUpdates)((() => {
-           iJ(DD), vJ((JD => ({
-             ...(0, mJ.g)(DD, YD),
-             isFavourite: JD.isFavourite
-           })))
-         }))
- ... (127 more removed lines; see GitHub link above)
+       let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zI;
+       const mI = await II(!1),
+         EI = vI(mI, JI);
+       if (null === EI || !0 === (null === (pI = JI.matchmadeAgain) || void 0 === pI ? void 0 : pI.call(JI))) return mI;
+       rI.reportFailure(mI);
+       const gI = rI.now();
+       if (!await async function(II, JI, iI, pI) {
+           const {
+             route: rI
+           } = iI;
+           if (JI.aborted || iI.pageHidden() || rI.holdsAlias() || rI.aliasFailurePending() || !rI.hasAutoRetry()) return !1;
+           let mI = await iI.readFlag();
+           if (!1 === mI || JI.aborted) return !1;
+           if (!await rI.waitToRetry(JI) || iI.pageHidden()) return !1;
+           if (null === mI) {
+             if (mI = await iI.readFlag(), JI.aborted) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L889-L1308` → after: `L227-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L227-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L227-L236) · [Before (L889-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L889-L1308)

```diff
-         }), [aD, JF]),
-         SF = (null === ZJ || void 0 === ZJ ? void 0 : ZJ.schematicId) === (0, JJ.y)(zJ.gameNameWithVariation) ? ZJ : null,
-         fF = SF && (0, mD.B)(zJ.gameNameWithVariation, (DD => YD(DD)), SF);
-       (0, QD.h)(SF && (0, mD.t)(zJ.gameNameWithVariation, SF));
-       const nF = HD.featureFlags.canUseCustomLobbies && !0 === PJ.canCreateCustomLobbies;
-       (0, GD.useEffect)((() => {
-         nF && (0, WD.g)()
-       }), [nF]);
-       const qF = (0, TD.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, TD.jsx)(ND, {
-           gameNameWithVariation: eJ.gameNameWithVariation
-         })
-       });
-       return (0, TD.jsx)(TD.Fragment, {
-         children: (0, TD.jsxs)("article", {
- ... (404 more removed lines; see GitHub link above)
+           return !0 === mI && !iI.pageHidden() && rI.takeAutoRetry()
+         }(EI, iI, rI, gI)) return mI;
+       console.log(`Joining again after a ${EI} failure`);
+       const wI = await II(!0);
+       return iI.aborted ? wI.isError() ? mI : wI : wI.isError() && !(0, YI.b)(wI.asError().debugResult) ? wI : (rI.reportOutcome(wI.isError() ? UI[EI].failed : UI[EI].ok, rI.now() - gI), wI.isError() && function(II, JI) {
+         return null !== vI(II, {
+           ...JI,
+           updateRejoin: !1
+         }) || !0 === II.asError().debugResult.rematch
+       }(wI, JI) ? mI : wI)
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1312-L1345` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L240) · [Before (L1312-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1312-L1345)

```diff
-       let {
-         variation: JD,
-         isSelected: FD,
-         children: sD
-       } = DD;
-       const pD = pJ.b[JD],
-         jD = (0, xD.n)(JD, (0, xD.o)(pD)),
-         tD = (0, UD.e)(jD),
-         eD = (0, dD.c)([(0, xD.j)(JD, (0, xD.c)(pD))]);
-       return (0, TD.jsxs)(kD.e, {
-         as: OD.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, mD.t)(JD),
-         replace: !0,
-         className: hD()("GameInformationVariation", uD.i, {
- ... (18 more removed lines; see GitHub link above)
+       null !== II && oI.i.afterAliasJoinLeft(performance.now() - II)
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1365-L1406` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L243-L246) · [Before (L1365-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1365-L1406)

```diff
-     function hD(DD) {
-       let {
-         info: JD,
-         className: FD
-       } = DD;
-       const {
-         statusText: kD,
-         rowText: sD
-       } = (0, eD.g)();
-       return (0, yD.jsxs)("div", {
-         className: tD()("GameApprovalInfoDetails", FD),
-         children: [(0, yD.jsxs)("div", {
-           className: tD()("GameApprovalInfoSummary", JD.overallPassed ? "Passed" : "Failed"),
-           children: [(0, yD.jsx)(zD.e, {
-             name: JD.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, yD.jsx)("span", {
- ... (26 more removed lines; see GitHub link above)
+     function JJ() {
+       return pI.c.errorWithCode("Left the game while it loaded", rI.n.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         lJ: !0
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1409-L1411` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L249-L257) · [Before (L1409-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1409-L1411)

```diff
-     var rD = FD(1447),
-       GD = FD(1748),
-       BD = FD(1558);
+ 
+     function iJ(II, JI, iI, pI, rI) {
+       const mI = pJ(II);
+       !(0, qI.G)(mI) && (0, tI.h)() && WI.e.getLobbyKnownPlayers(iI, JI, mI).then((II => {
+         !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)(II.knownPlayers, rI)
+       })).catch((II => {
+         console.warn("Couldn't read the lobby's friends and network players", II), !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)([], rI)
+       }))
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1414-L1421` → after: `L260-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L260-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L260-L311) · [Before (L1414-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1414-L1421)

```diff
-       GD.NotificationProvider.showCustomPopup({
-         body: () => (0, yD.jsx)(SD, {
-           ...DD
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+       return II instanceof hI.d ? II.getLobbyName() : II
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+     const rJ = 1e4;
+ 
+     function mJ(II, JI, iI, mI) {
+       let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EI,
+         wI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, FI.l)();
+       const uI = performance.now();
+       return (0, TI.f)(async function(II, JI, iI, mI) {
+         let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1425-L1515` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L315-L318) · [Before (L1425-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1425-L1515)

```diff
-       let {
-         schematicId: JD,
-         canOverride: FD,
-         onApprovalChanged: jD
-       } = DD;
-       const {
-         t: tD
-       } = (0, rD.I)(), {
-         userContext: eD
-       } = (0, dD.b)(), GD = (0, xD.b)(), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(null), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useCallback)((() => {
-         nD(null), UD.b.getGameApprovalInfo(eD, JD).then((DD => {
-           GD.current && SD(DD)
-         })).catch((DD => {
-           console.error("Failed to get game approval info", DD), GD.current && nD(tD("studio:approvalLoadFailed"))
-         }))
-       }), [eD, JD, GD, tD]);
- ... (75 more removed lines; see GitHub link above)
+       const JI = GI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(II);
+       return JI.isError() ? pI.c.errorWithCode(JI.asError().message, rI.n.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : pI.c.value(JI.getValue())
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1517-L1531` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L320-L321) · [Before (L1517-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1517-L1531)

```diff
-   },
-   9325: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => dD,
-       g: () => xD
-     });
-     var kD = FD(424),
-       sD = FD(1447);
-     const UD = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
+     window.leaveGame = () => {
+       (0, bI.l)("/")
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1540-L1555` → after: `L345-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L345-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L345-L498) · [Before (L1540-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1540-L1555)

```diff
-         statusText: JD => DD(UD[JD]),
-         rowText: FD => {
-           const UD = (DD, FD) => (0, kD.hb)((0, sD.s)(JD.code, DD), 0, FD),
-             xD = (JD, FD) => null === FD ? JD : DD("studio:approvalWithMinDays", {
-               value: JD,
-               days: FD
-             });
-           switch (FD.kind) {
-             case "ownerAccountAge": {
-               const JD = FD.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: DD("studio:approvalAccountAgeLabel"),
-                 value: xD(DD(JD, {
-                   age: UD(JD, FD.accountAgeMs)
-                 }), FD.minAccountAgeDays)
-               }
+         joinStarted: EI.b,
+         language: XJ.i.get().getCurrentLanguageCode()
+       }
+     }
+ 
+     function cJ() {
+       return new Promise((II => {
+         (0, LJ.r)(II)
+       }))
+     }
+ 
+     function nJ() {
+       (0, EI.b)() || (0, ZJ.loadWasmPlayAhead)().catch((II => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", II)
+       }))
+     }
+ ... (138 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1557-L1587` → after: `L500-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L500-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L500-L542) · [Before (L1557-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1557-L1587)

```diff
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: DD("studio:approvalSinceUnbannedLabel"), value: xD(UD("studio:approvalSinceUnbannedLabel", FD.sinceMs), FD.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: JD
-               } = FD;
-               if (null === JD) return {
-                 label: DD("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const kD = JD.weightedReporters.toFixed(1),
-                 sD = JD.threshold.toFixed(1),
-                 xD = DD("studio:approvalReportHoldLabel", {
-                   hours: JD.windowHours
- ... (15 more removed lines; see GitHub link above)
+             const rI = await (0, dI.m)(JI, (II => LI(!1, !1, !0, II)), DI);
+             if (null === rI) return JJ();
+             rI !== JI && (pI = rI), null !== pI && (null === kI || void 0 === kI || kI.markAnswer("own", pI)), JI = rI;
+             const EI = JI.result;
+             if (PI = JI.at, wI.aborted || AI.f.matchmakingEnded(EI.isError() ? null : JI.at), EI.isError()) {
+               const II = EI.asError();
+               return console.log("Join room did not succeed, reason:", II.message), II.forward()
+             }
+             eI = EI.getValue(), oI.i.afterMatchmade(eI.endpoint)
+           } else {
+             AI.f.skipPlayWait(), iJ(iI, mI, gI, wI, (0, tI.e)());
+             const II = EJ(EI.replace("https://", "").replace("http://", ""));
+             if (II.isError()) return II.asError().forward();
+             eI = {
+               endpoint: II.getValue(),
+               gameNameWithVariation: mI,
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1594` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L635-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L635-L662) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1594)

```diff
-     }
+     }((async function(II, JI) {
+       let {
+         place: iI,
+         userContext: mI,
+         direct: EI,
+         matchedAt: gI,
+         rematch: wI
+       } = II;
+       const MI = EI ? 1 / 0 : gI;
+       let uI;
+       try {
+         uI = await (0, ZJ.loadWasmPlay)()
+       } catch (xI) {
+         return console.error("The wasm client did not load:", xI), (0, bI.s)({
+           websocketUrl: null
+         }), pI.c.errorWithCode(String(xI), rI.n.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1596-L1597` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L664-L665) · [Before (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1596-L1597)

```diff
-     function dD(DD) {
-       return null === DD.manualOverride && DD.rows.some((DD => "reportHold" === DD.kind && !DD.passed))
+     function SJ() {
+       return (0, ZJ.loadWasmPlay)().catch((() => {})), tJ(...arguments)
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1600` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L668) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1600)

```diff
-   38871: (DD, JD, FD) => {
+   9660: (II, JI, iI) => {
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1602` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L670-L671) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1602)

```diff
-       d: () => UD
+       e: () => uI,
+       i: () => eI
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1604-L1616` → after: `L673-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L673-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L673-L688) · [Before (L1604-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1604-L1616)

```diff
-     var kD = FD(66),
-       sD = FD(6184);
- 
-     function UD() {
-       const [DD, JD] = (0, kD.useState)(!1);
-       return (0, kD.useLayoutEffect)((() => {
-         let DD = !0;
-         return (0, sD.g)().then((() => {
-           DD && JD(!0)
-         })), () => {
-           DD = !1
-         }
-       }), []), DD
+     var pI = iI(9670),
+       rI = iI(32),
+       mI = iI(870),
+       EI = iI(1592),
+       gI = iI(2549),
+       wI = iI(9666),
+       MI = iI(2485);
+     const uI = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       xI = "gameServerRoute";
+     async function kI(II) {
+       if (!II.ok) {
+         const JI = await II.text().catch((() => ""));
+         return 403 === II.status && JI === pI.e ? "ipv6Refused" : "other"
+       }
+       const JI = await II.json().catch((() => null));
+       return "object" === typeof JI && null !== JI && Number.isFinite(JI.version) ? "ours" : "other"
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1619` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L858) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1619)

```diff
-   12649: (DD, JD, FD) => {
+   42197: (II, JI, iI) => {
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1622-L1626` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L862-L863) · [Before (L1622-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1622-L1626)

```diff
-       g: () => GD,
-       j: () => rD,
-       n: () => LD,
-       o: () => BD,
-       p: () => SD
+       e: () => eI,
+       g: () => xI
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1628-L1641` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L865-L868) · [Before (L1628-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1628-L1641)

```diff
-     var kD = FD(734),
-       sD = FD(409),
-       UD = FD(383),
-       xD = FD(12654),
-       dD = FD(424);
-     const uD = {
-       skyblock: [xD.c]
-     };
-     var pD = FD(723),
-       zD = FD(128),
-       jD = FD(4928),
-       tD = FD(27),
-       eD = FD(2481),
-       yD = FD(3109);
+     var pI = iI(468),
+       rI = iI(1167),
+       mI = iI(1265),
+       EI = iI(32);
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1643-L1680` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L870-L875) · [Before (L1643-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1643-L1680)

```diff
-       listedVariations: null,
-       backgroundImage: jD.p,
-       badges: [],
-       category: null,
-       title: null,
-       variationTitle: null,
-       description: null,
-       ownerSocialPreviewWithoutLocation: null,
-       ccu: null,
-       favourites: null,
-       isFavourite: null,
-       useRejoinLastLobbyButton: null,
-       showWorldsInsteadOfCustomLobbies: null,
-       canCreateCustomLobbies: null,
-       countdownInformation: null
-     };
- ... (22 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       wI = "playSessionGameNameWithVariation",
+       MI = "wasMatchmakePlayer";
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1682-L1700` → after: `L877-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L877-L879) · [Before (L1682-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1682-L1700)

```diff
-     function GD(DD, JD) {
-       const FD = zD.e[DD.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, jD.f)(DD, "large"),
-         badges: [],
-         category: DD.gameCategory,
-         title: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.title) ? JD(FD.title) : DD.name,
-         variationTitle: null,
-         description: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.description) ? JD(FD.description) : DD.description,
-         ownerSocialPreviewWithoutLocation: "owner" in DD ? DD.owner : null,
-         ccu: DD.ccu,
-         favourites: DD.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in DD ? DD.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
- ... (3 more removed lines; see GitHub link above)
+     function uI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
+       (0, mI.j)(II, gI)
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1703-L1727` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L882-L883) · [Before (L1703-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1703-L1727)

```diff
-     function BD(DD, JD, FD, UD) {
-       var xD;
-       const dD = DD => {
-           const FD = (0, kD.y)(DD),
-             sD = JD.find((JD => "custom" === JD.type ? JD.schematicId === FD : JD.gameNameWithVariation === DD));
-           return sD ? [...sD.recentLobbies] : []
-         },
-         uD = (0, eD.getRecentGameNameWithVariationLobbiesKey)(DD),
-         pD = null !== (xD = tD.h.getItem(uD)) && void 0 !== xD ? xD : [],
-         zD = [...dD(DD), ...pD],
-         jD = [];
-       for (const kD of zD)(0, sD.F)(kD) && !jD.includes(kD) && jD.push(kD);
-       let yD = zD;
-       if (FD) {
-         const DD = dD("classic_worlds"),
-           JD = zD.filter((JD => !DD.includes(JD)));
- ... (9 more removed lines; see GitHub link above)
+     function xI() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).setItem(MI, !0)
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1730-L1738` → after: `L886-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L886-L888) · [Before (L1730-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1730-L1738)

```diff
-     function LD(DD) {
-       var JD, FD, kD;
-       return null !== (JD = null !== (FD = (0, UD.i)() ? function(DD) {
-         for (const [JD, FD] of Object.entries(uD)) {
-           const kD = [JD, ...FD.map((DD => (0, dD.$b)(JD, DD)))];
-           if (kD.includes(DD)) return kD
-         }
-         return null
-       }(DD) : null) && void 0 !== FD ? FD : null === (kD = zD.b[DD]) || void 0 === kD ? void 0 : kD.listedVariations) && void 0 !== JD ? JD : null
+     function kI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
+       return (0, mI.d)(II, gI)
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1742-L1746` → after: `L892-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L892-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L892-L911) · [Before (L1742-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1742-L1746)

```diff
-       var JD, FD;
-       const kD = LD(DD);
-       if (!kD || 0 === kD.length || kD.includes(DD)) return DD;
-       const sD = tD.h.getItem((0, yD.n)(DD));
-       return sD && kD.includes(sD) ? sD : null !== (JD = null === (FD = zD.b[DD]) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : kD[0]
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI.k;
+       const iI = (0, mI.d)(JI, gI),
+         uI = function(II) {
+           const JI = II.getItem(wI);
+           return "string" !== typeof JI ? null : JI
+         }(JI),
+         xI = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).getItem(MI)
+         }(JI);
+       let kI;
+       return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
+           const rI = (0, pI.Xb)(II),
+             mI = (0, pI.Xb)(JI),
+             EI = (0, pI.Rb)(II),
+             gI = (0, pI.Rb)(JI);
+           return !(rI !== mI || !iI) || rI === mI && EI === gI
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1749` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L914) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1749)

```diff
-   12279: (DD, JD, FD) => {
+   42192: (II, JI, iI) => {
```

#### 43. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1751` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L916) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1751)

```diff
-       c: () => rD,
+       b: () => cI,
```

#### 44. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1754` → after: `L919-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L919-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L919-L929) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1754)

```diff
-     var kD = FD(708),
+     var pI = iI(792),
+       rI = iI(139),
+       mI = iI(1058),
+       EI = iI(789),
+       gI = iI(4012),
+       wI = iI(468),
+       MI = iI(800),
+       uI = iI(2513),
+       xI = iI(1702),
+       kI = iI(7051),
+       eI = iI(114),
```

#### 45. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1756-L1806` → after: `L931-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L931-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L931-L939) · [Before (L1756-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1756-L1806)

```diff
-       UD = FD(734),
-       xD = FD(1299),
-       dD = FD(409),
-       uD = FD(2711),
-       pD = FD(3109),
-       zD = FD(1927),
-       jD = FD(1748),
-       tD = FD(1393),
-       eD = FD(12274),
-       yD = FD(1942),
-       hD = FD(1968);
- 
-     function rD(DD, JD) {
-       const FD = !0 === JD.debugResult.gameRefused,
-         UD = FD || JD.code === kD.g.REQUEST_TO_MATCHMAKING ? (0, eD.p)(JD.message) : null;
-       if (null !== UD) return fD(DD, DD((0, eD.s)(UD)), DD(eD.r[UD])), !0;
- ... (35 more removed lines; see GitHub link above)
+       DI = iI(2421),
+       LI = iI(822),
+       XI = iI(42197),
+       HI = iI(32),
+       qI = iI(1259),
+       hI = iI(2247),
+       ZI = iI(1065),
+       KI = iI(41839),
+       yI = iI(1829);
```

#### 46. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1809-L1824` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L942-L943) · [Before (L1809-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1809-L1824)

```diff
-       return (0, UD.y)(uD.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function LD(DD, JD, FD, kD, sD) {
-       !0 === await jD.NotificationProvider.showPromptPopup({
-         icon: JD,
-         title: FD,
-         confirmText: kD,
-         cancelText: DD("general:cancel")
-       }).getResult() && (0, yD.navigatePreserveSearch)((0, hD.s)((0, xD.b)(sD), "manage"))
-     }
-     async function SD(DD) {
-       try {
-         return await zD.b.getGame(await tD.userContextManager.getCurrentUserContext(), DD, !0)
-       } catch (JD) {
-         return (0, zD.e)(JD) || console.error(`Failed to get game ${DD}`, JD), null
-       }
+       var II, JI;
+       return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (JI = navigator.language) && void 0 !== JI ? JI : "none"], "En-Gb"]
```

#### 47. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1827-L1834` → after: `L946-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L946-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L946-L998) · [Before (L1827-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1827-L1834)

```diff
-     function fD(DD, JD, FD) {
-       jD.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: JD,
-         subtitle: FD,
-         confirmText: DD("general:ok"),
-         cancelText: ""
-       })
+     function nI(II, JI, iI, nI, CI) {
+       const FI = (0, pI.k)(JI) ? (0, pI.y)(JI) : null,
+         NI = II.isLoggedIn() && void 0 !== (0, rI.b)(mI.o, PI.siteUsed) ? (0, ZI.g)() : null,
+         {
+           review: AI
+         } = (0, yI.c)(),
+         VI = {
+           cookies: (0, DI.getAllCookiesForGameNameWithVariation)(JI),
+           isMobile: (0, eI.isMobile)(),
+           isUsingCustomGameTexturePack: null !== FI && CI(FI),
+           generalCookies: {
+             joinDiscord: !!HI.g.getItem("DiscordPressed"),
+             newGo: kI.c,
+             ...(0, hI.i)(II.getMetricsCookies()),
+             trafficCode: nI,
+             compliance: eI.compliance
+ ... (37 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1837` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1001) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1837)

```diff
-   12274: (DD, JD, FD) => {
+   42225: (II, JI, iI) => {
```

#### 49. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1839-L1845` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1003) · [Before (L1839-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1839-L1845)

```diff
-       c: () => UD,
-       d: () => uD,
-       h: () => xD,
-       l: () => zD,
-       p: () => jD,
-       r: () => eD,
-       s: () => tD
+       b: () => rI
```

#### 50. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1847-L1848` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1005) · [Before (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1847-L1848)

```diff
-     var kD = FD(870),
-       sD = FD(6837);
+     var pI = iI(1696);
```

#### 51. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1851` → after: `L1008-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1008-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1008-L1020) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1851)

```diff
-       return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
+       const JI = Math.round(performance.now());
+       if ("finish" === II.step) {
+         const {
+           tookMs: iI,
+           ...rI
+         } = II;
+         (0, pI.logClientMeasurement)("wasm_load_ahead", {
+           ms: JI,
+           took: Math.round(iI)
+         }, rI)
+       } else(0, pI.logClientMeasurement)("wasm_load_ahead", {
+         ms: JI
+       }, II)
```

#### 52. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1855` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1034) · [Before (L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1855)

```diff
-       return "object" === typeof DD && null !== DD ? DD.code : void 0
+       return `${pI}${II}`
```

#### 53. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1860-L1865` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1038) · [Before (L1860-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1860-L1865)

```diff
-       return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
-     }
-     let pD = 0;
- 
-     function zD() {
-       return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return II.slice(pI.length)
```

#### 54. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1869-L1870` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1042) · [Before (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1869-L1870)

```diff
-       var JD;
-       return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
+       return II.startsWith(rI("game-server-"))
```

#### 55. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1874-L1880` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1046) · [Before (L1874-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1874-L1880)

```diff
-       return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const eD = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(II)
```

#### 56. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1883` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1050) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1883)

```diff
-   12654: (DD, JD, FD) => {
+   42217: (II, JI, iI) => {
```

#### 57. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1885-L1886` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1052) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1885-L1886)

```diff
-       c: () => sD,
-       g: () => kD
+       e: () => rI
```

#### 58. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1888-L1889` → after: `L1054-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/169.js#L1054-L1059) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/169.js#L1888-L1889)

```diff
-     const kD = "skyblockSkills",
-       sD = "skills_test_gym"
+     var pI = iI(134);
+ 
+     function rI(II) {
+       var JI, iI;
+       return null !== (JI = null === (iI = (0, pI.m)(II)) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : II
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/170.js#L4-L136) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   38193: (DD, JD, FD) => {
+   9666: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       f: () => rI,
+       g: () => mI
+     });
+     var pI = iI(1169);
+     class rI extends Error {
+       constructor(II) {
+         super("The game server didn't answer in time"), this.leg = II, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const mI = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+ ... (117 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L585-L668` → after: `L144-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L144-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/170.js#L144-L416) · [Before (L585-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/170.js#L585-L668)

```diff
-     let kD = null,
-       sD = null,
-       UD = null;
- 
-     function xD(DD) {
-       kD = DD
-     }
- 
-     function dD() {
-       return kD
-     }
- 
-     function uD(DD) {
-       sD = DD
-     }
- 
- ... (68 more removed lines; see GitHub link above)
+     var pI = iI(41565),
+       rI = iI(41842);
+     const mI = 64 * pI.d,
+       EI = 40 * pI.f,
+       gI = 36 * pI.f,
+       wI = 20 * pI.f,
+       MI = 2 * pI.f,
+       uI = 5 * pI.f,
+       xI = 3 * pI.f;
+ 
+     function kI(II) {
+       return "footprint" !== II && "gcPressure" !== II
+     }
+ 
+     function eI(II) {
+       return kI(II) ? "wasm memory was refused" : "gcPressure" === II ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+ ... (257 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L4-L7)

```diff
-   9375: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       e: () => uD
+   43146: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getShaderKitDownloads: () => uI
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L9-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L8-L9) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L9-L12)

```diff
-     var kD = FD(4801),
-       sD = FD(3940),
-       UD = FD(4975),
-       xD = FD(1349);
+     var pI = iI(9678);
+     const rI = "low high ultra".split(" ");
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L14-L24` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L11-L19) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L14-L24)

```diff
-     function dD(DD) {
-       let {
-         item: JD
-       } = DD;
-       if ("giftVoucher" === JD.kind) {
-         const DD = (0, kD.e)(JD.pack);
-         return null === DD ? null : (0, xD.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: DD,
-           alt: "",
-           draggable: !1
+     function mI(II, JI) {
+       var iI, pI;
+       const rI = null !== (iI = null === (pI = /^\/\/ ?(.*)$/m.exec(JI)) || void 0 === pI ? void 0 : pI[1]) && void 0 !== iI ? iI : "";
+       return {
+         name: II,
+         fileName: II,
+         detail: /^[^.]*\.?/.exec(rI)[0],
+         blob: () => new Blob([JI], {
+           type: "text/plain"
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L100-L185` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L25-L26) · [Before (L100-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L100-L185)

```diff
-       let {
-         item: JD,
-         close: FD
-       } = DD;
-       const {
-         t: sD
-       } = (0, uD.I)(), {
-         userContext: UD
-       } = (0, rD.b)(), {
-         friends: xD
-       } = (0, LD.j)(), dD = (0, kD.useMemo)((() => (0, LD.f)(xD).slice(0, 5)), [xD]), [jD, tD] = (0, kD.useState)(""), [yD, hD] = (0, kD.useState)(null), [GD, SD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = async DD => {
-         const kD = DD.trim();
-         if ("" === kD || null !== yD) return;
-         hD(kD), SD(null);
-         const xD = await (0, cD.f)(UD, JD.id, kD);
-         if (hD(null), "gifted" === xD) return pD.h.showMessage({
- ... (70 more removed lines; see GitHub link above)
+       const JI = rI.indexOf(II.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === JI ? rI.length : JI
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L197` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L29-L30) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L189-L197)

```diff
-     function bD(DD, JD, FD) {
-       if (null === DD.expiresAt) return JD("metaInventory:noExpiry");
-       if (DD.expiresAt <= FD) return JD("metaInventory:expired");
-       const kD = (0, VD.c)(Math.ceil((DD.expiresAt - FD) / 6e4));
-       return "blockPass" === DD.source ? JD("metaInventory:expiresWithSeason", {
-         time: kD
-       }) : JD("metaInventory:expiresIn", {
-         time: kD
-       })
+     function gI(II, JI) {
+       return II.name.localeCompare(JI.name)
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L203-L228` → after: `L34-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L34-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L34-L76) · [Before (L203-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L203-L228)

```diff
-       let {
-         item: JD,
-         busy: FD,
-         onAct: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, uD.I)(), UD = () => {
-         kD(JD)
-       };
-       switch (JD.kind) {
-         case "xpBoost":
-           return (0, CD.jsx)(eD.q, {
-             className: "MetaInventoryItemAction",
-             disabled: FD,
-             onClick: UD,
- ... (10 more removed lines; see GitHub link above)
+       const JI = new Map,
+         iI = [];
+       for (const [pI, EI] of II) {
+         var rI;
+         const II = pI.indexOf("/");
+         if (-1 === II) {
+           pI.endsWith(".wgsl") && iI.push(mI(pI, EI));
+           continue
+         }
+         const gI = pI.slice(0, II),
+           wI = null !== (rI = JI.get(gI)) && void 0 !== rI ? rI : new Map;
+         wI.set(pI.slice(II + 1), EI), JI.set(gI, wI)
+       }
+       const wI = [...JI].map((II => {
+           let [JI, iI] = II;
+           return function(II, JI) {
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L231-L334` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L79) · [Before (L231-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L231-L334)

```diff
-     const KD = new Set;
- 
-     function ED(DD) {
-       let {
-         stack: JD,
-         busy: FD,
-         newIds: sD,
-         onAct: UD
-       } = DD;
-       const {
-         t: xD
-       } = (0, uD.I)(), [dD, pD] = (0, kD.useState)(!1), [zD] = JD.items, jD = JD.items.some((DD => sD.has(DD.id))), {
-         title: tD,
-         detail: yD
-       } = (0, ID.e)(zD, xD), hD = () => {
-         pD((DD => !DD))
- ... (88 more removed lines; see GitHub link above)
+     const MI = iI(43153);
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L337-L483` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L82) · [Before (L337-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L337-L483)

```diff
-       const {
-         t: DD
-       } = (0, uD.I)(), JD = (0, tD.useNavigatePreserveSearch)(), FD = (0, sD.p)(), {
-         userContext: BD,
-         isUserContextUpdating: LD
-       } = (0, rD.b)(), fD = (0, cD.z)(BD), nD = (0, cD.p)(), [qD, ID] = (0, kD.useState)(!1);
-       (0, kD.useEffect)((() => {
-         xD.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), (0, TD.e)()
-       }), [FD.key]);
-       const VD = () => {
-         const DD = (0, tD.getPreviousLocation)();
-         null === DD || DD.startsWith("/play") ? JD((0, UD.k)({
-           name: BD.getPlayerName()
-         })) : JD(-1)
- ... (131 more removed lines; see GitHub link above)
+       return wI(new Map(MI.keys().filter((II => II.startsWith("./"))).sort().map((II => [II.slice(2), MI(II)]))))
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L486` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L85) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L486)

```diff
-   9381: (DD, JD, FD) => {
+   9678: (II, JI, iI) => {
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L488-L489` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L87) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L488-L489)

```diff
-       e: () => zD,
-       f: () => pD
+       d: () => mI
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L491-L496` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L89-L95) · [Before (L491-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L491-L496)

```diff
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(1324),
-       xD = FD(1334),
-       dD = FD(1748),
-       uD = FD(5141);
+     const pI = Array.from({
+       length: 256
+     }, ((II, JI) => {
+       let iI = JI;
+       for (let pI = 0; pI < 8; pI++) iI = 1 & iI ? 3988292384 ^ iI >>> 1 : iI >>> 1;
+       return iI >>> 0
+     }));
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L498-L512` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L97-L100) · [Before (L498-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L498-L512)

```diff
-     function pD() {
-       const DD = (0, UD.h)();
-       if (function() {
-           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
-           return (0, kD.useEffect)((() => {
-             const DD = () => {
-               JD(dD.NotificationProvider.hasPopup())
-             };
-             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
-           }), []), DD
-         }()) return "other";
-       if (0 === DD.length) return null;
-       if ((0, xD.n)(DD)) return "hub";
-       const JD = (0, xD.y)(DD);
-       return JD === sD.n.SETTINGS ? "settings" : JD === sD.n.SEASON_PASS && (0, uD.A)() ? "blockPass" : "other"
+     function rI(II) {
+       let JI = 4294967295;
+       for (const iI of II) JI = pI[255 & (JI ^ iI)] ^ JI >>> 8;
+       return (4294967295 ^ JI) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L515-L518` → after: `L103-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L103-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L103-L129) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L515-L518)

```diff
-     function zD() {
-       UD.d.close({
-         gameState: "landingPage"
-       })
+     function mI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const iI = new TextEncoder,
+         pI = {
+           time: (mI = JI).getHours() << 11 | mI.getMinutes() << 5 | Math.floor(mI.getSeconds() / 2),
+           date: Math.max(1980, mI.getFullYear()) - 1980 << 9 | mI.getMonth() + 1 << 5 | mI.getDate()
+         };
+       var mI;
+       const EI = [],
+         gI = [];
+       let wI = 0;
+       for (const eI of II) {
+         const II = iI.encode(eI.name),
+           JI = iI.encode(eI.text),
+           mI = rI(JI),
+           MI = new DataView(new ArrayBuffer(30));
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L521` → after: `L132-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L132-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L132-L182) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L521)

```diff
-   9387: (DD, JD, FD) => {
+   43153: (II, JI, iI) => {
+     var pI = {
+       "./bloxd-api.wgsl": 7802,
+       "./clouds/clouds.wgsl": 43156,
+       "./clouds/pack.json": 43164,
+       "./clouds/pack.wgsl": 43170,
+       "./crack/pack.json": 43179,
+       "./crack/pack.wgsl": 43181,
+       "./default/pack.json": 43189,
+       "./default/pack.wgsl": 7811,
+       "./dissolve/pack.json": 43194,
+       "./dissolve/pack.wgsl": 43200,
+       "./invert/pack.json": 43205,
+       "./invert/pack.wgsl": 43214,
+       "./preset_high/clouds.wgsl": 43221,
+       "./preset_high/common.wgsl": 43229,
+ ... (35 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L523-L530` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L184-L185) · [Before (L523-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L523-L530)

```diff
-       switch (DD.kind) {
-         case "giftVoucher":
-           return `voucher:${DD.pack}`;
-         case "xpBoost":
-           return `boost:${DD.multiplier}:${DD.minutes}`;
-         case "gameGold":
-           return `gold:${DD.currency}:${DD.amount}`
-       }
+       var JI = mI(II);
+       return iI(JI)
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L534-L538` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L189-L191) · [Before (L534-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L534-L538)

```diff
-       const JD = new Map;
-       for (const sD of DD) {
-         var FD;
-         const DD = kD(sD);
-         JD.set(DD, [...null !== (FD = JD.get(DD)) && void 0 !== FD ? FD : [], sD])
+       if (!iI.o(pI, II)) {
+         var JI = new Error("Cannot find module '" + II + "'");
+         throw JI.code = "MODULE_NOT_FOUND", JI
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L540-L549` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L193) · [Before (L540-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L540-L549)

```diff
-       return [...JD.entries()].map((DD => {
-         let [JD, FD] = DD;
-         return {
-           key: JD,
-           items: [...FD].sort(((DD, JD) => {
-             var FD, kD;
-             return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
-           }))
-         }
-       }))
+       return pI[II]
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L551-L553` → after: `L195-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L195-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L195-L326) · [Before (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L551-L553)

```diff
-     FD.d(JD, {
-       c: () => sD
-     })
+     rI.keys = function() {
+       return Object.keys(pI)
+     }, rI.resolve = mI, II.exports = rI, rI.id = 43153
+   },
+   43156: II => {
+     II.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
+   },
+   43164: II => {
+     II.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
+   },
+   43170: II => {
+     II.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43179: II => {
+     II.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+ ... (116 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L555-L557` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/171.js#L328-L329) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/171.js#L555-L557)

```diff
-   9366: () => {},
-   9368: DD => {
-     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   43396: II => {
+     II.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L98` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L4-L98)

```diff
-   9375: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       e: () => uD
-     });
-     var kD = FD(4801),
-       sD = FD(3940),
-       UD = FD(4975),
-       xD = FD(1349);
- 
-     function dD(DD) {
-       let {
-         item: JD
-       } = DD;
-       if ("giftVoucher" === JD.kind) {
-         const DD = (0, kD.e)(JD.pack);
- ... (79 more removed lines; see GitHub link above)
+   42045: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L107-L116` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L8-L24) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L107-L116)

```diff
-     var kD = FD(66),
-       sD = FD(1517),
-       UD = FD(1447),
-       xD = FD(105),
-       dD = FD(38343),
-       uD = FD(1385),
-       pD = FD(1862),
-       zD = FD(2204),
-       jD = FD(1788),
-       tD = FD(1349);
+     var pI = iI(1639),
+       rI = iI(1422),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(66),
+       wI = iI(2066),
+       MI = iI(5093),
+       uI = iI(1566),
+       xI = iI(4122),
+       kI = iI(2021),
+       eI = iI(5030),
+       PI = iI(4742),
+       DI = iI(5158),
+       LI = iI(1481),
+       XI = iI(1453);
+     const HI = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L121-L123` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L29-L31) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L121-L123)

```diff
-         onRenamed: FD,
-         passEscape: eD = !1,
-         autoFocus: yD = !1
+         eventName: iI,
+         inPlace: mI = !1,
+         children: hI
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L127-L169` → after: `L35-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L35-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L35-L59) · [Before (L127-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L127-L169)

```diff
-       } = (0, UD.I)(), {
-         userContext: rD
-       } = (0, uD.b)(), [GD, BD] = (0, kD.useState)(null !== (JD = rD.getPlayerName()) && void 0 !== JD ? JD : ""), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(!1), qD = (0, kD.useRef)(null), ID = (0, kD.useRef)(FD);
-       ID.current = FD;
-       const cD = (0, kD.useRef)(!0);
- 
-       function CD(DD) {
-         DD !== GD && ((0, sD.t)(DD) ? (DD = (0, sD.w)(DD), SD(hD("homePage:nameCharacters"))) : SD(null), qD.current && (qD.current.value = DD), BD(DD))
-       }
-       return (0, kD.useEffect)((() => (cD.current = !0, () => {
-         cD.current = !1
-       })), []), (0, kD.useEffect)((() => {
-         var DD;
-         BD(null !== (DD = rD.getPlayerName()) && void 0 !== DD ? DD : "")
-       }), [rD]), (0, kD.useEffect)((() => {
-         var DD;
- ... (27 more removed lines; see GitHub link above)
+       } = (0, uI.D)(), yI = rI.f[iI], [cI, nI] = (0, gI.useState)((() => Date.now() >= yI.endsAt.getTime())), [CI, FI] = (0, gI.useState)("overall"), NI = function(II, JI) {
+         const {
+           userContext: iI,
+           isUserContextUpdating: pI
+         } = (0, LI.b)(), rI = `${II}:${JI}`, [mI, EI] = (0, gI.useState)({
+           requestKey: rI,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, gI.useEffect)((() => {
+           if (pI) return;
+           let mI, gI = !1;
+           const MI = async () => {
+             if ("visible" === document.visibilityState) try {
+               const pI = await wI.e.getGameEventLeaderboard(iI, {
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L171-L173` → after: `L61-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L61-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L61-L168) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L171-L173)

```diff
-             }), !xD.featureFlags.canChangeName && (0, tD.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, sD.d)(GD, !xD.featureFlags.canSeeRealPlayerNames)
+             } catch {
+               gI || EI((II => II.requestKey === rI && "loaded" === II.leaderboard.status ? II : {
+                 requestKey: rI,
+                 leaderboard: {
+                   status: "unavailable"
+                 }
+               }))
+             }
+             gI || (mI = setTimeout(MI, HI))
+           };
+           return MI(), () => {
+             gI = !0, clearTimeout(mI)
+           }
+         }), [II, JI, rI, iI, pI]), mI.requestKey === rI ? mI.leaderboard : {
+           status: "loading"
+         }
+ ... (92 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L175-L194` → after: `L170-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L170-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L170-L241) · [Before (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L175-L194)

```diff
-           }), (0, tD.jsx)(pD.h, {
-             className: "ChooseNameButton",
-             disabled: fD || GD === rD.getPlayerName(),
-             onClick: () => {
-               GD.length < sD.p ? SD(hD("homePage:changeNameMinLengthError", {
-                 length: sD.p
-               })) : GD.length > sD.l ? SD(hD("homePage:changeNameMaxLengthError", {
-                 length: sD.l
-               })) : (nD(!0), SD(null), (0, dD.h)(rD, GD).then((DD => {
-                 var JD;
-                 "changed" === DD.outcome && (null === (JD = ID.current) || void 0 === JD || JD.call(ID, DD.name));
-                 cD.current && (nD(!1), "taken" === DD.outcome ? SD(hD("homePage:nameTaken")) : "refused" === DD.outcome ? SD(DD.message) : "failed" === DD.outcome && SD(hD((0, dD.f)(DD.failure))))
-               })))
-             },
-             children: hD("general:choose")
-           })]
- ... (4 more removed lines; see GitHub link above)
+           }), (0, XI.jsxs)("div", {
+             className: "GameEventPanelLeaderboard",
+             children: [(0, XI.jsxs)("div", {
+               className: "GameEventPanelLeaderboardHeader",
+               children: [(0, XI.jsx)("h3", {
+                 className: "GameEventPanelLeaderboardTitle",
+                 children: KI(yI.leaderboard.titleKey)
+               }), (0, XI.jsx)(DI.c, {
+                 ariaLabel: KI("gameEvents:leaderboardScope"),
+                 options: rI.e.map((II => ({
+                   value: II,
+                   label: KI(`gameEvents:${II}Scope`)
+                 }))),
+                 value: CI,
+                 onChange: FI
+               })]
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L217` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L247-L248) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L217)

```diff
-         className: JD
+         event: JI,
+         progress: iI
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L236` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L252-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L252-L290) · [Before (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L221-L236)

```diff
-       } = (0, kD.I)(), {
-         userContext: sD
-       } = (0, xD.b)();
-       return zD(sD) ? (0, pD.jsxs)(dD.S, {
-         onClick: () => {
-           (0, UD.h)(sD.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: sD.type
-         },
-         className: JD,
-         children: [(0, pD.jsx)(uD.e, {
-           name: "right-from-bracket"
-         }), FD("auth:signOut")]
-       }) : null
+       } = (0, uI.D)(), rI = null !== iI && JI.prizeGoals.some(((II, JI) => iI[JI] >= II.target));
+       let mI = 1 === JI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return rI && (mI = "gameEvents:prizeEarned"), (0, XI.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, XI.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: pI(mI)
+         }), (0, XI.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JI.prizeGoals.map(((II, JI) => {
+             const rI = null === iI ? null : Math.min(iI[JI], II.target);
+             return (0, XI.jsxs)(gI.Fragment, {
+               children: [JI > 0 && (0, XI.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: pI("gameEvents:goalsOr")
+               }), (0, XI.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L239` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L293) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L239)

```diff
-   41702: (DD, JD, FD) => {
+   42041: (II, JI, iI) => {
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L243-L271` → after: `L297-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L297-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L297-L308) · [Before (L243-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L243-L271)

```diff
-     var kD = FD(66),
-       sD = FD(1952),
-       UD = FD(748),
-       xD = FD(424),
-       dD = FD(2071),
-       uD = FD(1517),
-       pD = FD(1972),
-       zD = FD(1927),
-       jD = FD(5329);
-     const tD = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var eD = FD(1377),
-       yD = FD(2068),
-       hD = FD(1385),
- ... (13 more removed lines; see GitHub link above)
+     var pI = iI(1639),
+       rI = iI(453),
+       mI = iI(5288),
+       EI = iI(5222),
+       gI = iI(5307),
+       wI = iI(6590),
+       MI = iI(1566),
+       uI = iI(32),
+       xI = iI(2421),
+       kI = iI(1868),
+       eI = iI(2008),
+       PI = iI(1427),
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L273-L328` → after: `L310-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L310-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L310-L324) · [Before (L273-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L273-L328)

```diff
-       TD = FD(1788),
-       iD = FD(1862),
-       mD = FD(1349);
- 
-     function KD(DD) {
-       let {
-         status: JD,
-         shownName: FD,
-         onRetry: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, GD.I)();
-       return (0, mD.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, mD.jsx)(TD.e, {
- ... (40 more removed lines; see GitHub link above)
+       LI = iI(2346),
+       XI = iI(66),
+       HI = iI(88),
+       qI = iI(3153),
+       hI = iI(128),
+       ZI = iI(2207),
+       KI = iI(1481),
+       yI = iI(6449),
+       cI = iI(7113),
+       nI = iI(4742),
+       CI = iI(2640),
+       FI = iI(6569),
+       NI = iI(42045),
+       AI = iI(4646),
+       VI = iI(1453);
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L333` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L329-L330) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L333)

```diff
-         profile: FD
+         leaderboard: iI,
+         children: pI
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L335-L375` → after: `L332-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L332-L337) · [Before (L335-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L335-L375)

```diff
-       const {
-         t: kD,
-         selectedLanguage: sD
-       } = (0, GD.I)();
-       let UD = kD("homePage:profileUnknown");
-       if (FD.lastOnline) {
-         const DD = (0, GD.s)(sD.code, "homePage:profileTimeAgo");
-         UD = kD("homePage:profileTimeAgo", {
-           time: (0, xD.hb)(DD, FD.lastOnline, Date.now())
-         })
-       }
-       let dD = kD("homePage:profileUnknown");
-       FD.accountCreatedAt && (dD = new Date(FD.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
- ... (25 more removed lines; see GitHub link above)
+       const rI = null === (JI = (0, AI.r)()) || void 0 === JI ? void 0 : JI.gameSide;
+       return void 0 === rI ? (0, VI.jsx)(VI.Fragment, {
+         children: pI
+       }) : (0, VI.jsx)(rI, {
+         leaderboard: iI,
+         children: pI
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L340-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L340-L344) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L378)

```diff
-     var aD = FD(6275);
+     var WI = iI(2114),
+       GI = iI(2176),
+       jI = iI(1408),
+       oI = iI(1278),
+       fI = iI(6557);
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L382` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L348) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L382)

```diff
-         releasedGames: JD
+         gameNameWithVariation: JI
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L384-L494` → after: `L350-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L350-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L350-L360) · [Before (L384-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L384-L494)

```diff
-       const {
-         t: FD
-       } = (0, GD.I)();
-       return (0, mD.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, mD.jsx)("div", {
-           className: "PlayerProfileGamesTitle SmallTextBold",
-           children: FD("homePage:profileReleasedGames")
-         }), 0 === JD.length && (0, mD.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: FD("homePage:profileNoReleasedGames")
-         }), JD.length > 0 && (0, mD.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: JD.map((DD => (0, mD.jsx)(aD.h, {
-             source: {
-               type: "preview",
- ... (95 more removed lines; see GitHub link above)
+       const iI = (0, WI.x)(JI),
+         [pI, rI] = (0, XI.useState)(null);
+       if ((0, XI.useEffect)((() => {
+           if (!iI) return;
+           let II = !0;
+           return (0, GI.k)(iI).then((JI => {
+             II && rI(JI)
+           })).catch((II => {
+             console.error(`Failed to load the page copy for ${iI.name}`, II)
+           })), () => {
+             II = !1
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L496-L566` → after: `L362-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L362-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L362-L391) · [Before (L496-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L496-L566)

```diff
-         }), [HD, ND, rD]);
-         const WD = (0, kD.useCallback)(((DD, JD) => {
-             cD(null === DD ? null : {
-               refusal: DD,
-               day: JD
-             })
-           }), []),
-           [AD, DJ] = (0, kD.useState)(null),
-           JJ = null === ID || null === MD || ID.day !== MD && "dayChanged" !== ID.refusal || "inGame" === ID.refusal && null === HD ? null : ID.refusal,
-           FJ = (0, oD.w)(ZD),
-           {
-             weeks: kJ,
-             daysPlayed: sJ,
-             streak: UJ
-           } = (0, kD.useMemo)((() => {
-             const {
- ... (55 more removed lines; see GitHub link above)
+         }), [iI]), !iI || !pI || pI.name !== iI.name) return null;
+       const mI = (0, GI.g)(pI),
+         EI = new Set((0, jI.d)((0, oI.l)()).map((II => (0, WI.r)(II)))),
+         gI = pI.similarGames.filter((II => EI.has((0, WI.r)(II))));
+       return (0, VI.jsx)("div", {
+         className: "GamePageContent",
+         children: (0, VI.jsxs)("div", {
+           className: "GamePageContentColumns",
+           children: [(0, VI.jsxs)("section", {
+             className: "GamePageContentSection",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.whatIs
+             }), pI.whatIs.map((II => (0, VI.jsx)("p", {
+               children: II
+             }, II)))]
+           }), (0, VI.jsxs)("section", {
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L568-L598` → after: `L393-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L393-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L393-L416) · [Before (L568-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L568-L598)

```diff
-           }), !uD && (0, mD.jsxs)(mD.Fragment, {
-             children: [(0, mD.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, mD.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === sJ ? BD("homePage:profileDaysPlayedCountOne") : BD("homePage:profileDaysPlayedCount", {
-                   count: sJ.toLocaleString(LD.code)
-                 })
-               }), UJ > 0 && (0, mD.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: BD("homePage:profileDaysPlayedStreak", {
-                   count: UJ.toLocaleString(LD.code)
-                 })
-               }), (null !== iD || null !== KD) && (0, mD.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== MD && null !== iD && (0, mD.jsx)(lD.e, {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, VI.jsxs)("aside", {
+             className: "GamePageContentSection",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.tips
+             }), (0, VI.jsx)("ul", {
+               children: pI.tips.map((II => (0, VI.jsx)("li", {
+                 children: II
+               }, II)))
+             })]
+           }), (0, VI.jsxs)("section", {
+             className: "GamePageContentSection GamePageContentFaq",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.faq
+             }), pI.faq.map((II => {
+               let {
+                 question: JI,
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L600-L606` → after: `L418-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L418-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L418-L430) · [Before (L600-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L600-L606)

```diff
-               }), (0, mD.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphControls",
-                 children: [(0, mD.jsx)(gD.e, {
-                   options: xJ,
-                   value: null !== (UD = xJ.find((DD => DD.value === String(SD)))) && void 0 !== UD ? UD : xJ[0],
-                   onChange: DD => {
-                     qD(null), fD("last12Months" === DD.value ? "last12Months" : Number(DD.value))
+               }, JI)
+             }))]
+           }), gI.length > 0 && (0, VI.jsxs)("nav", {
+             className: "GamePageContentSection GamePageContentSimilarGamesSection",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.similarGames
+             }), (0, VI.jsx)("ul", {
+               className: "GamePageContentSimilarGames",
+               children: gI.map((II => (0, VI.jsx)("li", {
+                 children: (0, VI.jsx)(fI.f, {
+                   source: {
+                     type: "game",
+                     gameNameWithVariation: II
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L608-L667` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L432-L437) · [Before (L608-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L608-L667)

```diff
-                   compact: !0,
-                   keyboard: !0
-                 }), null !== zD && (0, mD.jsx)(gD.e, {
-                   options: uJ,
-                   value: zD,
-                   label: BD("homePage:profileVisibility"),
-                   onChange: DD => {
-                     DD.value !== zD && jD(DD.value)
-                   },
-                   compact: !0,
-                   keyboard: !0
-                 })]
-               })]
-             }), (0, mD.jsx)("div", {
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: pJ,
- ... (44 more removed lines; see GitHub link above)
+                   entrySource: "other",
+                   gameWidth: "100%",
+                   useLongRatio: !0
+                 })
+               }, II)))
+             })]
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L670-L798` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L440) · [Before (L670-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L670-L798)

```diff
-       })),
-       AD = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
-         },
- ... (113 more removed lines; see GitHub link above)
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L800-L811` → after: `L442-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L442-L470) · [Before (L800-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L800-L811)

```diff
-     const zJ = {
-       sun: {
-         team: "homePage:profileTagDetailTeamSun",
-         won: "homePage:profileTagDetailTeamSunWon",
-         lost: "homePage:profileTagDetailTeamSunLost"
-       },
-       moon: {
-         team: "homePage:profileTagDetailTeamMoon",
-         won: "homePage:profileTagDetailTeamMoonWon",
-         lost: "homePage:profileTagDetailTeamMoonLost"
-       }
-     };
+     var tI = iI(2021),
+       SI = iI(1908),
+       TI = iI(114),
+       dI = iI(2066),
+       aI = iI(1488),
+       OI = iI(39209),
+       YI = iI(2293),
+       RI = iI(2089),
+       QI = iI(2083),
+       UI = iI(2200),
+       lI = iI(2037),
+       vI = iI(1857),
+       zI = iI(3120),
+       BI = iI(5030),
+       IJ = iI(805),
+       JJ = iI(792),
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L815-L817` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L474-L475) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L815-L817)

```diff
-         tag: JD,
-         holders: FD,
-         detail: kD
+         preview: JI,
+         isBroken: iI
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L819-L856` → after: `L477-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L477-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L477-L493) · [Before (L819-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L819-L856)

```diff
-       const {
-         t: sD
-       } = (0, GD.I)(), UD = uJ(), {
-         rarity: xD,
-         descriptionKey: dD
-       } = kJ(JD), uD = function(DD) {
-         const {
-           t: JD
-         } = (0, GD.I)();
-         if (!DD) return null;
-         const FD = [];
-         void 0 !== DD.place && FD.push(JD("homePage:profileTagDetailPlace", {
-           place: DD.place
-         }));
-         const kD = void 0 !== DD.team ? zJ[DD.team] : void 0;
-         return kD && (FD.push(JD(kD.team)), void 0 !== DD.teamWon && FD.push(JD(DD.teamWon ? kD.won : kD.lost))), FD.length > 0 ? FD.join(" \xb7 ") : null
- ... (22 more removed lines; see GitHub link above)
+       const pI = null === JI ? null : (0, EI.e)(JI, "small"),
+         rI = (0, mI.c)(null !== pI && void 0 !== pI ? pI : EI.o);
+       return null === JI ? (0, VI.jsx)("div", {
+         className: DI()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: iI
+         }),
+         children: (0, VI.jsx)(SI.d, {
+           name: iI ? "triangle-exclamation" : "star"
+         })
+       }) : (0, VI.jsx)("div", {
+         className: DI()("FeaturedGamesPopupSlotThumbnail", wI.g),
+         style: (0, wI.e)(rI),
+         role: "img",
+         "aria-label": JI.name,
+         children: (0, VI.jsx)(wI.d, {
+           image: rI
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L872-L873` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L499-L500) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L872-L873)

```diff
-         privacy: JD,
-         setVisibility: FD
+         schematicId: JI,
+         gameName: iI
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L876-L880` → after: `L503-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L503-L522) · [Before (L876-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L876-L880)

```diff
-         t: sD
-       } = (0, GD.I)(), UD = (0, yJ.e)(JD), xD = (0, kD.useMemo)((() => eJ.map((DD => ({
-         value: DD,
-         label: sD(XD[DD])
-       })))), [sD]);
+         userContext: pI
+       } = (0, KI.b)(), mI = (0, eJ.b)(), [EI, gI] = (0, XI.useState)(null), [wI, MI] = (0, XI.useState)(null), [uI, xI] = (0, XI.useState)(!1), kI = (0, XI.useCallback)((() => {
+         MI(null), dI.e.getFeaturedGames(pI).then((II => {
+           mI.current && gI(II.slots)
+         })).catch((II => {
+           console.error("Failed to get featured games", II), mI.current && MI("Failed to load featured games")
+         }))
+       }), [pI, mI]);
+       (0, XI.useEffect)((() => {
+         kI()
+       }), [kI]);
+       const PI = (II, JI) => {
+         uI || (xI(!0), dI.e.setFeaturedGame(pI, II, JI).then((() => {
+           mI.current && kI()
+         })).catch((II => {
+           console.error("Failed to set featured game", II), mI.current && MI("Failed to update the featured slot")
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L882-L903` → after: `L524-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L524-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L524-L602) · [Before (L882-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L882-L903)

```diff
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, mD.jsx)(rJ.c, {
-           children: sD("homePage:profilePrivacy")
-         }), (0, mD.jsx)("div", {
-           className: "PlayerProfilePrivacySections",
-           children: tJ.map((DD => {
-             var JD;
-             return (0, mD.jsxs)("div", {
-               className: "PlayerProfilePrivacySection",
-               children: [(0, mD.jsx)("div", {
-                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-                 children: sD(GJ[DD])
-               }), (0, mD.jsx)(hJ.c, {
-                 options: xD,
-                 value: null !== (JD = null === UD || void 0 === UD ? void 0 : UD[DD]) && void 0 !== JD ? JD : null,
-                 onChange: JD => {
- ... (6 more removed lines; see GitHub link above)
+         className: "FeaturedGamesPopupBody",
+         children: [(0, VI.jsx)(PJ.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !EI && !wI && (0, VI.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, VI.jsx)(tI.d, {})
+         }), wI && (0, VI.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: wI
+         }), EI && (0, VI.jsxs)(VI.Fragment, {
+           children: [(0, VI.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: EI.map((II => {
+               const iI = II.schematicId === JI,
+ ... (63 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L910-L911` → after: `L615-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L615-L618) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L910-L911)

```diff
-         privacy: JD,
-         setVisibility: FD
+         customLobbies: JI,
+         favouriteLobbies: iI,
+         toggleLikeLobby: pI,
+         showReport: rI
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L913-L959` → after: `L620-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L620-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L620-L635) · [Before (L913-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L913-L959)

```diff
-       const {
-         t: sD
-       } = (0, GD.I)(), UD = (0, kD.useMemo)((() => new yJ.c), []);
-       (0, kD.useEffect)((() => {
-         UD.set(JD)
-       }), [UD, JD]);
-       const xD = (0, kD.useRef)(FD);
-       xD.current = FD;
-       const dD = (0, kD.useRef)(null);
-       return (0, kD.useEffect)((() => () => {
-         var DD;
-         null === (DD = dD.current) || void 0 === DD || DD.tearDownNotification()
-       }), []), (0, mD.jsxs)(ED.e, {
-         as: "button",
-         level: 3,
-         surface: "control",
- ... (31 more removed lines; see GitHub link above)
+       const [mI, EI] = (0, XI.useState)(ZJ);
+       return (0, XI.useEffect)((() => {
+         if (mI >= JI.length) return;
+         let II = !0;
+         return (0, hJ.i)().then((() => {
+           II && EI(mI + KJ)
+         })), () => {
+           II = !1
+         }
+       }), [mI, JI.length]), (0, VI.jsx)(VI.Fragment, {
+         children: JI.slice(0, mI).map((II => (0, VI.jsx)(qJ.g, {
+           customLobby: II,
+           favouriteLobbies: iI,
+           toggleLikeLobby: pI,
+           showReport: rI
+         }, II.name)))
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L962-L968` → after: `L638-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L638-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L638-L647) · [Before (L962-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L962-L968)

```diff
-     FD(9366);
-     var SJ = FD(6440),
-       fJ = FD(9375),
-       nJ = FD(9387),
-       qJ = FD(7320),
-       IJ = FD(5141);
-     const cJ = 6;
+     var cJ = iI(7146),
+       nJ = iI(7164),
+       CJ = iI(7128),
+       FJ = iI(6625),
+       NJ = iI(7319),
+       AJ = iI(3144),
+       VJ = iI(2243);
+     var bJ = iI(12630);
+     var WJ = iI(38380);
+     const GJ = (0, uJ.c)() ? (0, XI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(301)]).then((() => iI(56049))))) : null;
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L972-L1012` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L651-L657) · [Before (L972-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L972-L1012)

```diff
-         t: DD
-       } = (0, GD.I)(), {
-         userContext: JD
-       } = (0, hD.b)(), FD = (0, IJ.z)(JD);
-       if (null === FD || 0 === FD.items.length) return null;
-       const kD = (0, nJ.c)(FD.items),
-         sD = function(DD) {
-           return DD.items.filter((DD => DD.isNew)).length
-         }(FD) > 0;
-       return (0, mD.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, mD.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, mD.jsx)(SJ.b, {}), DD("metaInventory:title")]
-         }), (0, mD.jsxs)(nD.LinkPreserveSearch, {
-           className: "MetaInventoryProfileRowLink",
- ... (25 more removed lines; see GitHub link above)
+         gameNameWithVariation: II
+       } = (0, RI.A)();
+       if ((0, XI.useEffect)(FJ.m, []), II && (0, IJ.u)(II)) return (0, VI.jsx)(oJ, {
+         urlId: II
+       }, II);
+       const JI = II && (0, JJ.k)(II) ? II : "firstParty";
+       return (0, VI.jsx)(sJ, {}, JI)
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1094-L1098` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L662) · [Before (L1094-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1094-L1098)

```diff
-         profile: JD,
-         isEditing: FD,
-         onEdit: kD,
-         onClose: sD,
-         onRenamed: UD
+         urlId: JI
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1102-L1125` → after: `L666-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L666-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L666-L697) · [Before (L1102-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1102-L1125)

```diff
-       } = (0, GD.I)();
-       return FD ? (0, mD.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, mD.jsx)(MJ.d, {
-           onRenamed: UD,
-           passEscape: !0,
-           autoFocus: !0
-         }), (0, mD.jsx)(iD.X, {
-           className: "PlayerProfileNameEditorCancel",
-           onClick: sD,
-           children: xD("general:cancel")
-         })]
-       }) : (0, mD.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
-         title: xD("playerProfile:changeName"),
- ... (8 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), {
+         userContext: pI,
+         isUserContextUpdating: rI
+       } = (0, KI.b)(), mI = (0, XI.useMemo)((() => (0, YI.e)(JI)), [JI]);
+       (0, XI.useMemo)((() => {
+         if (null === mI) return;
+         const II = aI.userContextManager.peekCurrentUserContext();
+         (null !== II ? dI.e.getGame(II, mI.schematicId) : aI.userContextManager.getCurrentUserContext().then((II => dI.e.getGame(II, mI.schematicId)))).catch((II => {
+           null === (0, dI.k)(II) && console.error(`Failed to get the custom game ${mI.schematicId}`, II), (0, YI.d)(JI)
+         }))
+       }), [mI, JI]);
+       const [EI, gI] = (0, XI.useState)(null), wI = (0, OI.c)();
+       (0, XI.useEffect)((() => {
+         if (null !== mI || rI) return;
+         let II = !0;
+         return dI.e.getGameByUrlId(pI, JI).then((pI => {
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1130-L1153` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L700-L701) · [Before (L1130-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1130-L1153)

```diff
-     function HJ(DD) {
-       let {
-         previewRef: JD,
-         onClosed: FD
-       } = DD;
-       const {
-         t: sD
-       } = (0, GD.I)(), {
-         userContext: UD
-       } = (0, hD.b)(), xD = (0, bJ.g)(), dD = (0, kD.useRef)(!1);
-       return (0, kD.useEffect)((() => {
-         var DD;
-         !xD && dD.current && (dD.current = !1, null !== (DD = JD.current) && void 0 !== DD && DD.isReady() && JD.current.setAllCosmetics(UD.getPlayerCosmetics()), (0, RJ.e)().then((DD => {
-           DD && FD()
-         })))
-       }), [xD]), (0, mD.jsxs)(iD.h, {
- ... (8 more removed lines; see GitHub link above)
+     function fJ(II, JI) {
+       (0, QI.navigateToHomePage)(), (0, bJ.f)(II, JI)
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1161` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L707-L708) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1161)

```diff
-         mode: JD
+         gameNameWithVariation: jI,
+         knownCustomGame: oI = null
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1165-L1255` → after: `L712-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L712-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L712-L736) · [Before (L1165-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1165-L1255)

```diff
-       } = (0, GD.I)(), [sD, UD] = (0, kD.useState)(!1);
-       return "prominent" === JD ? (0, mD.jsxs)(ED.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, mD.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, mD.jsx)(TD.e, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), FD("socialBar:logInToSaveProgress")]
-         }), (0, mD.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: FD("savePrompt:popupBodyNoMinutes")
-         }), (0, mD.jsx)(gJ.c, {
- ... (75 more removed lines; see GitHub link above)
+       } = (0, MI.D)();
+       (0, wJ.i)();
+       const tI = (0, wJ.m)(),
+         {
+           userContext: aI,
+           isUserContextUpdating: OI
+         } = (0, KI.b)(),
+         YI = (0, CJ.d)(),
+         lI = (0, QI.useNavigatePreserveSearch)(),
+         IJ = (0, RI.A)(),
+         uJ = (0, XI.useMemo)((() => jI ? {
+           gameNameWithVariation: jI
+         } : IJ), [jI, IJ]),
+         eJ = (0, mJ.p)(uJ),
+         PJ = (0, XI.useMemo)((() => {
+           const II = (0, WJ.o)(eJ.gameNameWithVariation);
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1257-L1261` → after: `L738-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L738-L761) · [Before (L1257-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1257-L1261)

```diff
-       }), [YD.key]);
-       const sJ = () => {
-         const DD = (0, nD.getPreviousLocation)();
-         null === DD || DD.startsWith("/play") ? (0, nD.navigateToHomePage)() : VD(-1)
-       };
+       }), [PJ.gameNameWithVariation, eJ.gameNameWithVariation, lI]);
+       const DJ = (0, AJ.j)({
+         kind: "play",
+         gameNameWithVariation: PJ.gameNameWithVariation,
+         lobbyName: null
+       });
+       var hJ;
+       hJ = eJ.gameNameWithVariation, (0, XI.useEffect)((() => (VJ.d.setViewingGame(hJ), () => {
+         VJ.d.setViewingGame(null)
+       })), [hJ]);
+       const [ZJ, KJ] = (0, XI.useState)(""), FJ = XI.useRef(null), [bJ, jJ] = (0, XI.useState)(), oJ = (0, JJ.k)(PJ.gameNameWithVariation), sJ = (0, XI.useMemo)((() => oJ ? null : (0, WJ.i)(PJ.gameNameWithVariation, tI, fI)), [oJ, PJ.gameNameWithVariation, tI, fI]), [SJ, TJ] = (0 … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: lJ,
+         recentlyPlayedCustomLobbies: vJ
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1263-L1282` → after: `L763-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L763-L771) · [Before (L1263-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1263-L1282)

```diff
-         var DD;
-         if (vD) return;
-         if (!MD) return void JJ({
-           status: "notFound",
-           playerKey: aD
-         });
-         const JD = "urlId" in MD && (null === (DD = lD.current) || void 0 === DD ? void 0 : DD.urlId) === MD.urlId && QD.current === gD;
-         if (JD && XD.current) return;
-         const FD = JD ? null : cD.e.peek(gD, MD);
-         let kD = !1;
-         const sD = DD => "loaded" === DD.status && (DD.playerKey === aD || "urlId" in MD && DD.profile.urlId === MD.urlId);
-         return FD ? (QD.current = gD, XD.current = !1, JJ({
-           status: "loaded",
-           profile: FD,
-           playerKey: aD
-         }), cD.e.invalidate(MD)) : JJ((DD => sD(DD) ? DD : {
- ... (4 more removed lines; see GitHub link above)
+         null === gJ.d.get("gameEntrySource") && (0, gJ.k)("gameInformationPageDirect")
+       }), []);
+       const Mi = (0, XI.useRef)(null);
+       (0, XI.useEffect)((() => {
+         const II = II => {
+             Mi.current = II.target instanceof Element ? II.target.closest("a, button") : null
+           },
+           JI = II => {
+             "Tab" === II.key && (Mi.current = null)
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1284-L1294` → after: `L773-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L773-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L773-L802) · [Before (L1284-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1284-L1294)

```diff
-           try {
-             return {
-               status: "loaded",
-               profile: await zD.b.getPlayerProfile(DD, JD, tD)
-             }
-           } catch (FD) {
-             return (0, jD.d)(FD) ? {
-               status: "notFound"
-             } : (console.error("Failed to load user profile", FD), {
-               status: "failed"
-             })
+         return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", JI, !0), () => {
+           document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", JI, !0)
+         }
+       }), []), (0, yI.d)("Enter", (II => {
+         const JI = II.target instanceof Element ? II.target : null;
+         if (II.defaultPrevented || null !== JI && void 0 !== JI && JI.closest("input, textarea, select")) return;
+         const iI = null === JI || void 0 === JI ? void 0 : JI.closest("a, button");
+         iI && iI !== Mi.current || (II.preventDefault(), Zi())
+       })), (0, cI.b)((() => {
+         (0, AI.d)() ? (0, QI.navigateBackOr)(QI.navigateToHomePage) : (0, QI.navigateToHomePage)()
+       }));
+       const ui = lJ.length > 0 || vJ.length > 0,
+         xi = lJ[0],
+         ki = DJ.asksLeader || !RJ.useRejoinLastLobbyButton || 0 === lJ.length,
+         ei = oJ && null === RJ.ownerSocialPreviewWithoutLocation,
+         Pi = aI.getPlayerName() === (null === bJ || void 0 === bJ || null === (JI = bJ.owner) || void 0 === JI ? void 0 : JI.name),
+ ... (14 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1296-L1297` → after: `L804-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L804-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L804-L841) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1296-L1297)

```diff
-         }(gD, MD).then((DD => {
-           kD || ("loaded" === DD.status && (QD.current = gD, XD.current = !0), JJ((JD => "failed" === DD.status && sD(JD) ? JD : {
+         }(ZJ, xi, !ki, fI),
+         Hi = (0, VI.jsx)(kI.g, {
+           tooltipInner: (0, VI.jsx)("div", {
+             children: fI("homePage:quickPlayInfo")
+           }),
+           hoverOnly: !0,
+           children: (0, VI.jsx)(Li, {
+             className: "GameInformationButton",
+             padDefaultFocus: ki,
+             disabled: DJ.requested,
+             onClick: () => {
+               Zi()
+             },
+             children: (0, VI.jsxs)("div", {
+               className: "GameInformationButtonInner",
+               children: [ki && !DJ.requested && (0, VI.jsxs)(VI.Fragment, {
+ ... (22 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1299` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L843) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1299)

```diff
-             playerKey: aD
+             isFavourite: iI.includes(JI)
```

#### 42. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1302` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L848) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1302)

```diff
-           kD = !0
+           II = !1
```

#### 43. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1304-L1319` → after: `L850-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L850-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L850-L889) · [Before (L1304-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1304-L1319)

```diff
-       }), [vD, aD, gD, FJ]);
-       const UJ = "loading" === DJ.status || DJ.playerKey === aD || "loaded" === DJ.status && !!MD && "urlId" in MD && DJ.profile.urlId === MD.urlId ? DJ : {
-           status: "loading"
-         },
-         xJ = "loaded" === UJ.status ? UJ.profile : null,
-         dJ = "loading" === UJ.status ? null : function(DD) {
-           if ("loaded" === DD.status) {
-             const {
-               profile: JD
-             } = DD;
-             return (0, pD.P)({
-               urlId: JD.urlId,
-               name: JD.player.name,
-               ranks: JD.player.ranks,
-               socialLinks: JD.socialLinks
-             })
+       }), [oJ, OI, PJ.gameNameWithVariation, wi, aI]), (0, XI.useEffect)((() => {
+         null !== dJ && fJ(fI, dJ.ownGame)
+       }), [dJ, fI]);
+       const qi = !oJ && null === sJ;
+ 
+       function Zi(II) {
+         (0, AJ.g)(PJ.gameNameWithVariation, null !== II && void 0 !== II ? II : null, "game_page", void 0 !== II) || function(II) {
+           (0, NJ.e)();
+           const JI = void 0 === II ? (0, EJ.f)() : null;
+           lI(null !== JI && void 0 !== JI ? JI : (0, hI.d)(PJ.gameNameWithVariation, II))
+         }(II)
+       }(0, XI.useEffect)((() => {
+         qi && (0, QI.navigateToHomePage)()
+       }), [qi]), (0, XI.useEffect)((() => {
+         if (!1 === RJ.canCreateCustomLobbies) return;
+         let II = !0;
+ ... (24 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1350-L1489` → after: `L892-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L892-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L892-L909) · [Before (L1350-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1350-L1489)

```diff
-         hJ = (0, kD.useMemo)((() => function(DD) {
-           return null !== DD && void 0 !== DD && DD.privacy ? DD.privacy : void 0 === (null === DD || void 0 === DD ? void 0 : DD.playDaysVisibility) ? null : {
-             playDays: DD.playDaysVisibility
-           }
-         }(xJ)), [xJ]),
-         {
-           privacy: rJ,
-           setVisibility: GJ
-         } = ZJ(gD, null !== (DD = null === xJ || void 0 === xJ ? void 0 : xJ.player.name) && void 0 !== DD ? DD : null, hJ, yJ),
-         BJ = (0, kD.useCallback)((DD => {
-           GJ("playDays", DD)
-         }), [GJ]),
-         SJ = function(DD) {
-           const {
-             userContext: JD,
-             isUserContextUpdating: FD
- ... (124 more removed lines; see GitHub link above)
+         yi = (null === bJ || void 0 === bJ ? void 0 : bJ.schematicId) === (0, JJ.y)(eJ.gameNameWithVariation) ? bJ : null,
+         ci = yi && (0, WI.B)(eJ.gameNameWithVariation, (II => fI(II)), yi);
+       (0, UI.g)(yi && (0, WI.t)(eJ.gameNameWithVariation, yi));
+       const ni = TI.featureFlags.canUseCustomLobbies && !0 === RJ.canCreateCustomLobbies;
+       (0, XI.useEffect)((() => {
+         ni && (0, zI.l)()
+       }), [ni]);
+       const Ci = (0, VI.jsx)("div", {
+         className: "GameInformationPageContentAnchor",
+         children: (0, VI.jsx)(sI, {
+           gameNameWithVariation: PJ.gameNameWithVariation
+         })
+       });
+       return (0, VI.jsx)(VI.Fragment, {
+         children: (0, VI.jsxs)("article", {
+           className: DI()("GameInformation", {
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1491-L1515` → after: `L911-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L911-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L911-L1224) · [Before (L1491-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1491-L1515)

```diff
-           children: [(0, mD.jsxs)("div", {
-             className: "PlayerProfileLeft",
-             children: [jJ && (0, mD.jsx)(NJ, {
-               profile: xJ,
-               isEditing: fJ,
-               onEdit: () => {
-                 nJ(xJ)
-               },
-               onClose: qJ,
-               onRenamed: IJ
-             }), !jJ && (0, mD.jsx)("div", {
-               className: "PlayerProfileName FullyFancyText",
-               children: (0, mD.jsx)(rD.d, {
-                 text: (0, BD.s)(xJ.player.ranks, xJ.player.name, xJ.player.nameColour),
-                 friendBadgeFor: tJ ? xJ.player.name : void 0
-               })
- ... (9 more removed lines; see GitHub link above)
+           children: [ci && (0, VI.jsx)(ZI.d, {
+             meta: ci
+           }), (0, VI.jsx)(HJ.c, {
+             inPage: !0
+           }), (0, VI.jsxs)("div", {
+             className: "GameInformationInner",
+             children: [(0, VI.jsxs)("div", {
+               className: "GameInformationTop",
+               children: [(0, VI.jsxs)("div", {
+                 className: "GameInformationTopBackgroundContainer",
+                 children: [(0, VI.jsx)("div", {
+                   className: "GameInformationTopBackgroundColor"
+                 }), (0, VI.jsx)("div", {
+                   className: DI()("GameInformationTopBackgroundImage", wI.g),
+                   style: (0, wI.e)(UJ),
+                   children: (0, VI.jsx)(wI.d, {
+ ... (298 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1569-L1570` → after: `L1308-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1308-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1308-L1346) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1569-L1570)

```diff
-           })]
-         })]
+           }), !ni && Ci]
+         })
+       })
+     }
+ 
+     function tJ(II) {
+       let {
+         variation: JI,
+         isSelected: iI,
+         children: rI
+       } = II;
+       const MI = MJ.d[JI],
+         xI = (0, EI.k)(JI, (0, EI.m)(MI)),
+         kI = (0, mI.c)(xI),
+         eI = (0, gI.f)([(0, EI.g)(JI, (0, EI.d)(MI))]);
+       return (0, VI.jsxs)(pI.d, {
+ ... (23 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1574` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1350) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1574)

```diff
-   38400: (DD, JD, FD) => {
+   9689: (II, JI, iI) => {
```

#### 48. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1578` → after: `L1354-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1354-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1354-L1362) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1578)

```diff
-     var kD = FD(1319),
+     var pI = iI(66),
+       rI = iI(2008),
+       mI = iI(2066),
+       EI = iI(3028),
+       gI = iI(1481),
+       wI = iI(2021),
+       MI = iI(1868),
+       uI = iI(1908),
+       xI = iI(1427),
```

#### 49. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1580-L1615` → after: `L1364-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1364-L1365) · [Before (L1580-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1580-L1615)

```diff
-       UD = FD(6841),
-       xD = FD(1447),
-       dD = FD(1788),
-       uD = FD(1862),
-       pD = FD(1927),
-       zD = FD(1748),
-       jD = FD(4292),
-       tD = FD(1530),
-       eD = FD(1349);
-     const yD = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
- ... (20 more removed lines; see GitHub link above)
+       eI = iI(9680),
+       PI = iI(1453);
```

#### 50. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1619` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1369-L1370) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1619)

```diff
-         platform: JD
+         info: JI,
+         className: iI
```

#### 51. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1621-L1630` → after: `L1372-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1372-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1372-L1407) · [Before (L1621-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1621-L1630)

```diff
-       const FD = "youtube" === JD;
-       return (0, eD.jsxs)("span", {
-         className: sD()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: FD
-         }),
-         children: [FD && (0, eD.jsx)(jD.c, {
-           variant: "white"
-         }), !FD && (0, eD.jsx)(dD.e, {
-           name: yD[JD].icon,
-           kit: "brands"
+       const {
+         statusText: pI,
+         rowText: rI
+       } = (0, eI.e)();
+       return (0, PI.jsxs)("div", {
+         className: kI()("GameApprovalInfoDetails", iI),
+         children: [(0, PI.jsxs)("div", {
+           className: kI()("GameApprovalInfoSummary", JI.overallPassed ? "Passed" : "Failed"),
+           children: [(0, PI.jsx)(uI.d, {
+             name: JI.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, PI.jsx)("span", {
+             children: pI(JI.status)
+           })]
+         }), JI.rows.length > 0 && (0, PI.jsx)("div", {
+           className: "GameApprovalInfoRows",
+           children: JI.rows.map((II => {
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1637-L1641` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1428-L1430) · [Before (L1637-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1637-L1641)

```diff
-         platform: JD,
-         link: FD,
-         editable: kD,
-         userContext: sD,
-         onLinksUpdated: jD
+         schematicId: JI,
+         canOverride: iI,
+         onApprovalChanged: xI
```

#### 53. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1645-L1672` → after: `L1434-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1434-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1434-L1440) · [Before (L1645-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1645-L1672)

```diff
-       } = (0, xD.I)(), GD = yD[JD];
-       if (!FD && !kD) return null;
- 
-       function BD() {
-         var DD;
-         if (!sD || !jD) return;
-         zD.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: GD.name
-             }
-           },
-           prefixText: UD.w[JD],
-           placeholderText: "playBloxd",
-           initialValue: null !== (DD = null === FD || void 0 === FD ? void 0 : FD.handle) && void 0 !== DD ? DD : "",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, LI.D)(), {
+         userContext: eI
+       } = (0, gI.b)(), XI = (0, EI.b)(), [qI, hI] = (0, pI.useState)(null), [ZI, KI] = (0, pI.useState)(null), [yI, cI] = (0, pI.useState)(!1), nI = (0, pI.useCallback)((() => {
+         KI(null), mI.e.getGameApprovalInfo(eI, JI).then((II => {
+           XI.current && hI(II)
+         })).catch((II => {
+           console.error("Failed to get game approval info", II), XI.current && KI(kI("studio:approvalLoadFailed"))
```

#### 54. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1674-L1696` → after: `L1442-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1442-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1442-L1512) · [Before (L1674-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1674-L1696)

```diff
-       }
-       if (FD) {
-         const DD = `@${FD.handle}`;
-         return (0, eD.jsxs)(tD.e, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": GD.color
-           },
-           href: FD.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, eD.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
- ... (7 more removed lines; see GitHub link above)
+       }), [eI, JI, XI, kI]);
+       (0, pI.useEffect)((() => {
+         nI()
+       }), [nI]);
+       const CI = II => {
+         yI || (cI(!0), mI.e.setGameApproval(eI, JI, II).then((() => {
+           null === xI || void 0 === xI || xI(), XI.current && nI()
+         })).catch((II => {
+           console.error("Failed to set game approval", II)
+         })).finally((() => {
+           XI.current && cI(!1)
+         })))
+       };
+       return (0, PI.jsxs)("div", {
+         className: "ApprovalInfoPopupBody",
+         children: [(0, PI.jsx)(HI.b, {
+ ... (55 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1781` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1520) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1781)

```diff
-   38963: (DD, JD, FD) => {
+   9680: (II, JI, iI) => {
```

#### 56. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1783` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1522) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1783)

```diff
-       c: () => dD,
+       b: () => gI,
```

#### 57. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1786-L1830` → after: `L1525-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1525-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1525-L1533) · [Before (L1786-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1786-L1830)

```diff
-     var kD = FD(2711),
-       sD = FD(1927);
-     const UD = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(DD, JD) {
-         DD !== this.userContext && this.sendHeld(), this.userContext = DD;
-         for (const [kD, sD] of JD) this.pending.set(kD, sD);
-         if (null !== this.timer) return;
-         const FD = this.lastSentAt + 1100 - Date.now();
-         FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (29 more removed lines; see GitHub link above)
+     var pI = iI(468),
+       rI = iI(1566);
+     const mI = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
```

#### 58. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1834` → after: `L1537-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1537-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1537-L1595) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1834)

```diff
-       return UD.whenSaved()
+       const {
+         t: II,
+         selectedLanguage: JI
+       } = (0, rI.D)();
+       return {
+         statusText: JI => II(mI[JI]),
+         rowText: iI => {
+           const mI = (II, iI) => (0, pI.hb)((0, rI.m)(JI.code, II), 0, iI),
+             EI = (JI, iI) => null === iI ? JI : II("studio:approvalWithMinDays", {
+               value: JI,
+               days: iI
+             });
+           switch (iI.kind) {
+             case "ownerAccountAge": {
+               const JI = iI.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+ ... (43 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1837-L1844` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1598-L1599) · [Before (L1837-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1837-L1844)

```diff
-     function dD(DD, JD) {
-       for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
-       if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
-       else
-         for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
-           BD: FD,
-           LD: sD
-         })
+     function gI(II) {
+       return null === II.manualOverride && II.rows.some((II => "reportHold" === II.kind && !II.passed))
```

#### 60. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1847` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1602) · [Before (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1847)

```diff
-   41707: (DD, JD, FD) => {
+   39209: (II, JI, iI) => {
```

#### 61. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1849-L1850` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1604) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1849-L1850)

```diff
-       c: () => sD,
-       e: () => UD
+       c: () => mI
```

#### 62. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1852-L1860` → after: `L1606-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1606-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1606-L1616) · [Before (L1852-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1852-L1860)

```diff
-     var kD = FD(66);
-     class sD {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(DD) {
-         if (DD !== this.value) {
-           this.value = DD;
-           for (const DD of this.listeners) DD()
+     var pI = iI(66),
+       rI = iI(6468);
+ 
+     function mI() {
+       const [II, JI] = (0, pI.useState)(!1);
+       return (0, pI.useLayoutEffect)((() => {
+         let II = !0;
+         return (0, rI.i)().then((() => {
+           II && JI(!0)
+         })), () => {
+           II = !1
```

#### 63. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1863-L1866` → after: `L1682-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1682-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1682-L1701) · [Before (L1863-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1863-L1866)

```diff
-       claim(DD) {
-         return this.set(DD), () => {
-           this.value === DD && this.set(null)
-         }
+     }
+ 
+     function XI(II, JI) {
+       const iI = uI.h[II.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, xI.e)(II, "large"),
+         badges: [],
+         category: II.gameCategory,
+         title: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.title) ? JI(iI.title) : II.name,
+         variationTitle: null,
+         description: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.description) ? JI(iI.description) : II.description,
+         ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
+         ccu: II.ccu,
+         favourites: II.favourites,
+         isFavourite: null,
+ ... (4 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1868-L1869` → after: `L1703-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1703-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1703-L1721) · [Before (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1868-L1869)

```diff
-       get() {
-         return this.value
+     }
+ 
+     function HI(II, JI, iI, mI) {
+       var EI;
+       const gI = II => {
+           const iI = (0, pI.y)(II),
+             rI = JI.find((JI => "custom" === JI.type ? JI.schematicId === iI : JI.gameNameWithVariation === II));
+           return rI ? [...rI.recentLobbies] : []
+         },
+         wI = (0, eI.getRecentGameNameWithVariationLobbiesKey)(II),
+         MI = null !== (EI = kI.g.getItem(wI)) && void 0 !== EI ? EI : [],
+         uI = [...gI(II), ...MI],
+         xI = [];
+       for (const pI of uI)(0, rI.w)(pI) && !xI.includes(pI) && xI.push(pI);
+       let PI = uI;
+       if (iI) {
+ ... (3 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1871-L1874` → after: `L1723-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1723-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1723-L1728) · [Before (L1871-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1871-L1874)

```diff
-       subscribe(DD) {
-         return this.listeners.add(DD), () => {
-           this.listeners.delete(DD)
-         }
+       const DI = [],
+         LI = !1 === mI ? [] : PI;
+       for (const pI of LI)(0, rI.w)(pI) || DI.includes(pI) || DI.push(pI);
+       return {
+         recentlyPlayedPublicLobbies: xI,
+         recentlyPlayedCustomLobbies: DI
```

#### 66. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1879-L1882` → after: `L1733-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1733-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1733-L1748) · [Before (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1879-L1882)

```diff
-       const [JD, FD] = (0, kD.useState)((() => DD.get()));
-       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
-         FD(DD.get())
-       })))), [DD]), JD
+       var JI, iI, pI;
+       return null !== (JI = null !== (iI = (0, mI.k)() ? function(II) {
+         for (const [JI, iI] of Object.entries(wI)) {
+           const pI = [JI, ...iI.map((II => (0, gI.Tb)(JI, II)))];
+           if (pI.includes(II)) return pI
+         }
+         return null
+       }(II) : null) && void 0 !== iI ? iI : null === (pI = uI.d[II]) || void 0 === pI ? void 0 : pI.listedVariations) && void 0 !== JI ? JI : null
+     }
+ 
+     function hI(II) {
+       var JI, iI;
+       const pI = qI(II);
+       if (!pI || 0 === pI.length || pI.includes(II)) return II;
+       const rI = kI.g.getItem((0, PI.n)(II));
+       return rI && pI.includes(rI) ? rI : null !== (JI = null === (iI = uI.d[II]) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : pI[0]
```

#### 67. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1885` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1751) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1885)

```diff
-   38343: (DD, JD, FD) => {
+   12630: (II, JI, iI) => {
```

#### 68. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1888-L1890` → after: `L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1754) · [Before (L1888-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1888-L1890)

```diff
-       f: () => pD,
-       h: () => hD,
-       k: () => yD
+       f: () => XI
```

#### 69. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1892-L1902` → after: `L1756-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1756-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1756-L1768) · [Before (L1892-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1892-L1902)

```diff
-     var kD = FD(708),
-       sD = FD(1517),
-       UD = FD(1455),
-       xD = FD(1393),
-       dD = FD(2475);
-     const uD = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var pI = iI(765),
+       rI = iI(955),
+       mI = iI(792),
+       EI = iI(1395),
+       gI = iI(441),
+       wI = iI(2679),
+       MI = iI(3153),
+       uI = iI(2066),
+       xI = iI(1857),
+       kI = iI(1488),
+       eI = iI(12627),
+       PI = iI(2083),
+       DI = iI(2107);
```

#### 70. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1904-L1905` → after: `L1770-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1770-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1770-L1801) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1904-L1905)

```diff
-     function pD(DD) {
-       return uD[DD]
+     function LI(II, JI) {
+       const iI = !0 === JI.debugResult.gameRefused,
+         mI = iI || JI.code === pI.n.REQUEST_TO_MATCHMAKING ? (0, eI.k)(JI.message) : null;
+       if (null !== mI) return ZI(II, II((0, eI.o)(mI)), II(eI.n[mI])), !0;
+       if (iI) return async function(II) {
+         const {
+           gameNameWithVariation: JI,
+           lobbyName: iI,
+           shownLobbyName: pI
+         } = wI.gameBridge.latest("connectedGame"), rI = "classic" === JI && (0, gI.s)(iI) ? pI : await (0, MI.i)(II, JI, iI);
+         return "" !== rI ? II("general:cantJoinGame", {
+           game: rI
+         }) : II("general:cantJoinThisGame")
+       }(II).then((iI => {
+         ZI(II, iI, JI.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1908-L1909` → after: `L1804-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1804-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1804-L1826) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1908-L1909)

```diff
-     function zD(DD) {
-       return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
+     function XI(II, JI) {
+       !0 !== (null === JI || void 0 === JI ? void 0 : JI.takenDown) ? ZI(II, II("general:cantJoinThisGame"), rI.e.customGameTakenDown.text) : qI(II, "lock", II("studio:gameTakenDownTitle", {
+         game: JI.name
+       }), II("studio:viewInStudio"), JI.schematicId)
+     }
+ 
+     function HI() {
+       return (0, mI.y)(wI.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function qI(II, JI, iI, pI, rI) {
+       !0 === await xI.NotificationProvider.showPromptPopup({
+         icon: JI,
+         title: iI,
+         confirmText: pI,
+         cancelText: II("general:cancel")
+       }).getResult() && (0, PI.navigatePreserveSearch)((0, DI.t)((0, EI.d)(rI), "manage"))
+ ... (7 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1913-L1918` → after: `L1830-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1830-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1830-L1836) · [Before (L1913-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1913-L1918)

```diff
-       return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
-         retries: 3
-       }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
-         outcome: "failed",
-         failure: zD(DD)
-       })))
+       xI.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: JI,
+         subtitle: iI,
+         confirmText: II("general:ok"),
+         cancelText: ""
+       })
```

#### 73. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1922` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1853) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1922)

```diff
-       return "outcome" in DD && "failed" === DD.outcome
+       return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 74. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1926-L1929` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1857) · [Before (L1926-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1926-L1929)

```diff
-       return console.error("Error when trying to get with new name from DB", DD), {
-         outcome: "refused",
-         message: DD
-       }
+       return "object" === typeof II && null !== II ? II.code : void 0
```

#### 75. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1931-L1936` → after: `L1859-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1859-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1859-L1862) · [Before (L1931-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1931-L1936)

```diff
-     async function yD(DD) {
-       const JD = await jD(DD, "/index/name/random", {});
-       return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
-         outcome: "changed",
-         name: JD.name
-       })
+     const gI = new Set([pI.e.failedConnectionArgs.code, pI.e.failedConnectionArgs2.code, pI.e.failedConnectionArgs4.code, pI.e.failedConnectionArgs5.code]);
+ 
+     function wI(II) {
+       return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
```

#### 76. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1938-L1947` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1864-L1867) · [Before (L1938-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1938-L1947)

```diff
-     async function hD(DD, JD) {
-       const FD = await jD(DD, "/index/name/update", {
-         name: JD
-       });
-       return tD(FD) ? FD : "err" in FD ? eD(FD.err) : FD.nameExists ? {
-         outcome: "taken"
-       } : (DD.setPlayerName(JD), {
-         outcome: "changed",
-         name: JD
-       })
+     let MI = 0;
+ 
+     function uI() {
+       return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 77. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1950-L1954` → after: `L1870-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1870-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1870-L1872) · [Before (L1950-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1950-L1954)

```diff
-     function rD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const kD = 1 === JD ? 1 : 10 ** (JD - 1),
-         UD = String(kD + Math.floor(FD() * (10 ** JD - kD)));
-       return `${DD.slice(0,sD.l-JD)}${UD}`
+     function xI(II) {
+       var JI;
+       return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
```

#### 78. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1956-L1967` → after: `L1874-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1874-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1874-L1882) · [Before (L1956-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1956-L1967)

```diff
-     const GD = [1, 2, 3, 4];
-     async function BD(DD, JD) {
-       const FD = await hD(DD, JD);
-       if ("taken" !== FD.outcome) return FD;
-       for (const kD of GD) {
-         const FD = rD(JD, kD),
-           sD = await hD(DD, FD);
-         if ("taken" !== sD.outcome) return sD
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function kI(II) {
+       return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const eI = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 79. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1970-L1972` → after: `L1885-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1885-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/172.js#L1885-L1891) · [Before (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/172.js#L1970-L1972)

```diff
-   9366: () => {},
-   9368: DD => {
-     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   38382: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => rI,
+       g: () => pI
+     });
+     const pI = "skyblockSkills",
+       rI = "skills_test_gym"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   38205: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       MetaInventoryTutorial: () => bD
+   38552: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => wI,
+       e: () => kI,
+       f: () => uI,
+       h: () => gI,
+       i: () => xI,
+       k: () => EI
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L36` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L13) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L8-L36)

```diff
-     FD(9366);
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(1952),
-       xD = FD(18),
-       dD = FD(11939),
-       uD = FD(1447),
-       pD = FD(1862),
-       zD = FD(1761),
-       jD = FD(38212),
-       tD = FD(1385),
-       eD = FD(6440),
-       yD = FD(9381),
-       hD = FD(7320),
-       rD = FD(5141),
-       GD = FD(1331),
- ... (13 more removed lines; see GitHub link above)
+     var pI = iI(2421);
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L40-L48` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L18-L20) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L40-L48)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const FD of document.querySelectorAll(DD)) {
-         const DD = FD.getBoundingClientRect(),
-           kD = DD.width > 0 && DD.height > 0 && (JD || DD.bottom > 0 && DD.right > 0 && DD.top < window.innerHeight && DD.left < window.innerWidth),
-           sD = "function" !== typeof FD.checkVisibility || FD.checkVisibility({
-             opacityProperty: !0,
-             visibilityProperty: !0
-           });
-         if (kD && sD) return FD
+       if (II !== rI) {
+         rI = II;
+         for (const II of mI) II()
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L50` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L22-L25) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L50)

```diff
-       return null
+     }
+ 
+     function gI(II) {
+       mI.push(II)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L54-L164` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L29) · [Before (L54-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L54-L164)

```diff
-       var DD;
-       const {
-         t: JD
-       } = (0, uD.I)(), {
-         userContext: FD
-       } = (0, tD.b)(), bD = (0, rD.z)(FD), {
-         pathname: TD
-       } = (0, UD.p)(), {
-         gameState: iD
-       } = (0, xD.p)(["gameState"]), mD = (0, yD.f)(), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(!1), ND = (0, kD.useRef)(null), [aD, RD] = (0, kD.useState)(ZD), HD = null !== (DD = null === bD || void 0 === bD ? void 0 : bD.items[bD.items.length - 1]) && void … [truncated]
-       (0, kD.useEffect)((() => {
-         if (ED(null), MD(!1), !oD) return;
-         let DD = 0;
-         const JD = () => {
-           const JD = function(DD) {
-             if ("blockPass" === DD) {
- ... (95 more removed lines; see GitHub link above)
+       return rI
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L166-L177` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L31) · [Before (L166-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L166-L177)

```diff
-   },
-   9381: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD,
-       f: () => pD
-     });
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(1324),
-       xD = FD(1334),
-       dD = FD(1748),
-       uD = FD(5141);
+     const MI = [];
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L180-L193` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L34-L38) · [Before (L180-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L180-L193)

```diff
-       const DD = (0, UD.h)();
-       if (function() {
-           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
-           return (0, kD.useEffect)((() => {
-             const DD = () => {
-               JD(dD.NotificationProvider.hasPopup())
-             };
-             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
-           }), []), DD
-         }()) return "other";
-       if (0 === DD.length) return null;
-       if ((0, xD.n)(DD)) return "hub";
-       const JD = (0, xD.y)(DD);
-       return JD === sD.n.SETTINGS ? "settings" : JD === sD.n.SEASON_PASS && (0, uD.A)() ? "blockPass" : "other"
+       for (const II of MI) II()
+     }
+ 
+     function xI(II) {
+       MI.push(II)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L197-L199` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L42-L43) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L197-L199)

```diff
-       UD.d.close({
-         gameState: "landingPage"
-       })
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return rI || (0, pI.isTextEntry)(II)
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L202` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L46) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L202)

```diff
-   38212: (DD, JD, FD) => {
+   12309: (II, JI, iI) => {
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L204-L207` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L48-L60) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L204-L207)

```diff
-       c: () => ID,
-       d: () => nD,
-       f: () => qD,
-       j: () => yD
+       b: () => EI,
+       d: () => mI
+     });
+     var pI = iI(2658);
+     const rI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       mI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && rI.test(II.keycode),
+       EI = II => "Space" === II ? "_" : pI.g[II]
+   },
+   42223: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => mI,
+       i: () => EI,
+       m: () => gI
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L209-L219` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L62-L63) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L209-L219)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(84),
-       dD = FD(1763),
-       uD = FD(1862),
-       pD = FD(1761),
-       zD = FD(1536),
-       jD = FD(1447),
-       tD = FD(38221),
-       eD = FD(1349);
+     let pI = !1;
+     const rI = [];
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L221-L225` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L65-L66) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L221-L225)

```diff
-     function yD(DD) {
-       const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
-       return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
-         FD((0, tD.o)(DD))
-       })))), [DD]), JD
+     function mI() {
+       return pI
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L228-L229` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L69-L73) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L228-L229)

```diff
-     function hD(DD, JD) {
-       "function" === typeof DD ? DD(JD) : DD && (DD.current = JD)
+     function EI(II) {
+       if (pI === II) return !1;
+       pI = II;
+       for (const JI of rI) JI();
+       return !0
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L233-L239` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L77) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L233-L239)

```diff
-       let {
-         tutorial: JD,
-         step: FD,
-         enabled: kD = !0
-       } = DD;
-       const sD = yD(JD);
-       return kD && sD === FD
+       rI.push(II)
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L241-L263` → after: `L79-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L79-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L79-L123) · [Before (L241-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L241-L263)

```diff
- 
-     function GD(DD, JD) {
-       const FD = (0, tD.r)(DD),
-         kD = FD.indexOf(JD);
-       return !FD.slice(kD + 1).some((JD => (0, tD.A)(DD, JD)))
-     }
- 
-     function BD(DD, JD, FD, kD) {
-       let {
-         tutorial: sD,
-         step: UD,
-         waitForClick: xD = !1,
-         onPrevious: dD
-       } = DD;
-       const uD = JD && (0, tD.w)(sD, UD),
-         pD = JD && !GD(sD, UD),
- ... (7 more removed lines; see GitHub link above)
+   },
+   42950: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => pI
+     });
+     class pI {
+       constructor(II) {
+         this.events = II, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(II, JI) {
+         if (null === II) return this.recent.length = 0, void this.endEpisode(JI);
+         if (this.sampleSum += II, this.sampleCount++, this.recent.push(II), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, II), this.episode.sum += II, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const iI = function(II) {
+           let JI = 0;
+           for (const iI of II) JI += iI;
+           return JI / II.length
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L267-L351` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L127) · [Before (L267-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L267-L351)

```diff
-       let {
-         tutorial: JD,
-         step: FD,
-         text: kD,
-         waitForClick: sD = !1,
-         onPrevious: UD
-       } = DD;
-       const {
-         t: xD
-       } = (0, jD.I)(), dD = GD(JD, FD);
-       return (0, eD.jsxs)(eD.Fragment, {
-         children: [(0, eD.jsx)("div", {
-           className: "TutorialStepText",
-           children: kD
-         }), (0, eD.jsxs)("div", {
-           className: "TutorialStepButtons",
- ... (69 more removed lines; see GitHub link above)
+       return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L355-L457` → after: `L131-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L131-L138) · [Before (L355-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L355-L457)

```diff
-       let {
-         target: JD,
-         placement: FD,
-         boxRef: kD,
-         className: uD,
-         spotlight: zD = !0,
-         spotlightMargin: jD = SD,
-         children: tD
-       } = DD;
-       const {
-         getArrowProps: yD,
-         getTooltipProps: hD,
-         setTooltipRef: rD,
-         setTriggerRef: GD,
-         update: BD
-       } = (0, dD.d)({
- ... (87 more removed lines; see GitHub link above)
+       return Math.round(10 * II) / 10
+     }
+   },
+   42910: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI
+     });
+     var pI = iI(1722);
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L460-L471` → after: `L141-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L141-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L141-L154) · [Before (L460-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L460-L471)

```diff
-       const JD = rD(DD),
-         FD = (0, UD.useRef)(null);
-       return BD(DD, JD, FD, null), JD ? (0, xD.createPortal)((0, eD.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, eD.jsx)("div", {
-           ref: FD,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, eD.jsx)(LD, {
-             ...DD
-           })
-         })
-       }), (0, pD.k)()) : null
+       if ("error" === II.type) {
+         const {
+           error: JI,
+           filename: iI
+         } = II;
+         return JI instanceof Error && (iI.startsWith(window.location.origin) || iI.startsWith("wasm://"))
+       }
+       const JI = II.reason;
+       if (JI instanceof Error) {
+         var iI;
+         const II = `${JI.name}: ${JI.message}`;
+         return !(0, pI.j)(null !== (iI = JI.stack) && void 0 !== iI ? iI : "") && !(0, pI.h)(II) && !(0, pI.i)(II)
+       }
+       return "string" === typeof JI && !(0, pI.h)(JI)
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L474` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L157) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L474)

```diff
-   11939: (DD, JD, FD) => {
+   42918: (II, JI, iI) => {
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L476-L481` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L159) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L476-L481)

```diff
-       e: () => eD,
-       h: () => tD,
-       i: () => sD.h,
-       k: () => sD.j,
-       o: () => sD.k,
-       r: () => sD.o
+       d: () => bI
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L483-L490` → after: `L161-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L161-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L161-L232) · [Before (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L483-L490)

```diff
-     var kD = FD(3185),
-       sD = FD(1536);
-     const UD = DD => {
-         const JD = [];
-         let FD = DD;
-         for (; FD && FD !== document.body;) {
-           const DD = getComputedStyle(FD).zIndex;
-           "auto" !== DD && JD.push(Number(DD) || 0), FD = FD.parentElement
+     var pI = iI(12),
+       rI = iI(2706),
+       mI = iI(42223),
+       EI = iI(19),
+       gI = iI(2228),
+       wI = iI(42927),
+       MI = iI(38552),
+       uI = iI(12309),
+       xI = iI(2327),
+       kI = iI(42316),
+       eI = iI(3445),
+       PI = iI(42936),
+       DI = iI(2651),
+       LI = iI(32),
+       XI = iI(42865),
+       HI = iI(9704),
+ ... (56 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L492-L500` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L234-L250) · [Before (L492-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L492-L500)

```diff
-         return JD.reverse()
-       },
-       xD = (DD, JD) => {
-         const FD = ((DD, JD) => {
-           const FD = Math.max(DD.length, JD.length);
-           for (let UD = 0; UD < FD; UD++) {
-             var kD, sD;
-             const FD = (null !== (kD = DD[UD]) && void 0 !== kD ? kD : 0) - (null !== (sD = JD[UD]) && void 0 !== sD ? sD : 0);
-             if (0 !== FD) return FD
+         return !1
+       }
+       listen(II, JI) {
+         this.doc = JI, this.typingTarget = JI.activeElement, this.typing = this.source.isTyping(JI.activeElement), this.pointerLocked = null !== JI.pointerLockElement;
+         const iI = {
+           capture: !0,
+           passive: !0
+         };
+         II.addEventListener("keydown", (II => {
+           this.updateTyping(nI(II)), II.isComposing || this.typing || this.keyDown(II.code, II.altKey || II.ctrlKey || II.metaKey)
+         }), iI), II.addEventListener("keyup", (II => {
+           this.typing || ("MetaLeft" === II.code || "MetaRight" === II.code ? this.releaseAll() : this.keyUp((0, HI.d)(II.code)))
+         }), iI);
+         const pI = II => {
+           if ("pointerdown" === II.type ? this.pointersDown.set(II.pointerId, this.source.now()) : "pointerup" === II.type && this.pointersDown.delete(II.pointerId), "mouse" === II.pointerType && II.isTrusted) {
+             const JI = ("pointerdown" === II.type || 0 !== this.gameButtons) && this.source.isOnGame(nI(II));
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L502-L535` → after: `L252-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L252-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L252-L276) · [Before (L502-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L502-L535)

```diff
-           return 0
-         })(UD(DD), UD(JD));
-         if (0 !== FD) return FD > 0;
-         if (DD.contains(JD)) return !1;
-         if (JD.contains(DD)) return !0;
-         const kD = DD.compareDocumentPosition(JD);
-         return !!(kD & Node.DOCUMENT_POSITION_PRECEDING) || !(kD & Node.DOCUMENT_POSITION_FOLLOWING) && null
-       },
-       dD = (DD, JD) => {
-         var FD;
-         return null !== (FD = xD(DD.root, JD.root)) && void 0 !== FD ? FD : DD.order > JD.order
-       },
-       uD = (DD, JD) => JD.some((JD => !JD.contains(DD) && !DD.contains(JD) && !0 === xD(JD, DD)));
-     let pD = null,
-       zD = null,
-       jD = -1;
- ... (18 more removed lines; see GitHub link above)
+         };
+         II.addEventListener("pointerdown", pI, iI), II.addEventListener("pointermove", pI, iI), II.addEventListener("pointerup", pI, iI), II.addEventListener("pointercancel", (II => {
+           this.pointersDown.delete(II.pointerId)
+         }), iI), II.addEventListener("focusin", (II => {
+           this.updateTyping(nI(II))
+         }), iI), II.addEventListener("focusout", (II => {
+           this.updateTyping(II.relatedTarget)
+         }), iI), II.addEventListener("blur", (JI => {
+           JI.target === II && this.releaseAll()
+         }), iI), JI.addEventListener("visibilitychange", (() => {
+           JI.hidden && this.releaseAll()
+         })), JI.addEventListener("pointerlockchange", (() => {
+           const II = null !== JI.pointerLockElement;
+           if (II !== this.pointerLocked) {
+             this.pointerLocked = II;
+             const JI = this.source.now();
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L546` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L421) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L546)

```diff
-   38221: (DD, JD, FD) => {
+   42316: (II, JI, iI) => {
```

#### 25. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L555-L556` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L424-L426) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L555-L556)

```diff
-       e: () => VD,
-       i: () => dD,
+       g: () => DI,
+       h: () => rI,
+       k: () => gI,
```

#### 26. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L558-L561` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L428) · [Before (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L558-L561)

```diff
-       o: () => CD,
-       r: () => nD,
-       u: () => iD,
-       w: () => TD
+       n: () => kI
```

#### 27. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L563-L585` → after: `L430-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L430-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L430-L437) · [Before (L563-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L563-L585)

```diff
-     var kD = FD(27);
-     const sD = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       dD = UD.filter((DD => "docsButton" !== DD)),
-       uD = xD.filter((DD => "aiHelperButton" !== DD)),
-       pD = "codeEditorTutorials",
-       zD = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       jD = {
-         welcome: "welcomeComplete",
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(42324);
+     const rI = "data-camera-fade",
+       mI = "data-catches-game-presses",
+       EI = "data-camera-fade-layer";
+ 
+     function gI(II) {
+       return II instanceof Element && II.hasAttribute(mI)
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L590-L593` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L440-L441) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L590-L593)

```diff
-     function LD() {
-       BD.forEach((DD => {
-         DD()
-       }))
+     function MI(II) {
+       wI = II
```

#### 29. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L597-L608` → after: `L445-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L445-L449) · [Before (L597-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L597-L608)

```diff
-       if (!tD) {
-         const DD = kD.h.getItem(pD);
-         tD = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof DD && null !== DD ? DD : {}
-         }
-       }
-       return tD
+       const II = document.createElement("div"),
+         {
+           style: JI
+         } = II;
+       return JI.position = "absolute", JI.left = "0", JI.right = "0", JI.pointerEvents = "none", II
```

#### 30. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L613-L616` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L454) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L613-L616)

```diff
-       JD[DD] || (tD = {
-         ...JD,
-         [DD]: !0
-       }, kD.h.setItem(pD, tD))
+       return JI.style[II] = "0", JI.style.height = 100 * pI.d + "%", JI.style.background = "#000000", JI.style.pointerEvents = "auto", kI(JI), JI
```

#### 31. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L620` → after: `L458-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L458-L465) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L620)

```diff
-       return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
+       II.setAttribute(mI, "");
+       const JI = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       II.addEventListener("mousedown", PI), II.addEventListener("contextmenu", eI);
+       for (const iI of JI) II.addEventListener(iI, eI);
+       return () => {
+         II.removeAttribute(mI), II.removeEventListener("mousedown", PI), II.removeEventListener("contextmenu", eI);
+         for (const iI of JI) II.removeEventListener(iI, eI)
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L624` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L469) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L624)

```diff
-       return ("worldCodeButton" !== DD || !SD().worldCodeIntroShown) && !GD.has(DD)
+       II.preventDefault(), II.stopPropagation()
```

#### 33. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L628-L629` → after: `L473-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L473-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L473-L535) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L628-L629)

```diff
-       var JD;
-       return (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD ? rD.stepsDone : yD
+       eI(II);
+       const JI = document.activeElement;
+       JI instanceof HTMLElement && JI !== document.body && JI.blur()
+     }
+     class DI {
+       constructor(II) {
+         this.getContainer = II, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(II, JI) {
+         var iI;
+         if (!this.elements && JI <= 0) return;
+         const {
+           fade: pI
+         } = this.getElements(), rI = null !== (iI = wI) && void 0 !== iI ? iI : this.getContainer();
+         pI.parentElement !== rI && rI.appendChild(pI);
+         const mI = this.markHost(JI > 0 ? wI : null, JI >= 1);
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L632-L638` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L555-L556) · [Before (L632-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L632-L638)

```diff
-     function cD(DD, JD) {
-       if (! function(DD) {
-           return rD ? rD.name === DD : "welcome" === DD
-         }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
-       if (rD) return !0;
-       const FD = zD[JD];
-       return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
+     function mI() {
+       for (const II of rI) II()
```

#### 35. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L643` → after: `L561-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L561-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L561-L568) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L643)

```diff
-       return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
+       return pI.set(II, (null !== (JI = pI.get(II)) && void 0 !== JI ? JI : 0) + 1), mI(), () => {
+         const JI = pI.get(II) - 1;
+         0 === JI ? pI.delete(II) : pI.set(II, JI), mI()
+       }
+     }
+ 
+     function gI() {
+       return [...pI.keys()]
```

#### 36. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L647-L648` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L572) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L647-L648)

```diff
-       var JD;
-       fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
+       rI.push(II)
```

#### 37. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L652-L656` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L590) · [Before (L652-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L652-L656)

```diff
-       const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
-       if (!JD) return;
-       ID(JD).add(DD);
-       const FD = zD[DD];
-       FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
+       pI = II
```

#### 38. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L659-L664` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L593-L594) · [Before (L659-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L659-L664)

```diff
-     function bD(DD, JD) {
-       const FD = nD(DD),
-         kD = ID(DD);
-       for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
-         if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
-       return null
+     function gI() {
+       return pI
```

#### 39. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L667-L668` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L597-L598) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L667-L668)

```diff
-     function TD(DD, JD) {
-       return null !== bD(DD, JD)
+     function wI(II) {
+       rI = II
```

#### 40. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L671-L673` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L601-L602) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L671-L673)

```diff
-     function iD(DD, JD) {
-       const FD = bD(DD, JD);
-       FD && (ID(DD).delete(FD), LD())
+     function MI() {
+       return rI
```

#### 41. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L677-L680` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L606) · [Before (L677-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L677-L680)

```diff
-       ZD(DD), "welcome" === DD && nD("welcome").forEach((DD => {
-         const JD = zD[DD];
-         JD && fD(JD)
-       })), LD()
+       mI = II
```

#### 42. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L683-L687` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L609-L610) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L683-L687)

```diff
-     function KD(DD) {
-       rD = {
-         name: DD,
-         stepsDone: new Set
-       }, LD()
+     function xI() {
+       return mI
```

#### 43. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L691` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L614-L615) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L691)

```diff
-       (rD || 0 !== yD.size || 0 !== hD.size) && (rD = null, yD.clear(), hD.clear(), LD())
+       var II, JI;
+       return !0 === (null === (II = rI) || void 0 === II || null === (JI = II.currentViewer) || void 0 === JI ? void 0 : JI.inPlayback)
```

#### 44. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L694-L696` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L632-L633) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L694-L696)

```diff
-     function YD(DD, JD) {
-       const FD = JD ? DD : eD === DD ? null : eD;
-       FD !== eD && (eD = FD, LD())
+     function gI(II) {
+       return void 0 === II ? -1 : rI.indexOf(II)
```

#### 45. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L700` → after: `L637-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L637-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L637-L658) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L700)

```diff
-       GD.has(DD) === JD && (JD ? GD.delete(DD) : GD.add(DD), LD())
+       return gI(JI) > gI(II) ? JI : II
+     }
+   },
+   9704: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI,
+       d: () => mI,
+       f: () => gI,
+       h: () => MI
+     });
+     const pI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
+         length: 10
+       }, ((II, JI) => `Digit${JI}`)), ...Array.from({
+         length: 12
+       }, ((II, JI) => `F${JI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L704-L706` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L663) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L704-L706)

```diff
-       return BD.add(DD), () => {
-         BD.delete(DD)
-       }
+       return /^Key[A-Z]$/.test(II) ? "letter" : /^(Digit|Numpad)\d$/.test(II) ? "digit" : EI.has(II) ? "symbol" : null
```

#### 47. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L708-L709` → after: `L665-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L665-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/173.js#L665-L670) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/173.js#L708-L709)

```diff
-   },
-   9366: () => {}
+     const wI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+ 
+     function MI(II) {
+       return 1 << wI.indexOf(II)
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174, 175];
+ export const ids = [174];
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   9403: (DD, JD, FD) => {
+   9729: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L6)

```diff
-       b: () => sD
+       d: () => gI,
+       e: () => wI
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L9-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L8)

```diff
-     var kD = FD(1349);
+     var pI = iI(5093),
+       rI = iI(4115),
+       mI = iI(5273),
+       EI = iI(1453);
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L13` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L16) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L12-L13)

```diff
-         href: JD,
-         children: FD
+         item: JI
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L70` → after: `L18-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L18-L42) · [Before (L15-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L15-L70)

```diff
-       return (0, kD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: JD,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FD, " ", (0, kD.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
-     }
-   },
-   9399: (DD, JD, FD) => {
-     FD.d(JD, {
-       WorldCodeAiChatGptNotice: () => eD,
-       WorldCodeAiDeepSeekNotice: () => tD,
- ... (40 more removed lines; see GitHub link above)
+       if ("giftVoucher" === JI.kind) {
+         const II = (0, pI.e)(JI.pack);
+         return null === II ? null : (0, EI.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: II,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const iI = function(II) {
+         switch (II.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: II.multiplier
+             };
+           case "gameGold":
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L74-L86` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L46-L66) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L74-L86)

```diff
-     function eD() {
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: dD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: uD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function wI(II, JI) {
+       switch (II.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, rI.h)(II.pack), detail: JI("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: JI("metaInventory:xpBoostTitle", {
+               multiplier: II.multiplier
+             }), detail: JI("metaInventory:xpBoostDetail", {
+               minutes: II.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L89` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L69) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L89)

```diff
-   9391: (DD, JD, FD) => {
+   9714: (II, JI, iI) => {
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L93` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L73) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L93)

```diff
-     const kD = 36;
+     iI(9720);
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L95-L105` → after: `L75-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L75-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L75-L97) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L95-L105)

```diff
-       UD = FD(1447),
-       xD = FD(791),
-       dD = FD(877),
-       uD = FD(1862),
-       pD = FD(1710),
-       zD = FD(18),
-       jD = FD(2235),
-       tD = FD(5484),
-       eD = FD(5488),
-       yD = FD(5858),
-       hD = FD(1349);
+       rI = iI(2089),
+       mI = iI(805),
+       EI = iI(2679),
+       gI = iI(9727),
+       wI = iI(1566),
+       MI = iI(2253),
+       uI = iI(1908),
+       xI = iI(2021),
+       kI = iI(2083),
+       eI = iI(2008),
+       PI = iI(6638),
+       DI = iI(7113),
+       LI = iI(1481),
+       XI = iI(6729),
+       HI = iI(1630),
+       qI = iI(2243),
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L109` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L101-L102) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L109)

```diff
-         allowsPersonalizedAds: JD
+         item: JI,
+         close: iI
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L111-L204` → after: `L104-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L104-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L104-L136) · [Before (L111-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L111-L204)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, hD.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, hD.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, hD.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, hD.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "Type of Cookie"
- ... (78 more removed lines; see GitHub link above)
+       const {
+         t: rI
+       } = (0, wI.D)(), {
+         userContext: mI
+       } = (0, LI.b)(), {
+         friends: EI
+       } = (0, qI.l)(), gI = (0, pI.useMemo)((() => (0, qI.f)(EI).slice(0, 5)), [EI]), [xI, kI] = (0, pI.useState)(""), [PI, DI] = (0, pI.useState)(null), [XI, hI] = (0, pI.useState)(null), FI = (0, pI.useRef)(null), NI = async II => {
+         const pI = II.trim();
+         if ("" === pI || null !== PI) return;
+         DI(pI), hI(null);
+         const EI = await (0, nI.e)(mI, JI.id, pI);
+         if (DI(null), "gifted" === EI) return MI.k.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: pI
+           }
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L208-L220` → after: `L143-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L143-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L143-L177) · [Before (L208-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L208-L220)

```diff
-         }), (0, hD.jsx)("h3", {
-           children: "4.3 Managing Cookies"
-         }), (0, hD.jsx)("p", {
-           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
-         }), (0, hD.jsxs)("ul", {
-           children: [(0, hD.jsx)("li", {
-             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
-           }), (0, hD.jsx)("li", {
-             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
-           }), (0, hD.jsx)("li", {
-             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
-           }), (0, hD.jsx)("li", {
-             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+         }), gI.map((II => II.isError ? null : (0, CI.jsx)(KI.f, {
+           playerSocialPreview: II,
+           isFriend: !0,
+           hideFriendBadge: !0,
+           opensProfileCard: !1,
+           children: (0, CI.jsx)(eI.g, {
+             disabled: null !== PI,
+             loading: PI === II.name,
+             onClick: () => {
+               NI(II.name)
+             },
+             children: rI("metaInventory:gift")
+           })
+         }, II.name))), (0, CI.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, CI.jsx)(yI.e, {
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L226-L584` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L189-L196) · [Before (L226-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L226-L584)

```diff
-     function GD(DD) {
-       let {
-         allowsPersonalizedAds: JD
-       } = DD;
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, hD.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, hD.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, hD.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
- ... (343 more removed lines; see GitHub link above)
+     function AI(II, JI, iI) {
+       if (null === II.expiresAt) return JI("metaInventory:noExpiry");
+       if (II.expiresAt <= iI) return JI("metaInventory:expired");
+       const pI = (0, NI.d)(Math.ceil((II.expiresAt - iI) / 6e4));
+       return "blockPass" === II.source ? JI("metaInventory:expiresWithSeason", {
+         time: pI
+       }) : JI("metaInventory:expiresIn", {
+         time: pI
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L587` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L199-L200) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L587)

```diff
-     var BD = FD(9399);
+     var VI = iI(9736),
+       bI = iI(9743);
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L591` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L204-L206) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L591)

```diff
-         allowsPersonalizedAds: JD
+         item: JI,
+         busy: iI,
+         onAct: pI
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L593-L1509` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L208-L211) · [Before (L593-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L593-L1509)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, hD.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, hD.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "What They Collect"
- ... (901 more removed lines; see GitHub link above)
+       const {
+         t: rI
+       } = (0, wI.D)(), mI = () => {
+         pI(JI)
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1511-L1514` → after: `L213-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L213-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L213-L229) · [Before (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1511-L1514)

```diff
-     new Set;
- 
-     function nD(DD, JD) {
-       return DD.replace(/^the /, "").localeCompare(JD.replace(/^the /, ""))
+       switch (JI.kind) {
+         case "xpBoost":
+           return (0, CI.jsx)(eI.p, {
+             className: "MetaInventoryItemAction",
+             disabled: iI,
+             onClick: mI,
+             children: rI("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, CI.jsx)(eI.g, {
+             className: "MetaInventoryItemAction",
+             disabled: iI,
+             onClick: mI,
+             children: rI("giftVoucher" === JI.kind ? "metaInventory:gift" : "metaInventory:claim")
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1516-L1518` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L231) · [Before (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1516-L1518)

```diff
-     const qD = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
-     });
+     const GI = new Set;
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1520` → after: `L233-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L233-L239) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1520)

```diff
-     function ID() {
+     function jI(II) {
+       let {
+         stack: JI,
+         busy: iI,
+         newIds: rI,
+         onAct: mI
+       } = II;
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1522-L1674` → after: `L241-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L241-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L241-L260) · [Before (L1522-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1522-L1674)

```diff
-         countries: DD,
-         subdivisions: JD
-       } = function(DD) {
-         const JD = [],
-           FD = [];
-         for (const [kD, sD] of Object.entries(SD))
-           if ("bySubdivision" === sD.status) {
-             const JD = Object.entries(fD).filter((JD => {
-               let [FD, sD] = JD;
-               return FD.startsWith(`${kD}-`) && DD(sD)
-             })).map((DD => {
-               let [, JD] = DD;
-               return JD.name
-             }));
-             JD.length > 0 && FD.push({
-               country: sD.name,
- ... (137 more removed lines; see GitHub link above)
+         t: EI
+       } = (0, wI.D)(), [gI, MI] = (0, pI.useState)(!1), [uI] = JI.items, xI = JI.items.some((II => rI.has(II.id))), {
+         title: kI,
+         detail: PI
+       } = (0, cI.e)(uI, EI), DI = () => {
+         MI((II => !II))
+       };
+       return (0, CI.jsxs)("div", {
+         className: "MetaInventoryItem",
+         onClick: DI,
+         children: [xI && (0, CI.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: EI("metaInventory:new")
+         }), (0, CI.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, CI.jsx)(cI.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1676-L1690` → after: `L262-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L262-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L262-L278) · [Before (L1676-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1676-L1690)

```diff
-         }), (0, hD.jsx)("p", {
-           children: "Sale and Sharing of Personal Information: Our advertising partners listed in section 3.3 may collect identifiers and internet or other electronic network activity information through cookies and similar technologies on our website to deliver and measure ads.  … [truncated]
-         }), (0, hD.jsx)("p", {
-           children: "Under the CCPA, you have the right to:"
-         }), (0, hD.jsxs)("ul", {
-           children: [(0, hD.jsx)("li", {
-             children: "Know: Request the categories and specific pieces of personal information we have collected about you, and how we use and disclose it."
-           }), (0, hD.jsx)("li", {
-             children: "Delete: Request the deletion of personal information we have collected from you."
-           }), (0, hD.jsx)("li", {
-             children: "Correct: Ask us to correct inaccurate personal information we hold about you."
-           }), (0, hD.jsx)("li", {
-             children: "Opt Out of Sale or Sharing: Opt out of the sale or sharing of your personal information."
-           }), (0, hD.jsx)("li", {
-             children: "Non-Discrimination: Exercise any of these rights without being treated differently by us."
+         }), (0, CI.jsxs)("div", {
+           ...(0, eI.fb)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": gI,
+           className: "MetaInventoryItemText",
+           onClick: II => {
+             II.stopPropagation(), DI()
+           },
+           children: [(0, CI.jsx)("div", {
+             className: "MetaInventoryItemTitle",
+             children: kI
+           }), (0, CI.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: PI
+           }), gI && (0, CI.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1692-L1696` → after: `L280-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L280-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L280-L289) · [Before (L1692-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1692-L1696)

```diff
-         }), (0, hD.jsxs)("p", {
-           children: ["To opt out of the sale or sharing of your personal information, use the \u201cDo Not Sell My Personal Information\u201d link shown to California visitors in the footer of our home page and at the top of this Privacy Policy, or email us at", " ", (0, hD.jsx)( … [truncated]
-             href: "mailto:privacy@bloxd.io",
-             children: "privacy@bloxd.io"
-           }), ". To exercise your other rights, contact us as described in section 8.3. You may also ask an authorized agent to make a request on your behalf; we may ask the agent for proof of your permission and ask you to verify your identity with us."]
+         }), (0, CI.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: II => {
+             II.stopPropagation()
+           },
+           children: (0, CI.jsx)(WI, {
+             item: uI,
+             busy: iI,
+             onAct: mI
+           })
```

#### 24. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1703` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L296) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1703)

```diff
-         section: JD
+         boost: JI
```

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1705-L1740` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L298-L306) · [Before (L1705-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1705-L1740)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsxs)("h3", {
-           children: [JD, " The AI Helper in the Code Editor"]
-         }), (0, hD.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, hD.jsxs)("ul", {
-           children: [(0, hD.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: BD.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, hD.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, hD.jsxs)("li", {
-             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
-               href: BD.o,
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: iI
+       } = (0, wI.D)();
+       return (0, CI.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: iI("metaInventory:running", {
+           multiplier: JI.multiplier,
+           minutes: Math.max(1, Math.ceil(JI.endsInMs / 6e4))
+         })
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1746` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L312-L317) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1746)

```diff
-         section: JD
+         title: JI,
+         stacks: iI,
+         busy: pI,
+         newIds: rI,
+         onAct: mI,
+         note: EI
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1748-L1831` → after: `L319-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L319-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L319-L331) · [Before (L1748-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1748-L1831)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "What They Do"
- ... (68 more removed lines; see GitHub link above)
+       return 0 === iI.length ? null : (0, CI.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, CI.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [JI, EI]
+         }), (0, CI.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: iI.map((II => (0, CI.jsx)(jI, {
+             stack: II,
+             busy: pI,
+             newIds: rI,
+             onAct: mI
+           }, II.key)))
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1839` → after: `L339-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L339-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L339-L408) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1839)

```diff
-       } = (0, UD.I)(), JD = !(0, dD.shouldUseUkPrivacyPolicy)(), FD = eD.b ? "2.7" : "2.5";
+       } = (0, wI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
+         userContext: HI,
+         isUserContextUpdating: qI
+       } = (0, LI.b)(), ZI = (0, nI.z)(HI), KI = (0, nI.l)(), [yI, cI] = (0, pI.useState)(!1);
+       (0, pI.useEffect)((() => {
+         EI.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), (0, VI.d)()
+       }), [iI.key]);
+       const NI = () => {
+         const II = (0, kI.getPreviousLocation)();
+         null === II || II.startsWith("/play") ? JI((0, mI.i)({
+           name: HI.getPlayerName()
+         })) : JI(-1)
+       };
+       (0, DI.b)(NI);
+ ... (54 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1841` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L410) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1841)

```diff
-         className: "LegalText",
+         className: "MetaInventoryPage",
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1843-L1847` → after: `L412-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L412-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L412-L417) · [Before (L1843-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1843-L1847)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: DD("homePage:privacyPolicy")
-         }), (0, hD.jsx)("p", {
-           children: (0, hD.jsxs)("em", {
-             children: ["Last updated: ", tD.h.toLocaleDateString()]
+           className: "MetaInventoryPageBackground",
+           children: (0, CI.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${gI})`
+             }
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1849-L1985` → after: `L419-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L419-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L419-L479) · [Before (L1849-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1849-L1985)

```diff
-         }), (0, hD.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, hD.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, hD.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, hD.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
-         }), (0, hD.jsx)(GD, {
-           allowsPersonalizedAds: JD
-         }), eD.b && (0, hD.jsxs)(hD.Fragment, {
-           children: [(0, hD.jsx)(cD, {}), (0, hD.jsx)(CD, {})]
-         }), (0, hD.jsx)(VD, {
-           section: FD
-         }), (0, hD.jsx)("h2", {
-           children: "3. Third-Party Data Use"
- ... (121 more removed lines; see GitHub link above)
+         }), (0, CI.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, CI.jsx)(PI.d, {
+             onClick: NI,
+             children: II("general:back")
+           })
+         }), (0, CI.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, CI.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, CI.jsx)(XI.c, {}), II("metaInventory:title")]
+           }), dI && (0, CI.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, CI.jsx)(xI.d, {})
+           }), null === ZI && !dI && (0, CI.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+ ... (45 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1999-L2015` → after: `L499-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L499-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L499-L512) · [Before (L1999-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L1999-L2015)

```diff
-       const {
-         adMobPrivacyOptionsRequired: DD
-       } = (0, zD.p)(["adMobPrivacyOptionsRequired"]);
-       if (!DD) return null;
-       return (0, hD.jsx)(uD.h, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await jD.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (DD) {
-               console.error("Failed to open AdMob privacy options:", DD)
-             }
-           })()
-         },
-         children: "Manage Privacy Choices"
- ... (1 more removed lines; see GitHub link above)
+       const II = (0, mI.f)();
+       if (function() {
+           const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
+           return (0, pI.useEffect)((() => {
+             const II = () => {
+               JI(gI.NotificationProvider.hasPopup())
+             };
+             return II(), gI.NotificationProvider.subscribePopupChanges(II)
+           }), []), II
+         }()) return "other";
+       if (0 === II.length) return null;
+       if ((0, EI.l)(II)) return "hub";
+       const JI = (0, EI.r)(II);
+       return JI === rI.r.SETTINGS ? "settings" : JI === rI.r.SEASON_PASS && (0, wI.C)() ? "blockPass" : "other"
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2019-L2034` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/174.js#L516-L517) · [Before (L2019-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/174.js#L2019-L2034)

```diff
-       return (0, sD.useEffect)((() => {
-         const DD = window.location.hash.slice(1);
-         var JD;
-         "" !== DD && (null === (JD = document.getElementById(DD)) || void 0 === JD || JD.scrollIntoView())
-       }), []), (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, xD.isDiscordClient)() && (0, hD.jsx)(hD.Fragment, {
-           children: (0, hD.jsx)(uD.h, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, pD.m)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, hD.jsx)(iD, {}), (0, hD.jsx)(yD.c, {
-           className: "PrivacyPolicyLinks"
-         }), (0, hD.jsx)(TD, {})]
+       mI.b.close({
+         gameState: "landingPage"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   9399: (DD, JD, FD) => {
+   9729: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L10-L13` → after: `L7-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L7-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L7-L241) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L10-L13)

```diff
-       h: () => zD,
-       j: () => pD,
-       k: () => uD,
-       o: () => dD
+       e: () => wI
+     });
+     var pI = iI(5093),
+       rI = iI(4115),
+       mI = iI(5273),
+       EI = iI(1453);
+ 
+     function gI(II) {
+       let {
+         item: JI
+       } = II;
+       if ("giftVoucher" === JI.kind) {
+         const II = (0, pI.e)(JI.pack);
+         return null === II ? null : (0, EI.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: II,
+ ... (219 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L22` → after: `L243-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L243-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L243-L741) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L15-L22)

```diff
-     var kD = FD(1447),
-       sD = FD(9403),
-       UD = FD(1349);
-     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dD = "https://openai.com/policies/terms-of-use/",
-       uD = "https://openai.com/policies/privacy-policy/",
-       pD = "https://openai.com/enterprise-privacy/",
-       zD = "https://legal.mistral.ai/terms/privacy-policy";
+     var pI = iI(66),
+       rI = iI(2089),
+       mI = iI(805),
+       EI = iI(468),
+       gI = iI(2207),
+       wI = iI(1630),
+       MI = iI(2114),
+       uI = iI(2066),
+       xI = iI(5596);
+     const kI = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var eI = iI(1477),
+       PI = iI(2200),
+       DI = iI(1481),
+ ... (483 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L27` → after: `L769-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L769-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L769-L915) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L27)

```diff
-       } = (0, kD.I)();
+       } = (0, XI.D)(), rI = gJ(), mI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.tags.filter(JJ)) && void 0 !== JI ? JI : [];
+       return iI && 0 !== mI.length ? (0, bI.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, bI.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: pI("homePage:profileTagsTitle")
+         }), (0, bI.jsx)("div", {
+           className: "PlayerProfileTagsList",
+           children: mI.map((II => {
+             const JI = rI(II);
+             return (0, bI.jsx)("button", {
+               type: "button",
+               className: NI()("PlayerProfileTag", EJ[iJ(II).rarity]),
+               onClick: () => {
+                 var JI;
+                 rJ.NotificationProvider.showCustomPopup({
+ ... (131 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L29-L34` → after: `L917-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L917-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L917-L942) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L29-L34)

```diff
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: pD,
-           children: DD("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: zD,
-           children: DD("aiHelperSafetyCheck:privacyPolicy")
+         children: [(0, bI.jsxs)("div", {
+           className: "PlayerProfilePrivacyHeading",
+           children: [(0, bI.jsx)("div", {
+             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
+             children: pI("friendsFeed:privacyTitle")
+           }), (0, bI.jsx)("div", {
+             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
+             children: pI("friendsFeed:privacySubtitle")
+           })]
+         }), (0, bI.jsx)(hJ, {
+           labelKey: "friendsFeed:privacyPlays",
+           className: "PlayerProfilePrivacySectionLongOptions",
+           values: xJ.h,
+           valueLabelKeys: HJ,
+           value: JI.ffPlays,
+           onChange: II => {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L42-L46` → after: `L1057-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1057-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L1057-L1094) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L42-L46)

```diff
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
-           href: xD,
-           children: DD("superBotXd:deepSeekPrivacyPolicy")
+       } = (0, XI.D)(), {
+         userContext: JI
+       } = (0, DI.b)(), iI = (0, NJ.z)(JI);
+       if (null === iI || 0 === iI.items.length) return null;
+       const pI = (0, CJ.b)(iI.items),
+         rI = function(II) {
+           return II.items.filter((II => II.isNew)).length
+         }(iI) > 0;
+       return (0, bI.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, bI.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, bI.jsx)(cJ.c, {}), II("metaInventory:title")]
+         }), (0, bI.jsxs)(KI.LinkPreserveSearch, {
+           className: "MetaInventoryProfileRowLink",
+           to: FJ.d,
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L54-L61` → after: `L1256-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L1256-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/175.js#L1256-L1788) · [Before (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/175.js#L54-L61)

```diff
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: dD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: uD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
+       } = (0, XI.D)(), AI = (0, eI.w)(), {
+         playerName: VI,
+         playerUrlName: GI
+       } = (0, rI.A)(), jI = (0, rI.r)(), oI = (0, mI.e)(jI.pathname), sI = oI && ("urlId" in oI ? `urlId:${oI.urlId}` : `name:${oI.lowerCaseName}`), TI = (0, pI.useRef)(sI);
+       TI.current = sI;
+       const {
+         userContext: dI,
+         isUserContextUpdating: aI
+       } = (0, DI.b)(), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), QI = (0, pI.useRef)(null), UI = (0, pI.useRef)(!1), lI = (0, pI.useRef)(null), zI = (0, pI.useRef)((0, EI.nc)(Ii)), [BI, IJ] = (0, pI.useState)((() => {
+         const II = oI && cI.b.peek(dI, oI);
+         return II ? {
+           status: "loaded",
+           profile: II,
+           playerKey: sI
+         } : {
+           status: "loading"
+ ... (517 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [175, 176, 722];
+ export const ids = [176];
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L4-L167) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   9403: (DD, JD, FD) => {
+   38565: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       MetaInventoryTutorial: () => AI
+     });
+     iI(9720);
+     var pI = iI(66),
+       rI = iI(88),
+       mI = iI(2089),
+       EI = iI(12),
+       gI = iI(12277),
+       wI = iI(1566),
+       MI = iI(2008),
+       uI = iI(1868),
+       xI = iI(38574),
+       kI = iI(1481),
+       eI = iI(6729),
+ ... (148 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L169-L170) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       b: () => sD
+       d: () => uI,
+       g: () => MI
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8` → after: `L172-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L172-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L172-L230) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L8)

```diff
-     var kD = FD(1349);
+     var pI = iI(66),
+       rI = iI(453),
+       mI = iI(1429),
+       EI = iI(1441),
+       gI = iI(1857),
+       wI = iI(5422);
+ 
+     function MI() {
+       const II = (0, mI.f)();
+       if (function() {
+           const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
+           return (0, pI.useEffect)((() => {
+             const II = () => {
+               JI(gI.NotificationProvider.hasPopup())
+             };
+             return II(), gI.NotificationProvider.subscribePopupChanges(II)
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L12` → after: `L234-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L234-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L234-L361) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L12)

```diff
-         href: JD,
+         tutorial: JI,
+         step: iI,
+         enabled: pI = !0
+       } = II;
+       const rI = PI(JI);
+       return pI && rI === iI
+     }
+ 
+     function XI(II, JI) {
+       const iI = (0, kI.n)(II),
+         pI = iI.indexOf(JI);
+       return !iI.slice(pI + 1).some((JI => (0, kI.t)(II, JI)))
+     }
+ 
+     function HI(II, JI, iI, pI) {
+       let {
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L15-L22` → after: `L364-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L364-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L364-L454) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L15-L22)

```diff
-       return (0, kD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: JD,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FD, " ", (0, kD.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
+       const {
+         getArrowProps: PI,
+         getTooltipProps: DI,
+         setTooltipRef: LI,
+         setTriggerRef: XI,
+         update: HI
+       } = (0, gI.b)({
+         placement: iI,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, xI]
+       });
+       (0, mI.useLayoutEffect)((() => {
+         XI(JI)
+ ... (75 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L27` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L474) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L27)

```diff
-   9399: (DD, JD, FD) => {
+   12277: (II, JI, iI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L33` → after: `L477-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L477-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L477-L554) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L33)

```diff
-       h: () => zD,
+       f: () => kI,
+       g: () => rI.g,
+       h: () => rI.h,
+       k: () => rI.j,
+       n: () => rI.m
+     });
+     var pI = iI(3227),
+       rI = iI(1653);
+     const mI = II => {
+         const JI = [];
+         let iI = II;
+         for (; iI && iI !== document.body;) {
+           const II = getComputedStyle(iI).zIndex;
+           "auto" !== II && JI.push(Number(II) || 0), iI = iI.parentElement
+         }
+         return JI.reverse()
+ ... (62 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L36` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L557-L561) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L36)

```diff
-       o: () => dD
+       n: () => KI,
+       o: () => bI,
+       q: () => VI,
+       t: () => nI,
+       x: () => jI
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L38-L45` → after: `L563-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L563-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L563-L588) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L38-L45)

```diff
-     var kD = FD(1447),
-       sD = FD(9403),
-       UD = FD(1349);
-     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dD = "https://openai.com/policies/terms-of-use/",
-       uD = "https://openai.com/policies/privacy-policy/",
-       pD = "https://openai.com/enterprise-privacy/",
-       zD = "https://legal.mistral.ai/terms/privacy-policy";
+     var pI = iI(32);
+     const rI = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       gI = mI.filter((II => "docsButton" !== II)),
+       wI = EI.filter((II => "aiHelperButton" !== II)),
+       MI = "codeEditorTutorials",
+       uI = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       xI = {
+         welcome: "welcomeComplete",
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L48-L59` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L591-L593) · [Before (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L48-L59)

```diff
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: pD,
-           children: DD("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: zD,
-           children: DD("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       HI.forEach((II => {
+         II()
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L63-L71` → after: `L597-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L597-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L597-L687) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L63-L71)

```diff
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
-           href: xD,
-           children: DD("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       if (!kI) {
+         const II = pI.g.getItem(MI);
+         kI = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof II && null !== II ? II : {}
+         }
+       }
+       return kI
+     }
+ 
+     function ZI(II) {
+       const JI = hI();
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L75-L88` → after: `L691-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L691-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/176.js#L691-L709) · [Before (L75-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/176.js#L75-L88)

```diff
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: dD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: uD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
-     }
-   }
+       (LI || 0 !== PI.size || 0 !== DI.size) && (LI = null, PI.clear(), DI.clear(), qI())
+     }
+ 
+     function oI(II, JI) {
+       const iI = JI ? II : eI === II ? null : eI;
+       iI !== eI && (eI = iI, qI())
+     }
+ 
+     function fI(II, JI) {
+       XI.has(II) === JI && (JI ? XI.delete(II) : XI.add(II), qI())
+     }
+ 
+     function sI(II) {
+       return HI.add(II), () => {
+         HI.delete(II)
+       }
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   9406: (DD, JD, FD) => {
+   9747: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L9` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/177.js#L8-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/177.js#L8-L9)

```diff
-     var kD = FD(1447),
-       sD = FD(1349);
+     var pI = iI(66),
+       rI = iI(2089),
+       mI = iI(805),
+       EI = iI(2679),
+       gI = iI(1429),
+       wI = iI(9727),
+       MI = iI(1566),
+       uI = iI(1908),
+       xI = iI(2021),
+       kI = iI(2083),
+       eI = iI(2008),
+       PI = iI(7113),
+       DI = iI(1481),
+       LI = iI(9754),
+       XI = iI(9765),
+       HI = iI(1453);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L14-L16` → after: `L31-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L31-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/177.js#L31-L60) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/177.js#L14-L16)

```diff
-       } = (0, kD.I)();
-       return (0, sD.jsxs)("div", {
-         className: "LegalText",
+       } = (0, MI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
+         userContext: LI,
+         isUserContextUpdating: qI
+       } = (0, DI.b)(), {
+         feed: hI,
+         answer: KI,
+         refetch: yI
+       } = (0, XI.l)(LI, qI ? null : XI.i);
+       (0, pI.useEffect)((() => {
+         EI.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), gI.b.close({
+           gameState: "landingPage"
+         })
+       }), [iI.key]);
+       const cI = (0, mI.i)({
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L18-L22` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/177.js#L62-L67) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/177.js#L18-L22)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: DD("homePage:termsOfService")
-         }), (0, sD.jsx)("p", {
-           children: (0, sD.jsx)("em", {
-             children: "Last updated: December 14, 2026"
+           className: "FriendsFeedPageBackground",
+           children: (0, HI.jsx)("div", {
+             className: "FriendsFeedPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${wI})`
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L24-L45` → after: `L69-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L69-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/177.js#L69-L90) · [Before (L24-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/177.js#L24-L45)

```diff
-         }), (0, sD.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, sD.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, sD.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, sD.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, sD.jsx)("p", {
-           children: (0, sD.jsxs)("ul", {
-             children: [(0, sD.jsx)("li", {
-               children: '"Account" means the account you create to access the Services.'
-             }), (0, sD.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, sD.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
- ... (6 more removed lines; see GitHub link above)
+         }), (0, HI.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, HI.jsx)(eI.e, {
+             onClick: nI,
+             children: II("general:back")
+           })
+         }), (0, HI.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, HI.jsx)("h1", {
+             className: "FriendsFeedPageTitle FullyFancyText",
+             children: II("friendsFeed:title")
+           }), "failed" === KI && (0, HI.jsxs)("div", {
+             className: "FriendsFeedPageMessage",
+             children: [(0, HI.jsx)(uI.d, {
+               name: "face-dizzy"
+             }), (0, HI.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L47-L98` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/177.js#L92-L96) · [Before (L47-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/177.js#L47-L98)

```diff
-           })
-         }), (0, sD.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, sD.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, sD.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, sD.jsx)("p", {
-           children: (0, sD.jsxs)("ul", {
-             children: [(0, sD.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, sD.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
-             })]
-           })
-         }), (0, sD.jsx)("h3", {
- ... (36 more removed lines; see GitHub link above)
+           }), "waiting" === KI && (0, HI.jsx)("div", {
+             className: "FriendsFeedPageMessage",
+             children: (0, HI.jsx)(xI.d, {})
+           }), hI && hI.entries.length > 0 && (0, HI.jsx)(ZI, {
+             feed: hI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   9415: (DD, JD, FD) => {
+   44112: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L8-L27` → after: `L9-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L9-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/178.js#L9-L303) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/178.js#L8-L27)

```diff
-     var kD = FD(1875),
-       sD = FD(66),
-       UD = FD(121),
-       xD = FD(1952),
-       dD = FD(412),
-       uD = FD(414),
-       pD = FD(2578);
-     const zD = new URL(dD.n[uD.e.PRODUCTION]).origin;
-     var jD = FD(1349);
- 
-     function tD() {
-       const DD = (0, xD.u)();
-       return (0, sD.useEffect)((() => {
-         const JD = UD.currentUrl.getSearchParam("code");
-         UD.currentUrl.removeSearchParam("code"), null === JD && (console.error("No authorization code found in the URL"), window.close());
-         const FD = {
- ... (4 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(468),
+       gI = iI(805),
+       wI = iI(4581),
+       MI = iI(2114),
+       uI = iI(1566),
+       xI = iI(5220),
+       kI = iI(1639),
+       eI = iI(4325),
+       PI = iI(2987),
+       DI = iI(2083),
+       LI = iI(1908),
+       XI = iI(1477),
+       HI = iI(9754),
+ ... (279 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L29-L39` → after: `L305-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L305-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/178.js#L305-L535) · [Before (L29-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/178.js#L29-L39)

```diff
-           null === (kD = window.opener) || void 0 === kD || kD.postMessage(FD, DD)
-         }
-         var sD;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, jD.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, jD.jsx)(kD.c, {
-           showFace: !0,
-           loading: !0
+           return null !== (JI = null === wI || void 0 === wI ? void 0 : wI.getFriendsFeedAchievementTitle(II)) && void 0 !== JI ? JI : null
+         },
+         formatMinutes: xI.d
+       })), [gI.code, wI]), DI = JI.viewerName.toLowerCase(), LI = (0, HI.i)(iI), hI = (0, uI.m)(gI.code, "friendsFeed:today"), KI = (0, XI.w)();
+       return (0, ZI.jsx)(kI.d, {
+         level: 2,
+         surface: "panel",
+         className: mI()("PlayerProfileFriendsFeedList", {
+           PlayerProfileFriendsFeedListPortrait: KI
+         }),
+         children: LI.map((II => (0, ZI.jsxs)("div", {
+           className: "PlayerProfileFriendsFeedDay",
+           children: [(0, ZI.jsx)("div", {
+             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
+             children: (0, HI.d)(EI, hI, II.dayStart, eI)
+           }), (0, ZI.jsx)("ul", {
+ ... (215 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L2)

```diff
- export const ids = [179];
+ export const ids = [179, 180];
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   9422: (DD, JD, FD) => {
+   9795: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => rI
+     });
+     var pI = iI(1453);
+ 
+     function rI(II) {
+       let {
+         href: JI,
+         children: iI
+       } = II;
+       return (0, pI.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JI,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L34` → after: `L95-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L95-L105) · [Before (L9-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L9-L34)

```diff
-       sD = FD(1952),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(414),
-       uD = FD(7637),
-       pD = FD(1788),
-       zD = FD(1942),
-       jD = FD(6774),
-       tD = FD(1862),
-       eD = FD(6352),
-       yD = FD(5051),
-       hD = FD(6780),
-       rD = FD(2204),
-       GD = FD(6770),
-       BD = FD(1385),
-       LD = FD(1324),
- ... (10 more removed lines; see GitHub link above)
+       mI = iI(1566),
+       EI = iI(870),
+       gI = iI(958),
+       wI = iI(2008),
+       MI = iI(1821),
+       uI = iI(12),
+       xI = iI(2358),
+       kI = iI(5755),
+       eI = iI(5760),
+       PI = iI(6128),
+       DI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L38-L41` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L109) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L38-L41)

```diff
-         pack: JD,
-         view: FD,
-         favourite: kD,
-         notice: sD
+         allowsPersonalizedAds: JI
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L43-L85` → after: `L111-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L111-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L111-L149) · [Before (L43-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L43-L85)

```diff
-       const {
-         width: UD,
-         height: dD
-       } = uD.w.thumb, {
-         live: jD
-       } = JD;
-       return (0, bD.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, bD.jsxs)(VD.e, {
-           level: 3,
-           size: "medium",
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: [(0, bD.jsxs)(zD.LinkPreserveSearch, {
-             to: (0, CD.eb)(JD.packId),
- ... (27 more removed lines; see GitHub link above)
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, DI.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, DI.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, DI.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, DI.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L87-L97` → after: `L151-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L151-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L151-L205) · [Before (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L87-L97)

```diff
-           }), jD && (0, bD.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, bD.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, bD.jsx)(pD.e, {
-                 name: "download"
-               }), (0, cD.N)(jD.downloads)]
-             }), kD && (0, bD.jsx)(tD.z, {
-               onClick: kD.onToggle,
-               isLiked: !0 === kD.isFavourite,
-               isLoading: null === kD.isFavourite
+           }), (0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Analytical Cookies"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Help us understand how players use the site by collecting anonymized data (e.g., pages visited)."
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Tracking the number of visitors or identifying popular game features."
+               })
+             })]
+           }), (0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L100` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L208-L222) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L100)

```diff
-         })
+         }), (0, DI.jsx)("h3", {
+           children: "4.3 Managing Cookies"
+         }), (0, DI.jsx)("p", {
+           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
+         }), (0, DI.jsxs)("ul", {
+           children: [(0, DI.jsx)("li", {
+             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
+           }), (0, DI.jsx)("li", {
+             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
+           }), (0, DI.jsx)("li", {
+             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
+           }), (0, DI.jsx)("li", {
+             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+           })]
+         })]
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L107-L112` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L228) · [Before (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L107-L112)

```diff
-         results: JD,
-         loading: FD,
-         failed: kD,
-         onRetry: sD,
-         view: UD,
-         previewView: dD
+         allowsPersonalizedAds: JI
```

#### 9. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L114-L128` → after: `L230-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L230-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L230-L309) · [Before (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L114-L128)

```diff
-       const {
-         t: uD
-       } = (0, qD.I)(), pD = (0, iD.j)(), zD = Date.now(), jD = null === JD ? 0 : "owned" === JD.kind ? JD.packs.length : JD.page.results.length;
-       return (0, bD.jsxs)("div", {
-         className: xD()("ShaderPackBrowseResults", {
-           Loading: FD && null !== JD
-         }),
-         children: [FD && null === JD && (0, bD.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, bD.jsx)(ID.c, {})
-         }), kD && (0, bD.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [uD("shaderPackListing:loadFailed"), (0, bD.jsx)(tD.h, {
-             onClick: sD,
-             children: uD("general:tryAgain")
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, DI.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, DI.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, DI.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, DI.jsx)("td", {
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L130-L158` → after: `L311-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L311-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L311-L583) · [Before (L130-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L130-L158)

```diff
-         }), "listing" === (null === JD || void 0 === JD ? void 0 : JD.kind) && jD > 0 && (0, bD.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: JD.page.results.map((DD => (0, bD.jsx)(TD, {
-             pack: {
-               packId: DD.packId,
-               name: DD.name,
-               live: DD
-             },
-             view: dD,
-             favourite: {
-               isFavourite: pD.isFavourite(DD.packId),
-               onToggle: () => {
-                 pD.toggle(DD.packId)
-               }
-             }
-           }, DD.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), (0, DI.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, DI.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, DI.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", pI, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, DI.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, DI.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, DI.jsxs)("ul", {
+           children: [(0, DI.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, DI.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, DI.jsx)("li", {
+ ... (257 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L164-L181` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L590-L591) · [Before (L164-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L164-L181)

```diff
-       return "mine" === DD.section ? "shaderPackListing:noOwnPacks" : (0, CD.z)(DD) ? "general:noResults" : "favourites" === DD.section ? "shaderPackListing:noFavourites" : "general:noResults"
-     }
-     var ED = FD(9449);
-     const YD = 24,
-       MD = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
- 
-     function ND() {
-       var DD, JD, FD, UD;
-       const {
-         t: ID
-       } = (0, qD.I)(), cD = (0, zD.useNavigatePreserveSearch)(), ZD = (0, sD.p)(), {
-         userContext: VD,
-         isUserContextUpdating: TD
- ... (2 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: JI
```

#### 12. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L183-L288` → after: `L593-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L593-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L593-L683) · [Before (L183-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L183-L288)

```diff
-       (0, kD.useEffect)((() => {
-         lD(null !== QD && void 0 !== QD ? QD : ""), OD.current && (OD.current.value = null !== QD && void 0 !== QD ? QD : "")
-       }), [QD]);
-       const [XD, wD] = (0, kD.useState)(null), [WD, AD] = (0, kD.useState)(!1), [DJ, JJ] = (0, kD.useState)(!1), [FJ, kJ] = (0, kD.useState)(0), sJ = (0, kD.useRef)(0), UJ = JSON.stringify(vD), xJ = (0, CD.t)();
- 
-       function dJ() {
-         null !== xJ ? (cD(xJ), LD.d.openPage(dD.n.SETTINGS, {
-           openSettingsCategory: "Ct"
-         })) : cD("/")
-       }
- 
-       function uJ(DD) {
-         gD((JD => {
-           (0, CD.sb)(JD, {
-             ...vD,
-             pageNumber: 1,
- ... (90 more removed lines; see GitHub link above)
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, DI.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, DI.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "What They Collect"
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L290-L294` → after: `L685-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L685-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L685-L695) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L290-L294)

```diff
-               }), Object.keys(MD).map((DD => (0, bD.jsx)(tD.X, {
-                 active: vD.section === DD,
-                 onClick: () => {
-                   uJ({
-                     section: DD
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "What They Do"
+                 })
+               })]
+             }), (0, DI.jsxs)("tr", {
+               children: [(0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: (0, DI.jsx)("a", {
+                     href: "https://www.anthropic.com/legal/commercial-terms",
+                     children: "Anthropic"
```

#### 14. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L308-L318` → after: `L698-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L698-L705) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L308-L318)

```diff
-               }), (0, bD.jsx)(rD.b, {
-                 className: "ShaderPackBrowseSearchInput",
-                 placeholderText: ID("shaderPackListing:searchPlaceholder"),
-                 maxLength: uD.Q,
-                 defaultValue: PD,
-                 domRef: OD,
-                 onValueChange: lD,
-                 onEnter: pJ
-               }), (0, bD.jsx)(tD.h, {
-                 onClick: pJ,
-                 children: ID("general:search")
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 15. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L320-L329` → after: `L707-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L707-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L707-L722) · [Before (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L320-L329)

```diff
-             }), !eJ && (0, bD.jsxs)(tD.X, {
-               className: xD()("ShaderPackBrowseFilterToggle", {
-                 Open: aD
-               }),
-               pressed: aD,
-               onClick: () => {
-                 RD(!aD)
-               },
-               children: [ID("shaderPackListing:filter"), " ", (0, bD.jsx)(pD.e, {
-                 name: aD ? "angle-up" : "angle-down"
+             }), (0, DI.jsxs)("tr", {
+               children: [(0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: (0, DI.jsx)("a", {
+                     href: HI.i,
+                     children: "OpenAI"
+                   })
+                 })
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 16. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L331-L366` → after: `L724-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L724-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L724-L748) · [Before (L331-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L331-L366)

```diff
-             }), (0, bD.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), nD.featureFlags.settings.canUseShaderPacks && (0, bD.jsxs)(tD.q, {
-               onClick: () => {
-                 cD(CD.hb)
-               },
-               children: [(0, bD.jsx)(pD.e, {
-                 name: "upload"
-               }), " ", ID("shaderPackListing:publish")]
-             })]
-           }), !eJ && aD && (0, bD.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [CD.E.map((DD => {
-               const JD = (0, CD.o)(vD, DD),
-                 FD = ID(CD.R[DD]);
-               return (0, bD.jsx)(tD.X, {
- ... (20 more removed lines; see GitHub link above)
+             })]
+           })]
+         }), (0, DI.jsx)("h4", {
+           children: "Website Security and Performance"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L368-L382` → after: `L750-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L750-L765) · [Before (L368-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L368-L382)

```diff
-               }, DD)
-             })), yJ && (0, bD.jsx)(tD.X, {
-               className: xD()("ShaderPackBrowseFeature", {
-                 Without: "without" === vD.banned
-               }),
-               active: "with" === vD.banned,
-               pressed: null !== vD.banned,
-               onClick: () => {
-                 const DD = "without" === vD.banned && !HD.current && (0, CD.v)(vD);
-                 uJ({
-                   banned: (0, CD.F)(vD.banned),
-                   ...DD && {
-                     withFeatures: [],
-                     withoutFeatures: []
-                   }
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Provides\xa0website security, performance optimization, and protection against malicious attacks."
+               })
+             })]
+           }), (0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: (0, DI.jsx)("a", {
+                   href: "https://policies.google.com/privacy",
+                   children: "Google reCAPTCHA"
```

#### 18. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L384-L396` → after: `L767-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L767-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L767-L1068) · [Before (L384-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L384-L396)

```diff
-               },
-               children: (0, bD.jsxs)("span", {
-                 className: "ShaderPackBrowseFeatureLabel",
-                 children: [(0, bD.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureReserve",
-                   children: [(0, bD.jsx)(pD.e, {
-                     name: "check"
-                   }), " BANNED"]
-                 }), (0, bD.jsxs)("span", {
-                   children: [null !== vD.banned && (0, bD.jsx)(pD.e, {
-                     name: "with" === vD.banned ? "check" : "xmark"
-                   }), " BANNED"]
-                 })]
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Protection against malicious attacks."
+               })
+             })]
+           })]
+         }), (0, DI.jsx)("h4", {
+           children: "Advertising Management"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+ ... (286 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L434-L437` → after: `L1075-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1075-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L1075-L1517) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L434-L437)

```diff
-   },
-   9431: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD
+     const hI = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (427 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L439-L442` → after: `L1519-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1519-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L1519-L1699) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L439-L442)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1447),
-       xD = FD(1349);
+ 
+     function cI() {
+       const {
+         countries: II,
+         subdivisions: JI
+       } = function(II) {
+         const JI = [],
+           iI = [];
+         for (const [pI, rI] of Object.entries(hI))
+           if ("bySubdivision" === rI.status) {
+             const JI = Object.entries(ZI).filter((JI => {
+               let [iI, rI] = JI;
+               return iI.startsWith(`${pI}-`) && II(rI)
+             })).map((II => {
+               let [, JI] = II;
+               return JI.name
+ ... (165 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L446-L447` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L1703) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L446-L447)

```diff
-         item: JD,
-         className: FD
+         section: JI
```

#### 22. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L449-L457` → after: `L1705-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1705-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L1705-L1741) · [Before (L449-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L449-L457)

```diff
-       const {
-         t: kD
-       } = (0, UD.I)();
-       return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
-         className: sD()("ShaderPackPreviewsNotice", FD),
-         children: (0, xD.jsx)("span", {
-           children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsxs)("h3", {
+           children: [JI, " The AI Helper in the Code Editor"]
+         }), (0, DI.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, DI.jsxs)("ul", {
+           children: [(0, DI.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: HI.i,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, DI.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, DI.jsxs)("li", {
+             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
+               href: HI.m,
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L473-L475` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L1746) · [Before (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L473-L475)

```diff
-         selected: JD,
-         onSelect: FD,
-         imageUrl: kD
+         section: JI
```

#### 24. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L479-L489` → after: `L1839-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1839-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L1839-L2026) · [Before (L479-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L479-L489)

```diff
-       } = (0, xD.I)();
-       return (0, uD.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: UD.M.map((DD => {
-           const UD = kD(DD);
-           return (0, uD.jsxs)("button", {
-             type: "button",
-             "aria-pressed": DD === JD,
-             className: sD()("ShaderPackViewOption", {
-               Selected: DD === JD
-             }),
+       } = (0, mI.D)(), JI = !(0, gI.shouldUseUkPrivacyPolicy)(), iI = eI.c ? "2.7" : "2.5";
+       return (0, DI.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, DI.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: II("homePage:privacyPolicy")
+         }), (0, DI.jsx)("p", {
+           children: (0, DI.jsxs)("em", {
+             children: ["Last updated: ", kI.j.toLocaleDateString()]
+           })
+         }), (0, DI.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, DI.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, DI.jsx)("p", {
+           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
+ ... (172 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L491` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/179.js#L2028) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/179.js#L491)

```diff
-               FD(DD)
+               (0, MI.p)()
```
