# Changed — Bundle Modifications Report (Part 008 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `8 / 93` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/102.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/102.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860)

#### 3. `bundles/preprod.bloxd.io/chunks/js/102.js` (Changed code · before: `L8` → after: `L20-L17264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cf7cde3891a63c83c799f62b871b94f9e54baae7cfb0f8fca9d2a546f76b3860) · [After (L20-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/102.js#L20-L17264) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/102.js#L8)

```diff
-     const aZ = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+     const Xk = 56 == Ck.j ? ["Conveyor Belt", "Splitter", "Sorting Gate", "Belt Loader", "Fast Belt", "Belt Lift", "Belt Drop", "Belt Tunnel", "Express Belt", "Fast Loader"] : null,
+       Sk = .002,
+       Tk = 2,
+       wk = 3,
+       ik = .5,
+       Gk = 200;
+ 
+     function Vk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sk;
+       return Math.max(0, Math.min((Ck - kk) * Xk, ek))
+     }
+ 
+     function Yk(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sk;
+       const Tk = [];
+       let wk = ek;
+ ... (17229 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4-L340` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/103.js#L4-L8) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/103.js#L4-L340)

```diff
-   10391: (ZZ, fZ, QZ) => {
-     if (QZ.d(fZ, {
-         c: () => rZ,
-         f: () => sZ,
-         j: () => pZ,
-         k: () => GZ,
-         l: () => JZ,
-         n: () => zZ
-       }), 55 == QZ.j) var aZ = QZ(10393);
-     const sZ = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       GZ = ["Blade", "Guard", "Handle"],
-       pZ = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   10698: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Xk
+     });
+     const Xk = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L35` → after: `L4-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L339) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L35)

```diff
-   10402: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ,
-       d: () => sZ,
-       e: () => aZ,
-       g: () => NZ,
-       j: () => gZ,
-       n: () => GZ,
-       r: () => pZ
-     });
-     const aZ = 55 == QZ.j ? [0, -.55, .15] : null,
-       sZ = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
- 
-     function GZ(ZZ) {
-       return `Car Dash ${ZZ} Silhouette`
-     }
- ... (16 more removed lines; see GitHub link above)
+   10705: (kk, ek, Ck) => {
+     if (Ck.d(ek, {
+         d: () => Gk,
+         f: () => Sk,
+         g: () => wk,
+         i: () => Tk,
+         m: () => Uk,
+         q: () => xk
+       }), 56 == Ck.j) var Xk = Ck(10709);
+     const Sk = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       Tk = ["Blade", "Guard", "Handle"],
+       wk = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (320 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L4)

```diff
-   8099: (ZZ, fZ, QZ) => {
+   10716: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L6-L8)

```diff
-       b: () => zQ,
-       e: () => QQ,
-       i: () => Bf,
+       d: () => Gk,
+       f: () => Sk,
+       j: () => Xk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L11-L12) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L11-L12)

```diff
-       q: () => uQ,
-       r: () => Yf
+       s: () => Tk,
+       u: () => wk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14-L50` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L14-L15) · [Before (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L14-L50)

```diff
-     var aZ = QZ(3416);
-     const sZ = Function.prototype.toString,
-       GZ = RegExp.prototype.exec,
-       pZ = Reflect.apply,
-       yZ = Function.prototype.call,
-       rZ = Function.prototype.apply,
-       NZ = Function.prototype.bind,
-       gZ = Object.defineProperty,
-       IZ = Uint8Array;
-     let CZ, KZ;
-     try {
-       CZ = globalThis.crypto, KZ = void 0 === CZ || null === CZ ? void 0 : CZ.getRandomValues
-     } catch {}
-     const vZ = "bloxdBindApply";
-     let uZ;
-     try {
- ... (21 more removed lines; see GitHub link above)
+     const Xk = 56 == Ck.j ? [0, -.55, .15] : null,
+       Sk = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L52-L103` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L17-L18) · [Before (L52-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L52-L103)

```diff
-     function SZ(ZZ, fZ) {
-       return ZZ === `function ${fZ}() { [native code] }` || ZZ === `function ${fZ}() {\n    [native code]\n}`
-     }
-     const LZ = 0,
-       eZ = 1,
-       MZ = 2;
-     let XZ = LZ;
- 
-     function dZ(ZZ, fZ, QZ) {
-       if (XZ === MZ && bZ === oZ && ! function() {
-           const ZZ = cZ;
-           return WZ >= zZ && (AZ(KZ, CZ, [ZZ]), WZ = 0), ZZ[WZ++] < 256 / qZ
-         }()) return function(ZZ, fZ, QZ) {
-         return AZ(ZZ, fZ, QZ ?? 0)
-       }(...arguments);
-       if (XZ === LZ || bZ === nZ) return pZ(ZZ, fZ, QZ);
- ... (36 more removed lines; see GitHub link above)
+     function Tk(kk) {
+       return `Car Dash ${kk} Silhouette`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L107-L137` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L22) · [Before (L107-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L107-L137)

```diff
-       EZ = ZZ >= 3 ? dZ : pZ, XZ = ZZ % 3
-     }
-     const PZ = Function.prototype.toString,
-       UZ = Object.getOwnPropertyDescriptor,
-       kZ = Object.prototype.hasOwnProperty,
-       VZ = RegExp.prototype.exec,
-       DZ = TextEncoder.prototype.encodeInto,
-       YZ = String.prototype.startsWith,
-       OZ = Number.prototype.toString,
-       FZ = WeakMap.prototype.get,
-       TZ = WeakMap.prototype.set,
-       RZ = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
-       mZ = new TextEncoder,
-       lZ = new Uint8Array(1024),
-       xZ = 9999999,
-       wZ = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
- ... (15 more removed lines; see GitHub link above)
+       return ik(Tk(kk))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L141-L146` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L26) · [Before (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L141-L146)

```diff
-       if (ZZ.length < 2 || "w" !== ZZ[0] || "b" !== ZZ[1]) return null;
-       if (2 === ZZ.length) return "load";
-       if (3 === ZZ.length || ":" !== ZZ[2]) return null;
-       let fZ = 3;
-       for (; fZ < ZZ.length && ":" !== ZZ[fZ];) fZ++;
-       return fZ === ZZ.length ? "load" : af(ZZ, fZ + 1, "ahead") ? "ahead" : af(ZZ, fZ + 1, "reload") ? "reload" : "optional"
+       return `INTERNAL_MESH_Dash ${kk.replace(/^Car Dash /,"")}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L149-L153` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L30-L31) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L149-L153)

```diff
-     function af(ZZ, fZ, QZ) {
-       if (ZZ.length - fZ !== QZ.length) return !1;
-       for (let aZ = 0; aZ < QZ.length; aZ++)
-         if (ZZ[fZ + aZ] !== QZ[aZ]) return !1;
-       return !0
+     function Vk(kk) {
+       return `Car Dash Driver ${kk}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L157-L498` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/105.js#L35) · [Before (L157-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/105.js#L157-L498)

```diff
-       return "load" === Qf(ZZ)
-     }
-     const Gf = Function.prototype.toString,
-       pf = Object.getOwnPropertyDescriptor,
-       yf = RegExp.prototype.exec,
-       rf = Object.prototype.hasOwnProperty,
-       Nf = Set.prototype.has,
-       gf = WeakMap.prototype.get,
-       If = WeakMap.prototype.set,
-       Cf = Reflect.get,
-       Kf = Object.getPrototypeOf,
-       vf = Date.now,
-       uf = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;
- 
-     function qf(ZZ, fZ, QZ) {
-       return {
- ... (326 more removed lines; see GitHub link above)
+       return ik(Vk(kk))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L2)

```diff
- export const ids = [106, 284, 285];
+ export const ids = [106];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L4)

```diff
-   39800: (ZZ, fZ, QZ) => {
+   8340: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L7-L21` → after: `L9-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L9-L50) · [Before (L7-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L7-L21)

```diff
-       g: () => pZ,
-       i: () => yZ,
-       j: () => GZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(39803);
- 
-     function GZ(ZZ) {
-       return Object.entries(ZZ).sort(((ZZ, fZ) => fZ[1] - ZZ[1]))
-     }
- 
-     function pZ(ZZ, fZ) {
-       var QZ, aZ;
-       return null !== (QZ = null === fZ || void 0 === fZ || null === (aZ = fZ[ZZ]) || void 0 === aZ ? void 0 : aZ.icon) && void 0 !== QZ ? QZ : `${ZZ} Enchantment`
-     }
+       h: () => Me,
+       k: () => QC,
+       m: () => KC,
+       o: () => se
+     });
+     var Xk = Ck(3568);
+     const Sk = Function.prototype.toString,
+       Tk = RegExp.prototype.exec,
+       wk = Reflect.apply,
+       ik = Function.prototype.call,
+       Gk = Function.prototype.apply,
+       Vk = Function.prototype.bind,
+       Yk = Object.defineProperty,
+       dk = Uint8Array;
+     let uk, Kk;
+     try {
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L24-L25` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L53) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L24-L25)

```diff
-       var QZ;
-       return `${ZZ}\xa0${null!==(QZ=(0,aZ.E)(fZ))&&void 0!==QZ?QZ:fZ}`
+       return kk === `function ${ek}() { [native code] }` || kk === `function ${ek}() {\n    [native code]\n}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L29-L58` → after: `L61-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L61-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L61-L86) · [Before (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L29-L58)

```diff
-       const rZ = GZ(fZ),
-         NZ = (0, aZ.qb)(ZZ);
-       NZ.push(ZZ ? "\n\n" : "\n");
-       for (const [aZ, sZ] of rZ) NZ.push({
-         icon: pZ(aZ, QZ),
-         style: {
-           fontSize: "1.5rem"
-         }
-       }), NZ.push({
-         str: `${yZ(aZ,sZ)}\n`
-       });
-       NZ.push({
-         str: "\n"
-       });
-       for (const [aZ, GZ] of rZ) {
-         var gZ, IZ;
- ... (14 more removed lines; see GitHub link above)
+       if (bk === qk && lk === Ak && ! function() {
+           const kk = Rk;
+           return nk >= xk && (pk(Kk, uk, [kk]), nk = 0), kk[nk++] < 256 / Pk
+         }()) return function(kk, ek, Ck) {
+         return pk(kk, ek, Ck ?? 0)
+       }(...arguments);
+       if (bk === Zk || lk === yk) return wk(kk, ek, Ck);
+       let Xk;
+       bk = Zk;
+       try {
+         lk === ck && (lk = Uk, lk = function() {
+           const kk = wk(Sk, wk, []);
+           if (fk(kk, "apply")) return yk;
+           if (null === wk(Tk, /\(\.\.\.arguments\)/, [kk]) && null === wk(Tk, /^function\s*\(\.\.\.[\w$]+\)/, [kk])) return yk;
+           if ("function" !== typeof Jk || "function" !== typeof ik || "function" !== typeof Gk || "function" !== typeof Vk || "function" !== typeof Yk || "function" !== typeof Kk || "function" !== typeof dk || !fk(wk(Sk, ik, []), "call") || !fk(wk(Sk, Gk, []), "apply") || !fk(wk( … [truncated]
+           const ek = Jk,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L60-L103` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L88-L91) · [Before (L60-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L60-L103)

```diff
-         }), NZ.push({
-           str: "\n"
-         })
-       }
-       return NZ
-     }
-   },
-   39868: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => hZ,
-       b: () => uZ,
-       f: () => IZ,
-       j: () => CZ,
-       m: () => gZ,
-       n: () => zZ,
-       p: () => vZ,
- ... (28 more removed lines; see GitHub link above)
+           return pk = ek, Ak
+         }()), Xk = wk(kk, ek, Ck)
+       } catch (Qk) {
+         throw lk = yk, Qk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L105` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L93) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L105)

```diff
-       return sZ
+       return bk = qk, Xk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L107` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L95) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L107)

```diff
-     const uZ = 15;
+     let Mk = wk;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L109-L110` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L97-L98) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L109-L110)

```diff
-     function qZ(ZZ, fZ, QZ) {
-       return QZ || !ZZ && !fZ ? "still" : ZZ && fZ ? "glint_animated" : ZZ ? "glint" : "animated"
+     function jk() {
+       return (Mk === wk ? 0 : 3) + bk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L113-L114` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L101-L103) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L113-L114)

```diff
-     function zZ(ZZ) {
-       return ZZ.some((ZZ => ZZ >>> 16 > 0))
+     function Lk() {
+       const kk = jk();
+       return Mk = wk, kk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L118-L128` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L107) · [Before (L118-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L118-L128)

```diff
-       const fZ = void 0 !== ZZ.pet && null !== (0, yZ.i)(ZZ.pet),
-         QZ = void 0 !== ZZ.aura && null !== (0, yZ.f)(ZZ.aura);
-       return !(!fZ && !QZ) || sZ.p.some((fZ => {
-         var QZ, aZ;
-         const sZ = ZZ[fZ],
-           yZ = void 0 === sZ || null === (QZ = (0, GZ.i)(fZ, sZ)) || void 0 === QZ ? void 0 : QZ.attachments;
-         return null !== (aZ = null === yZ || void 0 === yZ ? void 0 : yZ.some((ZZ => {
-           var fZ;
-           return void 0 !== ZZ.animation || void 0 !== (0, pZ.c)(null !== (fZ = ZZ.texture) && void 0 !== fZ ? fZ : ZZ.modelGlb)
-         }))) && void 0 !== aZ && aZ
-       }))
+       Mk = kk >= 3 ? rk : wk, bk = kk % 3
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L132-L168` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L126-L132) · [Before (L132-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L132-L168)

```diff
-       var fZ, QZ;
-       const aZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.attributes) || void 0 === fZ || null === (QZ = fZ.customAttributes) || void 0 === QZ ? void 0 : QZ.enchantmentTier,
-         sZ = "string" === typeof aZ ? /^Tier ([1-5])$/.exec(aZ) : null;
-       return null === sZ ? 0 : Number(sZ[1])
-     }
-   },
-   39809: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => vZ,
-       d: () => bZ,
-       h: () => JZ,
-       l: () => IZ,
-       m: () => CZ,
-       n: () => cZ,
-       p: () => uZ,
-       r: () => zZ,
- ... (21 more removed lines; see GitHub link above)
+       if ("function" !== typeof kk) return "#a0.0";
+       const ek = Mk(Hk, Fk, [kk]);
+       if (void 0 !== ek) return ek;
+       const Ck = Mk(hk, kk, []),
+         Xk = Ck.length > Nk ? Nk : Ck.length,
+         Sk = `#${function(kk,ek){const Ck=Mk(sk,mk,[ek]);if(null===Ck)return"s";const Xk=Ck[1];if("ProxyObject"===Xk)return"p";if(""!==Xk)return Mk(tk,Xk,["bound "])?"b":"n";try{const ek=Dk(kk,"name"),Ck=void 0!==ek&&Mk(Ek,ek,["value"])?ek.value:void 0;return"string"===typeof Ck& … [truncated]
+       return Mk(vk, Fk, [kk, Sk]), Sk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L172-L185` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L137) · [Before (L172-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L172-L185)

```diff
-       return ZZ.creative && !ZZ.chest && fZ >= ZZ.player.length
-     }
- 
-     function KZ(ZZ, fZ) {
-       var QZ, sZ;
-       const GZ = ZZ.player.length;
-       if (fZ >= GZ || !ZZ.chest) return [0, GZ - aZ.b.length];
-       const [pZ, yZ] = null !== (QZ = null === (sZ = (0, rZ.c)(ZZ.chest.type)) || void 0 === sZ ? void 0 : sZ.quickMoveRange) && void 0 !== QZ ? QZ : [0, ZZ.chest.numSlots];
-       return [GZ + pZ, GZ + yZ]
-     }
- 
-     function vZ(ZZ) {
-       var fZ;
-       return null !== (fZ = ZZ.amount) && void 0 !== fZ ? fZ : 0
+       return "load" === ek ? `wb:${kk}` : `wb:${kk}:${ek}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L189` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L141-L146) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L189)

```diff
-       return 0 === ZZ.button || void 0 === ZZ.button
+       if (kk.length < 2 || "w" !== kk[0] || "b" !== kk[1]) return null;
+       if (2 === kk.length) return "load";
+       if (3 === kk.length || ":" !== kk[2]) return null;
+       let ek = 3;
+       for (; ek < kk.length && ":" !== kk[ek];) ek++;
+       return ek === kk.length ? "load" : Se(kk, ek + 1, "ahead") ? "ahead" : Se(kk, ek + 1, "reload") ? "reload" : "optional"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L192-L193` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L149-L153) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L192-L193)

```diff
-     function qZ(ZZ) {
-       return !!ZZ.shiftKey
+     function Se(kk, ek, Ck) {
+       if (kk.length - ek !== Ck.length) return !1;
+       for (let Xk = 0; Xk < Ck.length; Xk++)
+         if (kk[ek + Xk] !== Ck[Xk]) return !1;
+       return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L197-L205` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L157) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L197-L205)

```diff
-       return "touches" in ZZ || "touch" === ZZ.pointerType || "pen" === ZZ.pointerType
-     }
-     const hZ = new Set,
-       oZ = 50;
- 
-     function nZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ[fZ]) || void 0 === QZ ? void 0 : QZ.displayName;
-       return (0, GZ.I)(aZ) ? "string" !== typeof fZ ? "" : (!hZ.has(fZ) && hZ.size < oZ && (hZ.add(fZ), console.warn(`No item called "${fZ}", so its hover shows the name as given`)), fZ) : aZ
+       return "load" === Xe(kk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L422-L438` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L173-L177) · [Before (L422-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L422-L438)

```diff
-         name: LZ,
-         desc: XZ,
-         fontStyle: null !== (bZ = AZ.customAttributes) && void 0 !== bZ && bZ.author ? "italic" : "normal"
-       }
-     }
- 
-     function cZ(ZZ, fZ, QZ, aZ) {
-       const sZ = IZ(ZZ, QZ),
-         GZ = IZ(ZZ, aZ);
-       if (!sZ) return !1;
-       const pZ = fZ[sZ.name].armourReduction,
-         yZ = fZ[GZ.name].armourReduction;
-       if (yZ === pZ) {
-         var rZ, NZ, gZ, CZ;
-         const ZZ = null !== (rZ = null === (NZ = sZ.attributes.customAttributes) || void 0 === NZ ? void 0 : NZ.enchantmentTier) && void 0 !== rZ ? rZ : "Tier 0",
-           fZ = null !== (gZ = null === (CZ = GZ.attributes.customAttributes) || void 0 === CZ ? void 0 : CZ.enchantmentTier) && void 0 !== gZ ? gZ : "Tier 0";
- ... (1 more removed lines; see GitHub link above)
+         code: kk,
+         holder: ek,
+         key: Ck,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${Ck}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L443-L453` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L181-L182) · [Before (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L443-L453)

```diff
-     function bZ(ZZ) {
-       let fZ;
-       if ("number" === typeof ZZ) {
-         const QZ = document.querySelector(`[data-inven-idx="${ZZ}"]`);
-         if (!QZ) return null;
-         fZ = QZ.getBoundingClientRect()
-       } else fZ = ZZ.getBoundingClientRect();
-       return {
-         x: fZ.left + fZ.width / 2,
-         y: fZ.top + fZ.height / 2
-       }
+     function xe() {
+       return Je
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L455-L471` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L184-L185) · [Before (L455-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L455-L471)

```diff
-   },
-   39692: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => KZ,
-       f: () => vZ,
-       i: () => uZ
-     });
-     var aZ = QZ(1581),
-       sZ = QZ(74),
-       GZ = QZ(39697),
-       pZ = QZ(1743),
-       yZ = QZ(7453),
-       rZ = QZ(4493),
-       NZ = QZ(116),
-       gZ = QZ(2696),
-       IZ = QZ(1923),
- ... (1 more removed lines; see GitHub link above)
+     const ce = Je?.Instance.prototype,
+       Ae = Je?.Memory.prototype;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L473-L509` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L187-L188) · [Before (L473-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L473-L509)

```diff
-     function KZ(ZZ) {
-       let {
-         show: fZ,
-         onClose: QZ
-       } = ZZ;
-       const {
-         requestedGameNameWithVariation: sZ,
-         lobbyName: GZ,
-         shownLobbyName: pZ
-       } = (0, gZ.i)("connectedGame"), KZ = (0, rZ.b)(sZ, GZ, !1);
-       return NZ.featureFlags.canUseInviteLinks && (0, CZ.jsx)(yZ.e, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: fZ,
-         close: QZ,
-         padShowsHud: !0,
-         togglePointerLock: !1,
- ... (21 more removed lines; see GitHub link above)
+     function ye() {
+       return Ae
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L512-L517` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L197-L201) · [Before (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L512-L517)

```diff
-     function vZ() {
-       var ZZ;
-       const fZ = null !== (ZZ = uZ(NZ.featureFlags.canUseInviteLinks)) && void 0 !== ZZ ? ZZ : "Loading Link...";
-       return NZ.featureFlags.canUseInviteLinks && (0, CZ.jsx)(GZ.d, {
-         text: fZ
-       })
+     function le(kk, ek) {
+       for (let Ck = kk; void 0 !== Ck && null !== Ck; Ck = Ke(Ck)) {
+         const kk = we(Ck, ek);
+         if (kk) return kk
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L521-L532` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L259-L264) · [Before (L521-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L521-L532)

```diff
-       const [fZ, QZ] = (0, sZ.useState)(null);
-       return (0, sZ.useEffect)((() => {
-         if (!ZZ) return;
-         let fZ = !0;
-         return (0, pZ.y)().then((ZZ => {
-           fZ && QZ(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to get invite link:", ZZ)
-         })), () => {
-           fZ = !1
-         }
-       }), [ZZ]), fZ
+       let ek;
+       try {
+         const Ck = ue(globalThis, kk);
+         ek = "function" === typeof Ck ? Ck.prototype : void 0
+       } catch {}
+       return () => ek
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L554-L626` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L267-L268) · [Before (L554-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L554-L626)

```diff
-     function zZ(ZZ) {
-       let {
-         tabs: fZ,
-         value: QZ,
-         onChange: aZ,
-         ariaLabel: zZ,
-         reselectable: hZ,
-         rowRef: oZ,
-         swipeable: nZ = !1,
-         dropdown: JZ = !1
-       } = ZZ;
-       const cZ = (0, GZ.useRef)(null),
-         bZ = null !== oZ && void 0 !== oZ ? oZ : cZ,
-         {
-           tabs: AZ,
-           body: WZ,
- ... (57 more removed lines; see GitHub link above)
+     function fe(kk, ek, Ck) {
+       return Ck.map((Ck => Pe(kk, ek, Ck)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L628-L660` → after: `L270-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L270-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L270-L278) · [Before (L628-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L628-L660)

```diff
-   },
-   39620: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => vZ,
-       h: () => uZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(39617),
-       yZ = QZ(39628),
-       rZ = QZ(39644),
-       NZ = QZ(39647),
-       gZ = QZ(1415),
-       IZ = QZ(1167),
-       CZ = QZ(5703),
- ... (17 more removed lines; see GitHub link above)
+     const Ze = Pe("rx", ne("HTMLCanvasElement"), "getContext"),
+       ae = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       qe = {
+         webgpu: [...fe("gd", ne("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...fe("gq", ne("GPUQueue"), ["submit", "writeBuffer"]), ...fe("ge", ne("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...fe("gp", ne("GPURenderPassEncoder … [truncated]
+         webgl: [...fe("g2", ne("WebGL2RenderingContext"), [...ae, "drawArraysInstanced", "drawElementsInstanced"]), Ze],
+         webgl1: [...fe("g1", ne("WebGLRenderingContext"), ae), Ze]
+       };
+     let be = [];
+     const re = new WeakMap;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L662-L727` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L280-L286) · [Before (L662-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L662-L727)

```diff
-     function uZ(ZZ) {
-       let {
-         tabs: fZ,
-         value: QZ,
-         onChange: aZ,
-         ariaLabel: vZ,
-         reselectable: uZ = !1,
-         swipeable: qZ = !1,
-         tabsRef: zZ,
-         tallTabs: hZ = !1,
-         children: oZ
-       } = ZZ;
-       const nZ = (0, IZ.o)(gZ.i),
-         {
-           pageTabs: JZ
-         } = (0, GZ.useContext)(pZ.f);
- ... (50 more removed lines; see GitHub link above)
+     function Me(kk, ek) {
+       const Ck = Lk();
+       try {
+         Mk(de, re, [kk, ek])
+       } finally {
+         zk(Ck)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L749-L777` → after: `L290-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L290-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L290-L296) · [Before (L749-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L749-L777)

```diff
-       let {
-         className: fZ,
-         labelClassName: QZ,
-         quiet: aZ,
-         titled: sZ,
-         analyticsClick: GZ
-       } = ZZ;
-       const {
-         t: pZ
-       } = (0, IZ.J)(), rZ = pZ("settingsMenu:exitGame");
-       return (0, vZ.jsx)(KZ.M, {
-         quiet: aZ,
-         className: fZ,
-         analyticsClick: GZ,
-         title: sZ ? rZ : void 0,
-         touchPressOn: "pointerup",
- ... (13 more removed lines; see GitHub link above)
+       try {
+         const ek = dC(kk),
+           Ck = Mk(Ye, re, [ek]);
+         return kC(Ck, kk) ? Le(kk, !0) : `${Le(kk,!1)}${ke(Ck??ek)}`
+       } catch {
+         return `${Le(kk,!1)}${ke(void 0)}`
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L779` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L298-L299) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L779)

```diff
-     const qZ = (0, aZ.memo)((function(ZZ) {
+ 
+     function Le(kk, ek) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L781` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L301-L302) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L781)

```diff
-         place: fZ
+         code: Ck,
+         key: Xk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L783-L823` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L304) · [Before (L783-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L783-L823)

```diff
-       const {
-         gameState: QZ
-       } = (0, pZ.p)(["gameState"]), aZ = (0, gZ.L)((0, NZ.d)((0, rZ.p)()));
-       return "inGame" !== QZ || "page" !== (null === aZ || void 0 === aZ ? void 0 : aZ.kind) ? null : (0, vZ.jsx)(uZ, {
-         quiet: !0,
-         className: GZ()("MenuPageLeave", {
-           MenuPageLeaveInBar: "bar" === fZ,
-           MenuPageLeaveOnTabs: "tabs" === fZ
-         }),
-         labelClassName: "MenuPageLeaveLabel",
-         titled: "bar" === fZ,
-         analyticsClick: {
-           id: "menu.leave_lobby",
-           value: (0, gZ.s)(aZ)
-         }
-       })
- ... (25 more removed lines; see GitHub link above)
+       return `wh:${Ck}${ek?"-dbg":""}:${Xk}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L828` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L308) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L828)

```diff
-       return oZ(ZZ + IZ)
+       return Object.values(qe).flatMap((ek => ek.map((ek => Le(ek, kk)))))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L830-L831` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L310-L312) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L830-L831)

```diff
-     let KZ = 0,
-       vZ = 0;
+     const he = new Set(ze(!0)),
+       De = new Set([...ze(!1), ...he]),
+       Ee = Le(Ze, !1);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L834-L838` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L315) · [Before (L834-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L834-L838)

```diff
-       (0, aZ.useEffect)((() => {
-         if (ZZ) return hZ(KZ + 1, vZ), () => {
-           hZ(KZ - 1, vZ)
-         }
-       }), [ZZ])
+       be = qe[kk]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L842-L850` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L319) · [Before (L842-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L842-L850)

```diff
-       (0, aZ.useEffect)((() => {
-         if (ZZ) return GZ.e.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           GZ.e.set({
-             isChatFoldedByPostMatch: !1
-           })
-         }
-       }), [ZZ])
+       return Mk(Ve, De, [kk])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L854-L868` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L323) · [Before (L854-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L854-L868)

```diff
-       (0, aZ.useEffect)((() => {
-         if (ZZ) return hZ(KZ, vZ + 1), () => {
-           hZ(KZ, vZ - 1)
-         }
-       }), [ZZ])
-     }
- 
-     function hZ(ZZ, fZ) {
-       KZ = ZZ, vZ = fZ, GZ.e.set({
-         isUiHiddenByPostMatch: ZZ > 0
-       });
-       const QZ = ZZ + fZ > 0;
-       QZ !== pZ && (pZ = QZ, yZ.forEach((ZZ => {
-         ZZ(QZ)
-       })))
+       return new Set(pe.filter((ek => ek.tier === kk)).map((kk => `wh:${kk.code}`)))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L872-L882` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L331) · [Before (L872-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L872-L882)

```diff
-       const [fZ, QZ] = (0, aZ.useState)(null);
-       return (0, aZ.useEffect)((() => {
-         const fZ = ZZ - performance.now();
-         if (fZ <= 0) return void QZ(ZZ);
-         const aZ = window.setTimeout((() => {
-           QZ(ZZ)
-         }), fZ);
-         return () => {
-           window.clearTimeout(aZ)
-         }
-       }), [ZZ]), fZ === ZZ || performance.now() >= ZZ
+       return Mk(Ve, me, [kk])
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L896-L941` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L335) · [Before (L896-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L896-L941)

```diff
-       const fZ = Math.floor(ZZ / 3600),
-         QZ = Math.floor(ZZ % 3600 / 60),
-         aZ = Math.floor(ZZ % 60),
-         sZ = `${QZ.toString().padStart(2,"0")}:${aZ.toString().padStart(2,"0")}`;
-       return fZ > 0 ? `${fZ}:${sZ}` : sZ
-     }
-     const NZ = (0, aZ.memo)((function(ZZ) {
-       let {
-         className: fZ
-       } = ZZ;
-       const {
-         recording: QZ,
-         seconds: aZ
-       } = (0, pZ.i)("replayRecorder");
-       return QZ ? (0, yZ.jsxs)("div", {
-         className: GZ()("RecordingIndicator", fZ),
- ... (30 more removed lines; see GitHub link above)
+       return Mk(Ve, ve, [kk])
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L945-L958` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L339) · [Before (L945-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L945-L958)

```diff
-       pZ(GZ, ZZ, sZ.e.cantOpen.text)
-     }
-   },
-   40033: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
-     });
-     var aZ = QZ(2696),
-       sZ = QZ(7055);
- 
-     function GZ() {
-       const ZZ = (0, sZ.m)(),
-         fZ = (0, aZ.f)("replay", (ZZ => null !== ZZ));
-       return ZZ || fZ
+       return oe(kk) || Mk(Ve, We, [kk])
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L976-L1001` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L343-L348) · [Before (L976-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L976-L1001)

```diff
-       let {
-         game: fZ
-       } = ZZ;
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
- ... (10 more removed lines; see GitHub link above)
+       const ek = Lk();
+       try {
+         return oe(kk) || He && Ne(kk)
+       } finally {
+         zk(ek)
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1014` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L351) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1014)

```diff
-     function rZ(ZZ) {
+     function Fe(kk, ek) {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1016-L1019` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L353) · [Before (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1016-L1019)

```diff
-         tier: fZ,
-         state: QZ,
-         progress: aZ,
-         size: rZ = "large"
+         isGetter: Ck
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1021-L1072` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L355-L356) · [Before (L1021-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1021-L1072)

```diff
-       const NZ = sZ()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === rZ,
-         SeasonPassTierNodeLarge: "large" === rZ,
-         SeasonPassTierNodeReached: "reached" === QZ,
-         SeasonPassTierNodeEarning: "earning" === QZ
-       });
-       if ("earning" !== QZ || "large" === rZ) return (0, GZ.jsx)("span", {
-         className: NZ,
-         children: (0, GZ.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: fZ
-         })
-       });
-       const gZ = Math.max(0, Math.min(1, aZ));
-       return (0, GZ.jsxs)("span", {
-         className: NZ,
- ... (36 more removed lines; see GitHub link above)
+       const Xk = we(kk, Ck ? "get" : "value");
+       return void 0 === Xk ? void 0 : Xk.value
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1093` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L359) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1093)

```diff
-     function qZ(ZZ) {
+     function kC(kk, ek) {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1095-L1099` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L361-L362) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1095-L1099)

```diff
-         folderName: fZ,
-         onTexturePackUpdated: sZ,
-         disabled: qZ = !1,
-         maxFileSizeMb: zZ,
-         packOwner: hZ
+         isConstructor: Ck,
+         native: Xk
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1101-L1244` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L364) · [Before (L1101-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1101-L1244)

```diff
-       const {
-         t: oZ
-       } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
-       async function LZ(ZZ) {
-         JZ(!0), WZ([]), SZ.current = null;
-         try {
-           const {
-             texturePackJson: fZ,
-             warnings: aZ
-           } = await (0, NZ.n)(ZZ);
-           if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
-           if (void 0 !== zZ) {
-             const ZZ = JSON.stringify(fZ).length / 1048576;
-             if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
-               size: ZZ.toFixed(1),
-               max: zZ
- ... (128 more removed lines; see GitHub link above)
+       return "function" === typeof kk && (!(!Ck && Mk(Ge, kk, ["prototype"])) && null !== Mk(ie, Xk, [Mk(Te, kk, [])]))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1247-L1279` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L367-L370) · [Before (L1247-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1247-L1279)

```diff
-     function gZ(ZZ) {
-       let {
-         disabled: fZ,
-         openFolderPicker: QZ,
-         onFiles: pZ
-       } = ZZ;
-       const {
-         t: gZ
-       } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
-       return (0, rZ.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, rZ.jsx)("input", {
-           ref: IZ,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (17 more removed lines; see GitHub link above)
+     function eC(kk, ek) {
+       return kC(kk, Pe("", (() => {}), ek, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1281-L1298` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L372-L380) · [Before (L1281-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1281-L1298)

```diff
-   },
-   8585: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => uZ,
-       c: () => qZ
-     });
-     var aZ = QZ(6565),
-       sZ = QZ(3085),
-       GZ = QZ(74),
-       pZ = QZ(1360),
-       yZ = QZ.n(pZ),
-       rZ = QZ(1581),
-       NZ = QZ(1923),
-       gZ = QZ(6557),
-       IZ = QZ(1782),
-       CZ = QZ(8587),
- ... (2 more removed lines; see GitHub link above)
+     let CC = null,
+       XC = null;
+     const SC = {
+       __proto__: null
+     };
+     let oC = 0,
+       TC = null;
+     const wC = 24,
+       iC = 2e4;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1301-L1327` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L383-L386) · [Before (L1301-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1301-L1327)

```diff
-       var ZZ;
-       const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);
- 
-       function QZ(ZZ) {
-         gZ.e.setFromJson(ZZ, "player");
-         const QZ = gZ.e.saveTexturePack(),
-           aZ = gZ.e.toJson();
-         QZ.then((ZZ => {
-           ZZ && (0, KZ.d)(aZ)
-         })), fZ()
-       }
-       async function pZ(ZZ) {
-         if (gZ.e.getId() !== ZZ.metaData.id) {
-           if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
-             const ZZ = IZ.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
- ... (11 more removed lines; see GitHub link above)
+       try {
+         return globalThis.WebAssembly === Je
+       } catch {
+         return !1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1353-L1382` → after: `L391-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L391-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L391-L407) · [Before (L1353-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1353-L1382)

```diff
-       let {
-         id: fZ,
-         isSelected: QZ,
-         setSelected: pZ,
-         disabled: gZ = !1
-       } = ZZ;
-       const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
-       return (0, GZ.useEffect)((() => {
-         (0, aZ.k)(fZ).then((ZZ => {
-           var fZ;
-           ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
-         })).catch((ZZ => {
-           console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
-         }))
-       }), [fZ]), (0, vZ.jsxs)(rZ.d, {
-         level: 3,
- ... (14 more removed lines; see GitHub link above)
+       try {
+         return function(kk) {
+           const {
+             holder: ek,
+             key: Ck,
+             onNamespace: Xk,
+             inSecureContext: Sk
+           } = kk, Tk = ek(), wk = le(Tk, Ck);
+           if (!wk) return !(Sk && !0 === globalThis.isSecureContext);
+           const ik = Fe(wk, kk);
+           if (!kC(ik, kk)) return !1;
+           if (Xk) {
+             const ek = globalThis.WebAssembly;
+             if (ek !== Tk && null !== ek && ("object" === typeof ek || "function" === typeof ek)) {
+               const Xk = ue(ek, Ck);
+               return Xk === ik || void 0 === Xk || kC(Xk, kk)
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1384-L1410` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L409-L413) · [Before (L1384-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1384-L1410)

```diff
-         }), IZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, vZ.jsx)(NZ.d, {})
-         }), !IZ && KZ && (0, vZ.jsx)("div", {
-           className: "TexturePackName",
-           children: KZ
-         }), !IZ && qZ && (0, vZ.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: qZ
-         })]
-       })
-     }
-   },
-   8596: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
- ... (11 more removed lines; see GitHub link above)
+           return !0
+         }(kk)
+       } catch {
+         return !1
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1414` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L417-L423) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1414)

```diff
-       return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
+       const ek = `wh:${kk.code}`;
+       if ("punished" === kk.tier) return ek;
+       try {
+         return `${ek}${ke(dC(kk))}`
+       } catch {
+         return `${ek}${ke(void 0)}`
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1418-L1421` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L427-L429) · [Before (L1418-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1418-L1421)

```diff
-       const fZ = new Map(ZZ.map((ZZ => [rZ(ZZ).join("."), ZZ])));
-       if (0 === fZ.size) return [];
-       const QZ = gZ([...fZ.values()]);
-       return 0 === QZ[0].length ? [] : QZ
+       const ek = le(kk.holder(), kk.key),
+         Ck = void 0 === ek ? void 0 : Fe(ek, kk);
+       return kk.onNamespace && !GC() && kC(Ck, kk) ? ue(globalThis.WebAssembly, kk.key) : Ck
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1425` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L433-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L433-L440) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1425)

```diff
-       return sZ.map((fZ => fZ(ZZ)))
+       if (Ne(kk)) return 5;
+       const ek = function(kk) {
+         const ek = Mk(sk, Bk, [kk]);
+         return null === ek ? kk : ek[1]
+       }(kk);
+       return Oe(ek) ? 4 : ge(kk) ? 3 : Ie(ek) ? function(kk) {
+         return Mk(Ve, he, [kk])
+       }(ek) ? -1 : ek === Ee ? 0 : 1 : 2
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1429-L1438` → after: `L443-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L443-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L443-L470) · [Before (L1429-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1429-L1438)

```diff
-     function gZ(ZZ) {
-       const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
-         QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
-         aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
-       if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
-       let GZ = null;
-       for (let pZ = 0; pZ < sZ.length; pZ++) {
-         if (1 === fZ[pZ].size) continue;
-         const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
-         (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
+     function KC() {
+       const kk = function() {
+         const kk = jk();
+         return lk === ck || lk === Ak ? (Mk = rk, bk = ak) : Mk = wk, kk
+       }();
+       try {
+         if (null === CC || !Ne(CC)) {
+           const kk = function() {
+             if (void 0 === Je) return null;
+             let kk = GC() ? null : "wh:wa";
+             const ek = ek => {
+               null !== ek && (null === kk || uC(ek) > uC(kk)) && (kk = ek)
+             };
+             for (let Ck = 0; Ck < pe.length; Ck++) {
+               const kk = pe[Ck];
+               void 0 === kk || VC(kk) || ek(YC(kk))
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L1444-L2812` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L475-L479) · [Before (L1444-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L1444-L2812)

```diff
-       const QZ = new Map;
-       for (const sZ of ZZ) {
-         var aZ;
-         const ZZ = fZ(sZ);
-         QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
-       }
-       return [...QZ.values()]
-     }
-   },
-   39697: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ
-     });
-     var aZ = QZ(5822),
-       sZ = QZ(1509),
-       GZ = QZ(5876),
- ... (1353 more removed lines; see GitHub link above)
+       if ("load" === ek) return void(XC ??= Ce(kk, ek));
+       const Ck = Ce(kk, ek);
+       for (let Xk = 0; Xk < oC; Xk++)
+         if (SC[Xk] === Ck) return;
+       oC < wC && (SC[oC++] = Ck)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L2816-L2822` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L483-L490) · [Before (L2816-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L2816-L2822)

```diff
-       aZ.e.set({
-         screenshotMode: !1
-       })
-     }
-     async function zZ() {
-       const ZZ = performance.now(),
-         fZ = await async function(ZZ, fZ) {
+       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== XC) return XC;
+       if (kk && KC(), null !== CC) return CC;
+       if (void 0 === Je) return "wn:unsupported";
+       const ek = (0, Xk.l)();
+       return null === ek ? function(kk) {
+         if (0 === oC) return null;
+         if (kk || null === TC) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L2824-L3121` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L492-L495) · [Before (L2824-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L2824-L3121)

```diff
-           for (; QZ < KZ;) {
-             let sZ;
-             try {
-               sZ = await ZZ()
-             } catch (aZ) {
-               if (0 === QZ) throw aZ;
-               return {
-                 outcome: "failed",
-                 error: aZ,
-                 blanks: QZ
-               }
-             }
-             if (!await fZ(sZ)) return {
-               outcome: "saved",
-               blob: sZ,
-               blanks: QZ
- ... (282 more removed lines; see GitHub link above)
+           try {
+             kk = (Qe() / iC | 0) % oC
+           } catch {}
+           TC = SC[kk] ?? SC[0]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L3124-L3573` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L498) · [Before (L3124-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L3124-L3573)

```diff
-       }
-   },
-   13498: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(3058),
-       GZ = QZ(1782),
-       pZ = QZ(1845),
-       yZ = QZ(7125);
-     const rZ = async () => {
-       if ((0, pZ.k)()) {
-         if (!0 !== await GZ.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
- ... (434 more removed lines; see GitHub link above)
+       }(kk) : `wn:${ek}`
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L3575-L3615` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/106.js#L500) · [Before (L3575-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/106.js#L3575-L3615)

```diff
-   },
-   13401: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return !ZZ.hidden && (fZ || !ZZ.isRewardedAd)
-     }
- 
-     function sZ(ZZ) {
-       return "object" === typeof ZZ ? ZZ.option : ZZ
-     }
- 
-     function GZ(ZZ, fZ) {
-       var QZ;
-       if ("dropdown" === (null === (QZ = ZZ.userInput) || void 0 === QZ ? void 0 : QZ.type) && "object" === typeof ZZ.userInput.dropdownOptions[0]) {
-         for (const QZ of ZZ.userInput.dropdownOptions)
-           if (sZ(QZ) === fZ) return "object" === typeof QZ ? QZ.cost : ZZ.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ZZ, "input:", fZ)
- ... (25 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107];
+ export const ids = [107, 286, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L28` → after: `L4-L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L2267) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L28)

```diff
-   11037: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       AdinPlaySdkAdaptor: () => MZ
-     });
-     var aZ = QZ(1752),
-       sZ = QZ(151),
-       GZ = QZ(1482),
-       pZ = QZ(920),
-       yZ = QZ(6186),
-       rZ = QZ(6188);
- 
-     function NZ(ZZ) {
-       let fZ = 0;
-       ZZ("addEventListener", 2, ((ZZ, QZ) => {
-         if (!QZ) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === ZZ.gdprApplies && (0, yZ.noteNoGdprChoiceComing)();
- ... (9 more removed lines; see GitHub link above)
+   40092: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Gk,
+       g: () => wk,
+       h: () => ik,
+       l: () => Tk
+     });
+     var Xk = Ck(156),
+       Sk = Ck(40101);
+ 
+     function Tk(kk) {
+       return Object.entries(kk).sort(((kk, ek) => ek[1] - kk[1]))
+     }
+ 
+     function wk(kk, ek) {
+       var Ck, Xk;
+ ... (2248 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L30-L31` → after: `L2269-L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2269-L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L2269-L2973) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L30-L31)

```diff
-           sZ === fZ && (0, yZ.updateAnalyticsConsent)(QZ && !0 === (null === (aZ = ZZ.nonIabVendorConsents) || void 0 === aZ ? void 0 : aZ[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+           Uk.current = kk, null === (ek = dk.current) || void 0 === ek || ek.querySelectorAll("[data-arm]").forEach((ek => {
+             Object.assign(ek.style, nk(function(kk) {
+               return {
+                 x: Number(kk.dataset.x),
+                 y: Number(kk.dataset.y),
+                 arm: kk.dataset.arm
+               }
+             }(ek), kk, Pk.current))
+           }))
+         }, () => {
+           Yk.current = null
+         }
+       }), [Yk]);
+       const pk = null !== Vk && void 0 !== Vk ? Vk : Uk.current;
+       return (0, uk.jsx)("div", {
+         ref: dk,
+ ... (689 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L34-L36` → after: `L2976-L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2976-L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L2976-L2995) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L34-L36)

```diff
-     var gZ = QZ(904),
-       IZ = QZ(6456),
-       CZ = QZ(1951);
+   },
+   40326: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => Gk,
+       e: () => ik
+     });
+     var Xk = Ck(62),
+       Sk = Ck(8358),
+       Tk = Ck(116),
+       wk = Ck(2816);
+ 
+     function ik(kk, ek, Ck, wk) {
+       (0, Xk.useEffect)((() => {
+         var Xk;
+         const ik = (0, Sk.b)();
+         if (!ek || null === ik || (0, Tk.isMobileApp)()) return;
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L39-L42` → after: `L2998-L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L2998-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L2998-L3148) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L39-L42)

```diff
-       const fZ = Array.isArray(ZZ) ? ZZ.flat(2)[0] : void 0;
-       if ("string" !== typeof fZ) return "";
-       const QZ = fZ.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return gZ.p.test(QZ) ? QZ : ""
+       const ek = (0, Xk.useRef)(null);
+       return ik(ek, kk, ".InvenBody", (0, wk.h)("inventory", (kk => null !== kk.chest)) ? "chest" : "inventory"), ek
+     }
+   },
+   13559: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Sk,
+       c: () => Xk
+     });
+     const Xk = "controllerOpenKeyboard",
+       Sk = "controllerKeyboardVisible"
+   },
+   13700: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => xk,
+       h: () => Uk,
+ ... (135 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L46` → after: `L3159-L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3159-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3159-L3163) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L46)

```diff
-       return "number" === typeof ZZ && Number.isSafeInteger(ZZ) && ZZ >= 0 ? ZZ : 0
+       Xk = kk
+     }
+ 
+     function Tk() {
+       return Xk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L50-L53` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3229) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L50-L53)

```diff
-       var fZ, QZ, aZ;
-       const sZ = "string" === typeof ZZ ? ZZ : "",
-         GZ = "" === sZ ? null : null !== (fZ = null === (QZ = document.getElementById(sZ)) || void 0 === QZ ? void 0 : QZ.closest(`[${IZ.g}]`)) && void 0 !== fZ ? fZ : null,
-         pZ = null !== (aZ = null === GZ || void 0 === GZ ? void 0 : GZ.getAttribute(IZ.g)) && void 0 !== aZ ? aZ : "";
+       var ek;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L55-L56` → after: `L3231-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3231-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3231-L3232) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L55-L56)

```diff
-         placement: gZ.r.test(pZ) ? pZ : "",
-         adUnit: ((null === GZ || void 0 === GZ ? void 0 : GZ.id) || sZ).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, gZ.vb)
+         ...Sk.d.store,
+         yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L60-L61` → after: `L3242-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3242-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3242-L3245) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L60-L61)

```diff
-       constructor() {
-         this.counts = new Map
+       constructor(kk) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, wk(kk, (kk => {
+           this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
+         }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L63-L69` → after: `L3247-L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3247-L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3247-L3249) · [Before (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L63-L69)

```diff
-       add(ZZ) {
-         const fZ = JSON.stringify(ZZ),
-           QZ = this.counts.get(fZ);
-         void 0 === QZ ? (this.counts.set(fZ, {
-           count: ZZ,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : QZ.ads = Math.min(QZ.ads + 1, gZ.rb)
+       show(kk) {
+         var ek;
+         this.view = kk, null === (ek = this.opened) || void 0 === ek || ek.show(kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L71-L81` → after: `L3251-L3260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3251-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3251-L3260) · [Before (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L71-L81)

```diff
-       send() {
-         for (const {
-             count: ZZ,
-             ads: fZ
-           }
-           of this.counts.values())(0, CZ.reportClientAnalyticsEvent)({
-           type: "adAdvertiser",
-           ...ZZ,
-           count: fZ
-         });
-         this.counts.clear()
+       resize(kk, ek) {
+         var Ck;
+         this.size = {
+           width: kk,
+           height: ek
+         }, null === (Ck = this.opened) || void 0 === Ck || Ck.resize(kk, ek)
+       }
+       close() {
+         var kk;
+         this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L85-L86` → after: `L3264-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3264-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3264-L3275) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L85-L86)

```diff
-       constructor() {
-         this.domains = new WeakMap
+       constructor(kk) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), wk(kk, (kk => {
+           if (this.closed) kk.close();
+           else {
+             this.opened = kk, null !== this.size && kk.resize(...this.size);
+             for (const [ek, Ck] of this.cosmetics) kk.setCosmetic(ek, Ck);
+             null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
+           }
+         }))
+       }
+       get dev() {
+         return this.opened.dev
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L88-L89` → after: `L3277-L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3277-L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3277-L3281) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L88-L89)

```diff
-       requested(ZZ) {
-         const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.slot;
+       isReady() {
+         var kk, ek;
+         return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
+       }
+       setCosmetic(kk, ek) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L91` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3283) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L91)

```diff
-         "object" === typeof fZ && null !== fZ && this.domains.set(fZ, KZ(null === (QZ = fZ.getTargeting) || void 0 === QZ ? void 0 : QZ.call(fZ, "hb_adomain")))
+         this.cosmetics.set(kk, ek), null === (Ck = this.opened) || void 0 === Ck || Ck.setCosmetic(kk, ek)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L93` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3285) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L93)

```diff
-       rendered(ZZ) {
+       setNametag(kk) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L95-L97` → after: `L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3287) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L95-L97)

```diff
-         if ("object" !== typeof ZZ || null === ZZ) return "";
-         const QZ = this.domains.get(ZZ);
-         return this.domains.delete(ZZ), null !== QZ && void 0 !== QZ ? QZ : KZ(null === (fZ = ZZ.getTargeting) || void 0 === fZ ? void 0 : fZ.call(ZZ, "hb_adomain"))
+         null === (ek = this.opened) || void 0 === ek || ek.setNametag(kk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L99-L107` → after: `L3289-L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3289-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3289-L3349) · [Before (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L99-L107)

```diff
-     }
- 
-     function hZ(ZZ, fZ) {
-       return QZ => {
-         try {
-           fZ(QZ)
-         } catch (aZ) {
-           console.error(`AD: couldn't count ${ZZ}`, aZ)
-         }
+       playEmote(kk) {
+         var ek;
+         null === (ek = this.opened) || void 0 === ek || ek.playEmote(kk)
+       }
+       setArmour(kk) {
+         var ek;
+         this.armour = kk, null === (ek = this.opened) || void 0 === ek || ek.setArmour(kk)
+       }
+       showScene(kk) {
+         var ek;
+         this.sceneShown = kk, null === (ek = this.opened) || void 0 === ek || ek.showScene(kk)
+       }
+       setParked(kk) {
+         var ek;
+         this.parked = kk, null === (ek = this.opened) || void 0 === ek || ek.setParked(kk)
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L110-L203` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3352) · [Before (L110-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L110-L203)

```diff
- 
-     function oZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const fZ = new qZ,
-         QZ = new zZ;
-       let aZ = !1;
-       const sZ = hZ("a GPT request", (ZZ => {
-           QZ.requested(ZZ)
-         })),
-         GZ = hZ("a GPT render", (ZZ => {
-           aZ || function(ZZ, fZ, QZ) {
-             var aZ, sZ;
-             !1 === (null === QZ || void 0 === QZ ? void 0 : QZ.isEmpty) && ZZ.add({
-               ...uZ(null === (aZ = QZ.slot) || void 0 === aZ || null === (sZ = aZ.getSlotElementId) || void 0 === sZ ? void 0 : sZ.call(aZ)),
-               source: "gpt",
-               advertiserDomain: fZ.rendered(QZ.slot),
- ... (78 more removed lines; see GitHub link above)
+     const Vk = new class {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L205-L239` → after: `L3354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3354) · [Before (L205-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L205-L239)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = LZ, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
-       }
-       static async setup() {
-         return (0, pZ.canonicaliseZonesWhenIdle)(LZ), (0, yZ.setUpGtag)({
-             tcfCmp: !0
-           }), AZ(), await (0, GZ.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void NZ(window.__tcfapi);
-             let ZZ = 0;
-             const fZ = window.setInterval((() => {
-               ZZ++;
-               const QZ = window.__tcfapi;
-               QZ ? (window.clearInterval(fZ), NZ(QZ)) : ZZ >= 150 && window.clearInterval(fZ)
-             }), 200)
-           }(), oZ(), "bloxd" === WZ.siteUsed && (0, sZ.g)() && "1" === SZ.currentUrl.getSearchParam("hash") && QZ.e(343).then((() => QZ(44442))).then((ZZ => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L241-L246` → after: `L3356-L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3356-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3356-L3357) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L241-L246)

```diff
-       playVideoAd(ZZ, fZ) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (fZ ? ` (alias: ${fZ})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: fZ
-           })
-         })), window.adStartSoPause(ZZ)) : (ZZ(), console.error("AIP ad lib not loaded, no ad playing"))
+       setHost(kk) {
+         this.host = kk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L248-L249` → after: `L3359-L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3359-L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3359-L3360) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L248-L249)

```diff
-       whenVideoAdShows(ZZ) {
-         return (0, nZ.d)(ZZ)
+       setDefaultHost(kk) {
+         this.makeDefault = kk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L251-L253` → after: `L3362-L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3362-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3362-L3363) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const ZZ = document.getElementById(nZ.g);
-         return null !== ZZ && ZZ.childElementCount > 0 && "none" !== getComputedStyle(ZZ).display
+       hostNow() {
+         return this.current()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L255-L271` → after: `L3365-L3368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3365-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3365-L3368) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const ZZ = document.getElementById(nZ.g);
-         if (null === ZZ) return;
-         const fZ = () => {
-           null !== ZZ.firstChild && ZZ.replaceChildren(), "none" !== ZZ.style.display && (ZZ.style.display = "none")
-         };
-         fZ(), this.stopKeepingCleared();
-         const QZ = new MutationObserver(fZ);
-         QZ.observe(ZZ, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const aZ = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), eZ);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L274-L275` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3372-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3372-L3373) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L274-L275)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
+       openMob(kk) {
+         return new ik(this.current().openMob(kk))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L277-L288` → after: `L3375-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3375-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3375-L3376) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L277-L288)

```diff
-       renderBanner(ZZ) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: fZ,
-           alias: QZ
-         } = ZZ;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: fZ,
-             alias: QZ
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(ZZ.divId), QZ ? `(alias: ${QZ})` : "")
+       openPet(kk) {
+         return new ik(this.current().openPet(kk))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L290-L293` → after: `L3378-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3378-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3378-L3379) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L290-L293)

```diff
-       clearBanner(ZZ) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(ZZ.divId)
-         })), console.log(`AD: Clearing aip banner ad ${ZZ.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       openMobLineup(kk) {
+         return new ik(this.current().openMobLineup(kk))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L295-L298` → after: `L3381-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3381-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3381-L3382) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(ZZ, fZ) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(ZZ.divId, fZ)
-         }))
+       client() {
+         return this.current().client
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L300-L305` → after: `L3384-L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3384-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3384-L3385) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(ZZ, fZ) {
-             fZ.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       openCharacter(kk, ek) {
+         return new Gk(this.current().openCharacter(kk, ek))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L309` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3389) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L309)

```diff
-   8131: (ZZ, fZ, QZ) => {
+   40190: (kk, ek, Ck) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L311-L330` → after: `L3391-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3391-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3391-L3417) · [Before (L311-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L311-L330)

```diff
-       d: () => oZ,
-       e: () => IZ,
-       g: () => sZ,
-       k: () => CZ,
-       l: () => GZ,
-       o: () => qZ
-     });
-     var aZ = QZ(8136);
-     const sZ = "preroll",
-       GZ = "data-preroll-waiting",
-       pZ = 1e4,
-       yZ = /click the play icon/i,
-       rZ = 200;
-     let NZ = 0,
-       gZ = null;
- 
- ... (4 more removed lines; see GitHub link above)
+       e: () => Xk.b,
+       f: () => Tk,
+       h: () => Xk.e
+     });
+     var Xk = Ck(40195);
+     class Sk {
+       constructor() {
+         this.client = "wasm"
+       }
+       open(kk) {
+         return Ck.e(234).then((() => Ck(13898))).then((kk => kk.loadWasmPreviews())).then((() => {
+           const ek = Xk.e.hostNow();
+           if (ek === this) throw new Error("the wasm client's previews set no host");
+           return kk(ek)
+         }))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L334-L341` → after: `L3421-L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3421-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3421-L3422) · [Before (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L334-L341)

```diff
-     function CZ() {
-       const ZZ = document.getElementById(sZ);
-       return null === ZZ ? null : KZ(ZZ).filter(vZ).map((ZZ => ({
-         width: ZZ.clientWidth,
-         height: ZZ.clientHeight,
-         state: ZZ.ended ? "ended" : uZ(ZZ) ? "playing" : "paused",
-         playedS: ZZ.currentTime
-       })))
+     function Tk(kk) {
+       return Xk.e.openMobLineup(kk)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L345-L351` → after: `L3434-L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3434-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3434-L3440) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L345-L351)

```diff
-       const fZ = [...ZZ.querySelectorAll("video")];
-       for (const QZ of ZZ.querySelectorAll("iframe")) {
-         let ZZ = null;
-         try {
-           ZZ = QZ.contentDocument
-         } catch {}
-         null !== ZZ && fZ.push(...KZ(ZZ))
+       var ek;
+       return null === kk ? null : null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : null
+     }
+ 
+     function Tk(kk, ek) {
+       return Xk.set(kk, ek), () => {
+         Xk.get(kk) === ek && Xk.delete(kk)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L356-L357` → after: `L3500-L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3500-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3500-L3526) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L356-L357)

```diff
-     function vZ(ZZ) {
-       return ZZ.clientWidth > 1 && ZZ.clientHeight > 1
+     function ik() {
+       return (0, Tk.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const Gk = new class {
+       constructor(kk) {
+         this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(kk, ek) {
+         var Ck;
+         if (!this.deps.enabled()) return;
+         const Xk = wk[kk],
+           Sk = null !== ek && void 0 !== ek ? ek : Xk.pattern;
+         if (null === Sk) return void console.warn("No vibration pattern for", kk);
+         const Tk = this.deps.now();
+         Tk - this.lastAnyAt < 40 && Xk.priority < this.playingPriority || Tk - (null !== (Ck = this.lastAt.get(kk)) && void 0 !== Ck ? Ck : -1 / 0) < Xk.minGapMs || Tk < this.playingUntil && Xk.priority < this.playingPriority || (this.lastAt.set(kk, Tk), this.lastAnyAt = Tk, this … [truncated]
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L360-L361` → after: `L3529-L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3529-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3529-L3530) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L360-L361)

```diff
-     function uZ(ZZ) {
-       return !ZZ.paused && ZZ.currentTime > 0
+     function Sk(kk, ek) {
+       return wk(Tk(kk), Tk(ek))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L368-L455` → after: `L3534-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3534-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3534-L3541) · [Before (L368-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L368-L455)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qZ;
-       const IZ = document.getElementById(sZ);
-       if (null === IZ) return ZZ(!0), () => {};
-       const CZ = {
-         opened: null,
-         shown: null
-       };
-       gZ = CZ;
-       let oZ = !1;
-       const nZ = ZZ => {
-         oZ || (oZ = !0, CZ.opened = {
-           why: ZZ,
-           at: performance.now()
-         }, clearTimeout(VZ), NZ--, 0 === NZ && IZ.removeAttribute(GZ))
-       };
- ... (72 more removed lines; see GitHub link above)
+       var ek, Ck, Xk, Sk, Tk;
+       return {
+         textureOverrides: null !== (ek = kk.textureOverrides) && void 0 !== ek ? ek : {},
+         modelOverrides: null !== (Ck = kk.modelOverrides) && void 0 !== Ck ? Ck : {},
+         skyBoxes: null !== (Xk = kk.skyBoxes) && void 0 !== Xk ? Xk : {},
+         customCss: null !== (Sk = kk.customCss) && void 0 !== Sk ? Sk : {
+           fontFaces: [],
+           classStyles: {}
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L457-L471` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3543) · [Before (L457-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L457-L471)

```diff
-         HZ = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const aZ of HZ) aZ.addEventListener("resize", iZ);
-       window.addEventListener("orientationchange", iZ);
-       const PZ = Date.now(),
-         UZ = PZ + fZ + hZ,
-         kZ = () => {
-           const fZ = tZ + zZ - Date.now();
-           fZ > 0 && Date.now() < UZ ? VZ = setTimeout(kZ, Math.min(fZ, UZ - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-PZ)/1e3}s, letting it take clicks`), nZ("bound"), ZZ(!1))
-         };
-       let VZ = setTimeout(kZ, fZ);
-       const DZ = setTimeout((() => {
-         cZ("ended")
-       }), Math.max(fZ, QZ));
-       return () => {
-         cZ("ended")
+         animations: null !== (Tk = kk.animations) && void 0 !== Tk ? Tk : {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L475` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3560) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L475)

```diff
-   8136: (ZZ, fZ, QZ) => {
+   8875: (kk, ek, Ck) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L481-L482` → after: `L3565-L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3565-L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3565-L3567) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L481-L482)

```diff
-     const aZ = .05,
-       sZ = .25;
+     var Xk = Ck(3209),
+       Sk = Ck(8881);
+     let Tk = null;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L484-L486` → after: `L3569-L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3569-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3569-L3572) · [Before (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L484-L486)

```diff
-     function GZ(ZZ, fZ) {
-       const QZ = Number.parseFloat(fZ.getComputedStyle(ZZ).opacity);
-       return Number.isNaN(QZ) ? 1 : QZ
+     function wk(kk) {
+       Tk = {
+         pack: kk.metaData.id === Xk.d ? null : kk
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L489-L493` → after: `L3575-L3581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3575-L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3575-L3581) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L489-L493)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       let aZ = 1,
-         sZ = ZZ;
-       for (; null !== sZ;) aZ *= GZ(sZ, QZ), sZ = sZ === fZ ? null : sZ.parentElement;
-       return aZ
+     function ik(kk) {
+       return !(null === Tk || !(0, Sk.f)(Tk.pack, kk)) && (Tk = null, !0)
+     }
+   },
+   13683: (kk, ek, Ck) => {
+     function Xk(kk, ek) {
+       return !kk.hidden && (ek || !kk.isRewardedAd)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L497-L504` → after: `L3585-L3593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3585-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3585-L3593) · [Before (L497-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L497-L504)

```diff
-       const fZ = ZZ.ownerDocument.defaultView;
-       if (null === fZ) return !1;
-       const QZ = fZ.innerWidth * fZ.innerHeight * sZ;
-       for (const sZ of ZZ.querySelectorAll("iframe")) {
-         var GZ;
-         if (!(sZ.clientWidth * sZ.clientHeight < QZ || !1 === (null === (GZ = sZ.checkVisibility) || void 0 === GZ ? void 0 : GZ.call(sZ, {
-             visibilityProperty: !0
-           }))) && pZ(sZ, ZZ, fZ) >= aZ) return !0
+       return "object" === typeof kk ? kk.option : kk
+     }
+ 
+     function Tk(kk, ek) {
+       var Ck;
+       if ("dropdown" === (null === (Ck = kk.userInput) || void 0 === Ck ? void 0 : Ck.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
+         for (const Ck of kk.userInput.dropdownOptions)
+           if (Sk(Ck) === ek) return "object" === typeof Ck ? Ck.cost : kk.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", ek)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L506` → after: `L3595-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3595-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3595-L3601) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L506)

```diff
-       return !1
+       return kk.cost
+     }
+ 
+     function wk(kk, ek, Ck) {
+       var Xk;
+       const Sk = null !== (Xk = Ck.excludedPlayers) && void 0 !== Xk ? Xk : [ek];
+       return kk.filter((kk => !Sk.includes(kk)))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L508` → after: `L3603-L3618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L3603-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/107.js#L3603-L3618) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/107.js#L508)

```diff
-   }
+     Ck.d(ek, {
+       d: () => Tk,
+       h: () => Sk,
+       k: () => wk,
+       m: () => Xk
+     })
+   },
+   40139: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk,
+       h: () => Sk
+     });
+     const Xk = "bedwarsQuickBuy",
+       Sk = ["damage", "protection", "generator"]
+   },
+   40054: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L9)

```diff
-   8229: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => gZ,
-       e: () => NZ,
-       f: () => vZ,
-       h: () => IZ
+   11351: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       AdinPlaySdkAdaptor: () => qk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11-L31` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L8-L13) · [Before (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L11-L31)

```diff
-     var aZ = QZ(7369),
-       sZ = QZ(8191),
-       GZ = QZ(4719);
-     const pZ = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
- ... (5 more removed lines; see GitHub link above)
+     var Xk = Ck(1801),
+       Sk = Ck(139),
+       Tk = Ck(1477),
+       wk = Ck(903),
+       ik = Ck(6394),
+       Gk = Ck(6402);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L34-L50` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L16-L22) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L34-L50)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = rZ(ZZ)) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : null
-     }
- 
-     function gZ(ZZ) {
-       const fZ = ZZ.getBoundingClientRect(),
-         QZ = function(ZZ) {
-           var fZ;
-           const QZ = rZ(ZZ),
-             aZ = null === (fZ = ZZ.parentElement) || void 0 === fZ ? void 0 : fZ.style;
-           return QZ && aZ ? {
-             x: parseFloat(aZ.getPropertyValue(QZ.x)) || 0,
-             y: parseFloat(aZ.getPropertyValue(QZ.y)) || 0
-           } : {
-             x: 0,
-             y: 0
- ... (1 more removed lines; see GitHub link above)
+       let ek = 0;
+       kk("addEventListener", 2, ((kk, Ck) => {
+         if (!Ck) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === kk.gdprApplies && (0, ik.noteNoGdprChoiceComing)();
+         const Xk = function(kk) {
+           const ek = "useractioncomplete" === kk.eventStatus || "tcloaded" === kk.eventStatus && !!kk.tcString;
+           return kk.gdprApplies && ek ? Gk.e.every((ek => !0 === kk.purpose.consents[ek])) : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L52-L97` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L24-L28) · [Before (L52-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L52-L97)

```diff
-       return {
-         left: fZ.left - QZ.x,
-         top: fZ.top - QZ.y,
-         right: fZ.right - QZ.x,
-         bottom: fZ.bottom - QZ.y,
-         width: fZ.width,
-         height: fZ.height,
-         move: QZ
-       }
-     }
- 
-     function IZ(ZZ, fZ) {
-       return ZZ.classList.contains((0, GZ.I)(fZ))
-     }
- 
-     function CZ(ZZ, fZ) {
- ... (30 more removed lines; see GitHub link above)
+         if (null === Xk) return;
+         const Sk = ++ek;
+         if (!Xk) return void(0, ik.updateAnalyticsConsent)(!1);
+         const Tk = window.__tcfapi;
+         Tk ? Tk("getNonIABVendorConsents", 2, ((kk, Ck) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L99-L185` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L30-L32) · [Before (L99-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L99-L185)

```diff
-           const aZ = rZ.querySelector(fZ.key),
-             sZ = aZ ? gZ(aZ) : null;
-           return {
-             vars: fZ,
-             was: null !== (QZ = null === sZ || void 0 === sZ ? void 0 : sZ.move) && void 0 !== QZ ? QZ : {
-               x: 0,
-               y: 0
-             },
-             box: sZ && sZ.width > 0 && sZ.height > 0 ? sZ : null,
-             placed: CZ(ZZ.documentElement, fZ.id),
-             ownMove: IZ(ZZ.documentElement, fZ.id)
-           }
-         })),
-         [hZ, oZ] = zZ,
-         nZ = hZ.box && oZ.box && !hZ.ownMove && !oZ.ownMove && (hZ.placed || oZ.placed) && hZ.box.left < oZ.box.right && oZ.box.left < hZ.box.right ? (0, sZ.E)([hZ.box, oZ.box]) : null;
-       for (const {
- ... (71 more removed lines; see GitHub link above)
+           Sk === ek && (0, ik.updateAnalyticsConsent)(Ck && !0 === (null === (Xk = kk.nonIabVendorConsents) || void 0 === Xk ? void 0 : Xk[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L189-L196` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L39-L42) · [Before (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L189-L196)

```diff
-       let {
-         start: fZ,
-         end: QZ,
-         width: aZ,
-         zoneRight: GZ
-       } = ZZ;
-       const pZ = Math.max(0, Math.floor(QZ - fZ - aZ));
-       return null === GZ ? 0 : Math.min(pZ, Math.max(0, Math.ceil(GZ + sZ - fZ)))
+       const ek = Array.isArray(kk) ? kk.flat(2)[0] : void 0;
+       if ("string" !== typeof ek) return "";
+       const Ck = ek.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return Yk.m.test(Ck) ? Ck : ""
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L200-L205` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L46) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L200-L205)

```diff
-       var fZ;
-       const QZ = ZZ.querySelector(".JoystickZone"),
-         aZ = null === QZ || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
-       if (!QZ || !aZ || 0 === aZ.width) return null;
-       const sZ = null === (fZ = QZ.parentElement) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect();
-       return sZ && sZ.width > 0 ? Math.min(aZ.right, sZ.left + sZ.width * CZ) : aZ.right
+       return "number" === typeof kk && Number.isSafeInteger(kk) && kk >= 0 ? kk : 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L210-L219` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L50-L56) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L210-L219)

```diff
-       return Array.from(ZZ.children).filter((ZZ => !ZZ.classList.contains("HotBarRow")))
-     }
- 
-     function vZ(ZZ, fZ, QZ, aZ) {
-       let sZ = ZZ;
-       for (let GZ = 0; GZ < fZ.length; GZ++) {
-         const ZZ = QZ(sZ),
-           GZ = fZ.filter((fZ => fZ.left < ZZ.right && fZ.right > ZZ.left && fZ.top < ZZ.bottom && fZ.bottom > ZZ.top));
-         if (0 === GZ.length) break;
-         sZ = aZ(Math.min(...GZ.map((ZZ => ZZ.top))))
+       var ek, Ck, Xk;
+       const Sk = "string" === typeof kk ? kk : "",
+         Tk = "" === Sk ? null : null !== (ek = null === (Ck = document.getElementById(Sk)) || void 0 === Ck ? void 0 : Ck.closest(`[${dk.e}]`)) && void 0 !== ek ? ek : null,
+         wk = null !== (Xk = null === Tk || void 0 === Tk ? void 0 : Tk.getAttribute(dk.e)) && void 0 !== Xk ? Xk : "";
+       return {
+         placement: Yk.o.test(wk) ? wk : "",
+         adUnit: ((null === Tk || void 0 === Tk ? void 0 : Tk.id) || Sk).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Yk.mb)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L223-L249` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L59-L61) · [Before (L223-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L223-L249)

```diff
- 
-     function uZ(ZZ) {
-       return function(ZZ) {
-         const fZ = [],
-           QZ = (ZZ, aZ) => {
-             const sZ = ZZ.getBoundingClientRect();
-             if (sZ.width > 0 && sZ.height > 0) fZ.push(ZZ);
-             else if (aZ < 2)
-               for (const fZ of Array.from(ZZ.children)) QZ(fZ, aZ + 1)
-           };
-         for (const aZ of ZZ) QZ(aZ, 0);
-         return fZ
-       }(KZ(ZZ).flatMap((ZZ => ZZ.classList.contains("AuraBarWrapper") ? [] : ZZ.classList.contains("BottomScreenStatBarList") ? Array.from(ZZ.children) : [ZZ]))).filter((ZZ => !ZZ.matches(qZ)))
-     }
-     const qZ = "[data-over-keys]",
-       zZ = 8;
- ... (11 more removed lines; see GitHub link above)
+     class Pk {
+       constructor() {
+         this.counts = new Map
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L251-L269` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L63-L69) · [Before (L251-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L251-L269)

```diff
-       const GZ = Math.ceil(ZZ.bottom - sZ);
-       return ZZ.top - GZ < QZ ? 0 : GZ
-     }
- 
-     function oZ(ZZ) {
-       const fZ = ZZ.querySelector(".BottomMiddleElements"),
-         QZ = fZ ? Array.from(fZ.querySelectorAll(qZ)) : [];
-       if (0 === QZ.length || ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const sZ = Array.from(ZZ.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(aZ.f).filter((ZZ => null !== ZZ));
-       for (const aZ of QZ) {
-         const ZZ = aZ.getBoundingClientRect(),
-           fZ = parseFloat(aZ.style.getPropertyValue("--over-keys-lift")) || 0,
-           QZ = ZZ.width > 0 ? hZ({
-             left: ZZ.left,
-             top: ZZ.top + fZ,
-             right: ZZ.right,
- ... (3 more removed lines; see GitHub link above)
+       add(kk) {
+         const ek = JSON.stringify(kk),
+           Ck = this.counts.get(ek);
+         void 0 === Ck ? (this.counts.set(ek, {
+           count: kk,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : Ck.ads = Math.min(Ck.ads + 1, Yk.jb)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L271-L349` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L71-L74) · [Before (L271-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L271-L349)

```diff
-     }
- 
-     function nZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = ZZ.querySelector(":scope > .AuraBarWrapper")) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
-       return (aZ && aZ.height > 0 ? aZ.top : fZ) - GZ
-     }
-     const JZ = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function cZ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ => ZZ.map((ZZ => ZZ.getBoundingClientRect())),
-         pZ = NZ({
-           ...QZ,
-           obstacles: GZ(QZ.obstacles.filter((ZZ => !ZZ.matches(JZ))))
-         }),
-         yZ = fZ.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: kk,
+             ads: ek
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L351-L367` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L76-L79) · [Before (L351-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L351-L367)

```diff
-         }(vZ, CZ),
-         oZ = rZ.get(uZ),
-         nZ = {
-           shift: 0,
-           rise: null
-         };
-       let JZ = 0;
-       if (hZ) {
-         var cZ;
-         const fZ = zZ.getBoundingClientRect(),
-           QZ = hZ.right - hZ.left,
-           GZ = hZ.bottom - hZ.top;
-         nZ.shift = (0, aZ.F)({
-           start: fZ.left,
-           end: fZ.right,
-           width: QZ,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, uk.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...kk,
+           count: ek
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L369-L384` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L81) · [Before (L369-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L369-L384)

```diff
-         const rZ = qZ.getBoundingClientRect().top,
-           NZ = (0, aZ.i)(uZ, rZ),
-           IZ = (0, aZ.q)(uZ).filter((ZZ => !ZZ.classList.contains("BottomScreenMessage"))),
-           KZ = fZ.left + nZ.shift;
-         if (nZ.rise = (0, aZ.l)(yZ, uZ, {
-             left: KZ,
-             right: KZ + QZ,
-             height: GZ,
-             rowTop: rZ,
-             besideBottom: NZ,
-             obstacles: IZ
-           }, `${Math.round(fZ.left)}+${nZ.shift}:${Math.round(QZ)}x${Math.round(GZ)}`, (null !== (cZ = null === oZ || void 0 === oZ ? void 0 : oZ.shift) && void 0 !== cZ ? cZ : 0) === nZ.shift), (0, pZ.h)(CZ, "shop") || (0, pZ.h)(CZ, "bag")) {
-           const fZ = gZ * (0, sZ.Z)(ZZ),
-             QZ = null !== nZ.rise ? rZ - nZ.rise : rZ - aZ.c - (vZ.classList.contains("NoAuraBar") ? 0 : fZ);
-           JZ = Math.round(rZ - aZ.c - fZ - QZ)
-         }
+         this.counts.clear()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L392-L495` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L84-L86) · [Before (L392-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L392-L495)

```diff
-   },
-   8185: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => SZ,
-       h: () => cZ
-     });
-     var aZ = QZ(8191),
-       sZ = QZ(8197),
-       GZ = QZ(1415),
-       pZ = QZ(8222),
-       yZ = QZ(8229);
-     const rZ = 6;
-     var NZ = QZ(8238);
-     const gZ = 8,
-       IZ = 10,
-       CZ = 6.5;
- ... (88 more removed lines; see GitHub link above)
+     class xk {
+       constructor() {
+         this.domains = new WeakMap
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L515` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L88-L89) · [Before (L497-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L497-L515)

```diff
-     }
- 
-     function qZ(ZZ, fZ) {
-       return null === fZ ? null : Math.min(fZ, Math.max(0, Math.floor(ZZ.rowTop - ZZ.height)))
-     }
- 
-     function zZ(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       const GZ = fZ.right - Math.max(ZZ.width, oZ);
-       return hZ(ZZ, fZ, QZ, aZ, null !== (sZ = ZZ.keyFaces) && void 0 !== sZ ? sZ : [], pZ.c, (QZ => ({
-         left: GZ,
-         top: QZ - Math.max(ZZ.height, oZ),
-         right: fZ.right,
-         bottom: QZ
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(kk) {
+         const ek = null === kk || void 0 === kk ? void 0 : kk.slot;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L517-L523` → after: `L91-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L91-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L91-L98) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L517-L523)

```diff
-         const pZ = QZ - GZ;
-         return null !== (sZ = aZ({
-           ...fZ,
-           besideBottom: pZ,
-           judge: !0
-         })) && void 0 !== sZ ? sZ : Math.ceil(ZZ.rowTop - pZ)
-       }))
+         "object" === typeof ek && null !== ek && this.domains.set(ek, Kk(null === (Ck = ek.getTargeting) || void 0 === Ck ? void 0 : Ck.call(ek, "hb_adomain")))
+       }
+       rendered(kk) {
+         var ek;
+         if ("object" !== typeof kk || null === kk) return "";
+         const Ck = this.domains.get(kk);
+         return this.domains.delete(kk), null !== Ck && void 0 !== Ck ? Ck : Kk(null === (ek = kk.getTargeting) || void 0 === ek ? void 0 : ek.call(kk, "hb_adomain"))
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L529-L533` → after: `L101-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L101-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L101-L108) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L529-L533)

```diff
-     function cZ(ZZ) {
-       let {
-         inGame: fZ = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       bZ(ZZ) && bZ(ZZ), (0, NZ.e)(ZZ), (0, vZ.o)(ZZ), fZ && (0, yZ.f)(ZZ), (0, pZ.p)(ZZ), KZ(ZZ)
+     function ck(kk, ek) {
+       return Ck => {
+         try {
+           ek(Ck)
+         } catch (Xk) {
+           console.error(`AD: couldn't count ${kk}`, Xk)
+         }
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L536-L565` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L111-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L111-L140) · [Before (L536-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L536-L565)

```diff
-     function bZ(ZZ) {
-       var fZ, QZ;
-       const sZ = ZZ.documentElement.classList,
-         NZ = (0, yZ.h)(ZZ.documentElement, "shop"),
-         gZ = ZZ.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         IZ = null === gZ || void 0 === gZ ? void 0 : gZ.parentElement,
-         CZ = null === gZ || void 0 === gZ ? void 0 : gZ.closest(".BottomMiddleElements"),
-         KZ = null === CZ || void 0 === CZ ? void 0 : CZ.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
-       if (!gZ || !IZ || !CZ || !KZ || CZ.classList.contains("TouchInventoryOpen")) return !1;
-       const vZ = nZ.get(CZ);
-       if (function(ZZ, fZ) {
-           var QZ;
-           return !(!ZZ.contains("TouchHotbar") || !ZZ.contains("TouchHotbarBagOnly")) && (pZ.g.some((fZ => ZZ.contains(fZ))) || ZZ.contains("HudMove-shop") && !0 === (null === fZ || void 0 === fZ || null === (QZ = fZ.matchMedia) || void 0 === QZ ? void 0 : QZ.call(fZ, GZ.g).match … [truncated]
-         }(sZ, ZZ.defaultView)) return AZ(CZ, vZ, {
-         shift: 0,
-         rise: null,
- ... (14 more removed lines; see GitHub link above)
+     function Ak() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const ek = new Pk,
+         Ck = new xk;
+       let Xk = !1;
+       const Sk = ck("a GPT request", (kk => {
+           Ck.requested(kk)
+         })),
+         Tk = ck("a GPT render", (kk => {
+           Xk || function(kk, ek, Ck) {
+             var Xk, Sk;
+             !1 === (null === Ck || void 0 === Ck ? void 0 : Ck.isEmpty) && kk.add({
+               ...Jk(null === (Xk = Ck.slot) || void 0 === Xk || null === (Sk = Xk.getSlotElementId) || void 0 === Sk ? void 0 : Sk.call(Xk)),
+               source: "gpt",
+               advertiserDomain: ek.rendered(Ck.slot),
+               gptAdvertiserId: Qk(Ck.advertiserId),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L567-L594` → after: `L142-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L142-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L142-L154) · [Before (L567-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L567-L594)

```diff
-         }(IZ);
-       if (0 === qZ.width || null === zZ) return !1;
-       const hZ = KZ.getBoundingClientRect(),
-         oZ = IZ.getBoundingClientRect().top,
-         cZ = (0, pZ.q)(CZ),
-         bZ = uZ({
-           slotsLeft: hZ.left,
-           slotsRight: hZ.right,
-           width: qZ.width,
-           height: qZ.height,
-           roomWidth: gZ.offsetWidth || qZ.width,
-           roomHeight: gZ.offsetHeight || qZ.height,
-           zoneRight: (0, pZ.j)(ZZ),
-           rowTop: oZ,
-           obstacles: [],
-           endRight: zZ.right,
- ... (12 more removed lines; see GitHub link above)
+         }("googletag.cmd", (() => {
+           var ek;
+           return null === (ek = kk.googletag) || void 0 === ek ? void 0 : ek.cmd
+         }), ck("GPT's events: no listeners", (() => {
+           var ek, Ck, Xk, wk;
+           const ik = null === (ek = kk.googletag) || void 0 === ek || null === (Ck = ek.pubads) || void 0 === Ck ? void 0 : Ck.call(ek);
+           null === ik || void 0 === ik || null === (Xk = ik.addEventListener) || void 0 === Xk || Xk.call(ik, "slotRequested", Sk), null === ik || void 0 === ik || null === (wk = ik.addEventListener) || void 0 === wk || wk.call(ik, "slotRenderEnded", Tk)
+         }))),
+         ik = setInterval((() => {
+           ek.send()
+         }), 3e5),
+         Gk = (0, uk.onFlushingClientAnalyticsEvents)((() => {
+           ek.send()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L596-L637` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L156-L157) · [Before (L596-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L596-L637)

```diff
-       return AZ(CZ, vZ, bZ)
-     }
- 
-     function AZ(ZZ, fZ, QZ) {
-       var aZ;
-       nZ.set(ZZ, QZ), (null === fZ || void 0 === fZ ? void 0 : fZ.overSlots) !== QZ.overSlots && ZZ.classList.toggle("ShopOverSlots", QZ.overSlots);
-       return (0, pZ.A)(ZZ, fZ, QZ, {
-         shift: "--touch-shop-above-shift",
-         riseClass: "ShopAboveUp",
-         rise: "--touch-shop-above-rise"
-       }) || (null !== (aZ = null === fZ || void 0 === fZ ? void 0 : fZ.overSlots) && void 0 !== aZ && aZ) !== QZ.overSlots
-     }
- 
-     function WZ(ZZ) {
-       return Array.from(ZZ.querySelectorAll(SZ)).flatMap((ZZ => {
-         const fZ = ZZ.firstElementChild ? (0, sZ.b)(ZZ) : null;
- ... (26 more removed lines; see GitHub link above)
+       return () => {
+         Xk || (Xk = !0, wk(), clearInterval(ik), Gk(), ek.send())
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L640-L641` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L160-L163) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L640-L641)

```diff
-     const IZ = new WeakMap,
-       CZ = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];
+     var yk = Ck(8367),
+       Uk = Ck(8370),
+       Rk = Ck(2458);
+     const lk = "data-preroll-unseen";
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L643-L652` → after: `L165-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L165-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L165-L196) · [Before (L643-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L643-L652)

```diff
-     function KZ(ZZ, fZ) {
-       var QZ;
-       const aZ = `${fZ.x},${fZ.y}`;
-       if ((null !== (QZ = IZ.get(ZZ)) && void 0 !== QZ ? QZ : "0,0") !== aZ) {
-         IZ.set(ZZ, aZ);
-         for (const [QZ, sZ] of [
-             [CZ[0], 0 === fZ.x ? "" : `${fZ.x}px`],
-             [CZ[1], 0 === fZ.y ? "" : `${fZ.y}px`],
-             [CZ[2], "0,0" === aZ ? "" : "1"]
-           ]) "" === sZ ? ZZ.style.removeProperty(QZ) : ZZ.style.setProperty(QZ, sZ)
+     function pk() {
+       const kk = document.getElementById(yk.g);
+       if (null === kk) return () => {};
+       let ek = !1,
+         Ck = null;
+       const Xk = () => {
+           if (ek) return;
+           ! function(kk) {
+             const ek = kk.ownerDocument.defaultView;
+             if (null === ek) return;
+             const Ck = (kk, Xk) => {
+               const Sk = Xk * (0, Uk.g)(kk, ek),
+                 Tk = Sk < Uk.k;
+               Tk !== kk.hasAttribute(lk) && (Tk ? kk.setAttribute(lk, "") : kk.removeAttribute(lk));
+               for (const ek of kk.children) Ck(ek, Sk)
+             };
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L655-L786` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L199-L219) · [Before (L655-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L655-L786)

```diff
-     const vZ = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
-       uZ = ".LeftCentre",
-       qZ = `${uZ} .CustomIcon`,
-       zZ = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
-       hZ = ".InGameHeaderAndChat",
-       oZ = `${hZ} > .Chat`;
- 
-     function nZ(ZZ) {
-       const {
-         classList: fZ,
-         style: QZ
-       } = ZZ, aZ = fZ.contains("Resting") || fZ.contains("AutorunHome");
-       return [fZ.contains("Resting"), aZ, QZ.display, QZ.width, aZ ? QZ.transform : "" !== QZ.transform].join("|")
-     }
- 
-     function JZ(ZZ) {
- ... (116 more removed lines; see GitHub link above)
+     var nk = Ck(814),
+       fk = Ck(129);
+     const Zk = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       ak = yk.l;
+     class qk extends Xk.b {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Zk, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, wk.canonicaliseZonesWhenIdle)(Zk), (0, ik.setUpGtag)({
+             tcfCmp: !0
+           }), pk(), await (0, Tk.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void Vk(window.__tcfapi);
+             let kk = 0;
+             const ek = window.setInterval((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L788-L789` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L221) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L788-L789)

```diff
-               box: fZ,
-               gap: QZ
+               startVenatusHashedEmailId: ek
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L791-L805` → after: `L223-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L223-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L223-L259) · [Before (L791-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L791-L805)

```diff
-             return (0, aZ.u)(fZ, QZ)
-           })),
-           gZ = fZ => ({
-             left: ZZ.left + fZ.x,
-             top: ZZ.top + fZ.y,
-             right: ZZ.right + fZ.x,
-             bottom: ZZ.bottom + fZ.y
-           }),
-           IZ = (ZZ, fZ) => !ZZ.some((ZZ => (0, aZ.k)(gZ(fZ), ZZ, 0)));
-         if (IZ(NZ, {
-             x: 0,
-             y: 0
-           })) return {
-           x: 0,
-           y: 0
+             ek()
+           })).catch((kk => {
+             console.error("AD: Failed to load the hashed email ID:", kk)
+           })), new qk
+       }
+       playRewarded(kk, ek) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const Ck = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: Ck
+             })
+           })), window.adStartSoPause(kk, {
+             onFailCb: ek
+           })
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L807-L827` → after: `L261-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L261-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L261-L271) · [Before (L807-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L807-L827)

```diff
-         const CZ = NZ.flatMap((fZ => [{
-             x: 0,
-             y: fZ.top - ZZ.bottom
-           }, {
-             x: 0,
-             y: fZ.bottom - ZZ.top
-           }, {
-             x: fZ.left - ZZ.right,
-             y: 0
-           }, {
-             x: fZ.right - ZZ.left,
-             y: 0
-           }])).sort(((ZZ, fZ) => Math.abs(ZZ.x) + Math.abs(ZZ.y) - (Math.abs(fZ.x) + Math.abs(fZ.y)))),
-           KZ = ZZ => {
-             const fZ = gZ(ZZ);
-             return fZ.left >= QZ.left && fZ.top >= QZ.top && fZ.right <= QZ.right && fZ.bottom <= QZ.bottom
- ... (5 more removed lines; see GitHub link above)
+         ek(), this.stopKeepingCleared();
+         const Ck = new MutationObserver(ek);
+         Ck.observe(kk, {
+           childList: !0,
+           attributeFilter: ["style"]
+         });
+         const Xk = setTimeout((() => {
+           this.stopKeepingCleared()
+         }), ak);
+         this.stopKeepingCleared = () => {
+           Ck.disconnect(), clearTimeout(Xk), this.stopKeepingCleared = () => {}
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L943-L956` → after: `L274-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L274-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L274-L281) · [Before (L943-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L943-L956)

```diff
-     }
-     const KZ = `.TouchInventoryKey, .TouchSprintKey, ${pZ.d}`;
- 
-     function vZ(ZZ, fZ) {
-       const QZ = fZ.map((fZ => {
-         const QZ = ZZ.ownerDocument.createElement("div");
-         return QZ.className = `TouchSlotProbe TouchSlot${fZ}`, {
-           slot: fZ,
-           probe: QZ
-         }
-       }));
-       ZZ.append(...QZ.map((ZZ => {
-         let {
-           probe: fZ
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
+       }
+       renderBanner(kk) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: ek,
+           alias: Ck
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L958-L994` → after: `L283-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L283-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L283-L303) · [Before (L958-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L958-L994)

```diff
-         return fZ
-       })));
-       try {
-         const aZ = QZ.map((ZZ => {
-           let {
-             slot: fZ,
-             probe: QZ
-           } = ZZ;
-           return {
-             slot: fZ,
-             face: gZ(QZ)
-           }
-         }));
-         if (aZ.every((ZZ => {
-             let {
-               face: fZ
- ... (21 more removed lines; see GitHub link above)
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: ek,
+             alias: Ck
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(kk.divId), Ck ? `(alias: ${Ck})` : "")
+       }
+       clearBanner(kk) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(kk.divId)
+         })), console.log(`AD: Clearing aip banner ad ${kk.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       }
+       setBannerAutoRefreshEnabled(kk, ek) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(kk.divId, ek)
+         }))
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L996-L1001` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L305) · [Before (L996-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L996-L1001)

```diff
-         }(aZ, [...sZ, ...pZ].filter((ZZ => null !== ZZ)))
-       } finally {
-         for (const {
-             probe: ZZ
-           }
-           of QZ) ZZ.remove()
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1030` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L309) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1030)

```diff
-   8191: (ZZ, fZ, QZ) => {
+   8367: (kk, ek, Ck) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1032-L1034` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L311) · [Before (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1032-L1034)

```diff
-       D: () => qZ,
-       E: () => GZ,
-       b: () => sZ,
+       c: () => Ak,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1036-L1037` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L313-L314) · [Before (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1036-L1037)

```diff
-       h: () => aZ,
-       j: () => zZ,
+       g: () => Sk,
+       i: () => uk,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1039-L1052` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L316) · [Before (L1039-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1039-L1052)

```diff
-       n: () => CZ,
-       o: () => pZ,
-       q: () => rZ,
-       s: () => KZ,
-       u: () => yZ,
-       w: () => gZ,
-       x: () => vZ,
-       z: () => IZ
-     });
-     const aZ = ZZ => ({
-       left: ZZ.left,
-       top: ZZ.top,
-       right: ZZ.right,
-       bottom: ZZ.bottom
+       l: () => Pk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1055` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L327) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1055)

```diff
-     function sZ(ZZ) {
+     function dk() {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1057-L1058` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L329-L330) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1057-L1058)

```diff
-         x: (ZZ.left + ZZ.right) / 2,
-         y: (ZZ.top + ZZ.bottom) / 2
+         waiting: Vk > 0,
+         newest: Yk
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1062-L1067` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L334-L340) · [Before (L1062-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1062-L1067)

```diff
-     function GZ(ZZ) {
-       return 0 === ZZ.length ? null : ZZ.reduce(((ZZ, fZ) => ({
-         left: Math.min(ZZ.left, fZ.left),
-         top: Math.min(ZZ.top, fZ.top),
-         right: Math.max(ZZ.right, fZ.right),
-         bottom: Math.max(ZZ.bottom, fZ.bottom)
+     function uk() {
+       const kk = document.getElementById(Sk);
+       return null === kk ? null : Kk(kk).filter(Qk).map((kk => ({
+         width: kk.clientWidth,
+         height: kk.clientHeight,
+         state: kk.ended ? "ended" : Jk(kk) ? "playing" : "paused",
+         playedS: kk.currentTime
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1092-L1123` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L345-L351) · [Before (L1092-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1092-L1123)

```diff
-       return Array.from(ZZ).flatMap((ZZ => {
-         const fZ = ZZ.getBoundingClientRect();
-         return fZ.width > 0 && fZ.height > 0 ? [aZ(fZ)] : []
-       }))
-     }
- 
-     function NZ(ZZ, fZ) {
-       return fZ.x >= ZZ.left && fZ.x <= ZZ.right && fZ.y >= ZZ.top && fZ.y <= ZZ.bottom
-     }
- 
-     function gZ(ZZ, fZ, QZ) {
-       let aZ = null,
-         GZ = 1 / 0;
-       for (const {
-           id: sZ,
-           box: pZ
- ... (16 more removed lines; see GitHub link above)
+       const ek = [...kk.querySelectorAll("video")];
+       for (const Ck of kk.querySelectorAll("iframe")) {
+         let kk = null;
+         try {
+           kk = Ck.contentDocument
+         } catch {}
+         null !== kk && ek.push(...Kk(kk))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1128-L1160` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L356-L357) · [Before (L1128-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1128-L1160)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       return {
-         left: QZ.left,
-         top: QZ.top,
-         right: ZZ - QZ.right,
-         bottom: fZ - QZ.bottom
-       }
-     }
- 
-     function CZ(ZZ, fZ, QZ, aZ) {
-       const sZ = (ZZ, fZ, QZ) => Math.max(Math.min(fZ, 0), Math.min(Math.max(QZ, 0), ZZ));
-       return {
-         x: sZ(fZ, aZ.left - ZZ.left, aZ.right - ZZ.right),
-         y: sZ(QZ, aZ.top - ZZ.top, aZ.bottom - ZZ.bottom)
-       }
-     }
- ... (17 more removed lines; see GitHub link above)
+     function Qk(kk) {
+       return kk.clientWidth > 1 && kk.clientHeight > 1
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1163-L1168` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L360-L361) · [Before (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1163-L1168)

```diff
-     function qZ(ZZ, fZ) {
-       const QZ = (ZZ, fZ, QZ, aZ) => fZ - ZZ > aZ - QZ ? QZ - ZZ > fZ - aZ ? aZ - fZ : QZ - ZZ : ZZ < QZ ? QZ - ZZ : fZ > aZ ? aZ - fZ : 0;
-       return {
-         x: QZ(ZZ.left, ZZ.right, fZ.left, fZ.right),
-         y: QZ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom)
-       }
+     function Jk(kk) {
+       return !kk.paused && kk.currentTime > 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1171-L1252` → after: `L367-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L367-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L367-L423) · [Before (L1171-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1171-L1252)

```diff
-     function zZ(ZZ, fZ, QZ) {
-       return uZ(ZZ, {
-         left: 0,
-         top: 0,
-         right: fZ,
-         bottom: QZ
-       }, 0)
-     }
-   },
-   8217: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       B: () => qZ,
-       F: () => uZ,
-       e: () => IZ,
-       i: () => SZ,
-       m: () => WZ,
- ... (66 more removed lines; see GitHub link above)
+     function Ak(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
+         Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pk;
+       const dk = document.getElementById(Sk);
+       if (null === dk) return kk(!0), () => {};
+       const uk = {
+         opened: null,
+         shown: null
+       };
+       Yk = uk;
+       let Ak = !1;
+       const yk = kk => {
+         Ak || (Ak = !0, uk.opened = {
+           why: kk,
+           at: performance.now()
+         }, clearTimeout(sk), Vk--, 0 === Vk && dk.removeAttribute(Tk))
+ ... (41 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1254-L1272` → after: `L425-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L425-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L425-L450) · [Before (L1254-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1254-L1272)

```diff
-         };
-         return ZZ.flatMap((ZZ => {
-           const pZ = fZ[ZZ];
-           if ("inventory" !== ZZ || !pZ || pZ.right - pZ.left <= QZ.right - QZ.left && pZ.bottom - pZ.top <= QZ.bottom - QZ.top) return [ZZ];
-           const [yZ, rZ] = [GZ("shop"), GZ("bag")];
-           return yZ && rZ && !(0, aZ.k)(yZ, rZ, 0) ? ["shop", "bag"].filter(sZ) : [ZZ]
-         }))
-       },
-       hZ = new Map([
-         ["cluster", IZ],
-         ["inventory", CZ]
-       ]),
-       oZ = function(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return {
-           id: ZZ,
- ... (3 more removed lines; see GitHub link above)
+         },
+         bk = kk => {
+           let ek = !1;
+           for (const Sk of kk) {
+             var Ck;
+             "characterData" === Sk.type && ik.test(null !== (Ck = Sk.target.textContent) && void 0 !== Ck ? Ck : "") && (ek = !0), "attributes" === Sk.type && (null === Sk.oldValue || Sk.target.hasAttribute("autoplay") || lk.add(Sk.target));
+             for (const kk of Sk.addedNodes) {
+               var Xk;
+               if (ik.test(null !== (Xk = kk.textContent) && void 0 !== Xk ? Xk : "") && (ek = !0), "IFRAME" === kk.nodeName) qk(kk);
+               else if (kk.nodeType === Node.ELEMENT_NODE)
+                 for (const ek of kk.querySelectorAll("iframe")) qk(ek)
+             }
+           }
+           ek && Rk("clickToPlay")
+         },
+         rk = new MutationObserver(bk);
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1274-L1300` → after: `L452-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L452-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L452-L472) · [Before (L1274-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1274-L1300)

```diff
-       },
-       nZ = ["cluster"],
-       JZ = ZZ => {
-         const fZ = ZZ ? pZ : GZ,
-           QZ = fZ => [fZ, ...gZ(fZ, ZZ).flatMap(QZ)],
-           aZ = [...nZ, ...(ZZ ? NZ : rZ).filter((ZZ => !nZ.includes(ZZ) && !fZ[ZZ]))];
-         return aZ.flatMap(QZ).map((fZ => oZ(fZ, ZZ)))
-       },
-       cZ = JZ(!1),
-       bZ = JZ(!0),
-       AZ = ZZ => ZZ ? bZ : cZ,
-       WZ = Object.fromEntries(sZ.E.map((ZZ => [ZZ, oZ(ZZ)]))),
-       SZ = "data-hud-el";
- 
-     function LZ(ZZ, fZ, QZ, aZ) {
-       const sZ = QZ(function(ZZ, fZ) {
- ... (11 more removed lines; see GitHub link above)
+       }), Gk);
+       let jk = -1 / 0;
+       const Lk = () => {
+           jk = Date.now()
+         },
+         zk = [window, ...window.visualViewport ? [window.visualViewport] : []];
+       for (const Xk of zk) Xk.addEventListener("resize", Lk);
+       window.addEventListener("orientationchange", Lk);
+       const hk = Date.now(),
+         Dk = hk + ek + ck,
+         Ek = () => {
+           const ek = jk + xk - Date.now();
+           ek > 0 && Date.now() < Dk ? sk = setTimeout(Ek, Math.min(ek, Dk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-hk)/1e3}s, letting it take clicks`), yk("bound"), kk(!1))
+         };
+       let sk = setTimeout(Ek, ek);
+       const Ik = setTimeout((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1303` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L475) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1303)

```diff
-   8204: (ZZ, fZ, QZ) => {
+   8370: (kk, ek, Ck) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1306-L1337` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L478-L479) · [Before (L1306-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1306-L1337)

```diff
-       f: () => sZ,
-       i: () => aZ,
-       j: () => GZ,
-       k: () => IZ,
-       l: () => rZ,
-       m: () => gZ,
-       p: () => NZ,
-       t: () => yZ
-     });
-     const aZ = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       sZ = {
-         J: "jump",
-         C: "crouch",
-         A: "attack",
-         P: "attack",
-         U: "use",
- ... (16 more removed lines; see GitHub link above)
+       g: () => Tk,
+       k: () => Xk
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1339-L1367` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L481-L482) · [Before (L1339-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1339-L1367)

```diff
- 
-     function yZ(ZZ) {
-       const fZ = ZZ.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!fZ) return pZ;
-       const QZ = {},
-         sZ = {};
-       for (const pZ of aZ) {
-         const ZZ = fZ.querySelector(`.TouchSlot${pZ} > .TouchKey`);
-         if (ZZ) {
-           var GZ, yZ;
-           QZ[pZ] = ZZ.cloneNode(!0);
-           const fZ = (null !== (GZ = null === (yZ = ZZ.querySelector(".TouchKeyLabel")) || void 0 === yZ ? void 0 : yZ.textContent) && void 0 !== GZ ? GZ : "").split(/\s+/).filter((ZZ => !/[\d\xd7]/.test(ZZ))).join(" ");
-           fZ && (sZ[pZ] = fZ)
-         }
-       }
-       const rZ = fZ => {
- ... (13 more removed lines; see GitHub link above)
+     const Xk = .05,
+       Sk = .25;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1370-L1373` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L485-L486) · [Before (L1370-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1370-L1373)

```diff
-       const {
-         faces: QZ
-       } = ZZ;
-       return null === QZ || aZ.some((ZZ => sZ[ZZ] === fZ && void 0 !== QZ[ZZ]))
+       const Ck = Number.parseFloat(ek.getComputedStyle(kk).opacity);
+       return Number.isNaN(Ck) ? 1 : Ck
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1376-L1381` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L489-L492) · [Before (L1376-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1376-L1381)

```diff
-     function NZ(ZZ, fZ) {
-       const QZ = {};
-       for (const aZ of [...GZ(fZ), "G"]) {
-         const fZ = ZZ.names[aZ];
-         fZ && (QZ[sZ[aZ]] = fZ)
-       }
+     function wk(kk, ek, Ck) {
+       let Xk = 1,
+         Sk = kk;
+       for (; null !== Sk;) Xk *= Tk(Sk, Ck), Sk = Sk === ek ? null : Sk.parentElement;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L1385-L1454` → after: `L496-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L496-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/108.js#L496-L506) · [Before (L1385-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/108.js#L1385-L1454)

```diff
-     function gZ(ZZ, fZ) {
-       const {
-         faces: QZ
-       } = ZZ;
-       if (null === QZ) return [];
-       const aZ = new Set(Object.keys(QZ).map((ZZ => sZ[ZZ])));
-       return GZ(fZ).filter((ZZ => !aZ.has(sZ[ZZ])))
-     }
- 
-     function IZ(ZZ, fZ) {
-       ZZ.replaceChildren(...[...fZ.childNodes].map((ZZ => ZZ.cloneNode(!0))))
-     }
-   },
-   8208: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => yZ,
- ... (54 more removed lines; see GitHub link above)
+     function ik(kk) {
+       const ek = kk.ownerDocument.defaultView;
+       if (null === ek) return !1;
+       const Ck = ek.innerWidth * ek.innerHeight * Sk;
+       for (const Sk of kk.querySelectorAll("iframe")) {
+         var Tk;
+         if (!(Sk.clientWidth * Sk.clientHeight < Ck || !1 === (null === (Tk = Sk.checkVisibility) || void 0 === Tk ? void 0 : Tk.call(Sk, {
+             visibilityProperty: !0
+           }))) && wk(Sk, kk, ek) >= Xk) return !0
+       }
+       return !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109, 133];
+ export const ids = [109];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L119` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L40) · [Before (L4-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L119)

```diff
-     8294: (ZZ, fZ, QZ) => {
-         QZ.r(fZ), QZ.d(fZ, {
-           default: () => Cy
-         });
-         var aZ = QZ(74),
-           sZ = QZ(1360),
-           GZ = QZ.n(sZ),
-           pZ = QZ(1973),
-           yZ = QZ(1979),
-           rZ = QZ(20),
-           NZ = QZ(92),
-           gZ = QZ(8299),
-           IZ = QZ(8308),
-           CZ = QZ(8310),
-           KZ = QZ(5822),
-           vZ = QZ(1395);
- ... (100 more removed lines; see GitHub link above)
+   8449: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Yk,
+       f: () => Vk,
+       h: () => Qk,
+       i: () => dk
+     });
+     var Xk = Ck(7630),
+       Sk = Ck(8418),
+       Tk = Ck(4924);
+     const wk = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L121-L169` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L42-L49) · [Before (L121-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L121-L169)

```diff
-           const sZ = ZZ.slice(fZ),
-             GZ = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(sZ);
-           if (GZ) return GZ[0].length;
-           const pZ = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(sZ);
-           if (pZ) return pZ[0].length;
-           JZ.lastIndex = 0;
-           const yZ = JZ.exec(sZ);
-           if (yZ) return yZ[0].length + WZ(sZ, yZ[0].length);
-           const rZ = /^!?([A-Za-z_]\w*)/.exec(sZ);
-           if (!rZ) return 0;
-           const NZ = rZ[1],
-             gZ = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(NZ);
-           let IZ = rZ[0].length;
-           if ((gZ || /^[a-z]/.test(NZ)) && "*" === sZ[IZ] && !/\w/.test(null !== (aZ = sZ[IZ + 1]) && void 0 !== aZ ? aZ : "")) return IZ + 1;
-           const CZ = /^<[\w<>, ]*>/.exec(sZ.slice(IZ)),
-             KZ = IZ + (CZ && QZ.has(NZ) ? CZ[0].length : 0),
- ... (33 more removed lines; see GitHub link above)
+           const Ck = Gk(kk),
+             Xk = null === (ek = kk.parentElement) || void 0 === ek ? void 0 : ek.style;
+           return Ck && Xk ? {
+             x: parseFloat(Xk.getPropertyValue(Ck.x)) || 0,
+             y: parseFloat(Xk.getPropertyValue(Ck.y)) || 0
+           } : {
+             x: 0,
+             y: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L171-L173` → after: `L51-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L51-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L51-L100) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L171-L173)

```diff
-           return pZ(), yZ(), QZ.join("\n\n")
-         }
-         gZ.d.registerLanguage("javascript", IZ.b), gZ.d.registerLanguage("typescript", CZ.e), gZ.d.registerLanguage("wgsl", (function(ZZ) {
+         }(kk);
+       return {
+         left: ek.left - Ck.x,
+         top: ek.top - Ck.y,
+         right: ek.right - Ck.x,
+         bottom: ek.bottom - Ck.y,
+         width: ek.width,
+         height: ek.height,
+         move: Ck
+       }
+     }
+ 
+     function dk(kk, ek) {
+       return kk.classList.contains((0, Tk.F)(ek))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L175-L179` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L102-L105) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: ek,
+             was: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.move) && void 0 !== Ck ? Ck : {
+               x: 0,
+               y: 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L181-L193` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L107-L109) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L181-L193)

```diff
-             contains: [ZZ.C_LINE_COMMENT_MODE, ZZ.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${nZ}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: Sk && Sk.width > 0 && Sk.height > 0 ? Sk : null,
+             placed: uk(kk.documentElement, ek.id),
+             ownMove: dk(kk.documentElement, ek.id)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L195-L202` → after: `L111-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L111-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L111-L128) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L195-L202)

```diff
-         }));
-         const LZ = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [ck, Ak] = xk,
+         yk = ck.box && Ak.box && !ck.ownMove && !Ak.ownMove && (ck.placed || Ak.placed) && ck.box.left < Ak.box.right && Ak.box.left < ck.box.right ? (0, Sk.P)([ck.box, Ak.box]) : null;
+       for (const {
+           vars: Xk,
+           was: wk,
+           box: ik,
+           placed: Yk
+         }
+         of xk) {
+         let kk = {
+           x: 0,
+           y: 0
+         };
+         if (Yk && !ik) continue;
+         const ek = null !== yk && void 0 !== yk ? yk : Yk ? ik : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L204-L276` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L130-L131) · [Before (L204-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L204-L276)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           MZ = 24;
- 
-         function XZ(ZZ) {
-           let {
-             code: fZ,
-             lang: QZ,
-             compact: sZ = !1
-           } = ZZ;
-           const pZ = (0, aZ.useMemo)((() => function(ZZ, fZ) {
-               const QZ = LZ[fZ];
-               return QZ ? gZ.d.highlight(ZZ, {
-                 language: QZ
- ... (57 more removed lines; see GitHub link above)
+             x: Kk(Ck.x),
+             y: Kk(Ck.y)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L323-L357` → after: `L134-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L134-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L134-L231) · [Before (L323-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L323-L357)

```diff
-         const RZ = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;
- 
-         function mZ(ZZ) {
-           return /^fn\b/.test(ZZ) ? "fn" : /^struct\b/.test(ZZ) ? "struct" : "const"
-         }
-         const lZ = /^fn (bloxd\w+)\(/;
- 
-         function xZ(ZZ) {
-           return ZZ.replace(/^\/\/ ?/, "")
-         }
- 
-         function wZ(ZZ) {
-           const fZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
-             QZ = {
-               intro: [],
-               declarations: [],
- ... (19 more removed lines; see GitHub link above)
+         kk.x === wk.x && kk.y === wk.y || (0 === kk.x && 0 === kk.y ? (Gk.style.removeProperty(Xk.x), Gk.style.removeProperty(Xk.y), Xk.on && Gk.style.removeProperty(Xk.on)) : (Gk.style.setProperty(Xk.x, `${kk.x}px`), Gk.style.setProperty(Xk.y, `${kk.y}px`), Xk.on && Gk.style.set … [truncated]
+       }
+     }
+     const Jk = new WeakMap
+   },
+   8445: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       A: () => Kk,
+       C: () => Vk,
+       G: () => Qk,
+       H: () => lk,
+       J: () => pk,
+       M: () => Yk,
+       c: () => Sk,
+       g: () => Tk,
+       i: () => Pk,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L359-L417` → after: `L233-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L233-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L233-L344) · [Before (L359-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L359-L417)

```diff
-           for (; yZ < fZ.length;) {
-             const ZZ = fZ[yZ];
-             if (ZZ.startsWith("//")) {
-               var NZ;
-               const ZZ = yZ,
-                 GZ = [];
-               for (; yZ < fZ.length && fZ[yZ].startsWith("//");) GZ.push(xZ(fZ[yZ])), yZ++;
-               if (GZ.every((ZZ => lZ.test(ZZ)))) {
-                 GZ.forEach(((fZ, QZ) => {
-                   rZ("hook", lZ.exec(fZ)[1], [fZ], ZZ + QZ, ZZ + QZ)
-                 }));
-                 continue
-               }
-               const pZ = null !== (NZ = fZ[yZ]) && void 0 !== NZ ? NZ : "";
-               "" === pZ.trim() || pZ.startsWith("#") ? 0 === QZ.declarations.length && 0 === aZ.length && "" === pZ.trim() ? QZ.intro.push(GZ) : aZ.push(GZ) : sZ = GZ;
-               continue
- ... (43 more removed lines; see GitHub link above)
+         for (const Xk of kk) Ck(Xk, 0);
+         return ek
+       }(Kk(kk).flatMap((kk => kk.classList.contains("AuraBarWrapper") ? [] : kk.classList.contains("BottomScreenStatBarList") ? Array.from(kk.children) : [kk]))).filter((kk => !kk.matches(Pk)))
+     }
+     const Pk = "[data-over-keys]",
+       xk = 8;
+ 
+     function ck(kk, ek, Ck) {
+       const Xk = (kk.top + kk.bottom) / 2;
+       let Sk = kk.bottom;
+       for (let wk = 0; wk <= ek.length; wk++) {
+         const Ck = Sk - (kk.bottom - kk.top),
+           Tk = ek.filter((ek => ek.left < kk.right && ek.right > kk.left && ek.top < Sk + xk && ek.bottom > Ck));
+         if (0 === Tk.length) break;
+         const wk = Tk.reduce(((kk, ek) => ek.top < kk.top ? ek : kk));
+         if (wk.top < Xk && wk.bottom < kk.bottom) return 0;
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L419-L432` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L346-L349) · [Before (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L419-L432)

```diff
-             title: null !== (fZ = null === (QZ = /^# (.+)$/m.exec(sZ)) || void 0 === QZ || null === (aZ = QZ[1]) || void 0 === aZ ? void 0 : aZ.trim()) && void 0 !== fZ ? fZ : "",
-             intro: sZ.replace(/^# .+\n/m, "").trim(),
-             groups: GZ.map((ZZ => {
-               var fZ;
-               const QZ = ZZ.indexOf("\n"),
-                 aZ = ZZ.slice(3, -1 === QZ ? void 0 : QZ).trim();
-               let sZ = -1 === QZ ? "" : ZZ.slice(QZ + 1);
-               const GZ = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(sZ);
-               return GZ && (sZ = sZ.slice(GZ[0].length)), {
-                 heading: aZ,
-                 from: GZ ? null !== (fZ = GZ[1]) && void 0 !== fZ ? fZ : "end" : null,
-                 prose: sZ.trim()
-               }
-             }))
+             left: Math.min(...Xk.map((kk => kk.left))),
+             top: Math.min(...Xk.map((kk => kk.top))),
+             right: Math.max(...Xk.map((kk => kk.right))),
+             bottom: Math.max(...Xk.map((kk => kk.bottom)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L434-L436` → after: `L351-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L351-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L351-L546) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L434-L436)

```diff
-         }
- 
-         function Zf(ZZ) {
+         }(Qk, uk),
+         Ak = Gk.get(Jk),
+         yk = {
+           shift: 0,
+           rise: null
+         };
+       let Uk = 0;
+       if (ck) {
+         var Rk;
+         const ek = xk.getBoundingClientRect(),
+           Ck = ck.right - ck.left,
+           Tk = ck.bottom - ck.top;
+         yk.shift = (0, Xk.M)({
+           start: ek.left,
+           end: ek.right,
+           width: Ck,
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L548-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L548-L565) · [Before (L438-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L438-L468)

```diff
-           const {
-             guide: QZ,
-             declarations: aZ,
-             functionNames: sZ
-           } = ZZ, GZ = ZZ => ZZ.map((ZZ => SZ(ZZ, sZ))), pZ = new Map;
-           let yZ = -1;
-           for (const CZ of QZ.groups) {
-             if (null === CZ.from || "end" === CZ.from) continue;
-             const ZZ = aZ.findIndex((ZZ => ZZ.names.includes(CZ.from)));
-             if (-1 === ZZ) throw new Error(`"${QZ.title}" starts its group "${CZ.heading}" at ${CZ.from}, which it doesn't show`);
-             if (ZZ <= yZ) throw new Error(`"${QZ.title}"'s group "${CZ.heading}" starts before the group above it`);
-             pZ.set(CZ.heading, ZZ), yZ = ZZ
-           }
-           if (aZ.length > 0 && (0 === pZ.size || 0 !== Math.min(...pZ.values()))) throw new Error(`"${QZ.title}" has no group for ${aZ[0].names[0]}`);
-           const rZ = [...pZ.values()].sort(((ZZ, fZ) => ZZ - fZ)),
-             NZ = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!kk.contains("TouchHotbar") || !kk.contains("TouchHotbarBagOnly")) && (wk.l.some((ek => kk.contains(ek))) || kk.contains("HudMove-shop") && !0 === (null === ek || void 0 === ek || null === (Ck = ek.matchMedia) || void 0 === Ck ? void 0 : Ck.call(ek, Tk.c).match … [truncated]
+         }(Sk, kk.defaultView)) return pk(uk, Qk, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, wk.t)(Sk) || Vk && (null === (ek = kk.defaultView) || void 0 === ek || null === (Ck = ek.matchMedia) || void 0 === Ck || !Ck.call(ek, Tk.b).matches)) return !1;
+       const Pk = Yk.getBoundingClientRect(),
+         xk = function(kk) {
+           const ek = kk.querySelector(".BagKey"),
+             Ck = ek.offsetHeight;
+           if (0 === Ck) return null;
+           const Xk = kk.getBoundingClientRect(),
+             Sk = Math.max(0, ek.getBoundingClientRect().height - Ck);
+           return {
+             right: Xk.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L567-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L567-L588) · [Before (L470-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L470-L474)

```diff
-           const IZ = [QZ.intro, ...GZ(null !== (fZ = ZZ.intro) && void 0 !== fZ ? fZ : [])];
-           return [`# ${QZ.title}`, IZ.filter(Boolean).join("\n\n"), ...NZ].join("\n\n") + "\n"
-         }
- 
-         function ff(ZZ, fZ, QZ) {
+         }(dk);
+       if (0 === Pk.width || null === xk) return !1;
+       const ck = Kk.getBoundingClientRect(),
+         Ak = dk.getBoundingClientRect().top,
+         Rk = (0, wk.y)(uk),
+         lk = Jk({
+           slotsLeft: ck.left,
+           slotsRight: ck.right,
+           width: Pk.width,
+           height: Pk.height,
+           roomWidth: Yk.offsetWidth || Pk.width,
+           roomHeight: Yk.offsetHeight || Pk.height,
+           zoneRight: (0, wk.p)(kk),
+           rowTop: Ak,
+           obstacles: [],
+           endRight: xk.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L590-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L590-L715) · [Before (L476-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L476-L493)

```diff
-           const GZ = null !== (aZ = null === (sZ = QZ.source) || void 0 === sZ ? void 0 : sZ.call(QZ, ZZ)) && void 0 !== aZ ? aZ : jZ(ZZ),
-             pZ = [ZZ.doc, ...fZ].filter((ZZ => ZZ.length > 0)).map((ZZ => SZ(ZZ, QZ.functionNames)));
-           return [`### ${ZZ.names.join(", ")}`, `\`\`\`wgsl\n${GZ}\n\`\`\``, ...pZ].join("\n\n")
-         }
-         const Qf = new WeakMap;
- 
-         function af(ZZ) {
-           let fZ = Qf.get(ZZ);
-           if (!fZ) {
-             fZ = {
-               intro: [],
-               cards: []
-             };
-             for (const QZ of ZZ.blocks) "heading" === QZ.kind && 3 === QZ.level ? fZ.cards.push({
-               heading: QZ,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, wk.q)(Uk, uk, {
+             ...kk,
+             rowTop: Ak,
+             obstacles: Rk
+           }, `end ${Math.round(xk.bottom-kk.besideBottom)}:${Math.round(kk.right-kk.left)}x${Math.round(kk.height)}`, !(null !== (ek = kk.judge) && void 0 !== ek && ek) && !(null !== (Ck = null === Qk || void 0 === Qk ? void 0 : Qk.overSlots) && void 0 !== Ck && Ck))
+         }));
+       return pk(uk, Qk, lk)
+     }
+ 
+     function pk(kk, ek, Ck) {
+       var Xk;
+       yk.set(kk, Ck), (null === ek || void 0 === ek ? void 0 : ek.overSlots) !== Ck.overSlots && kk.classList.toggle("ShopOverSlots", Ck.overSlots);
+       return (0, wk.H)(kk, ek, Ck, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L717-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L717-L809) · [Before (L495-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L495-L1021)

```diff
-           return fZ
-         }
- 
-         function sf(ZZ, fZ, QZ) {
-           return ZZ.toLowerCase().includes(QZ) || fZ.some((ZZ => (0, dZ.k)(ZZ).toLowerCase().includes(QZ)))
-         }
- 
-         function Gf(ZZ, fZ) {
-           const {
-             cards: QZ
-           } = af(ZZ);
-           return !fZ || ZZ.heading.text.toLowerCase().includes(fZ) ? QZ : QZ.filter((ZZ => sf(ZZ.heading.text, ZZ.blocks, fZ)))
-         }
-         const pf = "shaders",
-           yf = "shaders";
-         let rf = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Ck, Vk) : null;
+         if (Yk) return Yk;
+         if ("drawn" === Gk) {
+           var dk;
+           const kk = (null !== (dk = Ck.querySelector(".JoystickBase")) && void 0 !== dk ? dk : Ck).getBoundingClientRect();
+           return kk.width > 0 ? (0, Xk.g)(kk) : null
+         }
+         const uk = parseFloat(Ck.style.width);
+         if (!(uk > 0)) return null;
+         const Kk = Vk.left + .15 * ek.innerWidth,
+           Qk = Vk.top + .5 * ek.innerHeight;
+         return {
+           left: Kk,
+           top: Qk,
+           right: Kk + uk,
+           bottom: Qk + uk
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L811-L812) · [Before (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: ek.bottom - kk.top
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L814-L815) · [Before (L1027-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: ek.left - kk.right,
+             y: 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L817-L820) · [Before (L1031-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: Af.filter((ZZ => "shaders" === ZZ.section)).map((ZZ => ZZ.id))
-           }];
- 
-         function Sf(ZZ) {
-           return Af.find((fZ => fZ.id === ZZ))
-         }
-         const Lf = new Map;
- 
-         function ef(ZZ) {
-           let fZ = Lf.get(ZZ.id);
-           return fZ || (fZ = (0, dZ.x)(ZZ.markdown, "changelog" === ZZ.layout ? 3 : 2), Lf.set(ZZ.id, fZ)), fZ
-         }
- 
-         function Mf(ZZ, fZ) {
- ... (9 more removed lines; see GitHub link above)
+             x: ek.right - kk.left,
+             y: 0
+           }])).sort(((kk, ek) => Math.abs(kk.x) + Math.abs(kk.y) - (Math.abs(ek.x) + Math.abs(ek.y)))),
+           Kk = kk => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1057-L1276` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L822) · [Before (L1057-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1057-L1276)

```diff
-             if (ZZ.sourceAnchor === sZ) return {
-               page: ZZ,
-               anchor: ""
-             };
-             if (Mf(ZZ, sZ)) return {
-               page: ZZ,
-               anchor: sZ
-             }
-           }
-           return {
-             page: aZ,
-             anchor: sZ
-           }
-         }
-         const df = {
-           Examples: {
- ... (204 more removed lines; see GitHub link above)
+             return ek.left >= Ck.left && ek.top >= Ck.top && ek.right <= Ck.right && ek.bottom <= Ck.bottom
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1278-L1402` → after: `L824-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L824-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L824-L961) · [Before (L1278-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1278-L1402)

```diff
-           ZQ = new Map;
- 
-         function fQ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
-             fZ = ZQ.get(ZZ);
-           if (!fZ) {
-             fZ = new Map;
-             const QZ = (ZZ, QZ) => {
-               fZ.has(ZZ) || fZ.set(ZZ, QZ)
-             };
-             for (const fZ of Af)
-               if (fZ.section === ZZ)
-                 for (const ZZ of ef(fZ).sections)
-                   if (uf(fZ.layout)) QZ(ZZ.heading.text, {
-                     pageId: fZ.id,
-                     anchor: ZZ.heading.anchor
- ... (109 more removed lines; see GitHub link above)
+           Qk = null !== (wk = null !== (ik = null !== (Gk = uk.find((kk => dk(Vk, kk) && Kk(kk) && dk(Sk, kk) && dk(Tk, kk)))) && void 0 !== Gk ? Gk : uk.find((kk => dk(Vk, kk) && Kk(kk) && dk(Sk, kk)))) && void 0 !== ik ? ik : uk.find(Kk)) && void 0 !== wk ? wk : uk[0];
+         return {
+           x: Math.round(Qk.x),
+           y: Math.round(Qk.y)
+         }
+       }(Rk, (yk ? [(qk = yk, {
+         box: qk,
+         gap: Sk.c
+       })] : []).concat((0, Xk.t)(kk.querySelectorAll(Pk)).map(Yk)), ak, nk, Zk.concat((0, Xk.t)(kk.querySelectorAll(xk)))))
+     }
+   },
+   8467: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => uk,
+       f: () => Kk,
+       g: () => Qk,
+ ... (122 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1404` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L963-L964) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1404)

```diff
-             text: fZ
+             slot: ek,
+             probe: Ck
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1406-L1422` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L966-L968) · [Before (L1406-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1406-L1422)

```diff
-           const QZ = [];
-           let sZ = 0;
-           for (const aZ of fZ.matchAll(dZ.h)) {
-             aZ.index > sZ && QZ.push(...CQ(fZ.slice(sZ, aZ.index)));
-             const [, ZZ, GZ, pZ, yZ, rZ] = aZ;
-             ZZ ? QZ.push((0, vZ.jsx)(vQ, {
-               code: (0, dZ.o)(ZZ, GZ)
-             })) : pZ ? QZ.push((0, vZ.jsx)("strong", {
-               children: (0, vZ.jsx)(uQ, {
-                 text: pZ
-               })
-             })) : QZ.push((0, vZ.jsx)(KQ, {
-               href: rZ,
-               children: (0, vZ.jsx)(uQ, {
-                 text: yZ
-               })
- ... (1 more removed lines; see GitHub link above)
+           return {
+             slot: ek,
+             face: Yk(Ck)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1424-L1437` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L970-L981) · [Before (L1424-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1424-L1437)

```diff
-           return sZ < fZ.length && QZ.push(...CQ(fZ.slice(sZ))), (0, vZ.jsx)(vZ.Fragment, {
-             children: QZ.map(((ZZ, fZ) => (0, vZ.jsx)(aZ.Fragment, {
-               children: ZZ
-             }, fZ)))
-           })
-         }
-         const qQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           zQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function hQ(ZZ) {
-           let {
-             type: fZ
-           } = ZZ;
-           const QZ = jf(),
+         }));
+         if (Xk.every((kk => {
+             let {
+               face: ek
+             } = kk;
+             return null === ek
+           }))) return null;
+         const Sk = [...kk.querySelectorAll(":scope > .TouchKeyHit")].filter((kk => kk.classList.contains("BoostKey") || !ek.some((ek => kk.classList.contains(`TouchSlot${ek}`))))).map(uk),
+           wk = [...kk.ownerDocument.querySelectorAll(Kk)].map(dk);
+         return function(kk, ek) {
+           const Ck = [...ek],
+             Xk = [],
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1439-L1502` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L983-L985) · [Before (L1439-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1439-L1502)

```diff
-           for (const aZ of fZ.trim().matchAll(qQ)) {
-             const [ZZ, fZ, GZ, pZ, yZ] = aZ;
-             fZ ? sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypeString",
-               children: ZZ
-             })) : GZ && QZ.has(GZ) ? sZ.push((0, vZ.jsx)(cQ, {
-               name: GZ,
-               definition: QZ.get(GZ)
-             })) : GZ ? sZ.push((0, vZ.jsx)("span", {
-               className: zQ.has(GZ) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: ZZ
-             })) : pZ ? sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: ZZ
-             })) : yZ ? sZ.push(" ") : sZ.push((0, vZ.jsx)("span", {
-               className: "DocsTypePunctuation",
- ... (48 more removed lines; see GitHub link above)
+           for (const {
+               face: ik,
+               slot: Vk
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1504-L1658` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L987-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L987-L999) · [Before (L1504-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1504-L1658)

```diff
-           }), [IZ]), (0, aZ.useEffect)((() => () => {
-             clearTimeout(zZ.current)
-           }), []), (0, aZ.useLayoutEffect)((() => {
-             if (!IZ || !yZ.current || !rZ.current) return void uZ(null);
-             const ZZ = yZ.current.getBoundingClientRect(),
-               fZ = rZ.current.offsetHeight,
-               QZ = Math.min(oQ, window.innerWidth - 32),
-               aZ = Math.min(Math.max(16, ZZ.left), window.innerWidth - QZ - 16),
-               sZ = ZZ.bottom + nQ + fZ < window.innerHeight;
-             uZ({
-               left: aZ,
-               top: sZ ? ZZ.bottom + nQ : Math.max(16, ZZ.top - nQ - fZ)
-             })
-           }), [IZ]), (0, vZ.jsxs)(vZ.Fragment, {
-             children: [(0, vZ.jsx)("button", {
-               type: "button",
- ... (139 more removed lines; see GitHub link above)
+             of kk) null !== ik && (Ck.some((kk => (0, Tk.k)(ik, kk, Gk.d))) ? Sk.push(Vk) : (Xk.push(Vk), Ck.push(ik)));
+           const wk = [...Xk, ...Sk];
+           return kk.map((kk => {
+             let {
+               slot: ek,
+               face: Ck
+             } = kk;
+             return null === Ck ? ek : wk.shift()
+           }))
+         }(Xk, [...Sk, ...wk].filter((kk => null !== kk)))
+       } finally {
+         for (const {
+             probe: kk
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1660-L1838` → after: `L1001-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L1001-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L1001-L1017) · [Before (L1660-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1660-L1838)

```diff
-         };
-         var MQ = QZ(481),
-           XQ = QZ(2619);
- 
-         function dQ(ZZ) {
-           return ZZ.startsWith("fa-")
-         }
-         const EQ = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           tQ = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of Ck) kk.remove()
+       }
+     }
+ 
+     function Jk(kk, ek) {
+       const [Ck, Tk] = (0, Xk.useState)((() => (0, ik.j)(kk)));
+       return (0, Xk.useLayoutEffect)((() => {
+         var Ck;
+         const Xk = ek.current;
+         if (!Xk) return;
+         const Gk = (0, ik.j)(kk),
+           Yk = () => {
+             const kk = Qk(Xk, Gk);
+             Tk((ek => {
+               const Ck = null !== kk && void 0 !== kk ? kk : ek.length === Gk.length ? ek : Gk;
+               return Ck.join() === ek.join() ? ek : Ck
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1840-L1876` → after: `L1019-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L1019-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L1019-L1252) · [Before (L1840-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1840-L1876)

```diff
-           return function(ZZ) {
-             const fZ = Object.keys(ZZ);
-             return "string" === typeof ZZ.str && 1 === fZ.length ? ZZ.str : ZZ
-           }(aZ(UQ(ZZ), 0))
-         }
- 
-         function DQ(ZZ, fZ) {
-           const QZ = iQ(ZZ),
-             aZ = PQ[QZ].find((ZZ => ZZ.path.join(".") === fZ.join("."))),
-             sZ = null !== aZ && void 0 !== aZ && aZ.isRequired && "other" !== QZ ? kQ(tQ[QZ], fZ) : void 0;
-           return VQ(ZZ, fZ, sZ)
-         }
- 
-         function YQ(ZZ) {
-           switch (iQ(ZZ)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         Yk(), window.addEventListener("resize", Yk);
+         const dk = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Yk);
+         null === dk || void 0 === dk || dk.observe(null !== (Ck = Xk.closest(".BottomRightElements")) && void 0 !== Ck ? Ck : Xk);
+         const uk = [(0, Sk.l)(wk.e, Yk), (0, Sk.l)(Vk.b, Yk), (0, Sk.l)(wk.q, Yk)];
+         return () => {
+           window.removeEventListener("resize", Yk), null === dk || void 0 === dk || dk.disconnect();
+           for (const kk of uk) kk()
+         }
+       }), [kk, ek]), Ck.length === (0, ik.j)(kk).length ? Ck : (0, ik.j)(kk)
+     }
+   },
+   8418: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       A: () => ik,
+       C: () => Yk,
+       G: () => Qk,
+ ... (218 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1891-L2116` → after: `L1255-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L1255-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L1255-L1428) · [Before (L1891-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L1891-L2116)

```diff
- 
-         function mQ(ZZ) {
-           let fZ = "";
-           for (let sZ = 0; sZ < ZZ.length; sZ++) {
-             const GZ = ZZ[sZ];
-             if ("\\" === GZ) {
-               var QZ;
-               const aZ = null !== (QZ = ZZ[sZ + 1]) && void 0 !== QZ ? QZ : "";
-               fZ += "'" === aZ ? "'" : GZ + aZ, sZ++
-             } else if ('"' === GZ) fZ += '\\"';
-             else {
-               var aZ;
-               fZ += null !== (aZ = RQ[GZ]) && void 0 !== aZ ? aZ : GZ
-             }
-           }
-           return `"${fZ}"`
- ... (210 more removed lines; see GitHub link above)
+         return kk.flatMap((kk => {
+           const wk = ek[kk];
+           if ("inventory" !== kk || !wk || wk.right - wk.left <= Ck.right - Ck.left && wk.bottom - wk.top <= Ck.bottom - Ck.top) return [kk];
+           const [ik, Gk] = [Tk("shop"), Tk("bag")];
+           return ik && Gk && !(0, Xk.k)(ik, Gk, 0) ? ["shop", "bag"].filter(Sk) : [kk]
+         }))
+       },
+       ck = new Map([
+         ["cluster", dk],
+         ["inventory", uk]
+       ]),
+       Ak = function(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: kk,
+           label: `hudLayout:${kk}`,
+ ... (158 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L2118-L2121` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L1430) · [Before (L2118-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L2118-L2121)

```diff
-             level: fZ,
-             text: QZ,
-             anchor: aZ,
-             className: sZ
+             id: Ck
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L2123-L8412` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L1432-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/109.js#L1432-L1459) · [Before (L2123-L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/109.js#L2123-L8412)

```diff
-           const pZ = `h${Math.min(fZ,6)}`;
-           return (0, vZ.jsxs)(pZ, {
-                 id: aZ,
-                 className: GZ()("DocsHeading", sZ),
-                 children: [(0, vZ.jsx)(uQ, {
-                       text: QZ
-                     }), (0, vZ.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${aZ}`,
-                         "aria-label": `Link to ${QZ.replace(/`/g,"")}`,children:"#"})]})}function aa(ZZ){let{items:fZ,ordered:QZ}=ZZ;const aZ=QZ?"ol":"ul";return(0,vZ.jsx)(aZ,{className:"DocsList",children:fZ.map(((ZZ,fZ)=>(0,vZ.jsxs)("li",{children:[(0,vZ.jsx)(uQ,{text:ZZ.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return fZ?fZ[2]:null}function ua(ZZ){return"paragraph"===ZZ.kind&&""===ZZ.text.trim()}function qa(ZZ){const fZ={name:ZZ.heading.text,description:[],params:[],returns:null};let QZ="description";for(const sZ of ZZ.blocks)if(!ua(sZ) … [truncated]
-                               name: ZZ.trim()
-                             }))))): "table" === ZZ.kind && null !== (fZ = ZZ.header[0]) && void 0 !== fZ && fZ.startsWith("Song") ? ZZ.rows.map((ZZ => {
-                               let [fZ, QZ] = ZZ;
- ... (6274 more removed lines; see GitHub link above)
+           return uk ? uk.has(Ck) && !Yk(Ck) : Ck === kk
+         })),
+         Qk = new Set;
+       for (const Sk of ek) Sk.id === kk || null !== uk && void 0 !== uk && uk.has(Sk.id) || Qk.has(Sk.id) || Yk(Sk.id) || Gk.has(Sk.id) || Kk.some((kk => {
+         let {
+           id: ek,
+           box: Tk
+         } = kk;
+         return !Vk(ek, Sk.id, Ck, wk) && (dk(ek) || dk(Sk.id)) && (0, Xk.k)(Tk, Sk.box, ik)
+       })) && Qk.add(Sk.id);
+       return [...Qk]
+     }
+   },
+   8380: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Xk
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110];
+ export const ids = [110, 134];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L1103) · [Before (L4-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L480)

```diff
-   42990: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ,
-       f: () => aZ
-     });
-     const aZ = 3,
-       sZ = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42994: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
- ... (461 more removed lines; see GitHub link above)
+     8502: (kk, ek, Ck) => {
+         Ck.r(ek), Ck.d(ek, {
+           default: () => Gw
+         });
+         var Xk = Ck(62),
+           Sk = Ck(1363),
+           Tk = Ck.n(Sk),
+           wk = Ck(2085),
+           ik = Ck(2092),
+           Gk = Ck(21),
+           Vk = Ck(83),
+           Yk = Ck(8504),
+           dk = Ck(8513),
+           uk = Ck(8521),
+           Kk = Ck(6025),
+           Qk = Ck(1402);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L482-L495` → after: `L1105-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1105-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/110.js#L1105-L1889) · [Before (L482-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/110.js#L482-L495)

```diff
-           sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
-         },
-         sZ = ZZ => {
-           QZ(ZZ.target)
-         },
-         GZ = ZZ => {
-           QZ(ZZ.relatedTarget)
-         },
-         yZ = () => {
-           QZ(document.activeElement)
-         },
-         rZ = {
-           capture: !0,
-           passive: !0
+           if (null === (ek = Ck.at(-1)) || void 0 === ek || !ek.trimEnd().endsWith("*/")) return {
+             lines: Ck,
+             doc: ""
+           };
+           const Xk = Ck.findLastIndex((kk => kk.startsWith("/**")));
+           return -1 === Xk ? {
+             lines: Ck,
+             doc: ""
+           } : {
+             lines: he(Ck.slice(0, Xk)),
+             doc: Ck.slice(Xk).join("\n")
+           }
+         }
+ 
+         function Ee(kk) {
+           var ek;
+ ... (769 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L497-L523` → after: `L1891-L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1891-L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/110.js#L1891-L8421) · [Before (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/110.js#L497-L523)

```diff
-       return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
-         document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
-       }
-     }
-     const rZ = new Map;
- 
-     function NZ(ZZ, fZ) {
-       var QZ;
-       let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
-       let GZ = 0;
-       for (const sZ of rZ.values()) GZ |= sZ;
-       return (0, sZ.u)(ZZ, GZ & ZZ)
-     }
-   },
-   10380: (ZZ, fZ, QZ) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function vC(kk) {
+           let ek = "";
+           for (let Sk = 0; Sk < kk.length; Sk++) {
+             const Tk = kk[Sk];
+             if ("\\" === Tk) {
+               var Ck;
+               const Xk = null !== (Ck = kk[Sk + 1]) && void 0 !== Ck ? Ck : "";
+               ek += "'" === Xk ? "'" : Tk + Xk, Sk++
+             } else if ('"' === Tk) ek += '\\"';
+             else {
+               var Xk;
+               ek += null !== (Xk = HC[Tk]) && void 0 !== Xk ? Xk : Tk
+             }
+           }
+           return `"${ek}"`
+ ... (6515 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 280];
+ export const ids = [111];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L21615` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L4) · [Before (L4-L21615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L21615)

```diff
-   43189: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => oZ,
-       c: () => LZ,
-       g: () => SZ,
-       i: () => JZ,
-       k: () => AZ,
-       o: () => WZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(4072),
-       pZ = QZ(4151),
-       yZ = QZ(13459),
-       rZ = QZ(2637),
-       NZ = QZ(5363),
- ... (21596 more removed lines; see GitHub link above)
+   43151: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21618` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L7) · [Before (L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21618)

```diff
-       g: () => CZ
+       h: () => Xk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21620-L21656` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L9-L14) · [Before (L21620-L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21620-L21656)

```diff
-     var aZ = QZ(472),
-       sZ = QZ(34),
-       GZ = QZ(10648);
-     const pZ = "replayFileKeptForReload",
-       yZ = "replayFileKeptForReloadAt",
-       rZ = "replayFileKeptForReloadTab",
-       NZ = 3e5,
-       gZ = 5e3;
-     async function IZ(ZZ, fZ) {
-       const QZ = Date.now(),
-         GZ = {
-           at: QZ,
-           bytes: ZZ,
-           source: fZ
-         },
-         NZ = await Promise.race([(async () => await sZ.g.setItem(yZ, QZ) && sZ.g.setItem(pZ, GZ))(), (0, aZ.N)(gZ).then((() => !1))]);
- ... (21 more removed lines; see GitHub link above)
+     const Xk = 3,
+       Sk = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21660` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L17) · [Before (L21660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21660)

```diff
-   43210: (ZZ, fZ, QZ) => {
+   43160: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21666-L21670` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L22) · [Before (L21666-L21670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21666-L21670)

```diff
-     const aZ = [9];
- 
-     function sZ(ZZ) {
-       return aZ.includes(ZZ)
-     }
+     let Xk = () => null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21673` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L25) · [Before (L21673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21673)

```diff
-       return null !== ZZ && ZZ >= 3 && ZZ < aZ[0]
+       Xk = kk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21685-L21695` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L29) · [Before (L21685-L21695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21685-L21695)

```diff
-       const QZ = aZ;
-       let sZ = QZ.indexOf(ZZ);
-       return -1 === sZ && (sZ = QZ.findIndex((fZ => fZ >= ZZ)), -1 === sZ && (sZ = QZ.length - 1)), "up" === fZ ? QZ[Math.min(sZ + 1, QZ.length - 1)] : QZ[Math.max(sZ - 1, 0)]
-     }
- 
-     function GZ(ZZ) {
-       return ZZ <= aZ[0]
-     }
- 
-     function pZ(ZZ) {
-       return ZZ >= aZ[aZ.length - 1]
+       return Xk(kk, ek)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21698` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L32) · [Before (L21698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21698)

```diff
-   42808: (ZZ, fZ, QZ) => {
+   8602: (kk, ek, Ck) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21703-L21706` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L41-L48) · [Before (L21703-L21706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21703-L21706)

```diff
-       i: () => yZ,
-       m: () => rZ,
-       n: () => KZ,
-       o: () => NZ
+       k: () => bk,
+       o: () => qk,
+       q: () => xk,
+       t: () => Rk,
+       u: () => Ak,
+       v: () => Uk,
+       w: () => fk,
+       z: () => Zk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21708-L21719` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L50-L56) · [Before (L21708-L21719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21708-L21719)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(1756);
-     const GZ = "clientGameKillfeedChanged";
-     let pZ = null;
- 
-     function yZ() {
-       return (0, sZ.f)() ? null : pZ
-     }
- 
-     function rZ() {
-       aZ.l.jI(GZ)
-     }
+     var Xk = Ck(8607);
+     const Sk = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Tk = Sk;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21722-L21724` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L59) · [Before (L21722-L21724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21722-L21724)

```diff
-       return pZ = ZZ, rZ(), () => {
-         pZ === ZZ && (pZ = null, rZ())
-       }
+       Tk = null !== kk && void 0 !== kk ? kk : Sk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21730` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L63) · [Before (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21730)

```diff
-       return (0, sZ.f)() ? null : IZ
+       return Tk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21734-L21735` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L76-L77) · [Before (L21734-L21735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21734-L21735)

```diff
-       return IZ = ZZ, aZ.l.jI(gZ), () => {
-         IZ === ZZ && (IZ = null, aZ.l.jI(gZ))
+       return Gk.add(kk), () => {
+         Gk.delete(kk)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21765-L21770` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L82-L86) · [Before (L21765-L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21765-L21770)

```diff
-       const QZ = pZ(fZ);
-       return ZZ.then(QZ, QZ), ZZ
-     }
- 
-     function rZ() {
-       return aZ > 0
+       for (const Xk of Gk) try {
+         Xk(kk)
+       } catch (Ck) {
+         ek(Ck)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L21973-L21976` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L95-L101) · [Before (L21973-L21976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L21973-L21976)

```diff
-     function LZ(ZZ) {
-       if (ZZ !== WZ) {
-         WZ = ZZ;
-         for (const ZZ of SZ) ZZ()
+     function yk(kk, ek) {
+       const Ck = Yk < 0 ? 0 : kk - Yk;
+       Yk = kk;
+       for (const Sk of Vk) try {
+         Sk(Ck)
+       } catch (Xk) {
+         ek(Xk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22000-L22065` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L112-L113) · [Before (L22000-L22065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22000-L22065)

```diff
-       sZ = ZZ
-     }
- 
-     function pZ() {
-       const ZZ = sZ;
-       if (void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.FY)) return null;
-       if ((0, aZ.e)(ZZ)) return !1;
-       try {
-         return ZZ.FY()
-       } catch (fZ) {
-         return (0, aZ.g)(ZZ, fZ), !1
-       }
-     }
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
- ... (50 more removed lines; see GitHub link above)
+       return uk.add(kk), () => {
+         uk.delete(kk)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22070-L22086` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L119) · [Before (L22070-L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22070-L22086)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
-     }
- 
-     function cZ() {
-       return KZ
-     }
- 
-     function bZ(ZZ) {
-       vZ = ZZ
-     }
- 
-     function AZ() {
-       return vZ
-     }
- 
-     function WZ(ZZ) {
- ... (1 more removed lines; see GitHub link above)
+       lk += kk
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22090` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L123-L124) · [Before (L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22090)

```diff
-       return NZ > 0
+       const kk = lk;
+       return lk = 0, kk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22094-L22098` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L128-L129) · [Before (L22094-L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22094-L22098)

```diff
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+       return Jk.add(kk), () => {
+         Jk.delete(kk)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22104` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L134-L136) · [Before (L22104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22104)

```diff
-       return ZZ.costAware
+       return Pk.add(kk), () => {
+         Pk.delete(kk)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22108` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L140) · [Before (L22108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22108)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       Kk = 0, Qk = 0, Yk = -1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22111-L22117` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L143-L147) · [Before (L22111-L22117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22111-L22117)

```diff
-     function XZ() {
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+     function qk(kk, ek) {
+       if ("paced" === kk) return Qk += ek, null;
+       if ("drawn" !== kk && "skipped" !== kk) return null;
+       const Ck = ek + Qk;
+       return Qk = 0, Ck
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22120-L22122` → after: `L150-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L150-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L150-L174) · [Before (L22120-L22122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22120-L22122)

```diff
-     function dZ(ZZ) {
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+     function bk(kk, ek, Ck, Sk) {
+       const Tk = (0, Xk.d)(ek),
+         wk = kk > 0 ? performance.now() : 0;
+       for (let Xk = 0; Xk < kk; Xk++)
+         for (const kk of Jk) try {
+           kk()
+         } catch (ik) {
+           Sk(ik)
+         }
+       if (kk > 0 && pk(performance.now() - wk), null !== Ck) {
+         for (const kk of dk) try {
+           kk(Ck)
+         } catch (ik) {
+           Sk(ik)
+         }
+         Kk += Ck
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22133` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L177) · [Before (L22133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22133)

```diff
-         aZ()
+         Xk(kk, Tk)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22135` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L179) · [Before (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22135)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+         Sk(ik)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22139-L22142` → after: `L183-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L183-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L183-L472) · [Before (L22139-L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22139-L22142)

```diff
-   43187: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return ZZ.includes("Leaf Bed")
-     }
+   8623: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Sk,
+       i: () => Tk,
+       m: () => wk,
+       q: () => Xk,
+       r: () => ik
+     });
+     const Xk = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+ ... (274 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22145` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L475) · [Before (L22145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22145)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(ZZ) && !aZ(ZZ)
+       return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Tk.has(kk.type))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22149` → after: `L479-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L479-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L479-L499) · [Before (L22149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22149)

```diff
-       return ZZ.includes(" Strongbed")
+       let ek = null;
+       const Ck = Ck => {
+           const Sk = wk(Ck);
+           Sk !== ek && (ek = Sk, kk(Xk.g.UiCapture, Xk.x.Keyboard, 0, 0, Sk ? Xk.x.Keyboard : 0))
+         },
+         Sk = kk => {
+           Ck(kk.target)
+         },
+         Tk = kk => {
+           Ck(kk.relatedTarget)
+         },
+         ik = () => {
+           Ck(document.activeElement)
+         },
+         Gk = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22152-L22153` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L503-L509) · [Before (L22152-L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22152-L22153)

```diff
-     function pZ(ZZ) {
-       return aZ(ZZ) || sZ(ZZ) || GZ(ZZ)
+     function Vk(kk, ek) {
+       var Ck;
+       let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Gk.set(Xk, (null !== (Ck = Gk.get(Xk)) && void 0 !== Ck ? Ck : 0) & ~kk | ek & kk);
+       let Tk = 0;
+       for (const Sk of Gk.values()) Tk |= Sk;
+       return (0, Sk.t)(kk, Tk & kk)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22162` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L512) · [Before (L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22162)

```diff
-   43182: (ZZ, fZ, QZ) => {
+   10682: (kk, ek, Ck) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L22166-L22223` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/111.js#L517-L519) · [Before (L22166-L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/111.js#L22166-L22223)

```diff
-     var aZ = QZ(43187),
-       sZ = QZ(10264);
-     let GZ = null;
- 
-     function pZ() {
-       if (null !== GZ) return GZ;
-       const ZZ = [],
-         fZ = [],
-         QZ = [],
-         pZ = [];
-       for (const GZ of Object.keys(sZ.l))(0, aZ.h)(GZ) ? ZZ.push(GZ) : (0, aZ.p)(GZ) && fZ.push(GZ), (0, aZ.l)(GZ) && QZ.push(GZ), (GZ.includes(" Bed Head") || GZ.includes(" Strongbed Head")) && pZ.push(GZ);
-       return GZ = {
-         leafBeds: ZZ,
-         woolBeds: fZ,
-         strongBeds: QZ,
-         beds: [...ZZ, ...fZ, ...QZ],
- ... (42 more removed lines; see GitHub link above)
+     var Xk = Ck(10602);
+     const Sk = "Air",
+       Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (169 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 294, 311];
+ export const ids = [112, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L4)

```diff
-   8263: (ZZ, fZ, QZ) => {
+   43363: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L6-L7)

```diff
-       b: () => yZ,
-       f: () => rZ,
+       e: () => Ak,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L8-L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L9)

```diff
-       i: () => pZ,
+       j: () => fk,
+       k: () => Uk,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L13-L37` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L13-L29) · [Before (L13-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L13-L37)

```diff
-     var aZ = QZ(1756),
-       sZ = QZ(8271);
-     const GZ = "skyblock_hub";
- 
-     function pZ() {
-       var ZZ;
-       const fZ = (0, aZ.e)();
-       return fZ.gameNameWithVariation !== GZ || null === fZ.websocketUrl ? null : `${fZ.websocketUrl} ${null!==(ZZ=fZ.lobbyName)&&void 0!==ZZ?ZZ:""}`
-     }
-     const yZ = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (9 more removed lines; see GitHub link above)
+     var Xk = Ck(62),
+       Sk = Ck(83),
+       Tk = Ck(4277),
+       wk = Ck(4336),
+       ik = Ck(13757),
+       Gk = Ck(2756),
+       Vk = Ck(5578),
+       Yk = Ck(2417),
+       dk = Ck(21),
+       uk = Ck(447),
+       Kk = Ck(1386),
+       Qk = Ck(1994),
+       Jk = Ck(13763),
+       Pk = (Ck(43031), Ck(2002)),
+       xk = Ck(1402);
+     const ck = Object.entries(Tk.g),
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L39-L70` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L31-L32) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L39-L70)

```diff
-     function KZ(ZZ, fZ, QZ, aZ) {
-       var GZ, CZ;
-       const KZ = pZ();
-       if (null === KZ) return;
-       KZ !== gZ && (NZ.clear(), gZ = KZ);
-       const vZ = (0, sZ.i)(ZZ, {}),
-         uZ = "string" === typeof vZ.opts ? vZ.opts : null,
-         qZ = "string" === typeof vZ.top ? vZ.top : null,
-         zZ = JSON.stringify(null !== (GZ = vZ.around) && void 0 !== GZ ? GZ : null),
-         hZ = function(ZZ) {
-           var fZ;
-           const QZ = null === (fZ = (0, sZ.i)(ZZ, null)) || void 0 === fZ ? void 0 : fZ.leaderboard;
-           return "string" === typeof QZ ? QZ : ""
-         }(uZ),
-         oZ = null !== (CZ = yZ.get(hZ)) && void 0 !== CZ ? CZ : rZ;
-       let nZ = IZ.get(oZ);
- ... (16 more removed lines; see GitHub link above)
+     function yk(kk) {
+       return (0, Vk.b)("profileEffect_candyCanes2026" === kk && (0, wk.e)() ? `${kk} from pictures` : kk)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L73-L75` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L35-L40) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L73-L75)

```diff
-     function vZ() {
-       const ZZ = IZ;
-       return IZ = new Map, ZZ
+     function Uk(kk) {
+       return {
+         index: kk,
+         look: yk(ck[kk][0]),
+         asTile: !1
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L88-L105` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L44) · [Before (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L88-L105)

```diff
-       return GZ ??= QZ.e(305).then((() => QZ(42071))).then((ZZ => {
-         let {
-           ITEM_SPRITES: fZ,
-           ITEM_SPRITES_WITHOUT_FILE: QZ,
-           ITEM_FILES_WITHOUT_SPRITE: GZ
-         } = ZZ;
-         sZ = function(ZZ, fZ, QZ) {
-           const sZ = new Set,
-             GZ = (0, aZ.z)(fZ);
-           let pZ = 0;
-           for (const [aZ, yZ] of ZZ.entries()) aZ === GZ[pZ] ? pZ++ : sZ.add(yZ);
-           if ("" !== QZ)
-             for (const yZ of QZ.split(aZ.t)) sZ.add(yZ);
-           return sZ
-         }(fZ.split(aZ.t), QZ, GZ)
-       }), (ZZ => {
- ... (2 more removed lines; see GitHub link above)
+       return null === Gk.gameBridge.untilState("players") ? Gk.gameBridge.latest("players") : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L109-L137` → after: `L48-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L48-L57) · [Before (L109-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L109-L137)

```diff
-       var fZ, QZ;
-       return null !== (fZ = null === (QZ = sZ) || void 0 === QZ ? void 0 : QZ.has(ZZ)) && void 0 !== fZ && fZ
-     }
-   },
-   8271: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => uZ,
-       d: () => vZ,
-       h: () => CZ,
-       i: () => gZ,
-       m: () => IZ
-     });
-     var aZ = QZ(3988),
-       sZ = QZ(167);
-     const GZ = 1024,
-       pZ = 1536,
- ... (13 more removed lines; see GitHub link above)
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rk();
+       if ("all" === kk || Gk.gameBridge.latest("connectedGame").replay) return ck.map((kk => {
+         let [ek] = kk;
+         return ek
+       }));
+       if (null === ek) return [];
+       const Ck = new Set;
+       for (const Tk of ek.ids) {
+         var Xk, Sk;
+         Ck.add(null === (Xk = ek.byId[Tk]) || void 0 === Xk || null === (Sk = Xk.cosmetics) || void 0 === Sk ? void 0 : Sk.profileEffect)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L142-L154` → after: `L66-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L66-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L66-L77) · [Before (L142-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L142-L154)

```diff
-       return gZ(ZZ, null, "a leaderboard's rows")
-     }
- 
-     function CZ(ZZ, fZ) {
-       var QZ, aZ;
-       return null !== fZ && void 0 !== fZ ? fZ : {
-         status: null !== (QZ = ZZ.status) && void 0 !== QZ ? QZ : "loading",
-         entries: null !== (aZ = ZZ.entries) && void 0 !== aZ ? aZ : []
-       }
-     }
- 
-     function KZ(ZZ, fZ) {
-       return "number" === typeof ZZ && Number.isFinite(ZZ) && ZZ > 0 ? ZZ : fZ
+       var ek;
+       const Ck = Rk(),
+         Xk = lk(kk, Ck).filter((kk => !(0, Vk.m)(yk(kk)))),
+         Sk = null === Ck ? void 0 : function(kk) {
+           var ek, Ck, Xk;
+           return null === kk.localId ? void 0 : null !== (ek = null === (Ck = kk.byId[kk.localId]) || void 0 === Ck || null === (Xk = Ck.cosmetics) || void 0 === Xk ? void 0 : Xk.profileEffect) && void 0 !== ek ? ek : void 0
+         }(Ck),
+         Tk = null !== (ek = Xk.find((kk => kk === Sk))) && void 0 !== ek ? ek : Xk[0];
+       return void 0 === Tk ? void 0 : ck.findIndex((kk => {
+         let [ek] = kk;
+         return ek === Tk
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L157-L170` → after: `L80-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L80-L90) · [Before (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L157-L170)

```diff
-     function vZ(ZZ, fZ) {
-       const QZ = KZ(ZZ.size, 1);
-       let aZ = KZ(ZZ.width, KZ(2.5 * QZ, 2.5)),
-         sZ = KZ(ZZ.height, KZ(3.75 * QZ, 3.75));
-       Number.isFinite(GZ * sZ / aZ) && Number.isFinite(pZ * aZ / sZ) || (aZ = 2.5, sZ = 3.75);
-       const yZ = sZ / aZ,
-         rZ = Math.max(1, Math.min(GZ, fZ / yZ));
-       return {
-         width: aZ,
-         height: sZ,
-         layoutWidth: Math.max(GZ, pZ / yZ),
-         layoutHeight: Math.max(pZ, GZ * yZ),
-         pixelWidth: Math.round(rZ),
-         pixelHeight: Math.round(Math.max(1, Math.min(fZ, rZ * yZ)))
+     function nk() {
+       for (const [kk, [ek]] of ck.entries()) {
+         const Ck = (0, Vk.b)(ek),
+           Xk = (0, Vk.m)(Ck) || (0, Vk.m)((0, Vk.g)(ek)),
+           Sk = Uk(kk);
+         if (Sk.look === Ck ? !Xk : !(0, Vk.m)(Sk.look)) return Sk;
+         if (!Xk) return {
+           index: kk,
+           look: Ck,
+           asTile: !0
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L174-L243` → after: `L94-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L94-L121) · [Before (L174-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L174-L243)

```diff
-     function uZ(ZZ, fZ, QZ, pZ, gZ, IZ) {
-       ZZ.setTransform(1, 0, 0, 1, 0, 0), ZZ.fillStyle = sZ.t.defaultNameTagBackground, ZZ.fillRect(0, 0, fZ, QZ), ZZ.scale(fZ / pZ.layoutWidth, QZ / pZ.layoutHeight), ZZ.translate((pZ.layoutWidth - GZ) / 2, 0),
-         function(ZZ, fZ, QZ, GZ) {
-           var pZ, gZ, IZ, CZ;
-           const {
-             top: KZ,
-             around: vZ,
-             showPlayerText: uZ,
-             localPlayerDbId: hZ
-           } = QZ, {
-             whiteUiText: oZ,
-             grayUiText: nZ,
-             yellowUiText: JZ
-           } = sZ.t;
-           ZZ.textBaseline = "middle";
-           const cZ = function(fZ, QZ, aZ, sZ, GZ, pZ) {
- ... (54 more removed lines; see GitHub link above)
+     function fk() {
+       const [kk, ek] = (0, Xk.useState)(null), Ck = (0, Xk.useRef)((() => {})), Sk = (0, ik.k)("chat effect", (kk => {
+         const Xk = "all" === (0, Yk.m)("chatWarm") ? "all" : "present",
+           Sk = (0, ik.i)(Object.values(wk.b), Ak, {
+             lowPriority: !0
+           });
+         let Tk = "drew",
+           Gk = null,
+           Qk = !1,
+           Pk = !1,
+           xk = !1,
+           yk = !1,
+           Rk = !1;
+         const fk = () => {
+             var kk;
+             if (yk) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L245-L273` → after: `L123-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L123-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L123-L167) · [Before (L245-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L245-L273)

```diff
-           if (LZ)
-             for (const [aZ, sZ] of SZ.entries()) lZ(sZ, iZ[aZ], 208 + (aZ + .5) * TZ, aZ % 2 === 0);
-           else {
-             const ZZ = "error" === KZ.status,
-               fZ = ZZ ? "Couldn't load leaderboard" : "ready" === KZ.status ? "No scores yet" : "Loading leaderboard\u2026",
-               QZ = ZZ ? "Trying again shortly" : "ready" === KZ.status ? "Be the first on the board!" : "Fetching the top players",
-               aZ = (208 + RZ) / 2;
-             cZ(fZ, 512, aZ - 28, 40, ZZ ? sZ.t.redUiText : oZ, 960, "center"), cZ(QZ, 512, aZ + 27, 30, nZ, 960, "center")
-           }
-           const xZ = RZ + NZ * TZ / 2;
-           if (null === UZ) bZ(xZ);
-           else {
-             const fZ = null === XZ ? 0 : XZ.tied - 1,
-               QZ = `YOUR RANK #${rZ.format(UZ)}${null===XZ?"":` of ${rZ.format(XZ.total)}`}`;
-             ZZ.font = "bold 36px 'Jetbrains Mono', monospace";
-             const aZ = Math.max(20, Math.min(36, Math.floor(34560 / ZZ.measureText(QZ).width)));
- ... (13 more removed lines; see GitHub link above)
+             const ek = function() {
+               const kk = (0, Kk.A)(dk.b.get("menuStack"));
+               return kk === uk.q.CUSTOMISATION || kk === uk.q.COSMETIC_SHOP || kk === uk.q.SEASON_PASS
+             }() ? nk() : void 0;
+             return void 0 === ek ? void 0 : {
+               line: ek,
+               why: "menu"
+             }
+           },
+           qk = () => {
+             void 0 !== ak() ? (xk = !0, kk.whenIdle((Ck => {
+               const Xk = ak();
+               if (void 0 === Xk) return Ck(), void Zk();
+               const {
+                 line: Sk,
+                 why: Tk
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L276-L283` → after: `L170-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L170-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L170-L194) · [Before (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L276-L283)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = [];
-       let aZ = !1;
-       return ZZ.forEach(((sZ, GZ) => {
-         if (null !== fZ && sZ.value === fZ.value) return void QZ.push(fZ.rank);
-         const pZ = GZ > 0 && sZ.value === ZZ[GZ - 1].value;
-         pZ || (aZ = 0 === GZ && 1 !== sZ.rank), QZ.push(pZ && !aZ ? QZ[GZ - 1] : sZ.rank)
-       })), QZ
+     function Zk(kk) {
+       let {
+         index: ek,
+         asTile: Ck
+       } = kk;
+       const Xk = ck[ek];
+       if (void 0 === Xk) return null;
+       const [, Tk] = Xk;
+       return (0, Sk.createPortal)((0, xk.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, xk.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, xk.jsx)(Tk, {
+             className: Ck ? void 0 : "ChatMessageBackground",
+             simple: !0
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L286` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L197) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L286)

```diff
-   42150: (ZZ, fZ, QZ) => {
+   43062: (kk, ek, Ck) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L290-L291` → after: `L201-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L201-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L201-L205) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L290-L291)

```diff
-       i: () => eZ,
-       j: () => MZ
+       g: () => Kk,
+       h: () => yk,
+       k: () => uk,
+       m: () => Ak,
+       p: () => xk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L293-L330` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L207-L215) · [Before (L293-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L293-L330)

```diff
-     var aZ = QZ(42155),
-       sZ = QZ(11254),
-       GZ = QZ(11350),
-       pZ = QZ(42160),
-       yZ = QZ(42165),
-       rZ = QZ(42171),
-       NZ = QZ(11680),
-       gZ = QZ(11813),
-       IZ = QZ(42178),
-       CZ = QZ(12048),
-       KZ = QZ(11091),
-       vZ = QZ(12317),
-       uZ = QZ(42183),
-       qZ = QZ(42186),
-       zZ = QZ(12345),
-       hZ = QZ(42195),
- ... (22 more removed lines; see GitHub link above)
+     var Xk = Ck(40088),
+       Sk = Ck(4791),
+       Tk = Ck(4796),
+       wk = Ck(13606),
+       ik = Ck(1994),
+       Gk = Ck(7345),
+       Vk = Ck(62),
+       Yk = Ck(83),
+       dk = Ck(1402);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L332-L347` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L217-L220) · [Before (L332-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L332-L347)

```diff
-     function bZ(ZZ) {
-       return `team-${ZZ.iconName}`
-     }
-     const AZ = new Map;
-     for (const [XZ, dZ] of Object.entries(JZ)) {
-       const ZZ = bZ(dZ),
-         fZ = nZ.t[XZ];
-       fZ && AZ.set(fZ.toLowerCase(), {
-         icon: ZZ,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+     function uk() {
+       var kk;
+       return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
+         children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L362` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L226-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L226-L238) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L362)

```diff
-       return "string" === typeof ZZ && WZ && null !== (fZ = AZ.get(ZZ.toLowerCase())) && void 0 !== fZ ? fZ : null
+       let {
+         show: Ck
+       } = kk;
+       (0, ik.i)(Sk.e, (0, Sk.x)());
+       const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
+       return (0, Vk.useEffect)((() => {
+         var kk;
+         Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
+       }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
+         showing: Ck,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Gk || void 0 === Gk ? void 0 : Gk.content
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L366-L368` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L243-L244) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L366-L368)

```diff
-       return SZ.add(ZZ), () => {
-         SZ.delete(ZZ)
-       }
+       let ek = Qk.get(kk);
+       return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L385-L390` → after: `L248-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L248-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L248-L258) · [Before (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L385-L390)

```diff
-       const [fZ, QZ, , , aZ] = ZZ.icon;
-       return {
-         width: fZ,
-         height: QZ,
-         path: "string" === typeof aZ ? aZ : aZ.join(" ")
-       }
+       let {
+         placement: ek = "bottom"
+       } = kk;
+       const Ck = (0, Vk.useRef)(null);
+       return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
+         ref: Ck,
+         id: `clientGameHud-${ek}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L397-L398` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L262) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L397-L398)

```diff
-       var fZ;
-       return null !== (fZ = rZ.get(ZZ)) && void 0 !== fZ ? fZ : null
+       return (0, Gk.f)(Jk(kk))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L402-L403` → after: `L265-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L265-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L265-L271) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L402-L403)

```diff
-     function IZ(ZZ, fZ) {
-       return gZ.has(ZZ) && !fZ(ZZ)
+     function ck(kk) {
+       let {
+         children: ek,
+         placement: Ck = "bottom"
+       } = kk;
+       const Xk = xk(Ck);
+       return Xk ? (0, Yk.createPortal)(ek, Xk) : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L407-L412` → after: `L276-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L276-L285) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L407-L412)

```diff
-       return void 0 !== (0, pZ.i)("brands") && void 0 !== (0, pZ.i)("solid")
-     }
- 
-     function KZ(ZZ) {
-       const fZ = (0, pZ.h)(ZZ, (0, pZ.k)(ZZ));
-       return fZ ? yZ(fZ) : null
+       const kk = (0, Gk.f)(Ak);
+       return (0, dk.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === kk ? void 0 : {
+           "--top-hud-floor": `${kk}px`
+         },
+         children: (0, dk.jsx)(Pk, {
+           placement: "topCentre"
+         })
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L415` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L288) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L415)

```diff
-   42208: (ZZ, fZ, QZ) => {
+   42977: (kk, ek, Ck) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L417` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L290) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L417)

```diff
-       d: () => gZ,
+       c: () => ak,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L419` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L292-L293) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L419)

```diff
-       i: () => yZ,
+       g: () => fk,
+       j: () => lk,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L422-L425` → after: `L296-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L296-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L296-L315) · [Before (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L422-L425)

```diff
-     var aZ = QZ(2648);
-     let sZ = null,
-       GZ = 0;
-     const pZ = new Set;
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk),
+       wk = Ck(5620),
+       ik = Ck(447),
+       Gk = Ck(4762),
+       Vk = Ck(7110),
+       Yk = Ck(26),
+       dk = Ck(2792),
+       uk = Ck(34),
+       Kk = Ck(2816),
+       Qk = Ck(21),
+       Jk = Ck(2725),
+       Pk = Ck(1935),
+       xk = Ck(13780),
+       ck = Ck(2748),
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L428` → after: `L318-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L318-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L318-L346) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L428)

```diff
-       return sZ
+       const {
+         loadingOverlayVisible: kk,
+         menuStack: ek
+       } = (0, Qk.r)(["loadingOverlayVisible", "menuStack"]), Ck = (0, Vk.c)();
+       return kk || ek.length > 0 || Ck
+     }
+ 
+     function pk(kk, ek, Ck) {
+       const Sk = (0, Xk.useRef)(Ck);
+       Sk.current = Ck;
+       const Tk = (0, Xk.useRef)({
+         card: kk,
+         ms: 0
+       });
+       (0, Xk.useEffect)((() => {
+         if (ek || null === kk) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L432` → after: `L396-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L396-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L396-L421) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L432)

```diff
-       return GZ
+       const kk = (0, Pk.y)();
+       return (0, Uk.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, Uk.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), kk && (0, Uk.jsx)(Jk.c, {
+           noaAction: "forward"
+         }), !kk && (0, Uk.jsxs)(Uk.Fragment, {
+           children: [(0, Uk.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, Uk.jsx)(Jk.c, {
+               noaAction: "forward"
+             })
+           }), (0, Uk.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L436-L437` → after: `L425-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L425-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L425-L464) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L436-L437)

```diff
-       sZ = ZZ, GZ++, (0, aZ.d)();
-       for (const fZ of pZ) fZ()
+       let {
+         covered: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Ak.D)(), Xk = (0, Gk.i)("useInventory");
+       return (0, Uk.jsxs)("div", {
+         className: Tk()("ControlsTutorialDiv", {
+           Covered: ek
+         }),
+         children: [(0, Uk.jsx)(ak, {
+           header: Ck("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, Uk.jsx)(ak, {
+           header: Ck("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+ ... (24 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L441` → after: `L468-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L468-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L468-L511) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L441)

```diff
-       pZ.add(ZZ)
+       let {
+         showingMovementControls: ek
+       } = kk;
+       const {
+         isTouchScreen: Ck
+       } = (0, Qk.r)(["isTouchScreen"]), Sk = (0, Pk.y)(), Tk = (0, ck.e)("OpenShop"), [wk, ik] = (0, Xk.useState)(!1), Vk = `SeenShopControls|${(0,Kk.h)("connectedGame",(kk=>kk.gameNameWithVariation))}`, Jk = () => (!(0, Pk.m)() || null !== (0, xk.e)("OpenShop")) && !uk.f.getItem … [truncated]
+         ik(!1)
+       }), 7e3));
+       (0, Xk.useEffect)((() => {
+         let kk;
+         const ek = Yk.k.subscribe("showShopTutorial", (() => {
+           Jk() && (kk = Ak())
+         }));
+         return () => {
+           clearTimeout(kk), Yk.k.unsubscribe(ek)
+         }
+ ... (28 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L444` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L514) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L444)

```diff
-   42237: (ZZ, fZ, QZ) => {
+   42963: (kk, ek, Ck) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L446-L447` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L516) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L446-L447)

```diff
-       d: () => pZ,
-       f: () => yZ
+       c: () => Ex
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L449-L451` → after: `L518-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L518-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L518-L527) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L449-L451)

```diff
-     var aZ = QZ(42244);
-     let sZ = null,
-       GZ = null;
+     Ck(42957);
+     var Xk = Ck(2632),
+       Sk = Ck(2043),
+       Tk = Ck(62),
+       wk = Ck(1363),
+       ik = Ck.n(wk),
+       Gk = Ck(42969),
+       Vk = Ck(1994),
+       Yk = Ck(2721),
+       dk = Ck(1402);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L454-L456` → after: `L530-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L530-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L530-L565) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L454-L456)

```diff
-       return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
-         throw sZ = null, ZZ
-       })), sZ
+       const kk = 2e3,
+         [ek, Ck] = (0, Tk.useState)(null),
+         [Xk, Sk] = (0, Tk.useState)(null),
+         wk = (0, Tk.useRef)(null);
+       (0, Vk.h)("showBottomMessage", (ek => {
+         let {
+           message: Ck,
+           timeoutLength: Xk = kk,
+           type: Tk,
+           raised: ik
+         } = ek;
+         Sk({
+           message: Ck,
+           type: Tk,
+           raised: ik
+         }), clearTimeout(wk.current), wk.current = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L460-L502` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L573-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L573-L586) · [Before (L460-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L460-L502)

```diff
-       return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
-         let [fZ] = ZZ;
-         return fZ
-       }), (ZZ => {
-         throw GZ = null, ZZ
-       })), GZ
-     }
-   },
-   42205: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => ff,
-       e: () => rf,
-       i: () => xZ,
-       l: () => jZ,
-       o: () => sf,
-       p: () => BZ,
- ... (27 more removed lines; see GitHub link above)
+       let kk;
+       const ek = () => {
+           clearTimeout(kk), kk = setTimeout((() => {
+             Qk.gameBridge.latest("connectedGame").replay || (Kk.k.Xd("kickedForAfk"), Qk.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, Jk.navigatePreserveSearch)("/"))
+           }), 3e5)
+         },
+         Ck = () => {
+           clearTimeout(kk)
+         };
+       return window.addEventListener("focus", Ck), window.addEventListener("blur", ek), () => {
+         window.removeEventListener("blur", ek), window.removeEventListener("focus", Ck), clearTimeout(kk)
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L504-L508` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L588-L593) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L504-L508)

```diff
-     const nZ = {
-         latin: oZ(zZ),
-         rest: oZ(hZ)
-       },
-       JZ = new RegExp(`[${nZ.rest.map((ZZ=>{let[fZ,QZ]=ZZ;return`\\u{${fZ.toString(16)}}-\\u{${QZ.toString(16)}}`})).join("")}]`, "u");
+     var ck = Ck(42977),
+       Ak = Ck(21),
+       yk = Ck(4762),
+       Uk = Ck(34),
+       Rk = Ck(1510);
+     const lk = "SeenSurvivalTouchArm";
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L510-L513` → after: `L595-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L595-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L595-L605) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L510-L513)

```diff
-     function cZ(ZZ) {
-       return fZ => {
-         console.warn(`[bloxd-wasm-client] the text font's ${ZZ} file did not load`, fZ)
-       }
+     function pk() {
+       return (0, dk.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, dk.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L515-L555` → after: `L607-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L607-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L607-L650) · [Before (L515-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L515-L555)

```diff
-     const bZ = ["latin", "rest"];
-     const AZ = new Set,
-       WZ = new Set;
-     let SZ = !1;
-     var LZ = QZ(42237),
-       eZ = QZ(12758),
-       MZ = QZ(12136),
-       XZ = QZ(12332),
-       dZ = QZ(12458),
-       EZ = QZ(12596),
-       tZ = QZ(12607),
-       iZ = QZ(12630),
-       HZ = QZ(42136);
-     const PZ = {
-         youtube: eZ.h,
-         "person-military-pointing": MZ.f,
- ... (25 more removed lines; see GitHub link above)
+     const nk = (0, Tk.memo)((function() {
+       const {
+         t: kk
+       } = (0, Rk.D)(), ek = (0, ck.j)(), [Ck, Xk] = (0, Tk.useState)((() => !Uk.f.getItem(lk))), Sk = (0, Tk.useRef)(0);
+       if ((0, Tk.useEffect)((() => {
+           if (!Ck || ek) return;
+           Uk.f.setItem(lk, !0);
+           const kk = performance.now(),
+             Tk = setTimeout((() => {
+               Xk(!1)
+             }), 9e3 - Sk.current);
+           return () => {
+             clearTimeout(Tk), Sk.current += performance.now() - kk
+           }
+         }), [Ck, ek]), !Ck) return null;
+       const wk = [
+ ... (28 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L558` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L653-L655) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L558)

```diff
-       return TZ
+       var kk;
+       const ek = null === (kk = document.querySelector(".JoystickZone")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
+       return ek && ek.width > 0 ? ek : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L560` → after: `L657-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L657-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L657-L781) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L560)

```diff
-     const lZ = new Set;
+     const bk = (0, Tk.memo)((function() {
+         const {
+           t: kk
+         } = (0, Rk.D)(), ek = (0, ck.j)();
+         (0, fk.d)();
+         const [Ck, Xk] = (0, Tk.useState)((() => Uk.f.getItem(lk) ? null : "move")), Sk = (0, Tk.useRef)({
+           step: Ck,
+           covered: ek
+         });
+         Sk.current = {
+           step: Ck,
+           covered: ek
+         };
+         const wk = null !== Ck;
+         (0, Tk.useEffect)((() => {
+           if (wk) return (0, ak.e)()
+ ... (109 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L563-L565` → after: `L784-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L784-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L784-L822) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L563-L565)

```diff
-       return lZ.add(ZZ), () => {
-         lZ.delete(ZZ)
-       }
+       let {
+         goals: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Rk.D)(), {
+         steps: Xk,
+         current: Sk
+       } = ek, Tk = Xk.filter((kk => kk.done)).length, wk = Xk[Sk];
+       return (0, dk.jsxs)("div", {
+         className: ik()("StarterGoalsCard", {
+           AllDone: void 0 === wk
+         }),
+         children: [(0, dk.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, dk.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L567-L577` → after: `L824-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L824-L826) · [Before (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L567-L577)

```diff
- 
-     function wZ() {
-       TZ++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (AZ.clear(), WZ.clear(), SZ = !1, RZ = "all") : "none" === RZ && (RZ = "notBoards");
-       for (const ZZ of lZ) ZZ()
-     }(0, CZ.j)((() => {
-       wZ(!1)
-     })), (0, rZ.o)((() => {
-       (function() {
-         const ZZ = kZ;
-         return kZ = !1, ZZ
-       })() && wZ(!1)
+     var Lk = Ck(1917);
+     const zk = (0, Tk.memo)((function() {
+       return (0, fk.d)(), (0, dk.jsx)(hk, {})
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L579` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L828) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L579)

```diff
-     const jZ = new class {
+     class hk extends Tk.Component {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L581-L601` → after: `L830-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L830-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L830-L833) · [Before (L581-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L581-L601)

```diff
-         this.loaded = ZZ, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(qZ, `url(${(0,uZ.g)()}) format("woff2")`, {
-             unicodeRange: zZ
-           }).load().then((ZZ => {
-             document.fonts.add(ZZ), this.land("latin")
-           }), cZ("Latin"));
-           const ZZ = new FontFace(qZ, `url(${(0,uZ.h)()}) format("woff2")`, {
-             unicodeRange: hZ,
-             display: "swap"
-           });
-           document.fonts.add(ZZ), ZZ.loaded.then((() => {
-             this.land("rest")
-           }), cZ("rest")), this.rest = ZZ, this.restWanted && ZZ.load()
- ... (5 more removed lines; see GitHub link above)
+         super(kk), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L603-L604` → after: `L835-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L835-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L835-L840) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L603-L604)

```diff
-       drawsWithout(ZZ, fZ) {
-         return !this.landed.has(ZZ) && ("latin" === ZZ || JZ.test(fZ) || fZ.includes("\\u"))
+       componentDidMount() {
+         this.sub = Kk.k.subscribe("TopRightHelper", (kk => {
+           this.showQueue.push(kk), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L606-L608` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L842-L843) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L606-L608)

```diff
-       loadRest() {
-         var ZZ;
-         this.restWanted || (this.restWanted = !0, null === (ZZ = this.rest) || void 0 === ZZ || ZZ.load())
+       componentWillUnmount() {
+         Kk.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L610-L613` → after: `L845-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L845-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L845-L857) · [Before (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L610-L613)

```diff
-       async untilLoadedFor(ZZ) {
-         await this.load(), this.loadFor(ZZ), await document.fonts.load(`16px '${qZ}'`, ZZ).catch((fZ => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", ZZ, fZ)
-         }))
+       componentDidUpdate(kk, ek) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L615-L616` → after: `L859-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L859-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L859-L897) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L615-L616)

```diff
-       loadFor(ZZ) {
-         !this.restWanted && JZ.test(ZZ) && this.loadRest()
+       render() {
+         let kk, ek, Ck, Xk, Sk, Tk = !0;
+         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, kk = "slideIn") : "slideOut" === this.state.currState ? kk = "slideOut" : null === this.currMessage && (Tk = !1), this.currMessage) {
+           const Tk = this.currMessage.color || "rgb(102, 102, 102)";
+           ek = {
+             width: this.currMessage.width || "250px",
+             height: this.currMessage.height || "70px",
+             animation: "1s " + ("slideOut" === kk ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
+           }, Ck = {
+             backgroundColor: Tk
+           }, Xk = {
+             animation: "2s " + ("slideOut" === kk ? "CloseNotification" : "ExpandNotification")
+           }, Sk = {
+             fontSize: this.currMessage.fontSize || "16px",
+             animation: "2s " + ("slideOut" === kk ? "textDisappear" : "textAppear")
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L629-L639` → after: `L933-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L933-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L933-L950) · [Before (L629-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L629-L639)

```diff
-       if (ZZ === FZ) return;
-       const fZ = FZ;
-       FZ = ZZ,
-         function(ZZ) {
-           if (SZ) return !0;
-           const fZ = ZZ.flatMap((ZZ => null === ZZ ? [] : [(0, vZ.hc)(ZZ)]));
-           for (const QZ of WZ)
-             for (const ZZ of fZ)
-               if (QZ.includes(ZZ)) return !0;
-           return !1
-         }([fZ, ZZ]) && wZ()
+       let {
+         idx: ek,
+         draggedInfo: Ck,
+         specialItemInfo: Xk,
+         craftFlyHoldbackInfo: Sk,
+         ...Tk
+       } = kk;
+       const wk = ek === Ok ? Xk : null;
+       return (0, dk.jsx)(Ce, {
+         idx: ek,
+         draggedHeld: Bk(Ck, ek),
+         specialHeld: Bk(Xk, ek),
+         craftHeld: Bk(Sk, ek),
+         specialName: null === wk || void 0 === wk ? void 0 : wk.name,
+         specialAmount: null === wk || void 0 === wk ? void 0 : wk.amount,
+         specialAttributes: null === wk || void 0 === wk ? void 0 : wk.attributes,
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L643-L644` → after: `L1031-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1031-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1031-L1134) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L643-L644)

```diff
-       if ("none" === RZ || null === ZZ) return;
-       ZZ(DZ, "all" === RZ ? 0 : YZ, new Uint8Array(0)) && (RZ = "none")
+       var ek, Ck, Xk, Sk;
+       let {
+         slotIdx: wk
+       } = kk;
+       const Gk = (0, mk.h)("hotbar", (kk => {
+           var ek;
+           return null !== (ek = kk.items[wk]) && void 0 !== ek ? ek : null
+         })),
+         uk = (0, mk.h)("hotbar", (kk => kk.ammo)),
+         Kk = (0, yk.e)("maxAuraLevel"),
+         Qk = (0, tk.c)(),
+         Jk = (0, Dk.e)(),
+         Pk = (0, Tk.useMemo)((() => {
+           if (Gk) {
+             var kk, ek, Ck, Xk;
+             const ik = Gk.displayName,
+ ... (88 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L646-L647` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1136) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L646-L647)

```diff
-     const Qf = new Map,
-       af = new Map;
+     let Te = 0;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L650-L654` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1139) · [Before (L650-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L650-L654)

```diff
-       af.clear();
-       for (const [ZZ, {
-           image: fZ
-         }] of Qf) null !== fZ && af.set(ZZ, fZ);
-       Qf.clear(), wZ(!1)
+       return Te += 1, Te
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L657-L693` → after: `L1142-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1142-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1142-L1148) · [Before (L657-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L657-L693)

```diff
-     function Gf(ZZ, fZ, QZ) {
-       var aZ;
-       const sZ = QZ ? `${ZZ}#${QZ.join(",")}` : ZZ,
-         GZ = Qf.get(sZ);
-       if (GZ) return GZ.image;
-       const pZ = {
-         image: null !== (aZ = af.get(sZ)) && void 0 !== aZ ? aZ : null
-       };
-       return Qf.set(sZ, pZ), fZ().then((async ZZ => {
-         if (null === ZZ) return null;
-         const fZ = new Image;
-         fZ.crossOrigin = "anonymous", fZ.src = ZZ, await fZ.decode();
-         const aZ = await createImageBitmap(fZ);
-         if (!QZ) return aZ;
-         try {
-           return function(ZZ, fZ) {
- ... (21 more removed lines; see GitHub link above)
+     function ie(kk, ek) {
+       let Ck = 0;
+       for (const Xk of kk) "ingredient" !== Xk.kind && Xk.ti === ek && (Ck += Xk.amount);
+       return Ck > 0 ? {
+         idx: ek,
+         amount: Ck
+       } : null
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L697-L758` → after: `L1152-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1152-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1152-L1199) · [Before (L697-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L697-L758)

```diff
-       return pf.has(ZZ) ? Gf(`icon:${ZZ}`, (async () => {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = (0, KZ.i)()) || void 0 === QZ ? void 0 : QZ.textureUrl(ZZ)) && void 0 !== fZ ? fZ : (await (0, LZ.d)()).ingameIconUrl(ZZ)
-       })) : null
-     }
-     let gf = "unasked";
-     const If = {
-       get canSeeRealPlayerNames() {
-         return gZ.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return gZ.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return FZ
-       },
- ... (46 more removed lines; see GitHub link above)
+       var ek, Ck;
+       let {
+         anim: Xk,
+         onComplete: Sk
+       } = kk;
+       const wk = null !== (ek = Xk.delayMs) && void 0 !== ek ? ek : 0,
+         Gk = null !== (Ck = Xk.durationMs) && void 0 !== Ck ? Ck : 350,
+         [Vk, Yk] = (0, Tk.useState)(Xk.from),
+         [uk, Kk] = (0, Tk.useState)(0 === wk),
+         [Qk, Jk] = (0, Tk.useState)(!1),
+         Pk = (0, Tk.useRef)(!1);
+       return (0, Tk.useEffect)((() => {
+         let kk, ek;
+         const Ck = () => {
+             Pk.current = !0, Kk(!0), kk = requestAnimationFrame((() => {
+               ek = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L760-L763` → after: `L1201-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1201-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1201-L1241) · [Before (L760-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L760-L763)

```diff
-   },
-   42213: (ZZ, fZ, QZ) => {
-     function aZ() {
-       return QZ(42221)
+     var Ve = Ck(1369),
+       Ye = Ck(1386),
+       de = Ck(435),
+       ue = Ck(8472),
+       Ke = Ck(8467),
+       Qe = Ck(4924),
+       Je = Ck(7059),
+       Pe = Ck(8445),
+       xe = Ck(8414),
+       ce = Ck(8460);
+     var Ae = Ck(8423),
+       ye = Ck(1411);
+     const Ue = "--touch-hotbar-moved-keys-reach";
+ 
+     function Re(kk) {
+       var ek, Ck, Xk;
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L767` → after: `L1269-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1269-L1270) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L767)

```diff
-       return QZ(42230)
+       var kk, ek;
+       return null !== (kk = null === (ek = je) || void 0 === ek ? void 0 : ek.state) && void 0 !== kk ? kk : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L771-L787` → after: `L1274-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1274-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1274-L1286) · [Before (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L771-L787)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ZZ)
-     }
-     QZ.d(fZ, {
-       c: () => GZ,
-       g: () => aZ,
-       h: () => sZ
-     })
-   },
-   42120: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (1 more removed lines; see GitHub link above)
+       const ek = function(kk) {
+           return Me.flatMap((ek => {
+             if ("draggedInfo" !== ek && "specialItemInfo" !== ek) return [kk[ek]];
+             const Ck = kk[ek];
+             return [Ck, ...re.map((kk => null === Ck || void 0 === Ck ? void 0 : Ck[kk]))]
+           }))
+         }(kk),
+         Ck = null === je || (Xk = je.key, Sk = ek, !Xk.every(((kk, ek) => Object.is(kk, Sk[ek]))));
+       var Xk, Sk;
+       je = {
+         state: kk,
+         key: ek
+       }, Ck && Kk.k.Xd("inventoryDraggedItemUpdated", kk)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L802-L803` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1289-L1290) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L802-L803)

```diff
-     function rZ(ZZ) {
-       return Array.from(ZZ).length
+     function he() {
+       je = null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L807-L840` → after: `L1578-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1578-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1578-L1581) · [Before (L807-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L807-L840)

```diff
-       const fZ = [""];
-       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aZ = "";
-       const sZ = () => {
-         fZ.push(""), QZ = 0, aZ = ""
-       };
-       for (const GZ of ZZ.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(GZ)) sZ();
-         else if (/^\s+$/.test(GZ)) aZ += GZ;
-       else if (GZ.length > 0) {
-         const ZZ = Array.from(GZ);
-         QZ > 0 && QZ + aZ.length + ZZ.length > yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ += aZ.length, aZ = "";
-         for (const aZ of ZZ) QZ >= yZ && sZ(), fZ[fZ.length - 1] += aZ, QZ++
-       }
-       return fZ[fZ.length - 1] += aZ, fZ
-     }
- ... (18 more removed lines; see GitHub link above)
+       let {
+         player: ek
+       } = kk;
+       return ek.some((kk => null !== kk && Wk.Cc.includes(kk.name)))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L844` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1585) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L844)

```diff
-       return "object" === typeof ZZ && null !== ZZ
+       kk.creative || Uk.f.getItem("LogInInventoryRedDotTutorialComplete") || (Ie(kk) ? (Kk.k.Xd("RedDotOpenInventoryIcon", !0), Kk.k.Xd("TouchTutorialOpenInventoryIcon", !0)) : (Kk.k.Xd("RedDotOpenInventoryIcon", !1), Kk.k.Xd("TouchTutorialOpenInventoryIcon", !1)))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L847-L849` → after: `L1588-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1588-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1588-L1589) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L847-L849)

```diff
-     function oZ(ZZ, fZ) {
-       const QZ = "number" === typeof ZZ ? ZZ : "string" === typeof ZZ ? Number(ZZ.replace("px", "")) : NaN;
-       return Number.isFinite(QZ) && QZ > 0 ? QZ : fZ
+     function We() {
+       (0, pe.m)(), Ve.g.toggleDialog("inventory")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L853` → after: `L1631-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1631-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1631-L1651) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L853)

```diff
-       return hZ(ZZ) ? ZZ : void 0
+       const [ek, Ck, Xk] = function(kk) {
+         const ek = parseInt(kk.substring(1), 16),
+           Ck = (ek >> 16) / 255,
+           Xk = (ek >> 8 & 255) / 255,
+           Sk = (255 & ek) / 255,
+           Tk = Math.max(Ck, Xk, Sk),
+           wk = Math.min(Ck, Xk, Sk),
+           ik = (Tk + wk) / 2,
+           Gk = Tk - wk;
+         if (0 === Gk) return [0, 0, ik];
+         const Vk = Gk / (1 - Math.abs(2 * ik - 1));
+         let Yk;
+         Yk = Tk === Ck ? (Xk - Sk) / Gk % 6 : Tk === Xk ? (Sk - Ck) / Gk + 2 : (Ck - Xk) / Gk + 4;
+         return [(60 * Yk + 360) % 360, Vk, ik]
+       }(kk), Sk = 0 === Ck ? 0 : Math.min(.6, Ck + .03), Tk = Xk > .5 ? -1 : 1, wk = Ne(Xk + .09 * Tk);
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L857-L858` → after: `L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1655) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L857-L858)

```diff
-       const fZ = "number" === typeof ZZ ? gZ.w[ZZ] : ZZ;
-       return "string" === typeof fZ && Object.hasOwn(gZ.i, fZ) ? gZ.i[fZ] : void 0
+       return Math.min(1, Math.max(0, kk))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L861-L862` → after: `L1658-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1658-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1658-L1665) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L861-L862)

```diff
-     function cZ(ZZ, fZ) {
-       return "string" === typeof ZZ ? ZZ : hZ(ZZ) ? "string" === typeof ZZ.translationKey ? fZ.translate(ZZ.translationKey, ZZ.params).map((ZZ => "string" === typeof ZZ ? ZZ : ZZ.icon)).join("") : "string" === typeof ZZ.entityName ? fZ.shownPlayerName(ZZ.entityName) : "" : void 0 … [truncated]
+     function Be(kk, ek, Ck) {
+       const Xk = (1 - Math.abs(2 * Ck - 1)) * ek,
+         Sk = Xk * (1 - Math.abs(kk / 60 % 2 - 1)),
+         Tk = Ck - Xk / 2;
+       let wk;
+       return wk = kk < 60 ? [Xk, Sk, 0] : kk < 120 ? [Sk, Xk, 0] : kk < 180 ? [0, Xk, Sk] : kk < 240 ? [0, Sk, Xk] : kk < 300 ? [Sk, 0, Xk] : [Xk, 0, Sk], "#" + wk.map((kk => function(kk) {
+         return Math.round(255 * kk).toString(16).padStart(2, "0")
+       }(kk + Tk))).join("")
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L865-L925` → after: `L1671-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1671-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1671-L1687) · [Before (L865-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L865-L925)

```diff
-     function bZ(ZZ, fZ, QZ, aZ) {
-       if (!Array.isArray(ZZ)) return [];
-       const sZ = [];
-       for (const gZ of ZZ) {
-         var GZ, pZ, yZ, rZ, NZ;
-         if (hZ(gZ) && "chatTag" in gZ) {
-           sZ.push({
-             kind: "rank",
-             rank: gZ
-           });
-           continue
-         }
-         if (hZ(gZ) && "icon" in gZ && !("mainRGB" in gZ)) {
-           const ZZ = nZ(gZ.style);
-           sZ.push({
-             kind: "icon",
- ... (45 more removed lines; see GitHub link above)
+     function CC() {
+       (0, Tk.useEffect)((() => function(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Ck = null,
+           Xk = -1 / 0,
+           Sk = null;
+         const Tk = () => {
+           Sk = null;
+           const Tk = (0, kC.i)((0, eC.d)());
+           Tk !== Ck && (Ck = Tk, Xk = ek(), kk(Tk))
+         };
+         Tk();
+         const wk = (0, eC.i)((() => {
+           null === Sk && (Sk = setTimeout(Tk, Math.max(0, Xk + 500 - ek())))
+         }));
+         return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L927-L933` → after: `L1689-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1689-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1689-L1692) · [Before (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L927-L933)

```diff
-         sZ.push({
-           kind: "text",
-           text: cZ(ZZ, QZ),
-           size: vZ,
-           colour: qZ,
-           face: zZ,
-           opacity: JZ
+       }((kk => {
+         Qk.gameBridge.send("setServerCookie", {
+           key: Fe.e,
+           value: kk
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L935-L936` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1694) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L935-L936)

```diff
-       }
-       return sZ
+       }))), [])
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L939-L940` → after: `L1710-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1710-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1710-L1713) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L939-L940)

```diff
-     function AZ(ZZ) {
-       return void 0 !== ZZ && "rank" !== ZZ.kind
+     function JC(kk, ek) {
+       for (let Ck = 0; Ck < kk.length; Ck++)
+         if (kk[Ck].identifier === ek) return kk[Ck];
+       return null
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L944-L946` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1717) · [Before (L944-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L944-L946)

```diff
-       const QZ = AZ(ZZ),
-         aZ = AZ(fZ);
-       return void 0 === ZZ && !aZ || !QZ && void 0 === fZ ? 0 : QZ !== aZ ? .5 * uZ.HORIZONTAL_PADDING : 0
+       return null !== JC(kk, ek)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L949-L957` → after: `L1774-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1774-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1774-L1869) · [Before (L949-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L949-L957)

```diff
-     function SZ(ZZ) {
-       return "bar" === ZZ.kind ? ZZ.height : "rank" === ZZ.kind ? uZ.DEFAULT_FONT_SIZE : ZZ.size
-     }
- 
-     function LZ(ZZ, fZ, QZ) {
-       return "icon" === ZZ.kind ? ZZ.size : "bar" === ZZ.kind ? ZZ.width : "rank" === ZZ.kind ? ZZ.rank.icon === gZ.j ? KZ.b + uZ.HORIZONTAL_PADDING : function(ZZ, fZ) {
-         const QZ = fZ.rankIcon(ZZ.rank.icon);
-         return QZ ? qZ * (QZ.width / QZ.height) : qZ
-       }(ZZ, QZ) + uZ.HORIZONTAL_PADDING : (QZ.glyphsShown(ZZ.text), fZ.font = zZ(ZZ), fZ.measureText(ZZ.text).width)
+     function pC() {
+       const {
+         t: kk
+       } = (0, Rk.D)(), [ek, Ck] = (0, Tk.useState)(!1), [Xk, Sk] = (0, Tk.useState)(0), [wk, Gk] = (0, Tk.useState)(null), Vk = (0, Tk.useRef)(null), Yk = (0, Tk.useRef)(null), uk = (0, UC.s)(), Kk = (0, UC.o)();
+       (0, Tk.useEffect)((() => {
+         if (!ek) return;
+         const kk = kk => {
+           var ek;
+           kk.target instanceof Node && null !== (ek = Vk.current) && void 0 !== ek && ek.contains(kk.target) || Ck(!1)
+         };
+         return document.addEventListener("pointerdown", kk, {
+           capture: !0,
+           passive: !0
+         }), () => {
+           document.removeEventListener("pointerdown", kk, {
+             capture: !0
+ ... (80 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L959-L975` → after: `L1871-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1871-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1871-L1894) · [Before (L959-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L959-L975)

```diff
- 
-     function eZ(ZZ, fZ, QZ) {
-       if (0 === ZZ.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let aZ = 0;
-       for (const pZ of ZZ) aZ = Math.max(aZ, SZ(pZ));
-       const sZ = [];
-       let GZ = WZ(void 0, ZZ[0]);
-       for (let pZ = 0; pZ < ZZ.length; pZ++) {
-         const aZ = GZ;
-         GZ += LZ(ZZ[pZ], fZ, QZ), GZ += WZ(ZZ[pZ], ZZ[pZ + 1]), sZ.push({
-           x: aZ,
-           width: GZ - aZ
- ... (1 more removed lines; see GitHub link above)
+     var nC = Ck(43027),
+       fC = Ck(4336),
+       ZC = Ck(4752),
+       aC = Ck(40330),
+       qC = Ck(4184);
+     const bC = "data-at-scroll-origin";
+     class rC {
+       constructor(kk, ek) {
+         this.list = kk, this.held = ek, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
+           this.lastScrollAt = performance.now(), this.readPosition()
+         }, this.onScrollEnd = () => {
+           this.sliding && this.endSlide(!1)
+         }, this.Nx = kk => {
+           let ek = !1;
+           for (const {
+               target: Ck,
+ ... (8 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L977-L980` → after: `L1896-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1896-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1896-L1921) · [Before (L977-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L977-L980)

```diff
-       return {
-         width: GZ,
-         height: aZ + uZ.VERTICAL_PADDING,
-         sizes: sZ
+       scroll() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this.slide(kk, !1)
+       }
+       dispose() {
+         this.stopSlide()
+       }
+       stopSlide() {
+         clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
+       }
+       readPosition() {
+         const {
+           scrollTop: kk
+         } = this.list;
+         this.atNewest = kk > -1, this.list.toggleAttribute(bC, 0 === kk)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L984-L989` → after: `L1928-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1928-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1928-L1935) · [Before (L984-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L984-L989)

```diff
-     function MZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       fZ += WZ(void 0, ZZ[0]);
-       for (let yZ = 0; yZ < ZZ.length; yZ++) {
-         const rZ = XZ(ZZ[yZ], fZ, QZ, aZ, sZ, GZ, pZ);
-         fZ += 0 === rZ ? 0 : rZ + WZ(ZZ[yZ], ZZ[yZ + 1])
-       }
+     function zC() {
+       var kk, ek;
+       (0, YC.e)();
+       const Ck = null !== (kk = null === (ek = (0, me.e)()) || void 0 === ek ? void 0 : ek.getBoundButton("keyboardChannel")) && void 0 !== kk ? kk : null;
+       return Ck ? (0, dk.jsx)(VC.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: Ck
+       }) : null
```
