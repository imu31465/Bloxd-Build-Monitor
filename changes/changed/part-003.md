# Changed — Bundle Modifications Report (Part 003 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `3 / 83` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4` → after: `L4-L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4-L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/103.js#L4-L16663) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/103.js#L4)

```diff
-   42754: (DD, JD, FD) => {
+   12998: (II, JI) => {
+     JI.b = function(II) {
+       for (var JI = [], iI = 0; iI < II.length; iI++) {
+         var pI = II[iI];
+         if (2 !== pI.length || 3 !== pI[0].length || 3 !== pI[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var rI = 0; rI < 3; rI++) {
+           var mI = pI[0][rI],
+             EI = pI[1][rI];
+           if (!Number.isInteger(mI) || !Number.isInteger(EI) || mI < 0 || EI > 8 || mI >= EI) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           JI[6 * iI + rI] = mI / 8, JI[6 * iI + rI + 3] = EI / 8
+         }
+       }
+       return JI
+     }
+   },
+   13056: (II, JI, iI) => {
+ ... (16644 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8` → after: `L16667-L16764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R16667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L16667-L16764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/103.js#L16667-L16764) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/103.js#L8)

```diff
-     const kD = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+     const pI = ["Maple", "Pine", "Plum", "Cedar", "Aspen", "Jungle", "Palm", "Pear", "Cherry", "Spectral", "Mango"]
+   },
+   13038: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => pI,
+       g: () => mI,
+       j: () => EI,
+       m: () => gI,
+       n: () => rI
+     });
+     let pI = function(II) {
+       return II[II.bot = 0] = "bot", II[II.top = 1] = "top", II[II.side = 2] = "side", II
+     }({});
+     const rI = ["innerLeft", "innerRight", "outerLeft", "outerRight"];
+     class mI {
+       constructor(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI) {
+ ... (82 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L253` → after: `L4-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L524) · [Before (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L253)

```diff
-   42762: (DD, JD, FD) => {
-     if (FD.d(JD, {
-         d: () => uD,
-         h: () => sD,
-         j: () => xD,
-         n: () => UD,
-         q: () => fD,
-         u: () => GD
-       }), 55 == FD.j) var kD = FD(42765);
-     const sD = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       UD = ["Blade", "Guard", "Handle"],
-       xD = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (234 more removed lines; see GitHub link above)
+   39088: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => pI
+     });
+     const pI = {
+       "AK-47": {
+         gunType: "semi_automatic",
+         scopeType: "none",
+         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
+         muzzleFlashScale: 1.5,
+         autoFireWithMouse: !0,
+         fireRate: 600,
+         cadenceMs: 75,
+         equipDelay: 24,
+         damage: 20,
+         reloadTime: 2300,
+ ... (505 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L255-L340` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/104.js#L526-L527) · [Before (L255-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/104.js#L255-L340)

```diff
-     }
-     const SD = new Map;
- 
-     function fD(DD) {
-       var JD;
-       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hD;
-       const kD = "string" === typeof DD ? LD(DD) : DD;
-       if (null === kD) return null;
-       const sD = BD(kD),
-         uD = FD === hD ? SD.get(sD) : void 0;
-       if (void 0 !== uD) return uD;
-       const rD = function(DD, JD) {
-         var FD, kD, sD, uD, hD, rD, GD, LD, SD;
-         const {
-           blade: fD,
-           guard: CD,
- ... (70 more removed lines; see GitHub link above)
+     };
+     for (const rI of Object.values(pI)) rI.msPerRound = 60 / rI.fireRate * 1e3, rI.msPerRoundTouchScreen = void 0 !== rI.fireRateWithHeldTouch ? 60 / rI.fireRateWithHeldTouch * 1e3 : rI.msPerRound, rI.cadenceMs ??= rI.msPerRound, rI.altYVelocityInaccuracy ??= rI.yVelocityInaccura … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L4)

```diff
-   42775: (DD, JD, FD) => {
+   43133: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7-L12` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L32-L34) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L7-L12)

```diff
-       f: () => sD,
-       j: () => kD,
-       m: () => pD,
-       p: () => zD,
-       s: () => UD,
-       v: () => xD
+       h: () => uI,
+       l: () => gI,
+       n: () => LI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14-L15` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L36-L39) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L14-L15)

```diff
-     const kD = 55 == FD.j ? [0, -.55, .15] : null,
-       sD = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
+     var pI = iI(468),
+       rI = iI(773),
+       mI = iI(476);
+     const EI = ["", "|meta|charging2", "|meta|charging3", "|meta|charging4"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L17-L18` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L41-L42) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L17-L18)

```diff
-     function UD(DD) {
-       return `Car Dash ${DD} Silhouette`
+     function gI(II, JI) {
+       return "" === JI ? II : `${II} ${JI}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L21-L22` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L45-L50) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L21-L22)

```diff
-     function xD(DD) {
-       return dD(UD(DD))
+     function wI(II, JI, iI, rI) {
+       const mI = II.replace((0, pI.Rd)(JI.material), (0, pI.Rd)(iI));
+       if (JI.kind === rI || "" === JI.kind) return mI;
+       const EI = (0, pI.Rd)(JI.kind);
+       if (!mI.includes(EI)) throw new Error(`Cannot name assets for "${gI(iI,rI)}": "${mI}" has no "${EI}" to replace`);
+       return mI.replace(EI, (0, pI.Rd)(rI))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L26` → after: `L54-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L54-L61) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L26)

```diff
-       return `INTERNAL_MESH_Dash ${DD.replace(/^Car Dash /,"")}`
+       return II.creativeKinds ? II.creativeKinds.flatMap((JI => II.materials.map((II => gI(II, JI))))) : II.materials.flatMap((JI => II.kinds.filter((JI => {
+         var iI;
+         return !(null !== (iI = II.hiddenKinds) && void 0 !== iI && iI.includes(JI))
+       })).map((II => gI(JI, II)))))
+     }
+ 
+     function uI(II, JI) {
+       return II.flatMap((II => II.kinds.includes(JI) ? II.materials.map((II => gI(II, JI))) : []))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L28` → after: `L63-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L63-L78) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L28)

```diff
-     const uD = 5;
+     const xI = {
+       name: "diamondVariants",
+       materials: mI.o,
+       kinds: mI.n.map((II => II.trimStart())),
+       inheritsFrom: II => ({
+         material: "Diamond",
+         kind: II
+       }),
+       hiddenKinds: ["Crossbow Charged"],
+       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
+       description: (II, JI) => {
+         if ("Fragment" === JI) return {
+           translationKey: "Magmasteel" === II ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
+         }
+       }
+     };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L31` → after: `L81-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L81-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L81-L9422) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L31)

```diff
-       return `Car Dash Driver ${DD}`
+       return {
+         translationKey: `item:${(0,pI.Od)(II)}`
+       }
+     }
+     const eI = {
+         name: "decorativeArmour",
+         materials: mI.h,
+         kinds: rI.b,
+         inheritsFrom: II => ({
+           material: "Diamond",
+           kind: II
+         }),
+         displayName: kI
+       },
+       PI = {
+         name: "keys",
+ ... (9326 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L35` → after: `L9426-L9697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9426-L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/105.js#L9426-L9697) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/105.js#L35)

```diff
-       return dD(pD(DD))
+       return II.split(" ")[0]
+     }
+     const KI = .0018;
+     let yI = Object.values(EI.e).reduce(((II, JI) => Math.max(II, JI.id)), 0) + 1;
+     for (const AI in DI) DI[AI].id = yI, DI[AI].name = AI, DI[yI] = DI[AI], (0, rI.j)(DI, DI[AI]), ++yI;
+     const cI = {};
+     for (const AI in DI) {
+       var nI;
+       const II = DI[AI];
+       cI[AI] = null !== (nI = cI[II.id]) && void 0 !== nI ? nI : new mI.h(II)
+     }
+     const CI = {},
+       FI = [EI.e, cI].flatMap(Object.entries);
+     for (const [AI, VI] of FI) CI[AI] = VI, CI[VI.id] = VI;
+     for (const AI of uI.b) {
+       const II = AI;
+ ... (256 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/106.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/106.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/106.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/106.js#L4)

```diff
-   7336: (DD, JD, FD) => {
+   43115: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/106.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/106.js#L6)

```diff
-       e: () => zD
+       b: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/106.js` (Changed code · before: `L8-L792` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb57953f7bb07b819f5cd0d3f9dc42a287d59c51271713b29b59eb88582f5e66) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/106.js#L8) · [Before (L8-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/106.js#L8-L792)

```diff
-     var kD = FD(18),
-       sD = FD(22),
-       UD = FD(1564),
-       xD = FD(1633);
-     const dD = 3e4,
-       uD = 1e3;
- 
-     function pD() {
-       return "visible" === document.visibilityState && "inGame" === kD.e.get("gameState") && (0, UD.B)()
-     }
- 
-     function zD(DD, JD) {
-       (0, xD.q)() || function(DD, JD, FD) {
-         let kD = 0;
-         const sD = setInterval((() => {
-           JD() && (kD += uD, kD >= DD && (clearInterval(sD), FD()))
- ... (769 more removed lines; see GitHub link above)
+     const pI = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L39` → after: `L4-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L253) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/107.js#L4-L39)

```diff
-   7353: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => hF,
-       e: () => DF,
-       i: () => wJ,
-       l: () => mJ,
-       n: () => yF,
-       p: () => eF,
-       t: () => RJ
-     });
-     var kD = FD(3289);
-     const sD = Function.prototype.toString,
-       UD = RegExp.prototype.exec,
-       xD = Reflect.apply,
-       dD = Function.prototype.call,
-       uD = Function.prototype.apply,
- ... (20 more removed lines; see GitHub link above)
+   43119: (II, JI, iI) => {
+     if (iI.d(JI, {
+         d: () => wI,
+         e: () => rI,
+         g: () => EI,
+         j: () => mI,
+         n: () => ZI,
+         o: () => XI
+       }), 57 == iI.j) var pI = iI(43125);
+     const rI = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       mI = ["Blade", "Guard", "Handle"],
+       EI = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (234 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L41-L50` → after: `L255-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L255-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/107.js#L255-L324) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/107.js#L41-L50)

```diff
-     } catch {}
-     const rD = 16,
-       GD = 256,
-       BD = 0,
-       LD = 1,
-       SD = 2,
-       fD = 3;
-     let nD, qD = BD,
-       ID = xD,
-       cD = 0;
+     }
+     const hI = new Map;
+ 
+     function ZI(II) {
+       var JI;
+       let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI;
+       const pI = "string" === typeof II ? qI(II) : II;
+       if (null === pI) return null;
+       const rI = HI(pI),
+         wI = iI === DI ? hI.get(rI) : void 0;
+       if (void 0 !== wI) return wI;
+       const LI = function(II, JI) {
+         var iI, pI, rI, wI, DI, LI, XI, qI, hI;
+         const {
+           blade: ZI,
+           guard: CI,
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L53-L498` → after: `L327-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L327-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/107.js#L327-L339) · [Before (L53-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/107.js#L53-L498)

```diff
-       return DD === `function ${JD}() { [native code] }` || DD === `function ${JD}() {\n    [native code]\n}`
-     }
-     const ZD = 0,
-       VD = 1,
-       bD = 2;
-     let TD = ZD;
- 
-     function iD(DD, JD, FD) {
-       if (TD === bD && qD === LD && ! function() {
-           const DD = nD;
-           return cD >= GD && (ID(eD, tD, [DD]), cD = 0), DD[cD++] < 256 / rD
-         }()) return function(DD, JD, FD) {
-         return ID(DD, JD, FD ?? 0)
-       }(...arguments);
-       if (TD === ZD || qD === SD) return xD(DD, JD, FD);
-       let kD;
- ... (430 more removed lines; see GitHub link above)
+       return "Blade" === JI ? II.blade : "Guard" === JI ? II.guard : II.handle
+     }
+ 
+     function yI(II) {
+       return Math.round(100 * II) / 100
+     }
+ 
+     function cI(II) {
+       return `${Math.round(100*II)}%`
+     }
+ 
+     function nI(II) {
+       return `${II>=0?"+":""}${cI(II)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108, 280, 281];
+ export const ids = [108];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L1963` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L4) · [Before (L4-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L1963)

```diff
-   38717: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => uD,
-       e: () => xD,
-       h: () => dD,
-       j: () => UD
-     });
-     var kD = FD(424),
-       sD = FD(38720);
- 
-     function UD(DD) {
-       return Object.entries(DD).sort(((DD, JD) => JD[1] - DD[1]))
-     }
- 
-     function xD(DD, JD) {
-       var FD, kD;
- ... (1944 more removed lines; see GitHub link above)
+   43136: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2462-L2975` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L10-L12) · [Before (L2462-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L2462-L2975)

```diff
-       r: () => dD
-     });
-     var kD = FD(105),
-       sD = FD(2493);
-     const UD = ".bloxdreplay",
-       xD = "application/octet-stream";
- 
-     function dD() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${UD}`
-     }
- 
-     function uD() {
-       return !(0, kD.isMobileApp)()
-     }
- 
-     function pD(DD) {
- ... (498 more removed lines; see GitHub link above)
+       q: () => uI,
+       u: () => mI,
+       x: () => EI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2977-L2985` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L14-L15) · [Before (L2977-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L2977-L2985)

```diff
-     var kD = FD(3047),
-       sD = FD(7788);
-     let UD = null;
- 
-     function xD(DD) {
-       UD = {
-         pack: DD.metaData.id === kD.c ? null : DD
-       }
-     }
+     const pI = 57 == iI.j ? [0, -.55, .15] : null,
+       rI = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2988` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L18) · [Before (L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L2988)

```diff
-       return !(null === UD || !(0, sD.g)(UD.pack, DD)) && (UD = null, !0)
+       return `Car Dash ${II} Silhouette`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3076-L3079` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L22) · [Before (L3076-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L3076-L3079)

```diff
-       var JD;
-       return null !== (JD = UD[DD]) && void 0 !== JD ? JD : {
-         translationKey: ""
-       }
+       return gI(mI(II))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3135` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L26) · [Before (L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L3135)

```diff
-       return sD.includes(DD)
+       return `INTERNAL_MESH_Dash ${II.replace(/^Car Dash /,"")}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3139-L3140` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L31) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L3139-L3140)

```diff
-       var JD;
-       return !0 === (null === DD || void 0 === DD || null === (JD = DD.customAttributes) || void 0 === JD ? void 0 : JD.cannotEnchant)
+       return `Car Dash Driver ${II}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3144-L3181` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L35) · [Before (L3144-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L3144-L3181)

```diff
-       const JD = Math.sin(DD / 80),
-         FD = DD => {
-           if (DD <= 0) return 0;
-           if (DD > 1) return 1;
-           let JD = 0;
-           const FD = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let kD = 0; kD < FD.length; kD++) {
-             JD += (kD % 2 === 0 ? 1 : -1) * FD[kD] * Math.pow(DD, 2 + kD) / (2 + kD)
-           }
-           return 72 * JD
-         },
-         kD = .3 - .78 * JD,
-         sD = .5 - .78 * JD,
-         UD = .6 - .7 * JD,
-         xD = .8 - .6 * JD;
-       let dD = FD(kD),
- ... (22 more removed lines; see GitHub link above)
+       return gI(MI(II))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L3183-L3192` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/108.js#L37) · [Before (L3183-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/108.js#L3183-L3192)

```diff
-   },
-   38759: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD,
-       g: () => sD
-     });
-     const kD = "bedwarsQuickBuy",
-       sD = ["damage", "protection", "generator"]
-   },
-   38623: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L6)

```diff
-   9668: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       AdinPlaySdkAdaptor: () => bD
+   7657: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => uI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L8-L13)

```diff
-     var kD = FD(1717),
-       sD = FD(383),
-       UD = FD(1438),
-       xD = FD(877),
-       dD = FD(5698),
-       uD = FD(5705);
+     var pI = iI(12),
+       rI = iI(19),
+       mI = iI(1680),
+       EI = iI(1746);
+     const gI = 3e4,
+       wI = 1e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L15-L32` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L15-L16) · [Before (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L15-L32)

```diff
-     function pD(DD) {
-       let JD = 0;
-       DD("addEventListener", 2, ((DD, FD) => {
-         if (!FD) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === DD.gdprApplies && (0, dD.noteNoGdprChoiceComing)();
-         const kD = function(DD) {
-           const JD = "useractioncomplete" === DD.eventStatus || "tcloaded" === DD.eventStatus && !!DD.tcString;
-           return DD.gdprApplies && JD ? uD.d.every((JD => !0 === DD.purpose.consents[JD])) : null
-         }(DD);
-         if (null === kD) return;
-         const sD = ++JD;
-         if (!kD) return void(0, dD.updateAnalyticsConsent)(!1);
-         const UD = window.__tcfapi;
-         UD ? UD("getNonIABVendorConsents", 2, ((DD, FD) => {
-           var kD;
-           sD === JD && (0, dD.updateAnalyticsConsent)(FD && !0 === (null === (kD = DD.nonIabVendorConsents) || void 0 === kD ? void 0 : kD[5]))
- ... (2 more removed lines; see GitHub link above)
+     function MI() {
+       return "visible" === document.visibilityState && "inGame" === pI.d.get("gameState") && (0, mI.y)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L38-L42` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L19-L36) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L38-L42)

```diff
-     function eD(DD) {
-       const JD = Array.isArray(DD) ? DD.flat(2)[0] : void 0;
-       if ("string" !== typeof JD) return "";
-       const FD = JD.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return zD.j.test(FD) ? FD : ""
+     function uI(II, JI) {
+       (0, EI.u)() || function(II, JI, iI) {
+         let pI = 0;
+         const rI = setInterval((() => {
+           JI() && (pI += wI, pI >= II && (clearInterval(rI), iI()))
+         }), wI)
+       }(gI, MI, (() => {
+         JI().then((() => {
+           II(`saved for the player after ${gI/1e3} s of play`), (0, EI.H)(), rI.p.Mx("chat", {
+             content: [{
+               str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
+               style: {
+                 color: "#ffd84a"
+               }
+             }]
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L46` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L58) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L46)

```diff
-       return "number" === typeof DD && Number.isSafeInteger(DD) && DD >= 0 ? DD : 0
+       return Math.round(II / 100) / 10
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L50-L57` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L62) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L50-L57)

```diff
-       var JD, FD, kD;
-       const sD = "string" === typeof DD ? DD : "",
-         UD = "" === sD ? null : null !== (JD = null === (FD = document.getElementById(sD)) || void 0 === FD ? void 0 : FD.closest(`[${jD.d}]`)) && void 0 !== JD ? JD : null,
-         xD = null !== (kD = null === UD || void 0 === UD ? void 0 : UD.getAttribute(jD.d)) && void 0 !== kD ? kD : "";
-       return {
-         placement: zD.m.test(xD) ? xD : "",
-         adUnit: ((null === UD || void 0 === UD ? void 0 : UD.id) || sD).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, zD._)
-       }
+       return II === EI.Jb.Waiting ? 3e4 : 5e3
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L60-L81` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L65-L66) · [Before (L60-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L60-L81)

```diff
-       constructor() {
-         this.counts = new Map
-       }
-       add(DD) {
-         const JD = JSON.stringify(DD),
-           FD = this.counts.get(JD);
-         void 0 === FD ? (this.counts.set(JD, {
-           count: DD,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : FD.ads = Math.min(FD.ads + 1, zD.Y)
-       }
-       send() {
-         for (const {
-             count: DD,
-             ads: JD
-           }
- ... (6 more removed lines; see GitHub link above)
+       constructor(II, JI) {
+         this.line = II, this.maxLines = JI, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L83-L90` → after: `L68-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L68-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L68-L138) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L83-L90)

```diff
-     }
- 
-     function GD(DD, JD) {
-       return FD => {
-         try {
-           JD(FD)
-         } catch (kD) {
-           console.error(`AD: couldn't count ${DD}`, kD)
+       recordsLost() {
+         this.lost = !0
+       }
+       staleLine(II) {
+         this.lines < this.maxLines && (this.lines++, this.line(II))
+       }
+       jobSent(II, JI, iI) {
+         if (this.lastJobs.delete(II), this.lastJobs.set(II, {
+             jobId: JI,
+             sentAt: iI,
+             receivedAt: 0,
+             endedAt: 0,
+             end: null
+           }), this.lastJobs.size > 4096)
+           for (const pI of this.lastJobs.keys())
+             if (!this.staleChunks.has(pI)) {
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L93-L104` → after: `L142-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L142-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L142-L159) · [Before (L93-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L93-L104)

```diff
-     }
- 
-     function BD(DD, JD, FD) {
-       let kD = 0,
-         sD = null;
-       const UD = () => {
-         sD = null;
-         const xD = JD();
-         "function" === typeof(null === xD || void 0 === xD ? void 0 : xD.push) ? xD.push(FD): ++kD < 120 ? sD = setTimeout(UD, 1e3) : console.warn(`AD: no ${DD} to count ads from`)
-       };
-       return UD(), () => {
-         null !== sD && clearTimeout(sD)
+       anyStale() {
+         return null !== this.lastAudit && this.lastAudit.stale > 0
+       }
+       summary(II) {
+         const JI = this.lastAudit;
+         if (null === JI) return "";
+         let iI = 0;
+         for (const rI of this.staleChunks.values()) !rI.reported && II - rI.since >= MI(rI.flags) && iI++;
+         const pI = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
+         return ` | audit: ${JI.stale} stale, ${JI.due} due of ${JI.checked} chunks${iI>0?`, ${iI} stale unlisted`:""}${pI}`
+       }
+       foundLine(II, JI, iI) {
+         const pI = Object.keys(gI).filter((II => 0 !== (JI.flags & EI.Jb[II]))).map((II => `, ${gI[II]}`)),
+           rI = JI.shown < 0 ? "no mesh on screen" : `mesh on screen v${JI.shown}`,
+           mI = this.lastJobs.get(II),
+           MI = II => `${wI(iI-II)} s ago`,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L108-L158` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L166-L167) · [Before (L108-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L108-L158)

```diff
-     function LD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const JD = new rD;
-       let FD = !1;
-       const kD = GD("a Prebid win", (DD => {
-           FD || function(DD, JD) {
-             var FD;
-             DD.add({
-               ...hD(null === JD || void 0 === JD ? void 0 : JD.adUnitCode),
-               source: "prebid",
-               advertiserDomain: eD(null === JD || void 0 === JD || null === (FD = JD.meta) || void 0 === FD ? void 0 : FD.advertiserDomains),
-               gptAdvertiserId: 0,
-               gptOrderId: 0
-             })
-           }(JD, DD)
-         })),
- ... (35 more removed lines; see GitHub link above)
+     function PI(II) {
+       return [...II].sort(((II, JI) => II - JI))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L160-L163` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L169) · [Before (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L160-L163)

```diff
-     var SD = FD(7384),
-       fD = FD(7392),
-       nD = FD(2466);
-     const qD = "data-preroll-unseen";
+     const DI = [];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L165-L203` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L171-L174) · [Before (L165-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L165-L203)

```diff
-     function ID() {
-       const DD = document.getElementById(SD.h);
-       if (null === DD) return () => {};
-       let JD = !1,
-         FD = null;
-       const kD = () => {
-           if (JD) return;
-           ! function(DD) {
-             const JD = DD.ownerDocument.defaultView;
-             if (null === JD) return;
-             const FD = (DD, kD) => {
-               const sD = kD * (0, fD.e)(DD, JD),
-                 UD = sD < fD.g;
-               UD !== DD.hasAttribute(qD) && (UD ? DD.setAttribute(qD, "") : DD.removeAttribute(qD));
-               for (const JD of DD.children) FD(JD, sD)
-             };
- ... (23 more removed lines; see GitHub link above)
+     function LI(II, JI, iI) {
+       return `${II},${JI},${iI}`
+     }
+     class XI {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L205-L239` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L176-L178) · [Before (L205-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L205-L239)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ZD, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
-       }
-       static async setup() {
-         return (0, xD.canonicaliseZonesWhenIdle)(ZD), (0, dD.setUpGtag)({
-             tcfCmp: !0
-           }), ID(), await (0, UD.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void pD(window.__tcfapi);
-             let DD = 0;
-             const JD = window.setInterval((() => {
-               DD++;
-               const FD = window.__tcfapi;
-               FD ? (window.clearInterval(JD), pD(FD)) : DD >= 150 && window.clearInterval(JD)
-             }), 200)
-           }(), "bloxd" === cD.siteUsed && (LD(), (0, sD.d)() && "1" === CD.currentUrl.getSearchParam("hash") && FD.e(342).then((() => FD(43811))).then((DD => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+         this.remote = (0, mI.u)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new uI((II => {
+           this.line(II)
+         }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L241-L246` → after: `L180-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L180-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L180-L186) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L241-L246)

```diff
-       playVideoAd(DD, JD) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JD ? ` (alias: ${JD})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: JD
-           })
-         })), window.adStartSoPause(DD)) : (DD(), console.error("AIP ad lib not loaded, no ad playing"))
+       edit(II, JI) {
+         var iI;
+         const pI = null !== (iI = this.pending.get(II)) && void 0 !== iI ? iI : [];
+         pI.push({
+           editAt: JI,
+           meshJobId: 0
+         }), this.pending.set(II, pI)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L248-L249` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L188-L189) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L248-L249)

```diff
-       whenVideoAdShows(DD) {
-         return (0, SD.c)(DD)
+       frame(II) {
+         this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, II - this.lastFrameAt)), this.lastFrameAt = II, this.frames++, II - this.windowStart >= this.summaryMs && this.summarise(II)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L251-L253` → after: `L191-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L191-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L191-L204) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const DD = document.getElementById(SD.h);
-         return null !== DD && DD.childElementCount > 0 && "none" !== getComputedStyle(DD).display
+       sent(II, JI, iI, pI, rI, mI, EI) {
+         this.jobs.set(JI, {
+           key: II,
+           sentAt: EI,
+           receivedAt: 0,
+           ahead: iI,
+           inFlight: pI,
+           capacity: rI,
+           jobMs: 0
+         }), this.staleMeshes.jobSent(II, JI, EI), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, iI), this.maxCapacity = Math.max(this.maxCapacity, rI);
+         for (const wI of null !== (gI = this.pending.get(II)) && void 0 !== gI ? gI : []) {
+           var gI;
+           mI.includes(wI.meshJobId) || (wI.meshJobId = JI)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L255-L271` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L206-L218) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const DD = document.getElementById(SD.h);
-         if (null === DD) return;
-         const JD = () => {
-           null !== DD.firstChild && DD.replaceChildren(), "none" !== DD.style.display && (DD.style.display = "none")
-         };
-         JD(), this.stopKeepingCleared();
-         const FD = new MutationObserver(JD);
-         FD.observe(DD, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const kD = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), VD);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       received(II, JI, iI) {
+         const pI = this.jobs.get(II);
+         void 0 !== pI && (this.roundTrips.push(iI - pI.sentAt), pI.receivedAt = iI, pI.jobMs = JI, this.staleMeshes.jobBack(pI.key, II, iI))
+       }
+       failed(II, JI) {
+         const iI = this.jobs.get(II);
+         void 0 !== iI && this.staleMeshes.jobEnded(iI.key, II, "failed", JI), this.jobs.delete(II)
+       }
+       reassign(II, JI, iI, pI) {
+         this.staleMeshes.jobEnded(II, JI, "replaced", pI), this.jobs.delete(JI);
+         for (const mI of null !== (rI = this.pending.get(II)) && void 0 !== rI ? rI : []) {
+           var rI;
+           mI.meshJobId === JI && (mI.meshJobId = iI)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L274-L288` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L221-L224) · [Before (L274-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L274-L288)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
-       }
-       renderBanner(DD) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: JD,
-           alias: FD
-         } = DD;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: JD,
-             alias: FD
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(DD.divId), FD ? `(alias: ${FD})` : "")
+       applied(II, JI, iI) {
+         this.staleMeshes.jobEnded(II, JI, "shown", iI);
+         const pI = this.jobs.get(JI);
+         this.jobs.delete(JI), void 0 !== pI && this.show(II, pI, iI, (II => II.meshJobId === JI))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L290-L293` → after: `L226-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L226-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L226-L237) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L290-L293)

```diff
-       clearBanner(DD) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(DD.divId)
-         })), console.log(`AD: Clearing aip banner ad ${DD.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       emptied(II, JI, iI) {
+         if (this.staleMeshes.emptied(II, iI), !JI) return;
+         const pI = {
+           key: II,
+           sentAt: iI,
+           receivedAt: iI,
+           ahead: 0,
+           inFlight: 0,
+           capacity: 0,
+           jobMs: 0
+         };
+         this.show(II, pI, iI, (() => !0))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L295-L298` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L239-L240) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(DD, JD) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(DD.divId, JD)
-         }))
+       stale(II, JI, iI, pI, rI) {
+         this.staleMeshes.stale(II, JI, iI, pI, rI)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L300-L305` → after: `L242-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L242-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L242-L291) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(DD, JD) {
-             JD.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       audited(II, JI, iI, pI) {
+         this.staleMeshes.audited(II, JI, iI, pI)
+       }
+       recordsLost(II) {
+         this.staleMeshes.recordsLost(), this.line(`${II} core records lost to a full log`)
+       }
+       line(II) {
+         if (this.remote) {
+           if (200 === eI && (eI++, (0, mI.k)("remesh", "line cap (200) reached: no more remesh lines this page")), eI > 200) return;
+           eI++
+         }(0, mI.k)("remesh", II)
+       }
+       show(II, JI, iI, pI) {
+         const rI = this.pending.get(II);
+         if (!rI) return;
+         const mI = rI.filter((rI => !pI(rI) || (this.record(II, rI.editAt, JI, iI), !1)));
+ ... (34 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L309` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L330) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L309)

```diff
-   7384: (DD, JD, FD) => {
+   44504: (II, JI, iI) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L313-L315` → after: `L334-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L334-L338) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L313-L315)

```diff
-       h: () => sD,
-       i: () => tD,
-       k: () => rD
+       f: () => FI,
+       j: () => jI,
+       n: () => sI,
+       p: () => tI,
+       r: () => CI
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L317-L324` → after: `L340-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L340-L342) · [Before (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L317-L324)

```diff
-     var kD = FD(7392);
-     const sD = "preroll",
-       UD = "PrerollWaiting",
-       xD = 1e4,
-       dD = /click the play icon/i,
-       uD = 200;
-     let pD = 0,
-       zD = null;
+     var pI = iI(44512),
+       rI = iI(51),
+       mI = iI(4);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L326-L329` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L344-L348) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L326-L329)

```diff
-     function jD() {
-       return {
-         waiting: pD > 0,
-         newest: zD
+     function EI(II, JI) {
+       for (let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; iI + JI.length <= II.length; iI++) {
+         let pI = 0;
+         for (; pI < JI.length && II[iI + pI] === JI[pI];) pI++;
+         if (pI === JI.length) return iI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L333-L340` → after: `L357-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L357-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L357-L405) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L333-L340)

```diff
-     function tD() {
-       const DD = document.getElementById(sD);
-       return null === DD ? null : eD(DD).filter(yD).map((DD => ({
-         width: DD.clientWidth,
-         height: DD.clientHeight,
-         state: DD.ended ? "ended" : hD(DD) ? "playing" : "paused",
-         playedS: DD.currentTime
-       })))
+     function xI(II) {
+       const JI = EI("ABCDEFGHIJKLMNOPQRSTUVWXYZ", II);
+       return -1 === JI ? II : "abcdefghijklmnopqrstuvwxyz" [JI]
+     }
+ 
+     function kI(II, JI, iI, pI) {
+       for (let rI = 0; rI < pI.length; rI++)
+         if (iI - JI === pI[rI].length && EI(II, pI[rI], JI) === JI) return !0;
+       return !1
+     }
+ 
+     function eI(II, JI) {
+       const iI = EI(II, "://");
+       if (-1 === iI) return II;
+       let pI = "";
+       for (let EI = 0; EI < iI; EI++) pI += xI(II[EI]);
+ ... (33 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L344-L351` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L411-L420) · [Before (L344-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L344-L351)

```diff
-       const JD = [...DD.querySelectorAll("video")];
-       for (const FD of DD.querySelectorAll("iframe")) {
-         let DD = null;
-         try {
-           DD = FD.contentDocument
-         } catch {}
-         null !== DD && JD.push(...eD(DD))
-       }
+       return "(" === II || ")" === II || "@" === II || "," === II || " " === II || "\t" === II
+     }
+ 
+     function XI(II, JI) {
+       let iI = JI;
+       for (; iI > 0 && !LI(II[iI - 1]);) iI--;
+       let pI = JI;
+       for (; pI < II.length && !LI(II[pI]);) pI++;
+       let rI = "";
+       for (let mI = iI; mI < pI; mI++) rI += II[mI];
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L355-L356` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L438-L441) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L355-L356)

```diff
-     function yD(DD) {
-       return DD.clientWidth > 1 && DD.clientHeight > 1
+     function yI(II, JI) {
+       let iI = "";
+       for (let pI = JI.index + JI[0].length; pI < II.length; pI++) iI += II[pI];
+       return iI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L359-L360` → after: `L444-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L444-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L444-L455) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L359-L360)

```diff
-     function hD(DD) {
-       return !DD.paused && DD.currentTime > 0
+     function cI(II, JI) {
+       return 0 === EI(JI[0], rI.c) ? function(II, JI) {
+         if (function(II, JI) {
+             const iI = "blob:",
+               pI = JI.index - 5;
+             let rI = 0;
+             for (; pI >= 0 && rI < 5 && II[pI + rI] === iI[rI];) rI++;
+             return 5 === rI
+           }(II, JI)) return "blob:" + rI.c;
+         const iI = (0, mI.k)(mI.$, KI, [yI(II, JI)]);
+         return rI.c + (null === iI ? "" : iI[1])
+       }(II, JI) : eI(JI[0], II)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L366-L422` → after: `L458-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L458-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L458-L472) · [Before (L366-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L366-L422)

```diff
-     function LD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rD;
-       const jD = document.getElementById(sD);
-       if (null === jD) return DD(!0), () => {};
-       const tD = {
-         opened: null,
-         shown: null
-       };
-       zD = tD;
-       let LD = !1;
-       const SD = DD => {
-         LD || (LD = !0, tD.opened = {
-           why: DD,
-           at: performance.now()
-         }, clearTimeout(RD), pD--, 0 === pD && jD.classList.remove(UD))
- ... (41 more removed lines; see GitHub link above)
+     function nI(II, JI) {
+       let iI = 0;
+       for (; iI < HI.length && HI[iI].origin !== JI[0];) iI++;
+       if (iI === HI.length) return cI(II, JI);
+       const pI = (0, mI.k)(mI.$, qI, [yI(II, JI)]),
+         rI = null === pI ? "" : function(II) {
+           let JI = II.length,
+             iI = 0;
+           for (; iI < ZI.length && JI > ZI.length && II[JI - ZI.length + iI] === ZI[iI];) iI++;
+           iI === ZI.length && (JI -= ZI.length);
+           let pI = "",
+             rI = !1;
+           for (let mI = 0; mI < JI; mI++) {
+             let JI = II[mI];
+             "+" === JI ? JI = " " : "%" === JI && (JI = "2" === II[mI + 1] && "0" === II[mI + 2] ? " " : "_", mI += 2), -1 !== EI(hI, JI) ? (pI += JI, rI = !1) : rI || (pI += "_", rI = !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L424-L434` → after: `L474-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L474-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L474-L543) · [Before (L424-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L424-L434)

```diff
-         },
-         TD = DD => {
-           let JD = !1;
-           for (const sD of DD) {
-             var FD;
-             "characterData" === sD.type && dD.test(null !== (FD = sD.target.textContent) && void 0 !== FD ? FD : "") && (JD = !0), "attributes" === sD.type && (null === sD.oldValue || sD.target.hasAttribute("autoplay") || qD.add(sD.target));
-             for (const DD of sD.addedNodes) {
-               var kD;
-               if (dD.test(null !== (kD = DD.textContent) && void 0 !== kD ? kD : "") && (JD = !0), "IFRAME" === DD.nodeName) bD(DD);
-               else if (DD.nodeType === Node.ELEMENT_NODE)
-                 for (const JD of DD.querySelectorAll("iframe")) bD(JD)
+           return pI
+         }(pI[1]);
+       return "" === rI ? JI[0] : HI[iI].tag + " " + rI
+     }
+ 
+     function CI(II, JI) {
+       return (0, pI.F)(NI(II, JI))
+     }
+ 
+     function FI(II, JI, iI) {
+       const mI = (0, rI.e)(II);
+       let gI = 0;
+       for (; gI < iI && -1 === EI(mI, JI[gI]);) gI++;
+       return (0, pI.l)(NI(mI, gI < iI ? JI[gI] : null))
+     }
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L437-L449` → after: `L546-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L546-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L546-L555) · [Before (L437-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L437-L449)

```diff
-           JD && nD("clickToPlay")
-         },
-         iD = new MutationObserver(TD);
-       CD(jD);
-       for (const kD of jD.querySelectorAll("iframe")) bD(kD);
-       pD++, jD.classList.add(UD);
-       const mD = setInterval((() => {
-         if (TD(iD.takeRecords()), !fD) {
-           for (const DD of jD.querySelectorAll("iframe")) bD(DD);
-           if ((0, kD.d)(jD)) nD("frame");
-           else
-             for (const DD of eD(jD))
-               if (DD.autoplay ? ID.add(DD) : ID.has(DD) && qD.add(DD), yD(DD) && (hD(DD) || qD.has(DD) && !DD.autoplay)) return void nD("video")
+           if (MI[4] !== rI) return {
+             reader: "inline",
+             frame: VI("inline", wI[0])
+           }
+         } else if (null !== xI) {
+           const II = -1 !== EI(wI[0], "userscript") || -1 !== EI(wI[0], ".user.js");
+           return {
+             reader: II ? "userscript" : "inline",
+             frame: VI(II ? "userscript" : "eval", wI[0])
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L451-L470` → after: `L557-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L557-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L557-L562) · [Before (L451-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L451-L470)

```diff
-       }), uD);
-       let KD = -1 / 0;
-       const ED = () => {
-           KD = Date.now()
-         },
-         YD = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const kD of YD) kD.addEventListener("resize", ED);
-       window.addEventListener("orientationchange", ED);
-       const MD = Date.now(),
-         ND = MD + JD + BD,
-         aD = () => {
-           const JD = KD + GD - Date.now();
-           JD > 0 && Date.now() < ND ? RD = setTimeout(aD, Math.min(JD, ND - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-MD)/1e3}s, letting it take clicks`), SD("bound"), DD(!1))
-         };
-       let RD = setTimeout(aD, JD);
-       const HD = setTimeout((() => {
- ... (4 more removed lines; see GitHub link above)
+         wI = (0, mI.k)(mI.$, JI, [II])
+       }
+       const MI = gI ? "own" : "unknown";
+       return {
+         reader: MI,
+         frame: MI
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L474` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L617-L620) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L474)

```diff
-   7392: (DD, JD, FD) => {
+   44512: (II, JI, iI) => {
+     function pI(II) {
+       return "string" !== typeof II || 2 !== II.length && ":" !== II[2] ? null : II[0] + II[1]
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L476` → after: `L622-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L622-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L622-L625) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L476)

```diff
-       d: () => dD,
+       A: () => FI,
+       E: () => wI,
+       F: () => qI,
+       J: () => XI,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L478` → after: `L627-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L627-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L627-L634) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L478)

```diff
-       g: () => kD
+       h: () => NI,
+       j: () => CI,
+       l: () => VI,
+       m: () => WI,
+       p: () => gI,
+       s: () => EI,
+       w: () => mI,
+       z: () => AI
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L480-L481` → after: `L636-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L636-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L636-L675) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L480-L481)

```diff
-     const kD = .05,
-       sD = .25;
+     const rI = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
+ 
+     function mI(II) {
+       if (function(II) {
+           for (let JI = 0; JI < rI.length; JI++)
+             if (II === rI[JI]) return !0;
+           return !1
+         }(II)) return !1;
+       const JI = pI(II);
+       return "op" === JI || "ep" === JI || "wi" === JI || "pp" === JI || "fp:call" === II || "fp:t" === II
+     }
+ 
+     function EI(II) {
+       return "fp" === pI(II) && !mI(II)
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L484-L485` → after: `L678-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L678-L682) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L484-L485)

```diff
-       const FD = Number.parseFloat(JD.getComputedStyle(DD).opacity);
-       return Number.isNaN(FD) ? 1 : FD
+       return II[JI] >= "\ud800" && II[JI] <= "\udbff" && JI + 1 < II.length && II[JI + 1] >= "\udc00" && II[JI + 1] <= "\udfff" ? 2 : 1
+     }
+ 
+     function eI(II, JI, iI) {
+       return 2 === iI ? 4 : II[JI] <= "\x7f" ? 1 : II[JI] <= "\u07ff" ? 2 : 3
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L489-L491` → after: `L686-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L686-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L686-L692) · [Before (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L489-L491)

```diff
-       let kD = 1,
-         sD = DD;
-       for (; null !== sD;) kD *= UD(sD, FD), sD = sD === JD ? null : sD.parentElement;
+       let pI = 0;
+       for (; pI < JI;) {
+         const JI = kI(II, pI),
+           rI = eI(II, pI, JI);
+         if (rI > iI) break;
+         iI -= rI, pI += JI
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L496-L503` → after: `L715-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L715-L725) · [Before (L496-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L496-L503)

```diff
-       const JD = DD.ownerDocument.defaultView;
-       if (null === JD) return !1;
-       const FD = JD.innerWidth * JD.innerHeight * sD;
-       for (const sD of DD.querySelectorAll("iframe")) {
-         var UD;
-         if (!(sD.clientWidth * sD.clientHeight < FD || !1 === (null === (UD = sD.checkVisibility) || void 0 === UD ? void 0 : UD.call(sD, {
-             visibilityProperty: !0
-           }))) && xD(sD, DD, JD) >= kD) return !0
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+       if ("string" !== typeof II) return "t";
+       const iI = LI(II, 0);
+       if (null === iI || II.length - iI.where > MI) return "t";
+       let pI = "";
+       for (let MI = iI.where; MI < II.length; MI++) pI += II[MI];
+       if (!xI(pI)) return "t";
+       let rI = 2;
+       for (let MI = 0; MI < II.length;) {
+         const JI = kI(II, MI);
+         rI += eI(II, MI, JI), MI += JI
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L505` → after: `L727-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L727-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/109.js#L727-L735) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/109.js#L505)

```diff
-       return !1
+       if (rI <= JI) return `t ${II}`;
+       const mI = uI(II),
+         EI = JI - 2 - (II.length - mI);
+       if (EI < iI.where) return "t";
+       const gI = PI(II, mI, EI);
+       let wI = "t ";
+       for (let MI = 0; MI < gI; MI++) wI += II[MI];
+       for (let MI = mI; MI < II.length; MI++) wI += II[MI];
+       return wI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L4)

```diff
-   7420: (DD, JD, FD) => {
+   7672: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L6-L11` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L6-L12) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L6-L11)

```diff
-       b: () => dD,
-       d: () => uD,
-       h: () => tD,
-       i: () => xD,
-       l: () => eD,
-       n: () => yD
+       c: () => Li,
+       f: () => Ii,
+       j: () => vJ,
+       k: () => WJ,
+       o: () => Di,
+       q: () => Pi,
+       r: () => SJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L13-L33` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L14-L50) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L13-L33)

```diff
-     var kD = FD(1725),
-       sD = FD(7423);
-     const UD = "skyblock_hub";
- 
-     function xD() {
-       var DD;
-       const JD = (0, kD.d)();
-       return JD.gameNameWithVariation !== UD || null === JD.websocketUrl ? null : `${JD.websocketUrl} ${null!==(DD=JD.lobbyName)&&void 0!==DD?DD:""}`
-     }
-     const dD = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (5 more removed lines; see GitHub link above)
+     var pI = iI(3453);
+     const rI = Function.prototype.toString,
+       mI = RegExp.prototype.exec,
+       EI = Reflect.apply,
+       gI = Function.prototype.call,
+       wI = Function.prototype.apply,
+       MI = Function.prototype.bind,
+       uI = Object.defineProperty,
+       xI = Uint8Array;
+     let kI, eI;
+     try {
+       kI = globalThis.crypto, eI = void 0 === kI || null === kI ? void 0 : kI.getRandomValues
+     } catch {}
+     const PI = "bloxdBindApply";
+     let DI;
+     try {
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L35-L36` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L52-L53) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L35-L36)

```diff
-     function tD() {
-       pD.clear(), zD = null
+     function CI(II, JI) {
+       return II === `function ${JI}() { [native code] }` || II === `function ${JI}() {\n    [native code]\n}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L39-L70` → after: `L60-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L60-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L60-L93) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L39-L70)

```diff
-     function eD(DD, JD, FD, kD) {
-       var UD, tD;
-       const eD = xD();
-       if (null === eD) return;
-       eD !== zD && (pD.clear(), zD = eD);
-       const yD = (0, sD.n)(DD, {}),
-         hD = "string" === typeof yD.opts ? yD.opts : null,
-         rD = "string" === typeof yD.top ? yD.top : null,
-         GD = JSON.stringify(null !== (UD = yD.around) && void 0 !== UD ? UD : null),
-         BD = function(DD) {
-           var JD;
-           const FD = null === (JD = (0, sD.n)(DD, null)) || void 0 === JD ? void 0 : JD.leaderboard;
-           return "string" === typeof FD ? FD : ""
-         }(hD),
-         LD = null !== (tD = dD.get(BD)) && void 0 !== tD ? tD : uD;
-       let SD = jD.get(LD);
- ... (16 more removed lines; see GitHub link above)
+     function bI(II, JI, iI) {
+       if (VI === AI && yI === qI && ! function() {
+           const II = KI;
+           return nI >= XI && (cI(eI, kI, [II]), nI = 0), II[nI++] < 256 / LI
+         }()) return function(II, JI, iI) {
+         return cI(II, JI, iI ?? 0)
+       }(...arguments);
+       if (VI === FI || yI === hI) return EI(II, JI, iI);
+       let pI;
+       VI = FI;
+       try {
+         yI === HI && (yI = ZI, yI = function() {
+           const II = EI(rI, EI, []);
+           if (CI(II, "apply")) return hI;
+           if (null === EI(mI, /\(\.\.\.arguments\)/, [II]) && null === EI(mI, /^function\s*\(\.\.\.[\w$]+\)/, [II])) return hI;
+           if ("function" !== typeof DI || "function" !== typeof gI || "function" !== typeof wI || "function" !== typeof MI || "function" !== typeof uI || "function" !== typeof eI || "function" !== typeof xI || !CI(EI(rI, gI, []), "call") || !CI(EI(rI, wI, []), "apply") || !CI(EI( … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L74-L75` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L98) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L74-L75)

```diff
-       const DD = jD;
-       return jD = new Map, DD
+       return (WI === EI ? 0 : 3) + VI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L96-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L101-L103) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L96-L103)

```diff
-     function zD(DD, JD, FD) {
-       if ("string" !== typeof DD) return JD;
-       try {
-         const FD = JSON.parse(DD);
-         return FD && "object" === typeof FD ? FD : JD
-       } catch (kD) {
-         return void 0 !== FD && console.error(`Couldn't parse ${FD}`, kD), JD
-       }
+     function jI() {
+       const II = GI();
+       return WI = EI, II
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L107` → after: `L107-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L107-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L107-L132) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L107)

```diff
-       return zD(DD, null, "a leaderboard's rows")
+       WI = II >= 3 ? bI : EI, VI = II % 3
+     }
+     const fI = Function.prototype.toString,
+       sI = Object.getOwnPropertyDescriptor,
+       tI = Object.prototype.hasOwnProperty,
+       SI = RegExp.prototype.exec,
+       TI = TextEncoder.prototype.encodeInto,
+       dI = String.prototype.startsWith,
+       aI = Number.prototype.toString,
+       OI = WeakMap.prototype.get,
+       YI = WeakMap.prototype.set,
+       RI = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
+       QI = new TextEncoder,
+       UI = new Uint8Array(1024),
+       lI = 9999999,
+       vI = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L111-L115` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L137) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L111-L115)

```diff
-       var FD, kD;
-       return null !== JD && void 0 !== JD ? JD : {
-         status: null !== (FD = DD.status) && void 0 !== FD ? FD : "loading",
-         entries: null !== (kD = DD.entries) && void 0 !== kD ? kD : []
-       }
+       return "load" === JI ? `wb:${II}` : `wb:${II}:${JI}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L118-L119` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L140-L146) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L118-L119)

```diff
-     function eD(DD, JD) {
-       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : JD
+     function iJ(II) {
+       if (II.length < 2 || "w" !== II[0] || "b" !== II[1]) return null;
+       if (2 === II.length) return "load";
+       if (3 === II.length || ":" !== II[2]) return null;
+       let JI = 3;
+       for (; JI < II.length && ":" !== II[JI];) JI++;
+       return JI === II.length ? "load" : pJ(II, JI + 1, "ahead") ? "ahead" : pJ(II, JI + 1, "reload") ? "reload" : "optional"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L122-L128` → after: `L149-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L149-L171) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L122-L128)

```diff
-     function yD(DD, JD) {
-       const FD = eD(DD.size, 1);
-       let kD = eD(DD.width, eD(2.5 * FD, 2.5)),
-         sD = eD(DD.height, eD(3.75 * FD, 3.75));
-       Number.isFinite(UD * sD / kD) && Number.isFinite(xD * kD / sD) || (kD = 2.5, sD = 3.75);
-       const dD = sD / kD,
-         uD = Math.max(1, Math.min(UD, JD / dD));
+     function pJ(II, JI, iI) {
+       if (II.length - JI !== iI.length) return !1;
+       for (let pI = 0; pI < iI.length; pI++)
+         if (II[JI + pI] !== iI[pI]) return !1;
+       return !0
+     }
+ 
+     function rJ(II) {
+       return "load" === iJ(II)
+     }
+     const mJ = Function.prototype.toString,
+       EJ = Object.getOwnPropertyDescriptor,
+       gJ = RegExp.prototype.exec,
+       wJ = Object.prototype.hasOwnProperty,
+       MJ = Set.prototype.has,
+       uJ = WeakMap.prototype.get,
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L130-L135` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L173-L177) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L130-L135)

```diff
-         width: kD,
-         height: sD,
-         layoutWidth: Math.max(UD, xD / dD),
-         layoutHeight: Math.max(xD, UD * dD),
-         pixelWidth: Math.round(uD),
-         pixelHeight: Math.round(Math.max(1, Math.min(JD, uD * dD)))
+         code: II,
+         holder: JI,
+         key: iI,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${iI}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L139-L234` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L181-L182) · [Before (L139-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L139-L234)

```diff
-     function hD(DD, JD, FD, xD, zD, jD) {
-       DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = sD.F.defaultNameTagBackground, DD.fillRect(0, 0, JD, FD), DD.scale(JD / xD.layoutWidth, FD / xD.layoutHeight), DD.translate((xD.layoutWidth - UD) / 2, 0),
-         function(DD, JD, FD, UD) {
-           var xD, zD, jD, tD;
-           const {
-             top: eD,
-             around: yD,
-             showPlayerText: hD,
-             localPlayerDbId: BD
-           } = FD, {
-             whiteUiText: LD,
-             grayUiText: SD,
-             yellowUiText: fD
-           } = sD.F;
-           DD.textBaseline = "middle";
-           const nD = function(JD, FD, kD, sD, UD, xD) {
- ... (80 more removed lines; see GitHub link above)
+     function XJ() {
+       return DJ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L237-L238` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L187-L188) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L237-L238)

```diff
-     function rD(DD, JD) {
-       return Array.isArray(DD) ? DD.slice(0, JD).filter((DD => DD && Number.isFinite(DD.rank) && Number.isFinite(DD.value))) : []
+     function hJ() {
+       return qJ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L242-L259` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L198-L201) · [Before (L242-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L242-L259)

```diff
-       const FD = [];
-       let kD = !1;
-       return DD.forEach(((sD, UD) => {
-         if (null !== JD && sD.value === JD.value) return void FD.push(JD.rank);
-         const xD = UD > 0 && sD.value === DD[UD - 1].value;
-         xD || (kD = 0 === UD && 1 !== sD.rank), FD.push(xD && !kD ? FD[UD - 1] : sD.rank)
-       })), FD
-     }
-   },
-   41229: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => kD
-     });
-     const kD = {
-       Nametag: 1,
-       MultilineText: 2,
- ... (2 more removed lines; see GitHub link above)
+       for (let iI = II; void 0 !== iI && null !== iI; iI = eJ(iI)) {
+         const II = EJ(iI, JI);
+         if (II) return II
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L261-L272` → after: `L203-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L203-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L203-L256) · [Before (L261-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L261-L272)

```diff
-   },
-   41231: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => XD,
-       f: () => ND,
-       i: () => HD
-     });
-     var kD = FD(41328),
-       sD = FD(7420),
-       UD = FD(1633),
-       xD = FD(41240);
-     const dD = 32;
+     const cJ = [LJ("in", XJ, "instantiate", {
+       tier: "weighted",
+       onNamespace: !0
+     }), LJ("is", XJ, "instantiateStreaming", {
+       tier: "weighted",
+       onNamespace: !0
+     }), LJ("co", XJ, "compile", {
+       tier: "weighted",
+       onNamespace: !0
+     }), LJ("cs", XJ, "compileStreaming", {
+       tier: "weighted",
+       onNamespace: !0
+     }), LJ("mo", XJ, "Module", {
+       isConstructor: !0,
+       tier: "punished",
+       onNamespace: !0
+ ... (38 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L275` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L259-L264) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L275)

```diff
-       return Array.from(DD).length
+       let JI;
+       try {
+         const iI = kJ(globalThis, II);
+         JI = "function" === typeof iI ? iI.prototype : void 0
+       } catch {}
+       return () => JI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L278-L283` → after: `L267-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L267-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L267-L275) · [Before (L278-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L278-L283)

```diff
-     function pD(DD) {
-       const JD = [""];
-       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         kD = "";
-       const sD = () => {
-         JD.push(""), FD = 0, kD = ""
+     function CJ(II, JI, iI) {
+       return iI.map((iI => LJ(II, JI, iI)))
+     }
+     const FJ = LJ("rx", nJ("HTMLCanvasElement"), "getContext"),
+       NJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       AJ = {
+         webgpu: [...CJ("gd", nJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...CJ("gq", nJ("GPUQueue"), ["submit", "writeBuffer"]), ...CJ("ge", nJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...CJ("gp", nJ("GPURenderPassEncoder … [truncated]
+         webgl: [...CJ("g2", nJ("WebGL2RenderingContext"), [...NJ, "drawArraysInstanced", "drawElementsInstanced"]), FJ],
+         webgl1: [...CJ("g1", nJ("WebGLRenderingContext"), NJ), FJ]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L285-L291` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L277-L285) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L285-L291)

```diff
-       for (const UD of DD.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(UD)) sD();
-         else if (/^\s+$/.test(UD)) kD += UD;
-       else if (UD.length > 0) {
-         const DD = Array.from(UD);
-         FD > 0 && FD + kD.length + DD.length > dD && sD(), JD[JD.length - 1] += kD, FD += kD.length, kD = "";
-         for (const kD of DD) FD >= dD && sD(), JD[JD.length - 1] += kD, FD++
+     let VJ = [];
+     const bJ = new WeakMap;
+ 
+     function WJ(II, JI) {
+       const iI = jI();
+       try {
+         WI(xJ, bJ, [II, JI])
+       } finally {
+         oI(iI)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L297-L382` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L289-L295) · [Before (L297-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L297-L382)

```diff
-     function jD(DD, JD, FD) {
-       const kD = "object" === typeof DD && null !== DD ? DD : {},
-         sD = function(DD, JD, FD) {
-           if (!Array.isArray(DD) || 0 === DD.length) return [];
-           const kD = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const UD of (0, zD.i)(DD, zD.d.DEFAULT_FONT_SIZE, FD)) {
-             if ("text" !== UD.kind) {
-               kD[kD.length - 1].items.push({
-                 content: UD,
-                 chars: 1,
-                 size: {
- ... (70 more removed lines; see GitHub link above)
+     function GJ(II) {
+       try {
+         const JI = ki(II),
+           iI = WI(uJ, bJ, [JI]);
+         return BJ(iI, II) ? jJ(II, !0) : `${jJ(II,!1)}${BI(iI??JI)}`
+       } catch {
+         return `${jJ(II,!1)}${BI(void 0)}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L388-L390` → after: `L299-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L299-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L299-L304) · [Before (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L388-L390)

```diff
-     function yD(DD) {
-       const JD = /(\d*\.?\d+)px/.exec(DD);
-       return JD ? Number(JD[1]) : null
+     function jJ(II, JI) {
+       let {
+         code: iI,
+         key: pI
+       } = II;
+       return `wh:${iI}${JI?"-dbg":""}:${pI}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L394` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L308) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L394)

```diff
-       return DD.split(/[\s,]+/).pop()
+       return Object.values(AJ).flatMap((JI => JI.map((JI => jJ(JI, II)))))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L396-L547` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L310-L312) · [Before (L396-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L396-L547)

```diff
-     let rD = !1;
-     const GD = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(DD, JD, kD, sD, UD, xD) {
-           if (UD <= 0 || xD <= 0 || this.fontSize <= 0) return {
-             height: 0
-           };
- ... (136 more removed lines; see GitHub link above)
+     const fJ = new Set(oJ(!0)),
+       sJ = new Set([...oJ(!1), ...fJ]),
+       tJ = jJ(FJ, !1);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L549-L552` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L314-L315) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L549-L552)

```diff
-     function ND(DD, JD) {
-       const FD = MD.encode(JSON.stringify(JD)),
-         kD = new Uint8Array(FD.length + 1);
-       return kD[0] = DD, kD.set(FD, 1), kD
+     function SJ(II) {
+       VJ = AJ[II]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L587-L601` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L319) · [Before (L587-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L587-L601)

```diff
-       qD.k.load().then((() => {
-         if (DD()) return;
-         const JD = "undefined" === typeof document ? (0, xD.f)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         var FD;
-         JD && (FD = JD.canvas, RD.map((DD => XD(DD, FD))))
-       }))
-     }
-     let oD = qD.v;
- 
-     function gD() {
-       KD.clear(), ED.clear()
+       return WI(MJ, sJ, [II])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L604-L606` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L322-L323) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L604-L606)

```diff
-     function vD(DD, JD) {
-       const FD = DD.get(JD);
-       return void 0 !== FD && (DD.delete(JD), DD.set(JD, FD)), FD
+     function dJ(II) {
+       return new Set(cJ.filter((JI => JI.tier === II)).map((II => `wh:${II.code}`)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L609-L610` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L330-L331) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L609-L610)

```diff
-     function PD(DD, JD, FD) {
-       DD.set(JD, FD), DD.size > CD && DD.delete(DD.keys().next().value)
+     function QJ(II) {
+       return WI(MJ, RJ, [II])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L613-L690` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L334-L335) · [Before (L613-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L613-L690)

```diff
-     function lD(DD, JD, FD) {
-       if (DD === ID.b.Nametag) {
-         let DD = vD(KD, JD);
-         return void 0 === DD && (DD = (0, tD.c)(JSON.parse(JD), FD, iD), PD(KD, JD, DD)), DD
-       }
-       if (DD === ID.b.MultilineText) {
-         var sD;
-         const DD = JSON.parse(JD),
-           kD = JSON.stringify(null !== (sD = DD.box) && void 0 !== sD ? sD : null),
-           UD = "number" === typeof DD.shown ? DD.shown : null;
-         let xD = vD(ED, kD);
-         void 0 === xD && (xD = jD(DD.box, FD, iD), PD(ED, kD, xD));
-         const dD = null === UD ? null : Math.min(Math.max(0, Math.floor(UD)), xD.chars),
-           uD = xD;
-         return {
-           width: uD.width,
- ... (62 more removed lines; see GitHub link above)
+     function UJ(II) {
+       return WI(MJ, YJ, [II])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L693-L694` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L338-L339) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L693-L694)

```diff
-     function OD(DD, JD) {
-       YD < ZD && (YD++, console.warn(`[bloxd-wasm-client] ${DD}`, JD))
+     function lJ(II) {
+       return rJ(II) || WI(MJ, aJ, [II])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L698-L700` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L342-L343) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L698-L700)

```diff
-     function XD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+     function vJ(II) {
+       const JI = jI();
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L702-L748` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L345-L347) · [Before (L702-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L702-L748)

```diff
-         if (DD.length < 2) return [0, 0];
-         const uD = (0, xD.c)(JD);
-         if (!uD) return [0, 0];
-         const pD = oD();
-         pD !== mD && (mD = pD, gD());
-         const [zD] = DD, jD = TD.decode(DD.subarray(1));
-         zD !== ID.b.Board && zD !== ID.b.Leaderboard || (iD.boardDrawn(jD, zD === ID.b.Leaderboard), iD.canSeePlayerWrittenText && iD.glyphsShown(jD));
-         const tD = zD === ID.b.Leaderboard && (0, UD.n)("boards") ? performance.now() : null;
-         let eD;
-         uD.save();
-         try {
-           eD = lD(zD, jD, uD)
-         } finally {
-           uD.restore()
-         }
-         if (null === eD || !(eD.width > 0 && eD.height > 0)) return [0, 0];
- ... (31 more removed lines; see GitHub link above)
+         return rJ(II) || OJ && lJ(II)
+       } finally {
+         oI(JI)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L787-L788` → after: `L351-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L351-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L351-L356) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L787-L788)

```diff
-     function UD(DD) {
-       return (0, kD.r)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     function zJ(II, JI) {
+       let {
+         isGetter: iI
+       } = JI;
+       const pI = EJ(II, iI ? "get" : "value");
+       return void 0 === pI ? void 0 : pI.value
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L792-L796` → after: `L360-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L360-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L360-L364) · [Before (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L792-L796)

```diff
-       const {
-         numLines: FD,
-         charsPerLine: kD
-       } = sD[JD];
-       return qD(DD, FD, kD, !1)
+       let {
+         isConstructor: iI,
+         native: pI
+       } = JI;
+       return "function" === typeof II && (!(!iI && WI(wJ, II, ["prototype"])) && null !== WI(gJ, pI, [WI(mJ, II, [])]))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L803-L806` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L368-L370) · [Before (L803-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L803-L806)

```diff
-       return {
-         width: Math.min(DD, pD) - 2 * uD,
-         height: Math.min(JD, pD) - 2 * uD
-       }
+       return BJ(II, LJ("", (() => {}), JI, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L809-L817` → after: `L382-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L382-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L382-L386) · [Before (L809-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L809-L817)

```diff
-     function jD(DD, JD, FD) {
-       const kD = zD(DD, JD),
-         {
-           numLines: UD,
-           charsPerLine: xD
-         } = sD[FD];
-       return {
-         numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
-         charsPerLine: Math.max(1, Math.floor(xD * kD.width))
+     function Mi() {
+       try {
+         return globalThis.WebAssembly === DJ
+       } catch {
+         return !1
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L821-L826` → after: `L390-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L390-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L390-L413) · [Before (L821-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L821-L826)

```diff
-     function tD(DD, JD, FD, kD) {
-       const {
-         numLines: sD,
-         charsPerLine: UD
-       } = jD(FD, kD, JD);
-       return qD(DD, sD, UD, !1)
+     function ui(II) {
+       try {
+         return function(II) {
+           const {
+             holder: JI,
+             key: iI,
+             onNamespace: pI,
+             inSecureContext: rI
+           } = II, mI = JI(), EI = yJ(mI, iI);
+           if (!EI) return !(rI && !0 === globalThis.isSecureContext);
+           const gI = zJ(EI, II);
+           if (!BJ(gI, II)) return !1;
+           if (pI) {
+             const JI = globalThis.WebAssembly;
+             if (JI !== mI && null !== JI && ("object" === typeof JI || "function" === typeof JI)) {
+               const pI = kJ(JI, iI);
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L838` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L417-L423) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L838)

```diff
-       return DD.slice(0, yD)
+       const JI = `wh:${II.code}`;
+       if ("punished" === II.tier) return JI;
+       try {
+         return `${JI}${BI(ki(II))}`
+       } catch {
+         return `${JI}${BI(void 0)}`
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L845-L846` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L427-L429) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L845-L846)

```diff
-       const JD = Math.max(0, BD - DD);
-       return Math.min(rD, JD)
+       const JI = yJ(II.holder(), II.key),
+         iI = void 0 === JI ? void 0 : zJ(JI, II);
+       return II.onNamespace && !Mi() && BJ(iI, II) ? kJ(globalThis.WebAssembly, II.key) : iI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L849-L850` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L432-L440) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L849-L850)

```diff
-     function SD(DD, JD) {
-       return DD.slice(0, LD(JD))
+     function ei(II) {
+       if (lJ(II)) return 5;
+       const JI = function(II) {
+         const JI = WI(SI, vI, [II]);
+         return null === JI ? II : JI[1]
+       }(II);
+       return QJ(JI) ? 4 : UJ(II) ? 3 : TJ(JI) ? function(II) {
+         return WI(MJ, fJ, [II])
+       }(JI) ? -1 : JI === tJ ? 0 : 1 : 2
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L852-L866` → after: `L442-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L442-L470) · [Before (L852-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L852-L866)

```diff
-     const fD = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       wp: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
+ 
+     function Pi() {
+       const II = function() {
+         const II = GI();
+         return yI === HI || yI === qI ? (WI = bI, VI = NI) : WI = EI, II
+       }();
+       try {
+         if (null === Ji || !lJ(Ji)) {
+           const II = function() {
+             if (void 0 === DJ) return null;
+             let II = Mi() ? null : "wh:wa";
+             const JI = JI => {
+               null !== JI && (null === II || ei(JI) > ei(II)) && (II = JI)
+             };
+             for (let iI = 0; iI < cJ.length; iI++) {
+               const II = cJ[iI];
+ ... (13 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L868` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L472) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L868)

```diff
-     };
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L871-L884` → after: `L475-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L475-L495) · [Before (L871-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L871-L884)

```diff
-       const {
-         numLines: FD,
-         charsPerLine: kD
-       } = fD[JD];
-       return qD(DD, FD, kD, !1)
-     }
- 
-     function qD(DD, JD, FD, kD, sD) {
-       (sD || kD) && (DD = DD.slice(0, null !== sD && void 0 !== sD ? sD : JD * FD));
-       const UD = DD.split("\n");
-       if (UD.length > JD && UD.splice(JD, UD.length - JD), !kD)
-         for (let xD = 0; xD < UD.length; xD++) {
-           const DD = UD[xD];
-           DD.length > FD && (UD[xD] = DD.substring(0, FD), UD.length < JD && UD.splice(xD + 1, 0, DD.substring(FD)))
+       if ("load" === JI) return void(ii ??= JJ(II, JI));
+       const iI = JJ(II, JI);
+       for (let pI = 0; pI < mi; pI++)
+         if (ri[pI] === iI) return;
+       mi < gi && (ri[mi++] = iI)
+     }
+ 
+     function Li() {
+       let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== ii) return ii;
+       if (II && Pi(), null !== Ji) return Ji;
+       if (void 0 === DJ) return "wn:unsupported";
+       const JI = (0, pI.q)();
+       return null === JI ? function(II) {
+         if (0 === mi) return null;
+         if (II || null === Ei) {
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L886` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/110.js#L497-L498) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/110.js#L886)

```diff
-       return UD.join("\n")
+         return Ei
+       }(II) : `wn:${JI}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111];
+ export const ids = [111, 286, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L6` → after: `L4-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L1327) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L6)

```diff
-   7430: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       reportCarriedGlLossWait: () => sD
+   39048: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => wI,
+       g: () => EI,
+       k: () => gI,
+       n: () => mI
+     });
+     var pI = iI(468),
+       rI = iI(39057);
+ 
+     function mI(II) {
+       return Object.entries(II).sort(((II, JI) => JI[1] - II[1]))
+     }
+ 
+     function EI(II, JI) {
+       var iI, pI;
+ ... (1308 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L8` → after: `L1329-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1329-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/111.js#L1329-L1544) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/111.js#L8)

```diff
-     var kD = FD(6637);
+     var pI = iI(66);
+ 
+     function rI(II) {
+       let {
+         attached: JI = !0,
+         onWheel: iI
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const rI = (0, pI.useRef)(iI);
+       rI.current = iI, (0, pI.useEffect)((() => {
+         if (!JI) return;
+         const iI = II.current;
+ 
+         function pI(II) {
+           var JI;
+           null === (JI = rI.current) || void 0 === JI || JI.call(rI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || iI.scrollWidth <= iI.clientWidth || (II.preventDefault(), iI.scrollLeft += II.deltaY)
+         }
+ ... (200 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L12` → after: `L2308-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2308-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/111.js#L2308-L2327) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/111.js#L12)

```diff
-         (0, kD.e)(DD.message, DD.code, void 0, {}, {})
+         const JI = await createImageBitmap(II, {
+           resizeWidth: gI,
+           resizeHeight: gI,
+           resizeQuality: "high"
+         });
+         try {
+           const II = document.createElement("canvas");
+           II.width = gI, II.height = gI;
+           const iI = II.getContext("2d", {
+             willReadFrequently: !0
+           });
+           return iI.drawImage(JI, 0, 0, gI, gI),
+             function(II) {
+               for (let JI = 0; JI < II.length; JI += 4)
+                 if (II[JI] > wI || II[JI + 1] > wI || II[JI + 2] > wI) return !1;
+               return !0
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L14` → after: `L2329-L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2329-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/111.js#L2329-L2410) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/111.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", JD)
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", JI), !1
+       }
+     }
+     var uI = iI(38838);
+     const xI = 8294400,
+       kI = .92,
+       eI = 3;
+     class PI extends Error {
+       constructor(II) {
+         super(`The photo came out blank ${II} times`), this.name = "BlankPhotoError"
+       }
+     }
+ 
+     function DI() {
+       (0, mI.e)(), pI.d.set({
+         screenshotMode: !0
+ ... (66 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L17` → after: `L2700-L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2700-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/111.js#L2700-L3258) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/111.js#L17)

```diff
-   }
+   },
+   38920: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => mI,
+       g: () => rI
+     });
+     var pI = iI(12);
+ 
+     function rI(II, JI) {
+       return II && !JI
+     }
+ 
+     function mI() {
+       return rI(pI.d.get("isTouchScreen"), pI.d.get("clientEscMenuOptions").touchActionButtons)
+     }
+   },
+ ... (543 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 129];
+ export const ids = [112];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L119` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L28) · [Before (L4-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L119)

```diff
-     7432: (DD, JD, FD) => {
-         FD.r(JD), FD.d(JD, {
-           default: () => xd
-         });
-         var kD = FD(66),
-           sD = FD(1319),
-           UD = FD.n(sD),
-           xD = FD(1948),
-           dD = FD(1952),
-           uD = FD(18),
-           pD = FD(84),
-           zD = FD(7440),
-           jD = FD(7455),
-           tD = FD(7458),
-           eD = FD(5199),
-           yD = FD(1349);
- ... (100 more removed lines; see GitHub link above)
+   10047: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       AdinPlaySdkAdaptor: () => AI
+     });
+     var pI = iI(1827),
+       rI = iI(415),
+       mI = iI(1553),
+       EI = iI(958),
+       gI = iI(5944),
+       wI = iI(5952);
+ 
+     function MI(II) {
+       let JI = 0;
+       II("addEventListener", 2, ((II, iI) => {
+         if (!iI) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === II.gdprApplies && (0, gI.noteNoGdprChoiceComing)();
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L121-L276` → after: `L30-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L30-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L30-L74) · [Before (L121-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L121-L276)

```diff
-           const sD = DD.slice(JD),
-             UD = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(sD);
-           if (UD) return UD[0].length;
-           const xD = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(sD);
-           if (xD) return xD[0].length;
-           fD.lastIndex = 0;
-           const dD = fD.exec(sD);
-           if (dD) return dD[0].length + cD(sD, dD[0].length);
-           const uD = /^!?([A-Za-z_]\w*)/.exec(sD);
-           if (!uD) return 0;
-           const pD = uD[1],
-             zD = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(pD);
-           let jD = uD[0].length;
-           if ((zD || /^[a-z]/.test(pD)) && "*" === sD[jD] && !/\w/.test(null !== (kD = sD[jD + 1]) && void 0 !== kD ? kD : "")) return jD + 1;
-           const tD = /^<[\w<>, ]*>/.exec(sD.slice(jD)),
-             eD = jD + (tD && FD.has(pD) ? tD[0].length : 0),
- ... (140 more removed lines; see GitHub link above)
+           rI === JI && (0, gI.updateAnalyticsConsent)(iI && !0 === (null === (pI = II.nonIabVendorConsents) || void 0 === pI ? void 0 : pI[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
+     }
+     var uI = iI(946),
+       xI = iI(6108),
+       kI = iI(2063);
+ 
+     function eI(II) {
+       const JI = Array.isArray(II) ? II.flat(2)[0] : void 0;
+       if ("string" !== typeof JI) return "";
+       const iI = JI.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return uI.l.test(iI) ? iI : ""
+     }
+ 
+     function PI(II) {
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L278-L347` → after: `L76-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L76-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L76-L113) · [Before (L278-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L278-L347)

```diff
-           return UD(), JD
-         }
-         var YD = FD(7483),
-           MD = FD(7488),
-           ND = FD(7493);
-         const aD = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same textur … [truncated]
-           RD = "bloxdTextureId",
-           HD = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
-         let oD = null;
- 
-         function gD() {
-           return oD ??= function(DD) {
-             var JD, FD;
-             const kD = DD.replace(/\r\n/g, "\n").split("\n"),
-               sD = kD.findIndex((DD => DD.startsWith("|")));
-             if (-1 === sD) throw new Error("BLOCK_TEXTURES.md has no table");
- ... (54 more removed lines; see GitHub link above)
+           of this.counts.values())(0, kI.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...II,
+           count: JI
+         });
+         this.counts.clear()
+       }
+     }
+ 
+     function XI(II, JI) {
+       return iI => {
+         try {
+           JI(iI)
+         } catch (pI) {
+           console.error(`AD: couldn't count ${II}`, pI)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L349-L436` → after: `L115-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L115-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L115-L136) · [Before (L349-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L349-L436)

```diff
-             "Gj" !== DD || null !== sD || 0 !== kD.length || "Gj" !== (null === zD || void 0 === zD ? void 0 : zD.kind) || !zD.names.includes(JD) && xD !== uD - 1 || zD.condition !== UD ? (FD.declarations.push({
-               kind: DD,
-               names: [JD],
-               doc: null !== (jD = sD) && void 0 !== jD ? jD : [],
-               notes: kD,
-               code: dD,
-               condition: UD
-             }), kD = []) : (zD.code.push(...xD === uD - 1 ? [] : [""], ...dD), zD.names.includes(JD) || zD.names.push(JD));
-             sD = null, xD = pD
-           };
-           for (; dD < JD.length;) {
-             const DD = JD[dD];
-             if (DD.startsWith("//")) {
-               var pD;
-               const DD = dD,
-                 UD = [];
- ... (72 more removed lines; see GitHub link above)
+             II.add({
+               ...DI(null === JI || void 0 === JI ? void 0 : JI.adUnitCode),
+               source: "prebid",
+               advertiserDomain: eI(null === JI || void 0 === JI || null === (iI = JI.meta) || void 0 === iI ? void 0 : iI.advertiserDomains),
+               gptAdvertiserId: 0,
+               gptOrderId: 0
+             })
+           }(JI, II)
+         })),
+         rI = XI("a GPT render", (II => {
+           iI || function(II, JI) {
+             var iI, pI, rI, mI;
+             !1 === (null === JI || void 0 === JI ? void 0 : JI.isEmpty) && II.add({
+               ...DI(null === (iI = JI.slot) || void 0 === iI || null === (pI = iI.getSlotElementId) || void 0 === pI ? void 0 : pI.call(iI)),
+               source: "gpt",
+               advertiserDomain: eI(null === (rI = JI.slot) || void 0 === rI || null === (mI = rI.getTargeting) || void 0 === mI ? void 0 : mI.call(rI, "hb_adomain")),
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L438-L474` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L138-L139) · [Before (L438-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L438-L474)

```diff
-           const {
-             guide: FD,
-             declarations: kD,
-             functionNames: sD
-           } = DD, UD = DD => DD.map((DD => CD(DD, sD))), xD = new Map;
-           let dD = -1;
-           for (const tD of FD.groups) {
-             if (null === tD.from || "end" === tD.from) continue;
-             const DD = kD.findIndex((DD => DD.names.includes(tD.from)));
-             if (-1 === DD) throw new Error(`"${FD.title}" starts its group "${tD.heading}" at ${tD.from}, which it doesn't show`);
-             if (DD <= dD) throw new Error(`"${FD.title}"'s group "${tD.heading}" starts before the group above it`);
-             xD.set(tD.heading, DD), dD = DD
-           }
-           if (kD.length > 0 && (0 === xD.size || 0 !== Math.min(...xD.values()))) throw new Error(`"${FD.title}" has no group for ${kD[0].names[0]}`);
-           const uD = [...xD.values()].sort(((DD, JD) => DD - JD)),
-             pD = [];
- ... (21 more removed lines; see GitHub link above)
+           return null === (JI = II.pbjs) || void 0 === JI ? void 0 : JI.que
+         }), XI("Prebid's wins: no listener", (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L476-L1083` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L141-L143) · [Before (L476-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L476-L1083)

```diff
-           const UD = null !== (kD = null === (sD = FD.source) || void 0 === sD ? void 0 : sD.call(FD, DD)) && void 0 !== kD ? kD : WD(DD),
-             xD = [DD.doc, ...JD].filter((DD => DD.length > 0)).map((DD => CD(DD, FD.functionNames)));
-           return [`### ${DD.names.join(", ")}`, `\`\`\`wgsl\n${UD}\n\`\`\``, ...xD].join("\n\n")
-         }
-         const FJ = new WeakMap;
- 
-         function kJ(DD) {
-           let JD = FJ.get(DD);
-           if (!JD) {
-             JD = {
-               intro: [],
-               cards: []
-             };
-             for (const FD of DD.blocks) "heading" === FD.kind && 3 === FD.level ? JD.cards.push({
-               heading: FD,
-               blocks: []
- ... (592 more removed lines; see GitHub link above)
+           null === (JI = II.pbjs) || void 0 === JI || null === (iI = JI.onEvent) || void 0 === iI || iI.call(JI, "bidWon", pI)
+         }))),
+         EI = HI("googletag.cmd", (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1085-L1265` → after: `L145-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L145-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L145-L174) · [Before (L1085-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1085-L1265)

```diff
-           const FD = YJ(DD);
-           if (null === (JD = FD.at(-1)) || void 0 === JD || !JD.trimEnd().endsWith("*/")) return {
-             lines: FD,
-             doc: ""
-           };
-           const kD = FD.findLastIndex((DD => DD.startsWith("/**")));
-           return -1 === kD ? {
-             lines: FD,
-             doc: ""
-           } : {
-             lines: YJ(FD.slice(0, kD)),
-             doc: FD.slice(kD).join("\n")
-           }
-         }
- 
-         function NJ(DD) {
- ... (165 more removed lines; see GitHub link above)
+           return null === (JI = II.googletag) || void 0 === JI ? void 0 : JI.cmd
+         }), XI("GPT's renders: no listener", (() => {
+           var JI, iI, pI, mI;
+           null === (JI = II.googletag) || void 0 === JI || null === (iI = JI.pubads) || void 0 === iI || null === (pI = (mI = iI.call(JI)).addEventListener) || void 0 === pI || pI.call(mI, "slotRenderEnded", rI)
+         }))),
+         gI = setInterval((() => {
+           JI.send()
+         }), 3e5),
+         wI = (0, kI.onFlushingClientAnalyticsEvents)((() => {
+           JI.send()
+         }));
+       return () => {
+         iI || (iI = !0, mI(), EI(), clearInterval(gI), wI(), JI.send())
+       }
+     }
+     var hI = iI(7689),
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1267` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L176-L179) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1267)

```diff
-               JD.has(DD) || JD.set(DD, FD)
+               const rI = pI * (0, ZI.f)(II, JI),
+                 mI = rI < ZI.i;
+               mI !== II.hasAttribute(yI) && (mI ? II.setAttribute(yI, "") : II.removeAttribute(yI));
+               for (const JI of II.children) iI(JI, rI)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1269-L1349` → after: `L181-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L181-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L181-L234) · [Before (L1269-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1269-L1349)

```diff
-             for (const JD of nJ)
-               if (JD.section === DD)
-                 for (const DD of CJ(JD).sections)
-                   if (hJ(JD.layout)) FD(DD.heading.text, {
-                     pageId: JD.id,
-                     anchor: DD.heading.anchor
-                   });
-                   else if ("wgsl" === JD.layout)
-               for (const kD of kJ(DD).cards)
-                 for (const DD of kD.heading.text.split(", ")) FD(DD, {
-                   pageId: JD.id,
-                   anchor: kD.heading.anchor
-                 });
-             wJ.set(DD, JD)
-           }
-           return JD
- ... (65 more removed lines; see GitHub link above)
+             iI(II, 1)
+           }(II);
+           const rI = null !== II.firstElementChild && function() {
+             if ((0, KI.d)()) return !0;
+             const II = (0, KI.b)();
+             return null !== II && performance.now() - II.endedAt < 5e3
+           }();
+           rI && null === iI ? iI = setInterval(pI, 250) : rI || null === iI || (clearInterval(iI), iI = null)
+         },
+         rI = new MutationObserver(pI);
+       return rI.observe(II, {
+         subtree: !0,
+         childList: !0,
+         attributeFilter: ["style", "class"]
+       }), (0, KI.l)(pI), pI(), () => {
+         JI = !0, rI.disconnect(), null !== iI && clearInterval(iI)
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1352-L1378` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L239-L244) · [Before (L1352-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1352-L1378)

```diff
-         }
- 
-         function zF(DD) {
-           let {
-             code: JD
-           } = DD;
-           const FD = (0, kD.useContext)(JF),
-             sD = (0, kD.useContext)(FF);
-           if ((0, kD.useContext)(sF)) return (0, yD.jsx)("code", {
-             className: "DocsInlineCode",
-             children: JD
-           });
-           if ("codeApi" === sD && QJ().has(JD)) return (0, yD.jsx)(yF, {
-             type: JD
-           });
-           const UD = AJ(JD, sD);
- ... (11 more removed lines; see GitHub link above)
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), JI()
+       }
+       playVideoAd(II, JI) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JI ? ` (alias: ${JI})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: JI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1380-L1442` → after: `L246-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L246-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L246-L286) · [Before (L1380-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1380-L1442)

```diff
-         }
- 
-         function jF(DD) {
-           let {
-             text: JD
-           } = DD;
-           const FD = [];
-           let sD = 0;
-           for (const kD of JD.matchAll(iD.f)) {
-             kD.index > sD && FD.push(...uF(JD.slice(sD, kD.index)));
-             const [, DD, UD, xD, dD, uD] = kD;
-             DD ? FD.push((0, yD.jsx)(zF, {
-               code: (0, iD.k)(DD, UD)
-             })) : xD ? FD.push((0, yD.jsx)("strong", {
-               children: (0, yD.jsx)(jF, {
-                 text: xD
- ... (47 more removed lines; see GitHub link above)
+         })), window.adStartSoPause(II)) : (II(), console.error("AIP ad lib not loaded, no ad playing"))
+       }
+       whenVideoAdShows(II) {
+         return (0, hI.b)(II)
+       }
+       isVideoAdLayerShowing() {
+         const II = document.getElementById(hI.i);
+         return null !== II && II.childElementCount > 0 && "none" !== getComputedStyle(II).display
+       }
+       clearUnseenVideoAd() {
+         const II = document.getElementById(hI.i);
+         if (null === II) return;
+         const JI = () => {
+           null !== II.firstChild && II.replaceChildren(), "none" !== II.style.display && (II.style.display = "none")
+         };
+         JI(), this.stopKeepingCleared();
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1444-L1561` → after: `L288-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L288-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L288-L404) · [Before (L1444-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1444-L1561)

```diff
-         }
-         const hF = 480,
-           rF = 6;
-         let GF = 0;
- 
-         function BF(DD) {
-           let {
-             name: JD,
-             definition: FD
-           } = DD;
-           const sD = (0, kD.useContext)(JF),
-             UD = XJ[JD],
-             dD = (0, kD.useRef)(null),
-             uD = (0, kD.useRef)(null),
-             zD = (0, kD.useRef)(null),
-             [jD, tD] = (0, kD.useState)(!1),
- ... (102 more removed lines; see GitHub link above)
+         })), console.log("AD: Requested aip banner", document.getElementById(II.divId), iI ? `(alias: ${iI})` : "")
+       }
+       clearBanner(II) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(II.divId)
+         })), console.log(`AD: Clearing aip banner ad ${II.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       }
+       setBannerAutoRefreshEnabled(II, JI) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(II.divId, JI)
+         }))
+       }
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(II, JI) {
+             JI.Instances.pageManager.newPageSession(!1)
+ ... (101 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1563-L1625` → after: `L406-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L406-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L406-L422) · [Before (L1563-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1563-L1625)

```diff
-         }
-         var LF = FD(870),
-           SF = FD(7518),
-           fF = FD(7527),
-           nF = FD(7529);
-         const qF = {
-           progressBar: {
-             jU: 30,
-             tU: .075,
-             eU: 5,
-             yU: !1,
-             description: [{
-               str: "Click repeatedly to complete!"
-             }],
-             hU: "fa-solid fa-computer-mouse",
-             scale: 3,
- ... (47 more removed lines; see GitHub link above)
+         },
+         FI = new WeakSet,
+         NI = new AbortController,
+         AI = II => {
+           if (ZI) return;
+           FI.has(II) || (FI.add(II), II.addEventListener("load", (() => {
+             AI(II)
+           }), {
+             signal: NI.signal
+           }));
+           let JI = null;
+           try {
+             JI = II.contentDocument
+           } catch {}
+           if (null !== JI && !nI.has(JI)) {
+             nI.add(JI), CI(JI);
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1627-L1797` → after: `L424-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L424-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L424-L427) · [Before (L1627-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1627-L1797)

```diff
-         };
-         var IF = FD(414),
-           cF = FD(2688);
- 
-         function CF(DD) {
-           return DD.startsWith("fa-")
-         }
-         const ZF = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           VF = {
-             text: "Text",
- ... (155 more removed lines; see GitHub link above)
+         },
+         VI = II => {
+           let JI = !1;
+           for (const rI of II) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1799-L1868` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L429-L430) · [Before (L1799-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1799-L1868)

```diff
-             const xD = JD[sD],
-               dD = {
-                 ...DD
-               };
-             if (sD === JD.length - 1) return void 0 === FD ? delete dD[xD] : dD[xD] = FD, dD;
-             const uD = kD(null !== (UD = DD[xD]) && void 0 !== UD ? UD : {}, sD + 1);
-             return 0 === Object.keys(uD).length ? delete dD[xD] : dD[xD] = uD, dD
-           };
-           return function(DD) {
-             const JD = Object.keys(DD);
-             return "string" === typeof DD.str && 1 === JD.length ? DD.str : DD
-           }(kD(mF(DD), 0))
-         }
- 
-         function YF(DD, JD) {
-           const FD = bF(DD),
- ... (54 more removed lines; see GitHub link above)
+             "characterData" === rI.type && gI.test(null !== (iI = rI.target.textContent) && void 0 !== iI ? iI : "") && (JI = !0), "attributes" === rI.type && (null === rI.oldValue || rI.target.hasAttribute("autoplay") || yI.add(rI.target));
+             for (const II of rI.addedNodes) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1870-L1919` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L432-L434) · [Before (L1870-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1870-L1919)

```diff
-               JD += null !== (kD = HF[UD]) && void 0 !== kD ? kD : UD
-             }
-           }
-           return `"${JD}"`
-         }
- 
-         function gF(DD) {
-           if ("string" === typeof DD) return !0;
-           if (!DD || "object" !== typeof DD || Array.isArray(DD)) return !1;
-           const JD = DD;
-           return "ProgressBar" === JD.type ? "number" === typeof JD.progress : "StyledKeyBinding" === JD.type ? cF.k.includes(JD.action) : "string" === typeof JD.icon || "string" === typeof JD.str || "string" === typeof JD.entityName || "string" === typeof JD.translationKey
-         }
- 
-         function vF(DD) {
-           let JD;
-           try {
- ... (34 more removed lines; see GitHub link above)
+               if (gI.test(null !== (pI = II.textContent) && void 0 !== pI ? pI : "") && (JI = !0), "IFRAME" === II.nodeName) AI(II);
+               else if (II.nodeType === Node.ELEMENT_NODE)
+                 for (const JI of II.querySelectorAll("iframe")) AI(JI)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1922-L8182` → after: `L437-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L437-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/112.js#L437-L510) · [Before (L1922-L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/112.js#L1922-L8182)

```diff
-           if (!Array.isArray(JD)) return {
-             parts: null,
-             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
-           };
-           const FD = JD.findIndex((DD => !gF(DD)));
-           return -1 !== FD ? {
-             parts: null,
-             error: `Part ${FD+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
-           } : {
-             parts: JD,
-             error: null
-           }
-         }
-         const PF = 1 / LF.g.clientTicksPerSecond,
-           lF = 700,
-           OF = {
- ... (6245 more removed lines; see GitHub link above)
+           JI && KI("clickToPlay")
+         },
+         bI = new MutationObserver(VI);
+       CI(xI);
+       for (const pI of xI.querySelectorAll("iframe")) AI(pI);
+       MI++, xI.classList.add(mI);
+       const WI = setInterval((() => {
+         if (VI(bI.takeRecords()), !ZI) {
+           for (const II of xI.querySelectorAll("iframe")) AI(II);
+           if ((0, pI.e)(xI)) KI("frame");
+           else
+             for (const II of eI(xI))
+               if (II.autoplay ? cI.add(II) : cI.has(II) && yI.add(II), PI(II) && (DI(II) || yI.has(II) && !II.autoplay)) return void KI("video")
+         }
+       }), wI);
+       let GI = -1 / 0;
+ ... (58 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [113];
+ export const ids = [113, 132];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L47` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L22) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L47)

```diff
-   7448: DD => {
-     function JD(DD) {
-       return DD instanceof Map ? DD.clear = DD.delete = DD.set = function() {
-         throw new Error("map is read-only")
-       } : DD instanceof Set && (DD.add = DD.clear = DD.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(DD), Object.getOwnPropertyNames(DD).forEach((FD => {
-         const kD = DD[FD],
-           sD = typeof kD;
-         "object" !== sD && "function" !== sD || Object.isFrozen(kD) || JD(kD)
-       })), DD
-     }
-     class FD {
-       constructor(DD) {
-         void 0 === DD.data && (DD.data = {}), this.data = DD.data, this.isMatchIgnored = !1
-       }
- ... (28 more removed lines; see GitHub link above)
+     7756: (II, JI, iI) => {
+         iI.r(JI), iI.d(JI, {
+           default: () => gg
+         });
+         var pI = iI(66),
+           rI = iI(1427),
+           mI = iI.n(rI),
+           EI = iI(2086),
+           gI = iI(2089),
+           wI = iI(12),
+           MI = iI(88),
+           uI = iI(7764),
+           xI = iI(7774),
+           kI = iI(7783),
+           eI = iI(5483),
+           PI = iI(1453);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L49` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L24-L27) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L49)

```diff
-             prefix: FD
+             name: JI,
+             isTinted: iI,
+             className: pI,
+             style: rI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L51-L509` → after: `L29-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L29-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L29-L77) · [Before (L51-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L51-L509)

```diff
-           if (DD.startsWith("language:")) return DD.replace("language:", "language-");
-           if (DD.includes(".")) {
-             const JD = DD.split(".");
-             return [`${FD}${JD.shift()}`, ...JD.map(((DD, JD) => `${DD}${"_".repeat(JD+1)}`))].join(" ")
-           }
-           return `${FD}${DD}`
-         })(DD.scope, {
-           prefix: this.classPrefix
-         });
-         this.span(JD)
-       }
-       closeNode(DD) {
-         UD(DD) && (this.buffer += "</span>")
-       }
-       value() {
-         return this.buffer
- ... (443 more removed lines; see GitHub link above)
+           const EI = `${DI}/${JI}.png`;
+           return iI ? (0, PI.jsxs)("span", {
+             className: mI()("DocsPixelIcon", "Tinted", pI),
+             "aria-hidden": "true",
+             style: rI,
+             children: [(0, PI.jsx)("span", {
+               className: "DocsPixelIconTint",
+               style: {
+                 maskImage: `url("${EI}")`,
+                 WebkitMaskImage: `url("${EI}")`
+               }
+             }), (0, PI.jsx)("img", {
+               src: EI,
+               alt: ""
+             })]
+           }) : (0, PI.jsx)("img", {
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L583` → after: `L81-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L81-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L81-L102) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L583)

```diff
-           return zD.noHighlightRe.test(DD)
+           let {
+             text: JI,
+             label: iI,
+             className: pI
+           } = II;
+           const [rI, EI] = HI(), gI = !1 === (null === rI || void 0 === rI ? void 0 : rI.failed);
+           return (0, PI.jsxs)("button", {
+             type: "button",
+             className: mI()("DocsCopyButton", pI, {
+               Copied: gI
+             }),
+             title: "Copy to clipboard",
+             "aria-label": iI ? void 0 : `Copy ${JI}`,
+             onClick: II => {
+               II.stopPropagation(), EI(JI)
+             },
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L586` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L107) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L586)

```diff
-         function GD(DD, JD, FD) {
+         function KI(II, JI) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L588-L621` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L109-L110) · [Before (L588-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L588-L621)

```diff
-             sD = "";
-           "object" === typeof JD ? (kD = DD, FD = JD.ignoreIllegals, sD = JD.language) : (DJ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), DJ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), sD … [truncated]
-           const UD = {
-             code: kD,
-             language: sD
-           };
-           CD("before:highlight", UD);
-           const xD = UD.result ? UD.result : BD(UD.language, UD.code, FD);
-           return xD.code = UD.code, CD("after:highlight", xD), xD
-         }
- 
-         function BD(DD, JD, sD, UD) {
-           const uD = Object.create(null);
- 
-           function pD() {
-             if (!CD.keywords) return void VD.addText(bD);
- ... (18 more removed lines; see GitHub link above)
+             pI = 0;
+           for (; pI < II.length;) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L623` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L112-L114) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L623)

```diff
-             FD += bD.substring(DD), VD.addText(FD)
+             const mI = null !== (rI = II[pI - 1]) && void 0 !== rI ? rI : " ",
+               EI = !/[\w`#.]/.test(mI) ? yI(II, pI, JI) : 0;
+             EI > 0 ? (iI += `\`${II.slice(pI,pI+EI)}\``, pI += EI) : (iI += II[pI], pI++)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L626-L636` → after: `L119-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L119-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L119-L145) · [Before (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L626-L636)

```diff
-           function jD() {
-             null != CD.subLanguage ? function() {
-               if ("" === bD) return;
-               let DD = null;
-               if ("string" === typeof CD.subLanguage) {
-                 if (!kD[CD.subLanguage]) return void VD.addText(bD);
-                 DD = BD(CD.subLanguage, bD, !0, ZD[CD.subLanguage]), ZD[CD.subLanguage] = DD._top
-               } else DD = LD(bD, CD.subLanguage.length ? CD.subLanguage : null);
-               CD.relevance > 0 && (TD += DD.relevance), VD.__addSublanguage(DD._emitter, DD.language)
-             }() : pD(), bD = ""
-           }
+         function yI(II, JI, iI) {
+           var pI;
+           const rI = II.slice(JI),
+             mI = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(rI);
+           if (mI) return mI[0].length;
+           const EI = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(rI);
+           if (EI) return EI[0].length;
+           ZI.lastIndex = 0;
+           const gI = ZI.exec(rI);
+           if (gI) return gI[0].length + nI(rI, gI[0].length);
+           const wI = /^!?([A-Za-z_]\w*)/.exec(rI);
+           if (!wI) return 0;
+           const MI = wI[1],
+             uI = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(MI);
+           let xI = wI[0].length;
+           if ((uI || /^[a-z]/.test(MI)) && "*" === rI[xI] && !/\w/.test(null !== (pI = rI[xI + 1]) && void 0 !== pI ? pI : "")) return xI + 1;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L638-L640` → after: `L147-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L147-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L147-L154) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L638-L640)

```diff
-           function tD(DD, JD) {
-             "" !== DD && (VD.startScope(JD), VD.addText(DD), VD.endScope())
-           }
+         function nI(II, JI) {
+           if ("(" !== II[JI]) return 0;
+           let iI = 0;
+           for (let pI = JI; pI < II.length; pI++)
+             if ("(" === II[pI]) iI++;
+             else if (")" === II[pI] && (iI--, 0 === iI)) return pI - JI + 1;
+           return 0
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L642-L653` → after: `L156-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L156-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L156-L193) · [Before (L642-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L642-L653)

```diff
-           function eD(DD, JD) {
-             let FD = 1;
-             const kD = JD.length - 1;
-             for (; FD <= kD;) {
-               if (!DD._emit[FD]) {
-                 FD++;
-                 continue
-               }
-               const kD = nD.classNameAliases[DD[FD]] || DD[FD],
-                 sD = JD[FD];
-               kD ? tD(sD, kD) : (bD = sD, pD(), bD = ""), FD++
-             }
+         function CI(II, JI) {
+           const iI = [];
+           let pI = [],
+             rI = [],
+             mI = !1;
+           const EI = () => {
+               pI.length > 0 && (iI.push(KI(pI.join(" "), JI)), pI = [])
+             },
+             gI = () => {
+               rI.length > 0 && (iI.push(rI.map((II => `- ${KI(II,JI)}`)).join("\n")), rI = []), mI = !1
+             };
+           for (const wI of II) {
+             const II = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(wI);
+             "" === wI.trim() ? (EI(), gI()) : wI.startsWith("- ") ? (EI(), rI.push(wI.slice(2))) : II ? (EI(), rI.push(`**${II[1]}**: ${II[2]}`)) : /^\s/.test(wI) && rI.length > 0 ? rI[rI.length - 1] += ` ${wI.trim()}` : mI ? rI.push(wI) : /^\w+:$/.test(wI) && 0 === pI.length ? ( … [truncated]
+           }
+           return EI(), gI(), iI.join("\n\n")
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L656-L661` → after: `L210-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L210-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L210-L276) · [Before (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L656-L661)

```diff
-           function yD(DD, JD) {
-             return DD.scope && "string" === typeof DD.scope && VD.openNode(nD.classNameAliases[DD.scope] || DD.scope), DD.beginScope && (DD.beginScope._wrap ? (tD(bD, nD.classNameAliases[DD.beginScope._wrap] || DD.beginScope._wrap), bD = "") : DD.beginScope._multi && (eD(DD.begin … [truncated]
-               parent: {
-                 value: CD
-               }
-             }), CD
+         function VI(II) {
+           let {
+             code: JI,
+             lang: iI,
+             compact: rI = !1
+           } = II;
+           const EI = (0, pI.useMemo)((() => function(II, JI) {
+               const iI = FI[JI];
+               return iI ? uI.d.highlight(II, {
+                 language: iI
+               }).value : II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+             }(JI, iI)), [JI, iI]),
+             gI = JI.split("\n").length,
+             wI = !rI && gI > AI + 6,
+             [MI, xI] = (0, pI.useState)(!1),
+             kI = FI[iI];
+ ... (51 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L664-L676` → after: `L288-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L288-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L288-L305) · [Before (L664-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L664-L676)

```diff
-           function hD(DD, JD, kD) {
-             let sD = function(DD, JD) {
-               const FD = DD && DD.exec(JD);
-               return FD && 0 === FD.index
-             }(DD.endRe, kD);
-             if (sD) {
-               if (DD["on:end"]) {
-                 const kD = new FD(DD);
-                 DD["on:end"](JD, kD), kD.isMatchIgnored && (sD = !1)
-               }
-               if (sD) {
-                 for (; DD.endsParent && DD.parent;) DD = DD.parent;
-                 return DD
+         function aI() {
+           return dI ??= function(II) {
+             var JI, iI;
+             const pI = II.replace(/\r\n/g, "\n").split("\n"),
+               rI = pI.findIndex((II => II.startsWith("|")));
+             if (-1 === rI) throw new Error("BLOCK_TEXTURES.md has no table");
+             const mI = pI.slice(0, rI),
+               EI = null === (JI = /^# (.+)$/.exec(null !== (iI = mI[0]) && void 0 !== iI ? iI : "")) || void 0 === JI ? void 0 : JI[1];
+             if (!EI) throw new Error("BLOCK_TEXTURES.md has no title");
+             const gI = pI.slice(rI + 2).filter((II => II.startsWith("|"))).map((II => {
+               var JI;
+               const iI = TI.exec(II);
+               if (!iI) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${II}`);
+               return {
+                 name: iI[1],
+                 file: iI[2],
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L679-L680` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L313-L314) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L679-L680)

```diff
-             if (DD.endsWithParent) return hD(DD.parent, JD, kD)
-           }
+           }(tI), dI
+         }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L682-L684` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L316-L318) · [Before (L682-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L682-L684)

```diff
-           function rD(DD) {
-             return 0 === CD.matcher.regexIndex ? (bD += DD[0], 1) : (KD = !0, 0)
-           }
+         function OI() {
+           return aI().textures
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L686-L706` → after: `L320-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L320-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L320-L370) · [Before (L686-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L686-L706)

```diff
-           function GD(DD) {
-             const FD = DD[0],
-               kD = JD.substring(DD.index),
-               sD = hD(CD, DD, kD);
-             if (!sD) return pJ;
-             const UD = CD;
-             CD.endScope && CD.endScope._wrap ? (jD(), tD(FD, CD.endScope._wrap)) : CD.endScope && CD.endScope._multi ? (jD(), eD(CD.endScope, DD)) : UD.skip ? bD += FD : (UD.returnEnd || UD.excludeEnd || (bD += FD), jD(), UD.excludeEnd && (bD = FD));
-             do {
-               CD.scope && VD.closeNode(), CD.skip || CD.subLanguage || (TD += CD.relevance), CD = CD.parent
-             } while (CD !== sD.parent);
-             return sD.starts && yD(sD.starts, DD), UD.returnEnd ? 0 : FD.length
-           }
-           let SD = {};
- 
-           function fD(kD, UD) {
-             const dD = UD && UD[0];
- ... (5 more removed lines; see GitHub link above)
+         function YI(II) {
+           return `texture-${II.slice(SI.length)}`
+         }
+         const RI = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;
+ 
+         function QI(II) {
+           return /^fn\b/.test(II) ? "Hx" : /^struct\b/.test(II) ? "struct" : "const"
+         }
+         const UI = /^fn (bloxd\w+)\(/;
+ 
+         function lI(II) {
+           return II.replace(/^\/\/ ?/, "")
+         }
+ 
+         function vI(II) {
+           const JI = II.replace(/\r\n/g, "\n").split("\n"),
+ ... (35 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L708-L721` → after: `L372-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L372-L374) · [Before (L708-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L708-L721)

```diff
-               return 1
-             }
-             if (SD = UD, "Zj" === UD.type) return function(DD) {
-               const JD = DD[0],
-                 kD = DD.rule,
-                 sD = new FD(kD),
-                 UD = [kD.__beforeBegin, kD["on:begin"]];
-               for (const FD of UD)
-                 if (FD && (FD(DD, sD), sD.isMatchIgnored)) return rD(JD);
-               return kD.skip ? bD += JD : (kD.excludeBegin && (bD += JD), jD(), kD.returnBegin || kD.excludeBegin || (bD = JD)), yD(kD, DD), kD.returnBegin ? 0 : JD.length
-             }(UD);
-             if ("illegal" === UD.type && !sD) {
-               const DD = new Error('Illegal lexeme "' + dD + '" for mode "' + (CD.scope || "<unnamed>") + '"');
-               throw DD.mode = CD, DD
+               const EI = null !== (MI = JI[gI]) && void 0 !== MI ? MI : "";
+               "" === EI.trim() || EI.startsWith("#") ? 0 === iI.declarations.length && 0 === pI.length && "" === EI.trim() ? iI.intro.push(mI) : pI.push(mI) : rI = mI;
+               continue
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L723-L725` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L376-L378) · [Before (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L723-L725)

```diff
-             if ("end" === UD.type) {
-               const DD = GD(UD);
-               if (DD !== pJ) return DD
+             if ("" === II.trim()) {
+               gI++;
+               continue
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L727-L729` → after: `L380-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L380-L382) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L727-L729)

```diff
-             if ("illegal" === UD.type && "" === dD) return bD += "\n", 1;
-             if (mD > 1e5 && mD > 3 * UD.index) {
-               throw new Error("potential infinite loop, way more iterations than matches")
+             if (/^#(ifdef|ifndef)\b/.test(II)) {
+               mI = II.trim(), gI++;
+               continue
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L731-L760` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L384-L386) · [Before (L731-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L731-L760)

```diff
-             return bD += dD, dD.length
-           }
-           const nD = qD(DD);
-           if (!nD) throw WD(dD.replace("{}", DD)), new Error('Unknown language: "' + DD + '"');
-           const ID = sJ(nD);
-           let cD = "",
-             CD = UD || ID;
-           const ZD = {},
-             VD = new zD.__emitter(zD);
-           ! function() {
-             const DD = [];
-             for (let JD = CD; JD !== nD; JD = JD.parent) JD.scope && DD.unshift(JD.scope);
-             DD.forEach((DD => VD.openNode(DD)))
-           }();
-           let bD = "",
-             TD = 0,
- ... (14 more removed lines; see GitHub link above)
+             if ("#endif" === II.trim()) {
+               mI = null, gI++;
+               continue
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L762-L768` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L388-L392) · [Before (L762-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L762-L768)

```diff
-             return VD.finalize(), cD = VD.toHTML(), {
-               language: DD,
-               value: cD,
-               relevance: TD,
-               illegal: !1,
-               _emitter: VD,
-               _top: CD
+             const EI = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(II);
+             if (EI) {
+               var uI;
+               rI = EI[2] ? [EI[2]] : null !== (uI = rI) && void 0 !== uI ? uI : [], wI("define", EI[1], [`#define ${EI[1]}`], gI, gI), gI++;
+               continue
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L770-L794` → after: `L394-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L394-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L394-L405) · [Before (L770-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L770-L794)

```diff
-           } catch (ED) {
-             if (ED.message && ED.message.includes("Illegal")) return {
-               language: DD,
-               value: dJ(JD),
-               illegal: !0,
-               relevance: 0,
-               _illegalBy: {
-                 message: ED.message,
-                 index: iD,
-                 context: JD.slice(iD - 100, iD + 100),
-                 mode: ED.mode,
-                 resultSoFar: cD
-               },
-               _emitter: VD
-             };
-             if (xD) return {
- ... (9 more removed lines; see GitHub link above)
+             const xI = RI.exec(II);
+             if (!xI) throw new Error(`Unexpected line ${gI+1} of a kit .wgsl file: ${II}`);
+             const kI = gI,
+               eI = [II],
+               PI = !II.endsWith("{");
+             if (!PI)
+               do {
+                 if (gI++, gI >= JI.length) throw new Error(`${xI[1]}, from line ${kI+1}, never closes`);
+                 eI.push(JI[gI])
+               } while ("}" !== JI[gI]);
+             const DI = PI ? [II.replace(/\s*\{ \.\.\. \}$/, "")] : eI;
+             wI(QI(II), xI[1], DI, kI, gI), gI++
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L798-L816` → after: `L410-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L410-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L410-L430) · [Before (L798-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L798-L816)

```diff
-         function LD(DD, JD) {
-           JD = JD || zD.languages || Object.keys(kD);
-           const FD = function(DD) {
-               const JD = {
-                 value: dJ(DD),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: uD,
-                 _emitter: new zD.__emitter(zD)
-               };
-               return JD._emitter.addText(DD), JD
-             }(DD),
-             sD = JD.filter(qD).filter(cD).map((JD => BD(JD, DD, !1)));
-           sD.unshift(FD);
-           const UD = sD.sort(((DD, JD) => {
-               if (DD.relevance !== JD.relevance) return JD.relevance - DD.relevance;
- ... (3 more removed lines; see GitHub link above)
+         function zI(II) {
+           const JI = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.doc.map((II => `// ${II}`)) : [], ...II.code];
+           return (II.condition ? [II.condition, ...JI, "#endif"] : JI).join("\n")
+         }
+ 
+         function BI(II) {
+           var JI, iI, pI;
+           const [rI, ...mI] = II.split(/^(?=## )/m);
+           return {
+             title: null !== (JI = null === (iI = /^# (.+)$/m.exec(rI)) || void 0 === iI || null === (pI = iI[1]) || void 0 === pI ? void 0 : pI.trim()) && void 0 !== JI ? JI : "",
+             intro: rI.replace(/^# .+\n/m, "").trim(),
+             groups: mI.map((II => {
+               var JI;
+               const iI = II.indexOf("\n"),
+                 pI = II.slice(3, -1 === iI ? void 0 : iI).trim();
+               let rI = -1 === iI ? "" : II.slice(iI + 1);
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L818-L822` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L432-L433) · [Before (L818-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L818-L822)

```diff
-               return 0
-             })),
-             [xD, dD] = UD,
-             pD = xD;
-           return pD.secondBest = dD, pD
+             }))
+           }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L826-L833` → after: `L437-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L437-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L437-L466) · [Before (L826-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L826-L833)

```diff
-           let JD = null;
-           const FD = function(DD) {
-             let JD = DD.className + " ";
-             JD += DD.parentNode ? DD.parentNode.className : "";
-             const FD = zD.languageDetectRe.exec(JD);
-             if (FD) {
-               const JD = qD(FD[1]);
-               return JD || (AD(dD.replace("{}", FD[1])), AD("Falling back to no-highlight mode for this block.", DD)), JD ? FD[1] : "no-highlight"
+           var JI;
+           const {
+             guide: iI,
+             declarations: pI,
+             functionNames: rI
+           } = II, mI = II => II.map((II => CI(II, rI))), EI = new Map;
+           let gI = -1;
+           for (const kI of iI.groups) {
+             if (null === kI.from || "end" === kI.from) continue;
+             const II = pI.findIndex((II => II.names.includes(kI.from)));
+             if (-1 === II) throw new Error(`"${iI.title}" starts its group "${kI.heading}" at ${kI.from}, which it doesn't show`);
+             if (II <= gI) throw new Error(`"${iI.title}"'s group "${kI.heading}" starts before the group above it`);
+             EI.set(kI.heading, II), gI = II
+           }
+           if (pI.length > 0 && (0 === EI.size || 0 !== Math.min(...EI.values()))) throw new Error(`"${iI.title}" has no group for ${pI[0].names[0]}`);
+           const wI = [...EI.values()].sort(((II, JI) => II - JI)),
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L835-L843` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L468) · [Before (L835-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L835-L843)

```diff
-             return JD.split(/\s+/).find((DD => rD(DD) || qD(DD)))
-           }(DD);
-           if (rD(FD)) return;
-           if (CD("before:highlightElement", {
-               el: DD,
-               language: FD
-             }), DD.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", DD);
-           if (DD.children.length > 0 && (zD.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element  … [truncated]
-             throw new xJ("One of your code blocks includes unescaped HTML.", DD.innerHTML)
+             JI.push(kI.prose, ...rI), MI.push(JI.filter(Boolean).join("\n\n"))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L845-L866` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L470-L471) · [Before (L845-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L845-L866)

```diff
-           JD = DD;
-           const kD = JD.textContent,
-             UD = FD ? GD(kD, {
-               language: FD,
-               ignoreIllegals: !0
-             }) : LD(kD);
-           DD.innerHTML = UD.value, DD.dataset.highlighted = "yes",
-             function(DD, JD, FD) {
-               const kD = JD && sD[JD] || FD;
-               DD.classList.add("hljs"), DD.classList.add(`language-${kD}`)
-             }(DD, FD, UD.language), DD.result = {
-               language: UD.language,
-               re: UD.relevance,
-               relevance: UD.relevance
-             }, UD.secondBest && (DD.secondBest = {
-               language: UD.secondBest.language,
- ... (6 more removed lines; see GitHub link above)
+           const xI = [iI.intro, ...mI(null !== (JI = II.intro) && void 0 !== JI ? JI : [])];
+           return [`# ${iI.title}`, xI.filter(Boolean).join("\n\n"), ...MI].join("\n\n") + "\n"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L870-L874` → after: `L474-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L474-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L474-L478) · [Before (L870-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L870-L874)

```diff
-         function nD() {
-           if ("loading" === document.readyState) return fD || window.addEventListener("DOMContentLoaded", (function() {
-             nD()
-           }), !1), void(fD = !0);
-           document.querySelectorAll(zD.cssSelector).forEach(SD)
+         function JJ(II, JI, iI) {
+           var pI, rI;
+           const mI = null !== (pI = null === (rI = iI.source) || void 0 === rI ? void 0 : rI.call(iI, II)) && void 0 !== pI ? pI : zI(II),
+             EI = [II.doc, ...JI].filter((II => II.length > 0)).map((II => CI(II, iI.functionNames)));
+           return [`### ${II.names.join(", ")}`, `\`\`\`wgsl\n${mI}\n\`\`\``, ...EI].join("\n\n")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L878` → after: `L483-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L483-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L483-L499) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L878)

```diff
-           return DD = (DD || "").toLowerCase(), kD[DD] || kD[sD[DD]]
+           let JI = iJ.get(II);
+           if (!JI) {
+             JI = {
+               intro: [],
+               cards: []
+             };
+             for (const iI of II.blocks) "heading" === iI.kind && 3 === iI.level ? JI.cards.push({
+               heading: iI,
+               blocks: []
+             }) : JI.cards.length > 0 ? JI.cards[JI.cards.length - 1].blocks.push(iI) : JI.intro.push(iI);
+             iJ.set(II, JI)
+           }
+           return JI
+         }
+ 
+         function rJ(II, JI, iI) {
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L882-L887` → after: `L503-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L503-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L503-L506) · [Before (L882-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L882-L887)

```diff
-           let {
-             languageName: FD
-           } = JD;
-           "string" === typeof DD && (DD = [DD]), DD.forEach((DD => {
-             sD[DD.toLowerCase()] = FD
-           }))
+           const {
+             cards: iI
+           } = pJ(II);
+           return !JI || II.heading.text.toLowerCase().includes(JI) ? iI : iI.filter((II => rJ(II.heading.text, II.blocks, JI)))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L890-L892` → after: `L512-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L512-L517) · [Before (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L890-L892)

```diff
-         function cD(DD) {
-           const JD = qD(DD);
-           return JD && !JD.disableAutodetect
+         function MJ() {
+           return wJ ??= {
+             api: vI(oI),
+             wgsl: vI(fI),
+             defaultPack: vI(sI)
+           }, wJ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L895-L899` → after: `L520-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L520-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L520-L525) · [Before (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L895-L899)

```diff
-         function CD(DD, JD) {
-           const FD = DD;
-           UD.forEach((function(DD) {
-             DD[FD] && DD[FD](JD)
-           }))
+         function uJ() {
+           const {
+             api: II,
+             wgsl: JI
+           } = MJ();
+           return new Set([...II.declarations, ...JI.declarations].filter((II => "Hx" === II.kind || "hook" === II.kind)).flatMap((II => II.names)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L901-L952` → after: `L527-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L527-L530) · [Before (L901-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L901-L952)

```diff
-         Object.assign(DD, {
-           highlight: GD,
-           highlightAuto: LD,
-           highlightAll: nD,
-           highlightElement: SD,
-           highlightBlock: function(DD) {
-             return DJ("10.7.0", "highlightBlock will be removed entirely in v12.0"), DJ("10.7.0", "Please use highlightElement now."), SD(DD)
-           },
-           configure: function(DD) {
-             zD = uJ(zD, DD)
-           },
-           initHighlighting: () => {
-             nD(), DJ("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             nD(), DJ("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (36 more removed lines; see GitHub link above)
+         const xJ = {
+             define: 0,
+             const: 1,
+             struct: 2
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L954-L1032` → after: `L532-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L532-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L532-L540) · [Before (L954-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L954-L1032)

```diff
-           removePlugin: function(DD) {
-             const JD = UD.indexOf(DD); - 1 !== JD && UD.splice(JD, 1)
-           }
-         }), DD.debugMode = function() {
-           xD = !1
-         }, DD.safeMode = function() {
-           xD = !0
-         }, DD.versionString = "11.11.1", DD.regex = {
-           concat: yD,
-           lookahead: jD,
-           either: hD,
-           optional: eD,
-           anyNumberOfTimes: tD
-         };
-         for (const FD in aD) "object" === typeof aD[FD] && JD(aD[FD]);
-         return Object.assign(DD, aD), DD
- ... (63 more removed lines; see GitHub link above)
+           kJ = [{
+             id: EJ,
+             file: "README.md",
+             source: '# Shader Packs\n\nShader packs change how the game looks, beyond what texture packs are capable of. They are programs that run on the graphics chip, and are written in a language named WGSL.\n\n## Files\n\n```\nmy-pack/\n  pack.json        { "apiVersion": 5,  … [truncated]
+             path: "",
+             icon: "sun",
+             summary: "What shader packs are, how they load, what the samples show, and testing a pack.",
+             layout: "article",
+             hasShaderPackBrowse: !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1034` → after: `L542-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L542-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L542-L548) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1034)

```diff
-             Zj: `\\b(${GD})\\b((${rD})\\b|\\.)?|(${rD})\\b`
+             id: "shaderDownloads",
+             source: "# Downloads\n\nEach pack is a `.zip` that **Settings -> Shader Pack** loads as it is, or that you can unzip to change. Start from Default, which looks the same as no pack.\n",
+             path: "downloads",
+             icon: "layers",
+             summary: "The default pack, the samples, the presets and the API files, each to download.",
+             layout: "article",
+             hasShaderDownloads: !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1036` → after: `L550-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L550-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L550-L556) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1036)

```diff
-             Zj: "\\b(0|[1-9](_?[0-9])*)n\\b"
+             id: "shaderStrictGames",
+             file: "STRICT_GAMES.md",
+             source: "# Strict Games\n\nMost games are strict: to stop packs showing what's behind walls, they don't let packs move blocks or change which blocks are see-through. A few games, such as Creative, Plots and Parkour, aren't strict.\n\nIn a strict game, a vertex hook, o … [truncated]
+             path: "strict-games",
+             icon: "eye",
+             summary: "What games that stop packs showing what's behind walls allow, and keeping a pack on in them.",
+             layout: "article"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1038-L1040` → after: `L558-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L558-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L558-L591) · [Before (L1038-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1038-L1040)

```diff
-             Zj: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
-           }, {
-             Zj: "\\b0[bB][0-1](_?[0-1])*n?\\b"
+             id: "shaderHooks",
+             file: "HOOKS.md",
+             source: "# Hooks\n\nTerrain, liquids and models each run up to three hooks, in order:\n- a vertex hook moves each corner of a face, from `BloxdVertexIn` to `BloxdVertex`;\n- a surface hook colours each pixel before lighting, from `BloxdSurfaceIn` to `BloxdSurface`;\n- … [truncated]
+             build: II => {
+               const {
+                 api: JI,
+                 defaultPack: iI
+               } = MJ(), [pI, ...rI] = JI.declarations.filter((II => "hook" === II.kind)), mI = new Map(iI.declarations.map((II => [II.names[0], II])));
+               return IJ({
+                 guide: BI(II),
+                 intro: pI.notes,
+                 declarations: [{
+                   ...pI,
+                   notes: []
+                 }, ...rI],
+                 functionNames: uJ(),
+ ... (18 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1042` → after: `L593-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L593-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L593-L614) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1042)

```diff
-             Zj: "\\b0[oO][0-7](_?[0-7])*n?\\b"
+             id: "shaderApi",
+             file: "API.md",
+             source: "# Functions\n\nThe functions of the Bloxd shader pack API, `bloxd-api.wgsl`. Hooks call them; [Types](TYPES.md) has the structs and constants they take and return.\n\n## Camera, sun and time\n\x3c!-- from bloxdEyePosition --\x3e\n\n## Noise\n\x3c!-- from blox … [truncated]
+             build: II => {
+               const {
+                 api: JI
+               } = MJ();
+               return IJ({
+                 guide: BI(II),
+                 declarations: JI.declarations.filter((II => "Hx" === II.kind)),
+                 intro: JI.intro,
+                 functionNames: uJ()
+               })
+             },
+             path: "api",
+             icon: "prompt",
+ ... (6 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1044-L1152` → after: `L616-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L616-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L616-L635) · [Before (L1044-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1044-L1152)

```diff
-             Zj: "\\b0[0-7]+n?\\b"
-           }],
-           relevance: 0
-         },
-         LD = {
-           className: "subst",
-           Zj: "\\$\\{",
-           end: "\\}",
-           keywords: yD,
-           contains: []
-         },
-         SD = {
-           Zj: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
- ... (93 more removed lines; see GitHub link above)
+             id: "shaderTypes",
+             file: "TYPES.md",
+             source: "# Types\n\nThe `#define`s, constants and structs of the Bloxd shader pack API, `bloxd-api.wgsl`.\n\n## Defines\n\x3c!-- from BLOXD_STRICT --\x3e\n\n## Constants\n\x3c!-- from bloxdPi --\x3e\n\n## Structs\n\x3c!-- from BloxdFlags --\x3e\n",
+             build: II => {
+               const {
+                 api: JI
+               } = MJ(), iI = JI.declarations.filter((II => void 0 !== xJ[II.kind])).sort(((II, JI) => xJ[II.kind] - xJ[JI.kind]));
+               return IJ({
+                 guide: BI(II),
+                 declarations: iI,
+                 functionNames: uJ()
+               })
+             },
+             path: "types",
+             icon: "tag",
+             summary: "The structs hooks take and return, and the shader pack API's constants and #defines.",
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1155-L1158` → after: `L638-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L638-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L638-L659) · [Before (L1155-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1155-L1158)

```diff
-             match: [/class/, /\s+/, FD],
-             scope: {
-               1: "keyword",
-               3: "title.class"
+             id: "shaderWgsl",
+             file: "WGSL.md",
+             source: "# WGSL Functions\n\nThe WGSL functions and types a pack can use, from `wgsl-api.wgsl`.\n\n## Numbers\n\x3c!-- from abs --\x3e\n\n## Vectors\n\x3c!-- from cross --\x3e\n\n## Matrices\n\x3c!-- from determinant --\x3e\n\n## Bits\n\x3c!-- from countLeadingZeros - … [truncated]
+             build: II => {
+               const {
+                 wgsl: JI
+               } = MJ();
+               return IJ({
+                 guide: BI(II),
+                 declarations: JI.declarations,
+                 intro: JI.intro,
+                 endNotes: JI.endNotes,
+                 functionNames: uJ()
+               })
+             },
+             path: "wgsl",
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1174` → after: `L662-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L662-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L662-L703) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1174)

```diff
-             match: [/function/, /\s*(?=\()/]
+             id: "shaderBlockTextures",
+             file: "BLOCK_TEXTURES.md",
+             build: function() {
+               const {
+                 title: II,
+                 intro: JI,
+                 textures: iI
+               } = aI(), pI = new Map;
+               for (const mI of iI) {
+                 var rI;
+                 const II = mI.name.charAt(SI.length).toUpperCase();
+                 pI.set(II, [...null !== (rI = pI.get(II)) && void 0 !== rI ? rI : [], mI])
+               }
+               return [`# ${II}`, JI, ...[...pI].map((II => {
+                 let [JI, iI] = II;
+                 return [`## ${JI}`, "| Name | File | Blocks |\n|---|---|---|\n" + iI.map((II => {
+ ... (26 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1176-L1214` → after: `L705-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L705-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L705-L825) · [Before (L1176-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1176-L1214)

```diff
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [VD],
-           illegal: /%/
-         };
-       const mD = {
-         match: JD.concat(/\b/, (KD = [...uD, "super", "import"].map((DD => `${DD}\\s*\\(`)), JD.concat("(?!", KD.join("|"), ")")), FD, JD.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var KD;
-       const ED = {
-           Zj: JD.concat(/\./, JD.lookahead(JD.concat(FD, /(?![0-9A-Za-z$_(])/))),
- ... (23 more removed lines; see GitHub link above)
+           eJ = Object.fromEntries(kJ.flatMap((II => II.file ? [
+             [II.file, II.id]
+           ] : []))),
+           PJ = {
+             "bloxd-api.wgsl": "shaderApi",
+             "wgsl-api.wgsl": "shaderWgsl"
+           };
+ 
+         function DJ(II) {
+           return "methods" === II || "callbacks" === II || "settings" === II
+         }
+         const LJ = {
+             readme: {
+               icon: "code-block",
+               summary: "Code blocks, boards and World Code, and the globals your code can use.",
+               layout: "article"
+ ... (105 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1216-L1259` → after: `L827-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L827-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L827-L898) · [Before (L1216-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1216-L1259)

```diff
-           contains: [VD]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: yD,
-         exports: {
-           PARAMS_CONTAINS: ZD,
-           CLASS_REFERENCE: TD
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [DD.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
- ... (28 more removed lines; see GitHub link above)
+           XJ = {
+             Variations: {
+               icon: "layers",
+               summary: "Alternate versions of a custom game, and matchmaking players between them."
+             },
+             Plugins: {
+               icon: "puzzle",
+               summary: "Reusable first-party World Code features, imported from @plugins."
+             },
+             "Building a SessionBasedGame": {
+               icon: "trophy",
+               summary: "A full team game: lobby, teams, map voting, rounds and a winner."
+             },
+             "Interactable NPCs": {
+               icon: "speech-bubble",
+               summary: "Entities players talk to or use, such as shopkeepers and guards."
+ ... (56 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1261-L1266` → after: `L900-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L900-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L900-L907) · [Before (L1261-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1261-L1266)

```diff
-                 Zj: /(\s*)\(/,
-                 end: /\)/,
-                 excludeBegin: !0,
-                 excludeEnd: !0,
-                 keywords: yD,
-                 contains: ZD
+                 id: "types",
+                 slug: "types",
+                 section: "codeApi",
+                 title: "Types",
+                 icon: "tag",
+                 summary: "The types the API Reference's parameters and return values refer to.",
+                 layout: "article",
+                 markdown: `# Types\n\n${rI}\n\n${mI.join("\n")}`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1268-L1352` → after: `L909-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L909-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L909-L954) · [Before (L1268-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1268-L1352)

```diff
-             }]
-           }, {
-             Zj: /,/,
-             relevance: 0
-           }, {
-             match: /\s+/,
-             relevance: 0
-           }, {
-             variants: [{
-               Zj: jD,
-               end: tD
-             }, {
-               match: /<[A-Za-z0-9\\._:-]+\s*\/>/
-             }, {
-               Zj: eD.Zj,
-               "on:begin": eD.isTrulyOpeningTag,
- ... (69 more removed lines; see GitHub link above)
+             }(JI);
+             if ("howTo" === II.id) {
+               const {
+                 parent: II,
+                 guides: iI
+               } = function(II) {
+                 const [JI, ...iI] = II.markdown.split(/^(?=## )/m), pI = [JI], rI = [];
+                 for (const EI of iI) {
+                   var mI;
+                   const JI = EI.indexOf("\n"),
+                     iI = EI.slice(3, JI).trim(),
+                     gI = EI.slice(JI + 1);
+                   if (!gI.includes("```")) {
+                     pI.push(EI);
+                     continue
+                   }
+ ... (30 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1354` → after: `L956-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L956-L961) · [Before (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1354)

```diff
-                 after: FD
+                 id: pI,
+                 file: rI,
+                 path: mI,
+                 source: EI,
+                 build: gI,
+                 ...wI
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1356-L1378` → after: `L963-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L963-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L963-L990) · [Before (L1356-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1356-L1378)

```diff
-               const kD = "</" + DD[0].slice(1);
-               return -1 !== DD.input.indexOf(kD, FD)
-             })(DD, {
-               after: FD
-             }) || JD.ignoreMatch());
-             const UD = DD.input.substring(FD);
-             ((sD = UD.match(/^\s*=/)) || (sD = UD.match(/^\s+extends\s+/)) && 0 === sD.index) && JD.ignoreMatch()
-           }
-         },
-         yD = {
-           $pattern: kD,
-           keyword: sD,
-           literal: UD,
-           built_in: zD,
-           "variable.language": pD
-         },
- ... (7 more removed lines; see GitHub link above)
+               const MI = function(II) {
+                   return II.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((II, JI, iI) => {
+                     var pI;
+                     const rI = null !== (pI = eJ[JI]) && void 0 !== pI ? pI : PJ[JI];
+                     if (!rI) throw new Error(`A link to ${JI}, which isn't a docs page`);
+                     return `](#${rI}${iI?`-${iI}`:""})`
+                   }))
+                 }(null !== EI && void 0 !== EI ? EI : ""),
+                 uI = function(II) {
+                   return II.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${eJ["BLOCK_TEXTURES.md"]})`)
+                 }(gI ? gI(MI) : MI),
+                 xI = null === (JI = /^# (.+)$/m.exec(uI)) || void 0 === JI || null === (iI = JI[1]) || void 0 === iI ? void 0 : iI.trim();
+               if (!xI) throw new Error(`The shader docs page ${pI} has no # title`);
+               return {
+                 id: pI,
+                 slug: mI ? `${gJ}/${mI}` : gJ,
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1380` → after: `L992-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L992-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L992-L994) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1380)

```diff
-             Zj: `\\b(${GD})\\b((${rD})\\b|\\.)?|(${rD})\\b`
+             title: "How-Tos",
+             section: "codeApi",
+             pageIds: ["howTo", ...KJ.filter((II => void 0 !== II.sourceAnchor)).map((II => II.id))]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1382` → after: `L996-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L996-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L996-L998) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1382)

```diff
-             Zj: "\\b(0|[1-9](_?[0-9])*)n\\b"
+             title: "Reference",
+             section: "codeApi",
+             pageIds: ["apiReference", "callbacks", "clientOptions", "types"]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1384` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1000-L1002) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1384)

```diff
-             Zj: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b"
+             title: "Settings",
+             section: "codeApi",
+             pageIds: ["entitySettings", "mobSettings", "vehicleSettings"]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1386` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1004-L1006) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1386)

```diff
-             Zj: "\\b0[bB][0-1](_?[0-1])*n?\\b"
+             title: "Systems",
+             section: "codeApi",
+             pageIds: ["meshEntities", "qte", "dialogueVoices"]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1388` → after: `L1008-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1008-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1008-L1010) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1388)

```diff
-             Zj: "\\b0[oO][0-7](_?[0-7])*n?\\b"
+             title: "Assets",
+             section: "codeApi",
+             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1390-L1408` → after: `L1012-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1012-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1012-L1045) · [Before (L1390-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1390-L1408)

```diff
-             Zj: "\\b0[0-7]+n?\\b"
-           }],
-           relevance: 0
-         },
-         LD = {
-           className: "subst",
-           Zj: "\\$\\{",
-           end: "\\}",
-           keywords: yD,
-           contains: []
-         },
-         SD = {
-           Zj: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
- ... (3 more removed lines; see GitHub link above)
+             title: "Shaders",
+             section: "shaders",
+             pageIds: KJ.filter((II => "shaders" === II.section)).map((II => II.id))
+           }];
+ 
+         function cJ(II) {
+           return KJ.find((JI => JI.id === II))
+         }
+         const nJ = new Map;
+ 
+         function CJ(II) {
+           let JI = nJ.get(II.id);
+           return JI || (JI = (0, bI.z)(II.markdown, "changelog" === II.layout ? 3 : 2), nJ.set(II.id, JI)), JI
+         }
+ 
+         function FJ(II, JI) {
+ ... (18 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1410-L1418` → after: `L1047-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1047-L1049) · [Before (L1410-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1410-L1418)

```diff
-         },
-         fD = {
-           Zj: ".?css`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [DD.BACKSLASH_ESCAPE, LD],
-             subLanguage: "css"
+           return {
+             page: pI,
+             anchor: rI
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1420-L1428` → after: `L1051-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1051-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1051-L1063) · [Before (L1420-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1420-L1428)

```diff
-         },
-         nD = {
-           Zj: ".?gql`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [DD.BACKSLASH_ESCAPE, LD],
-             subLanguage: "graphql"
+         }
+         const AJ = {
+           Examples: {
+             pageId: "snippets",
+             anchor: ""
+           },
+           Notes: {
+             pageId: "readme",
+             anchor: "Globals"
+           },
+           "Glossary-of-Referenced-Types": {
+             pageId: "types",
+             anchor: ""
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1430-L1513` → after: `L1065-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1065-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1065-L1096) · [Before (L1430-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1430-L1513)

```diff
-         },
-         qD = {
-           className: "string",
-           Zj: "`",
-           end: "`",
-           contains: [DD.BACKSLASH_ESCAPE, LD]
-         },
-         ID = {
-           className: "comment",
-           variants: [DD.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
-             relevance: 0,
-             contains: [{
-               Zj: "(?=@[A-Za-z]+)",
-               relevance: 0,
-               contains: [{
-                 className: "doctag",
- ... (68 more removed lines; see GitHub link above)
+         };
+ 
+         function VJ(II, JI) {
+           let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+           const pI = JI.slug ? `${II}/${JI.slug}` : II;
+           return iI ? `${pI}#${iI}` : pI
+         }
+         var bJ = iI(7820);
+         const WJ = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
+           GJ = new Set(["GameApi", "Console", "_TypeOf"]),
+           jJ = 4;
+ 
+         function oJ(II) {
+           let JI = II.length;
+           for (; JI > 0 && "" === II[JI - 1].trim();) JI--;
+           return II.slice(0, JI)
+ ... (16 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1515-L1524` → after: `L1098-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1098-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1098-L1257) · [Before (L1515-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1515-L1524)

```diff
-         },
-         iD = {
-           variants: [{
-             match: [/function/, /\s+/, FD, /(?=\s*\()/]
-           }, {
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
+         }
+ 
+         function sJ(II) {
+           var JI;
+           const iI = II.split("\n"),
+             pI = iI.flatMap(((II, JI) => WJ.test(II) ? [JI] : []));
+           let rI = fJ(iI.slice(0, null !== (JI = pI[0]) && void 0 !== JI ? JI : iI.length)).doc;
+           return pI.map(((II, JI) => {
+             var mI;
+             const EI = fJ(iI.slice(II, null !== (mI = pI[JI + 1]) && void 0 !== mI ? mI : iI.length)),
+               gI = {
+                 name: iI[II].match(WJ)[1],
+                 doc: rI,
+                 lines: EI.lines
+               };
+             return rI = EI.doc, gI
+ ... (144 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1526-L1548` → after: `L1259-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1259-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1259-L1579) · [Before (L1526-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1526-L1548)

```diff
-           label: "func.def",
-           contains: [VD],
-           illegal: /%/
-         };
-       const mD = {
-         match: JD.concat(/\b/, (KD = [...uD, "super", "import"].map((DD => `${DD}\\s*\\(`)), JD.concat("(?!", KD.join("|"), ")")), FD, JD.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var KD;
-       const ED = {
-           Zj: JD.concat(/\./, JD.lookahead(JD.concat(FD, /(?![0-9A-Za-z$_(])/))),
-           end: FD,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
- ... (7 more removed lines; see GitHub link above)
+           vJ = new Map;
+ 
+         function zJ() {
+           let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
+             JI = vJ.get(II);
+           if (!JI) {
+             JI = new Map;
+             const iI = (II, iI) => {
+               JI.has(II) || JI.set(II, iI)
+             };
+             for (const JI of KJ)
+               if (JI.section === II)
+                 for (const II of CJ(JI).sections)
+                   if (DJ(JI.layout)) iI(II.heading.text, {
+                     pageId: JI.id,
+                     anchor: II.heading.anchor
+ ... (305 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1550-L1560` → after: `L1581-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1581-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1581-L1605) · [Before (L1550-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1550-L1560)

```diff
-           contains: [{
-             Zj: /\(\)/
-           }, VD]
-         },
-         MD = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + DD.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         ND = {
-           match: [/const|var|let/, /\s+/, FD, /\s*/, /=\s*/, /(async\s*)?/, JD.lookahead(MD)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
+           timedClick: {
+             Jp: 3e3,
+             icon: "fa-solid fa-computer-mouse",
+             label: [{
+               str: "Click to complete the QTE!"
+             }],
+             pp: !0,
+             scale: 3,
+             rotation: 15,
+             rp: !1
+           },
+           gravityBar: {
+             Qi: 30,
+             Ep: .25,
+             gp: 3,
+             wp: .8,
+ ... (9 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1562` → after: `L1607-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1607-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1607-L1626) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1562)

```diff
-           contains: [VD]
+           precisionBar: {
+             speed: .5,
+             Pp: .15,
+             label: [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: "",
+             scale: 1,
+             rotation: 0
+           },
+           rhythmClick: {
+             Lp: 5,
+             Xp: 1200,
+             Hp: .15,
+             qp: 3,
+             label: [{
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1564-L1614` → after: `L1628-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1628-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1628-L1672) · [Before (L1564-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1564-L1614)

```diff
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: yD,
-         exports: {
-           PARAMS_CONTAINS: ZD,
-           CLASS_REFERENCE: TD
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [DD.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
- ... (35 more removed lines; see GitHub link above)
+         var Ci = iI(453),
+           Fi = iI(2658);
+ 
+         function Ni(II) {
+           return II.startsWith("fa-")
+         }
+         const Ai = {
+             text: "Text",
+             icon: "Icon",
+             progressBar: "Progress bar",
+             keyBinding: "Key binding",
+             other: "Other"
+           },
+           Vi = {
+             text: "Text",
+             icon: {
+ ... (29 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1616-L1617` → after: `L1674-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1674-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1674-L1680) · [Before (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1616-L1617)

```diff
-             Zj: /,/,
-             relevance: 0
+             path: ["style", "fontWeight"],
+             label: "Font weight",
+             field: {
+               kind: "choice",
+               options: ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
+             },
+             defaultText: "normal"
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1619-L1620` → after: `L1682-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1682-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1682-L1688) · [Before (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1619-L1620)

```diff
-             match: /\s+/,
-             relevance: 0
+             path: ["style", "fontStyle"],
+             label: "Font style",
+             field: {
+               kind: "choice",
+               options: ["normal", "italic"]
+             },
+             defaultText: "normal"
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1622-L1624` → after: `L1690-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1690-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1690-L1713) · [Before (L1622-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1622-L1624)

```diff
-             variants: [{
-               Zj: jD,
-               end: tD
+             path: ["style", "opacity"],
+             label: "Opacity",
+             field: {
+               kind: "fraction"
+             },
+             defaultText: "1"
+           }],
+           Gi = {
+             text: [{
+               path: ["str"],
+               label: "Text",
+               field: {
+                 kind: "text",
+                 multiline: !0
+               },
+               isRequired: !0
+ ... (8 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1626` → after: `L1715-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1715-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1715-L1720) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1626)

```diff
-               match: /<[A-Za-z0-9\\._:-]+\s*\/>/
+               path: ["style", "color"],
+               label: "Colour",
+               field: {
+                 kind: "colour"
+               },
+               defaultText: "None, or the text's for Font Awesome"
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1628-L1630` → after: `L1722-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1722-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1722-L1734) · [Before (L1628-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1628-L1630)

```diff
-               Zj: eD.Zj,
-               "on:begin": eD.isTrulyOpeningTag,
-               end: eD.end
+               path: ["style", "fontSize"],
+               label: "Size",
+               field: {
+                 kind: "size"
+               },
+               defaultText: "1.8em"
+             }, {
+               path: ["style", "opacity"],
+               label: "Opacity",
+               field: {
+                 kind: "fraction"
+               },
+               defaultText: "1"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1632-L1681` → after: `L1736-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1736-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1736-L1831) · [Before (L1632-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1632-L1681)

```diff
-             subLanguage: "xml",
-             contains: [{
-               Zj: eD.Zj,
-               end: eD.end,
-               skip: !0,
-               contains: ["self"]
-             }]
-           }]
-         }, iD, {
-           beginKeywords: "while if switch catch for"
-         }, {
-           Zj: "\\b(?!function)" + DD.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
-           returnBegin: !0,
-           label: "func.def",
-           contains: [VD, DD.inherit(DD.TITLE_MODE, {
-             Zj: FD,
- ... (34 more removed lines; see GitHub link above)
+             progressBar: [{
+               path: ["progress"],
+               label: "Progress",
+               field: {
+                 kind: "fraction"
+               },
+               isRequired: !0
+             }, {
+               path: ["width"],
+               label: "Width",
+               field: {
+                 kind: "size"
+               },
+               defaultText: "4em"
+             }, {
+               path: ["height"],
+ ... (80 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1683-L1708` → after: `L1833-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1833-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1833-L1856) · [Before (L1683-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1683-L1708)

```diff
-         },
-         tD = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
-             keyword: "interface extends",
-             built_in: dD
-           },
-           contains: [FD.exports.CLASS_REFERENCE]
-         },
-         eD = {
-           $pattern: kD,
-           keyword: sD.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
-           literal: UD,
-           built_in: zD.concat(dD),
- ... (10 more removed lines; see GitHub link above)
+         }
+         const Si = /^[A-Za-z_$][\w$]*$/;
+ 
+         function Ti(II) {
+           if (Array.isArray(II)) return `[${II.map(Ti).join(", ")}]`;
+           if (II && "object" === typeof II) {
+             const JI = Object.entries(II).map((II => {
+               let [JI, iI] = II;
+               return `${Si.test(JI)?JI:JSON.stringify(JI)}: ${Ti(iI)}`
+             }));
+             return 0 === JI.length ? "{}" : `{ ${JI.join(", ")} }`
+           }
+           return JSON.stringify(II)
+         }
+ 
+         function di(II) {
+ ... (8 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1710-L1728` → after: `L1858-L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1858-L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/113.js#L1858-L8182) · [Before (L1710-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/113.js#L1710-L1728)

```diff
-       Object.assign(FD.keywords, eD), FD.exports.PARAMS_CONTAINS.push(yD);
-       const rD = FD.contains.find((DD => "attr" === DD.scope)),
-         GD = Object.assign({}, rD, {
-           match: JD.concat(xD, JD.lookahead(/\s*\?:/))
-         });
-       FD.exports.PARAMS_CONTAINS.push([FD.exports.CLASS_REFERENCE, rD, GD]), FD.contains = FD.contains.concat([yD, uD, tD, GD]), hD(FD, "shebang", DD.SHEBANG()), hD(FD, "use_strict", {
-         className: "meta",
-         relevance: 10,
-         Zj: /^\s*['"]use strict['"]/
-       });
-       return FD.contains.find((DD => "func.def" === DD.label)).relevance = 0, Object.assign(FD, {
-         name: "TypeScript",
-         aliases: ["ts", "tsx", "mts", "cts"]
-       }), FD
-     }
-   }
- ... (3 more removed lines; see GitHub link above)
+ 
+         function Oi(II) {
+           let JI = "";
+           for (let rI = 0; rI < II.length; rI++) {
+             const mI = II[rI];
+             if ("\\" === mI) {
+               var iI;
+               const pI = null !== (iI = II[rI + 1]) && void 0 !== iI ? iI : "";
+               JI += "'" === pI ? "'" : mI + pI, rI++
+             } else if ('"' === mI) JI += '\\"';
+             else {
+               var pI;
+               JI += null !== (pI = ai[mI]) && void 0 !== pI ? pI : mI
+             }
+           }
+           return `"${JI}"`
+ ... (6309 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/114.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/114.js#L4)

```diff
-   7461: (DD, JD, FD) => {
+   42566: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/114.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/114.js#L6)

```diff
-       e: () => hD
+       d: () => rI,
+       h: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L17` → after: `L9-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L9-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/114.js#L9-L471) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L17)

```diff
-     const kD = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       sD = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       UD = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       xD = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       dD = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       uD = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var pD = FD(7469),
-       zD = FD(7478);
-     const jD = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       tD = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+     const pI = 3,
+       rI = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
+   },
+   42570: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => mI,
+       f: () => rI
+     });
+     let pI = () => null;
+ 
+     function rI(II) {
+ ... (447 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L20` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/114.js#L474) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/114.js#L20)

```diff
-       return DD.split("\n").filter((DD => DD.startsWith("## "))).map((DD => DD.replace(/^## (.+)$/gm, "$1").trim()))
+       return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !mI.has(II.type))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L24-L112` → after: `L478-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L478-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/114.js#L478-L518) · [Before (L24-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/114.js#L24-L112)

```diff
-       return DD.split("\n").map(((DD, JD) => 0 === JD ? DD.trim() : DD.trim().replace(/^# ?/gm, " "))).join("\n\n")
-     }
-     const hD = [{
-       id: "readme",
-       title: "Getting started",
-       content: '# Getting started\n\nThere are three places to write JavaScript in Bloxd: code blocks, code boards and World Code. Code in any of them controls the game through `api`, in custom games and worlds. Only players who can edit code (the `canEditCode` client option) can … [truncated]
-     }, {
-       id: "snippets",
-       title: "Snippets",
-       content: tD,
-       subsections: eD(tD)
-     }, {
-       id: "changelog",
-       title: "Changelog",
-       content: '# Changelog\n\nHere you can discover the latest changes to the API.\n\n### 24th November 2026\n- A `"follow"` [`gameCamera`](#clientOptions-gameCamera) takes `anchor: "eye"`, to watch another player through their eyes: it sits at their eye and looks where they loo … [truncated]
-     }, {
- ... (73 more removed lines; see GitHub link above)
+       let JI = null;
+       const iI = iI => {
+           const rI = EI(iI);
+           rI !== JI && (JI = rI, II(pI.f.UiCapture, pI.t.Keyboard, 0, 0, rI ? pI.t.Keyboard : 0))
+         },
+         rI = II => {
+           iI(II.target)
+         },
+         mI = II => {
+           iI(II.relatedTarget)
+         },
+         gI = () => {
+           iI(document.activeElement)
+         },
+         wI = {
+           capture: !0,
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L5` → after: `L4-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L887) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L5)

```diff
-   7469: DD => {
-     DD.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   7734: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => gI,
+       e: () => wI,
+       f: () => kI,
+       i: () => EI,
+       m: () => eI,
+       p: () => PI
+     });
+     var pI = iI(1829),
+       rI = iI(7736);
+     const mI = "skyblock_hub";
+ 
+     function EI() {
+       var II;
+       const JI = (0, pI.c)();
+ ... (868 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L5` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L16) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L5)

```diff
-   7478: DD => {
-     DD.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   7747: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       reportCarriedGlLossWait: () => rI
+     });
+     var pI = iI(6924);
+ 
+     function rI(II) {
+       try {
+         (0, pI.d)(II.message, II.code, void 0, {}, {})
+       } catch (JI) {
+         console.warn("Couldn't report the last page's WebGL context wait", JI)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117, 722];
+ export const ids = [117];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L47)

```diff
-   55769: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => eD,
-       e: () => tD,
-       f: () => jD,
-       j: () => pD,
-       n: () => xD,
-       o: () => zD,
-       r: () => dD
-     });
-     var kD = FD(66),
-       sD = FD(55728),
-       UD = FD(55743);
-     const xD = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new sD.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (DD => {
- ... (28 more removed lines; see GitHub link above)
+   7768: II => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L49-L61` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L6-L14) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L49-L61)

```diff
-       var JD;
-       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (DD.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,UD.d)((null!==(JD=DD.availableFrom)&&void 0!==JD?JD:FD)-FD)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${uD(DD,FD)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       return II instanceof Map ? II.clear = II.delete = II.set = function() {
+         throw new Error("map is read-only")
+       } : II instanceof Set && (II.add = II.clear = II.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(II), Object.getOwnPropertyNames(II).forEach((iI => {
+         const pI = II[iI],
+           rI = typeof pI;
+         "object" !== rI && "function" !== rI || Object.isFrozen(pI) || JI(pI)
+       })), II
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L63-L76` → after: `L16-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L16-L21) · [Before (L63-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L63-L76)

```diff
- 
-     function zD(DD) {
-       var JD;
-       let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (DD.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (JD = DD.availableFrom) && void 0 !== JD ? JD : 0) > FD;
-         case "noUsageLeft":
-           return DD.resetsAt > FD;
-         case "ok":
-         case "unavailable":
-           return !1
+     class iI {
+       constructor(II) {
+         void 0 === II.data && (II.data = {}), this.data = II.data, this.isMatchIgnored = !1
+       }
+       ignoreMatch() {
+         this.isMatchIgnored = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L81-L85` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L26) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L81-L85)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${uD(DD,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
-     }
- 
-     function tD(DD) {
-       return "guest" === (null === DD || void 0 === DD ? void 0 : DD.availability) ? "Log in to use Bot.xd." : null
+       return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L89-L91` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L30-L35) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L89-L91)

```diff
-       var JD, FD;
-       const kD = null === DD ? "" : null !== (JD = pD(DD)) && void 0 !== JD ? JD : "ok" === DD.availability ? (0, UD.v)(DD) : "";
-       return null !== (FD = tD(DD)) && void 0 !== FD ? FD : `Bloxd's own AI. ${kD}`.trim()
+       const JI = Object.create(null);
+       for (const mI in II) JI[mI] = II[mI];
+       for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
+       return pI.forEach((function(II) {
+         for (const iI in II) JI[iI] = II[iI]
+       })), JI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L93-L145` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L37-L40) · [Before (L93-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L93-L145)

```diff
-   },
-   55716: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => hD,
-       f: () => GD,
-       h: () => ID,
-       l: () => fD,
-       o: () => BD,
-       s: () => LD,
-       w: () => nD,
-       z: () => rD,
-       C: () => yD,
-       E: () => qD
-     });
-     FD(1473);
-     var kD = FD(55684);
- ... (37 more removed lines; see GitHub link above)
+     const mI = II => !!II.scope;
+     class EI {
+       constructor(II, JI) {
+         this.buffer = "", this.classPrefix = JI.classPrefix, II.walk(this)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L147-L170` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L42-L43) · [Before (L147-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L147-L170)

```diff
-     };
- 
-     function UD(DD) {
-       return DD > 36e5
-     }
- 
-     function xD(DD, JD) {
-       var FD;
-       const kD = null === (FD = DD.headers.get(JD)) || void 0 === FD ? void 0 : FD.trim();
-       return void 0 !== kD && /^\d+$/.test(kD) ? Number(kD) : null
-     }
- 
-     function dD(DD) {
-       var JD;
-       const FD = null !== (JD = xD(DD, "retry-after")) && void 0 !== JD ? JD : xD(DD, "ratelimit-reset");
-       return null === FD ? null : 1e3 * FD
- ... (8 more removed lines; see GitHub link above)
+       addText(II) {
+         this.buffer += pI(II)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L172-L174` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L45-L47) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L172-L174)

```diff
-       Bj(DD, JD) {
-         const FD = uD(DD, JD);
-         "undefined" === typeof window || this.reportedCodes.has(FD) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(FD), this.loadReporter().then((JD => {
+       openNode(II) {
+         if (!mI(II)) return;
+         const JI = ((II, JI) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L176` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L49) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L176)

```diff
-             reportCappedWasmFailure: kD
+             prefix: iI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L178-L181` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L51-L60) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L178-L181)

```diff
-           kD("ai_helper_failed", `World Code AI: ${DD} failed`, FD)
-         })).catch((DD => {
-           console.error("World Code AI: couldn't report a failure", DD)
-         })))
+           if (II.startsWith("language:")) return II.replace("language:", "language-");
+           if (II.includes(".")) {
+             const JI = II.split(".");
+             return [`${iI}${JI.shift()}`, ...JI.map(((II, JI) => `${II}${"_".repeat(JI+1)}`))].join(" ")
+           }
+           return `${iI}${II}`
+         })(II.scope, {
+           prefix: this.classPrefix
+         });
+         this.span(JI)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L183-L194` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L62-L63) · [Before (L183-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L183-L194)

```diff
-     }((() => FD.e(278).then((() => FD(38157)))));
-     var pD = FD(55608);
-     const zD = /\n{3,}/,
-       jD = /<tool_call\b|<function=/;
-     var tD = FD(55672),
-       eD = FD(55706);
- 
-     function yD(DD) {
-       var JD;
-       return {
-         format: null !== (JD = DD.callFormat) && void 0 !== JD ? JD : "simple",
-         nativeTools: !0 === DD.nativeTools
+       closeNode(II) {
+         mI(II) && (this.buffer += "</span>")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L196-L199` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L65-L66) · [Before (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L196-L199)

```diff
-     }
-     class hD extends Error {
-       constructor(DD, JD) {
-         super(`World Code AI ${DD}`), this.reason = DD, this.why = JD
+       value() {
+         return this.buffer
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L201-L217` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L68-L69) · [Before (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L201-L217)

```diff
-     }
- 
-     function rD(DD) {
-       switch (DD) {
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
- ... (1 more removed lines; see GitHub link above)
+       span(II) {
+         this.buffer += `<span class="${II}">`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L220-L225` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L72-L75) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L220-L225)

```diff
- 
-     function GD(DD, JD) {
-       var FD, kD, sD, UD, xD;
-       const dD = DD[null !== (FD = JD.index) && void 0 !== FD ? FD : 0] ??= {
-         name: "",
-         args: ""
+     const gI = function() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       const JI = {
+         children: []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L227-L247` → after: `L77-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L77-L81) · [Before (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L227-L247)

```diff
-       dD.name += null !== (kD = null === (sD = JD.function) || void 0 === sD ? void 0 : sD.name) && void 0 !== kD ? kD : "", dD.args += null !== (UD = null === (xD = JD.function) || void 0 === xD ? void 0 : xD.arguments) && void 0 !== UD ? UD : ""
-     }
- 
-     function BD(DD) {
-       return "mcp" === DD ? "simple" : DD
-     }
- 
-     function LD(DD, JD, FD, kD) {
-       let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return SD(DD, JD, FD, BD(kD), sD).answer
-     }
- 
-     function SD(DD, JD, FD, sD, UD) {
-       const xD = FD.flatMap((DD => {
-         const JD = (0, tD.g)(DD.name, DD.args);
-         return null === JD ? [] : [(0, eD.h)((0, kD.b)(sD), JD.name, JD.args)]
- ... (5 more removed lines; see GitHub link above)
+       return Object.assign(JI, II), JI
+     };
+     class wI {
+       constructor() {
+         this.Yq = gI(), this.stack = [this.Yq]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L249-L276` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L83-L84) · [Before (L249-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L249-L276)

```diff
-     }
-     async function fD(DD, JD) {
-       const FD = DD.getReader(),
-         kD = new TextDecoder;
-       let sD = "";
-       for (;;) {
-         const {
-           done: DD,
-           value: UD
-         } = await FD.read();
-         if (DD) break;
-         sD += kD.decode(UD, {
-           stream: !0
-         });
-         let xD = sD.indexOf("\n");
-         for (; - 1 !== xD;) {
- ... (12 more removed lines; see GitHub link above)
+       get top() {
+         return this.stack[this.stack.length - 1]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L278-L311` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L86-L87) · [Before (L278-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L278-L311)

```diff
-     }
- 
-     function nD(DD) {
-       return DD.map((DD => ({
-         type: "function",
-         function: {
-           name: DD.name,
-           description: DD.description,
-           parameters: DD.inputSchema
-         }
-       })))
-     }
- 
-     function qD(DD, JD, FD, kD, sD) {
-       var UD;
-       let xD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
- ... (18 more removed lines; see GitHub link above)
+       get root() {
+         return this.Yq
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L313-L385` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L89-L90) · [Before (L313-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L313-L385)

```diff
-     }
- 
-     function ID(DD) {
-       const JD = DD.trim();
-       return JD.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(JD) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(JD) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
-     }
-   },
-   55724: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD
-     });
-     var kD = FD(55736),
-       sD = FD(55728);
-     const UD = 15e3,
-       xD = kD.d;
-     let dD = [],
- ... (57 more removed lines; see GitHub link above)
+       add(II) {
+         this.top.children.push(II)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L387-L395` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L92-L96) · [Before (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L387-L395)

```diff
-       run() {
-         let {
-           fresh: DD
-         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           fresh: !1
-         };
-         return DD && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= sD(this.path, {}).then((DD => (this.onStatus(DD), DD))).catch((DD => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, DD), null))).finally((() => {
-           this.pending = null
-         })), this.pending)
+       openNode(II) {
+         const JI = gI({
+           scope: II
+         });
+         this.add(JI), this.stack.push(JI)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L397-L459` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L98-L99) · [Before (L397-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L397-L459)

```diff
-     }
-   },
-   55743: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => ZD,
-       C: () => MD,
-       D: () => cD,
-       H: () => mD,
-       L: () => fD,
-       P: () => TD,
-       R: () => rD,
-       U: () => GD,
-       b: () => yD,
-       d: () => KD,
-       e: () => eD,
-       h: () => YD,
- ... (47 more removed lines; see GitHub link above)
+       closeNode() {
+         if (this.stack.length > 1) return this.stack.pop()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L461-L473` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L101-L102) · [Before (L461-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L461-L473)

```diff
-     }
- 
-     function yD() {
-       try {
-         window.localStorage.setItem(tD, "1")
-       } catch {}
-     }
- 
-     function hD() {
-       try {
-         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(jD)
-       } catch {
-         return !1
+       closeAllNodes() {
+         for (; this.closeNode(););
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L475-L495` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L104-L105) · [Before (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L475-L495)

```diff
-     }
-     const rD = new class {
-       constructor() {
-         this.state = void 0, this.listeners = new Set, this.statusRequest = new dD.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", uD, (DD => {
-           this.setStatus(DD)
-         }), (() => {
-           this.update({
-             status: null
-           })
-         })), this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), () => {
-           this.listeners.delete(DD)
-         }), this.state = {
-           picked: hD(),
-           status: null,
-           canBuySuperRank: null,
-           holdsSuperGems: null
- ... (5 more removed lines; see GitHub link above)
+       toJSON() {
+         return JSON.stringify(this.Yq, null, 4)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L497-L499` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L107-L108) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L497-L499)

```diff
-       isAnswering() {
-         var DD;
-         return this.state.picked && "ok" === (null === (DD = this.state.status) || void 0 === DD ? void 0 : DD.availability)
+       walk(II) {
+         return this.constructor._walk(II, this.Yq)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L501-L504` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L110-L111) · [Before (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L501-L504)

```diff
-       pe() {
-         UD.o.select(null), this.update({
-           picked: !0
-         })
+       static _walk(II, JI) {
+         return "string" === typeof JI ? II.addText(JI) : JI.children && (II.openNode(JI), JI.children.forEach((JI => this._walk(II, JI))), II.closeNode(JI)), II
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L506-L509` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L113-L116) · [Before (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L506-L509)

```diff
-       unpick() {
-         this.update({
-           picked: !1
-         })
+       static _collapse(II) {
+         "string" !== typeof II && II.children && (II.children.every((II => "string" === typeof II)) ? II.children = [II.children.join("")] : II.children.forEach((II => {
+           wI._collapse(II)
+         })))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L511-L516` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L118-L121) · [Before (L511-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L511-L516)

```diff
-       setStatus(DD) {
-         const JD = this.state.picked && qD(DD, this.state) && eD(DD.provider);
-         this.update({
-           status: DD,
-           picked: JD
-         })
+     }
+     class MI extends wI {
+       constructor(II) {
+         super(), this.options = II
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L518-L521` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L123-L124) · [Before (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L518-L521)

```diff
-       setCanBuySuperRank(DD) {
-         this.updateBuying({
-           canBuySuperRank: DD
-         })
+       addText(II) {
+         "" !== II && this.add(II)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L523-L526` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L126-L127) · [Before (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L523-L526)

```diff
-       setHoldsSuperGems(DD) {
-         this.updateBuying({
-           holdsSuperGems: DD
-         })
+       startScope(II) {
+         this.openNode(II)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L528-L538` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L129-L130) · [Before (L528-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L528-L538)

```diff
-       updateBuying(DD) {
-         const {
-           status: JD
-         } = this.state, FD = {
-           ...this.state,
-           ...DD
-         };
-         this.update({
-           ...DD,
-           picked: this.state.picked && (null === JD || qD(JD, FD))
-         })
+       endScope() {
+         this.closeNode()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L540-L541` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L132-L134) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L540-L541)

```diff
-       refresh(DD) {
-         return this.statusRequest.run(DD)
+       __addSublanguage(II, JI) {
+         const iI = II.root;
+         JI && (iI.scope = `language:${JI}`), this.add(iI)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L543-L551` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L136-L137) · [Before (L543-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L543-L551)

```diff
-       update(DD) {
-         this.state = {
-           ...this.state,
-           ...DD
-         };
-         try {
-           window.sessionStorage.setItem(jD, this.state.picked ? "1" : "0")
-         } catch {}
-         for (const JD of this.listeners) JD()
+       toHTML() {
+         return new EI(this, this.options).value()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L553-L575` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L139-L140) · [Before (L553-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L553-L575)

```diff
-     };
- 
-     function GD() {
-       const [DD, JD] = (0, kD.useState)(rD.getState);
-       return (0, kD.useEffect)((() => (JD(rD.getState()), rD.subscribe((() => {
-         JD(rD.getState())
-       })))), []), DD
-     }
-     const BD = "Get Hyper Rank to use Super Bot.xd.";
- 
-     function LD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       if (null === DD) return "Checking whether Super Bot.xd can answer for you\u2026";
-       switch (DD.availability) {
-         case "ok":
-           return null;
- ... (7 more removed lines; see GitHub link above)
+       finalize() {
+         return this.closeAllNodes(), !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L580-L600` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L145) · [Before (L580-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L580-L600)

```diff
-       return null !== DD && !DD.isSuper && "noUsageLeft" === DD.availability
-     }
- 
-     function fD(DD, JD) {
-       var FD;
-       let {
-         canBuySuperRank: kD,
-         holdsSuperGems: sD
-       } = JD;
-       return (!1 !== kD || !0 === sD) && (null !== (FD = null === DD || void 0 === DD ? void 0 : DD.usagePointsPerGem) && void 0 !== FD ? FD : 0) > 0
-     }
- 
-     function nD(DD, JD) {
-       return fD(DD, JD) && ("noUsageLeft" === DD.availability || "guest" === DD.availability || "tooNew" === DD.availability)
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       return II ? "string" === typeof II ? II : II.source : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L604` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L149) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L604)

```diff
-       return nD(DD.status, DD) || !0 === DD.canBuySuperRank && SD(DD.status)
+       return PI("(?=", II, ")")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L608` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L153) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L608)

```diff
-       return ID(DD) ? null : LD(DD.status)
+       return PI("(?:", II, ")*")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L612-L613` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L157) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L612-L613)

```diff
-       const JD = nD(DD.status, DD) ? null : LD(DD.status);
-       return null !== JD && void 0 !== JD ? JD : `Bloxd's better AI. ${DD.status?iD(DD.status):""}`.trim()
+       return PI("(?:", II, ")?")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L616-L617` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L160-L162) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L616-L617)

```diff
-     function ZD(DD) {
-       return null === DD.status || null === cD(DD) ? DD.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : DD.status.isSuper || "unavailable" === DD.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     function PI() {
+       for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+       return JI.map((II => uI(II))).join("")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L620-L621` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L165-L171) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L620-L621)

```diff
-     function VD(DD) {
-       return DD.picked && null === cD(DD)
+     function DI() {
+       for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+       const pI = function(II) {
+         const JI = II[II.length - 1];
+         return "object" === typeof JI && JI.constructor === Object ? (II.splice(II.length - 1, 1), JI) : {}
+       }(JI);
+       return "(" + (pI.capture ? "" : "?:") + JI.map((II => uI(II))).join("|") + ")"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L625` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L175) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L625)

```diff
-       return DD.picked && ID(DD)
+       return new RegExp(II.toString() + "|").exec("").length - 1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L628-L630` → after: `L179-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L179-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L179-L197) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L628-L630)

```diff
-     function TD(DD) {
-       const JD = DD.weeklyLeft < DD.minQuestionPoints ? 0 : DD.weeklyLeft;
-       return Math.round(JD + DD.bonusUsage)
+     function HI(II, JI) {
+       let {
+         joinWith: iI
+       } = JI, pI = 0;
+       return II.map((II => {
+         pI += 1;
+         const JI = pI;
+         let iI = uI(II),
+           rI = "";
+         for (; iI.length > 0;) {
+           const II = XI.exec(iI);
+           if (!II) {
+             rI += iI;
+             break
+           }
+           rI += iI.substring(0, II.index), iI = iI.substring(II.index + II[0].length), "\\" === II[0][0] && II[1] ? rI += "\\" + String(Number(II[1]) + JI) : (rI += II[0], "(" === II[0] && pI++)
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L633-L634` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L335-L336) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L633-L634)

```diff
-     function iD(DD) {
-       return `Usage left: ${TD(DD)}`
+     function SI(II, JI) {
+       "." === II.input[II.index - 1] && JI.ignoreMatch()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L638` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L340) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L638)

```diff
-       return DD <= JD ? null : `Limit resets in ${(0,xD.c)(Math.ceil((DD-JD)/6e4))}`
+       void 0 !== II.className && (II.scope = II.className, delete II.className)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L641-L643` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L343-L344) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L641-L643)

```diff
-     function KD(DD) {
-       const JD = Math.max(1, Math.ceil(DD / sD.l));
-       return 1 === JD ? "1 day" : `${JD} days`
+     function dI(II, JI) {
+       JI && II.beginKeywords && (II.Ax = "\\b(" + II.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", II.__beforeBegin = SI, II.keywords = II.keywords || II.beginKeywords, delete II.beginKeywords, void 0 === II.relevance && (II.relevance = 0))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L647-L648` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L347-L348) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L647-L648)

```diff
-     function YD(DD) {
-       return ED.includes(DD)
+     function aI(II, JI) {
+       Array.isArray(II.illegal) && (II.illegal = DI(...II.illegal))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L651-L658` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L351-L354) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L651-L658)

```diff
-     function MD(DD) {
-       switch (DD) {
-         case "busy":
-           return "Super Bot.xd is busy right now.";
-         case "tooLong":
-           return "That message is too big for your Super Bot.xd usage.";
-         case "tooLarge":
-           return "That request is too large for Super Bot.xd."
+     function OI(II, JI) {
+       if (II.match) {
+         if (II.Ax || II.end) throw new Error("begin & end are not supported with match");
+         II.Ax = II.match, delete II.match
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L663-L685` → after: `L359-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L359-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L359-L374) · [Before (L663-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L663-L685)

```diff
-       const FD = "unavailable" === DD ? LD(JD) : null;
-       return FD ? `${FD} Bot.xd is answering instead.` : "Super Bot.xd couldn't answer, so Bot.xd is answering this one."
-     }
-   },
-   55646: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => pD,
-       E: () => uD,
-       e: () => tD,
-       h: () => eD,
-       j: () => dD,
-       n: () => jD,
-       o: () => BD,
-       p: () => rD,
-       t: () => GD,
-       w: () => zD,
- ... (7 more removed lines; see GitHub link above)
+       void 0 === II.relevance && (II.relevance = 1)
+     }
+     const RI = (II, JI) => {
+         if (!II.beforeMatch) return;
+         if (II.starts) throw new Error("beforeMatch cannot be used with starts");
+         const iI = Object.assign({}, II);
+         Object.keys(II).forEach((JI => {
+           delete II[JI]
+         })), II.keywords = iI.keywords, II.Ax = PI(iI.beforeMatch, xI(iI.Ax)), II.starts = {
+           relevance: 0,
+           contains: [Object.assign(iI, {
+             endsParent: !0
+           })]
+         }, II.relevance = 0, delete iI.beforeMatch
+       },
+       QI = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L688-L692` → after: `L377-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L377-L388) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L688-L692)

```diff
-       return sD().isCallExpression(DD) && sD().isPropertyAccessExpression(DD.expression) && "api" === DD.expression.expression.getText(JD)
-     }
- 
-     function uD(DD) {
-       return (null !== DD && void 0 !== DD && DD.isUnion() ? DD.types : DD ? [DD] : []).filter((DD => DD.isStringLiteral())).map((DD => DD.value))
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
+       const pI = Object.create(null);
+       return "string" === typeof II ? rI(iI, II.split(" ")) : Array.isArray(II) ? rI(iI, II) : Object.keys(II).forEach((function(iI) {
+         Object.assign(pI, UI(II[iI], JI, iI))
+       })), pI;
+ 
+       function rI(II, iI) {
+         JI && (iI = iI.map((II => II.toLowerCase()))), iI.forEach((function(JI) {
+           const iI = JI.split("|");
+           pI[iI[0]] = [II, lI(iI[0], iI[1])]
+         }))
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L696-L702` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L392-L394) · [Before (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L696-L702)

```diff
-       var FD;
-       const kD = DD.getPropertiesOfType(DD.getNonNullableType(JD)),
-         sD = null !== (FD = kD.find((DD => "color" === DD.name))) && void 0 !== FD ? FD : kD[0];
-       if (!sD) return;
-       const UD = DD.typeToString(DD.getNonNullableType(DD.getTypeOfSymbol(sD))),
-         xD = "color" === sD.name ? '"red"' : UD.includes("number") ? "1" : "boolean" === UD ? "true" : '"..."';
-       return `{ ${sD.name}: ${xD} }`
+       return JI ? Number(JI) : function(II) {
+         return QI.includes(II.toLowerCase())
+       }(II) ? 0 : 1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L705-L707` → after: `L409-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L409-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L409-L417) · [Before (L705-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L705-L707)

```diff
-     function zD(DD) {
-       const JD = DD.replace(/\s+/g, " ");
-       return JD.length > 40 ? `${JD.slice(0,37)}...` : JD
+     function iJ(II, JI, iI) {
+       let {
+         key: pI
+       } = iI, rI = 0;
+       const mI = II[pI],
+         EI = {},
+         gI = {};
+       for (let wI = 1; wI <= JI.length; wI++) gI[wI + rI] = mI[wI], EI[wI + rI] = !0, rI += LI(JI[wI - 1]);
+       II[pI] = gI, II[pI]._emit = EI, II[pI]._multi = !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L711-L737` → after: `L421-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L421-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L421-L449) · [Before (L711-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L711-L737)

```diff
-       return DD.isUnion() ? DD.types.every((DD => 0 !== (DD.flags & sD().TypeFlags.Object))) : 0 !== (DD.flags & sD().TypeFlags.Object)
-     }
- 
-     function tD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kD = DD.getNonNullableType(JD);
-       if (kD.isUnion()) {
-         const JD = [...new Set(kD.types.map((JD => tD(DD, JD, FD))))];
-         return JD.length > xD ? `${JD.slice(0,xD).join(" or ")} or ...` : JD.join(" or ")
-       }
-       if (kD.isStringLiteral()) return `"${kD.value}"`;
-       if (kD.isNumberLiteral()) return `${kD.value}`;
-       if (kD.flags & sD().TypeFlags.StringLike) return "text";
-       if (kD.flags & sD().TypeFlags.NumberLike) return "a number";
-       if (kD.flags & sD().TypeFlags.BooleanLike) return "true or false";
-       if (DD.isTupleType(kD)) {
- ... (11 more removed lines; see GitHub link above)
+       ! function(II) {
+         II.scope && "object" === typeof II.scope && null !== II.scope && (II.beginScope = II.scope, delete II.scope)
+       }(II), "string" === typeof II.beginScope && (II.beginScope = {
+           _wrap: II.beginScope
+         }), "string" === typeof II.endScope && (II.endScope = {
+           _wrap: II.endScope
+         }),
+         function(II) {
+           if (Array.isArray(II.Ax)) {
+             if (II.skip || II.excludeBegin || II.returnBegin) throw zI("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), JJ;
+             if ("object" !== typeof II.beginScope || null === II.beginScope) throw zI("beginScope must be object"), JJ;
+             iJ(II, II.Ax, {
+               key: "beginScope"
+             }), II.Ax = HI(II.Ax, {
+               joinWith: ""
+             })
+ ... (13 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L740-L785` → after: `L452-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L452-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L452-L546) · [Before (L740-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L740-L785)

```diff
-     function eD(DD, JD, FD) {
-       const kD = (JD, FD) => DD.isTypeAssignableTo(JD, FD) || eD(DD, JD, FD),
-         UD = JD => DD.getTypeArguments(JD)[0];
-       if ("string | number" === DD.typeToString(JD)) return !0;
-       if (JD.isUnion() && !(JD.flags & sD().TypeFlags.Boolean)) return JD.types.every((DD => kD(DD, FD)));
-       const xD = DD.getNonNullableType(FD);
-       return (xD.isUnion() ? xD.types : [xD]).some((FD => DD.isTupleType(FD) ? DD.isArrayType(JD) && DD.getTypeArguments(FD).every((DD => kD(UD(JD), DD))) : DD.isArrayType(FD) ? DD.isArrayType(JD) && kD(UD(JD), UD(FD)) : FD.flags & (sD().TypeFlags.Object | sD().TypeFlags.Intersec … [truncated]
-         var UD;
-         if (DD.getTypeOfSymbol(JD).flags & sD().TypeFlags.Undefined) return !0;
-         const xD = FD.getProperty(JD.name),
-           dD = xD ? DD.getTypeOfSymbol(xD) : null === (UD = DD.getIndexInfoOfType(FD, sD().IndexKind.String)) || void 0 === UD ? void 0 : UD.type;
-         return void 0 !== dD && kD(DD.getTypeOfSymbol(JD), dD)
-       })) : FD.isNumberLiteral() && JD.flags === sD().TypeFlags.Number || FD.isStringLiteral() && JD.flags === sD().TypeFlags.String))
-     }
- 
-     function yD(DD, JD) {
- ... (30 more removed lines; see GitHub link above)
+     function rJ(II) {
+       function JI(JI, iI) {
+         return new RegExp(uI(JI), "m" + (II.case_insensitive ? "i" : "") + (II.unicodeRegex ? "u" : "") + (iI ? "g" : ""))
+       }
+       class iI {
+         constructor() {
+           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
+         }
+         addRule(II, JI) {
+           JI.position = this.position++, this.matchIndexes[this.matchAt] = JI, this.regexes.push([JI, II]), this.matchAt += LI(II) + 1
+         }
+         compile() {
+           0 === this.regexes.length && (this.exec = () => null);
+           const II = this.regexes.map((II => II[1]));
+           this.matcherRe = JI(HI(II, {
+             joinWith: "|"
+ ... (79 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L789-L794` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L550) · [Before (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L789-L794)

```diff
-       let JD = DD;
-       for (; sD().isParenthesizedExpression(JD.parent) || sD().isArrayLiteralExpression(JD.parent) || sD().isSpreadElement(JD.parent) || sD().isSpreadAssignment(JD.parent) || sD().isShorthandPropertyAssignment(JD.parent) || sD().isPropertyAssignment(JD.parent) && JD.parent.initia … [truncated]
-       const {
-         parent: FD
-       } = JD;
-       return sD().isBinaryExpression(FD) && FD.left === JD && FD.operatorToken.kind >= sD().SyntaxKind.FirstAssignment && FD.operatorToken.kind <= sD().SyntaxKind.LastAssignment || (sD().isForOfStatement(FD) || sD().isForInStatement(FD)) && FD.initializer === JD || (sD().isPrefix … [truncated]
+       return !!II && (II.endsWithParent || mJ(II.starts))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L796-L805` → after: `L552-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L552-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L552-L555) · [Before (L796-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L796-L805)

```diff
- 
-     function BD(DD, JD, FD, kD) {
-       var UD, xD;
-       if (!JD || "ItemAttributes" !== (null === (UD = kD.getNonNullableType(JD).aliasSymbol) || void 0 === UD ? void 0 : UD.name)) return !1;
-       if (rD(DD, FD)) return !0;
-       const dD = sD().isIdentifier(DD) ? kD.getSymbolAtLocation(DD) : void 0,
-         uD = 1 === (null === dD || void 0 === dD || null === (xD = dD.declarations) || void 0 === xD ? void 0 : xD.length) ? dD.declarations[0] : void 0;
-       if (!uD || !sD().isVariableDeclaration(uD) || !rD(uD.initializer, FD)) return !1;
-       const pD = DD => sD().isIdentifier(DD) && GD(DD) && kD.getSymbolAtLocation(DD) === dD || !0 === sD().forEachChild(DD, pD);
-       return 0 !== (uD.parent.flags & sD().NodeFlags.Const) || !pD(FD)
+     class EJ extends Error {
+       constructor(II, JI) {
+         super(II), this.name = "HTMLInjectionError", this.html = JI
+       }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L807-L819` → after: `L557-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L557-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L557-L579) · [Before (L807-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L807-L819)

```diff
- 
-     function LD(DD, JD) {
-       const FD = new Set,
-         kD = UD => {
-           if (dD(UD, DD)) {
-             var xD, uD;
-             const kD = null !== (xD = null === (uD = JD.getResolvedSignature(UD)) || void 0 === uD ? void 0 : uD.getParameters()) && void 0 !== xD ? xD : [];
-             UD.arguments.forEach(((sD, xD) => {
-               const dD = kD[xD];
-               dD && BD(sD, JD.getTypeOfSymbol(dD), DD, JD) && FD.add(`${UD.expression.getText(DD)} can't take api.createEnchantmentAttributesForItem(...) as ${dD.name} (value ${xD+1}): put it in { customAttributes: ... }, or it throws when that line runs.`)
-             }))
-           }
-           sD().forEachChild(UD, kD)
+     const gJ = pI,
+       wJ = rI,
+       MJ = Symbol("nomatch"),
+       uJ = function(II) {
+         const pI = Object.create(null),
+           rI = Object.create(null),
+           mI = [];
+         let EI = !0;
+         const gI = "Could not find the language '{}', did you forget to load/include a language module?",
+           wI = {
+             disableAutodetect: !0,
+             name: "Plain text",
+             contains: []
+           };
+         let uI = {
+           ignoreUnescapedHTML: !1,
+ ... (7 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L842-L848` → after: `L582-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L582-L584) · [Before (L842-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L842-L848)

```diff
-     function uD(DD, JD) {
-       const FD = [],
-         kD = UD => {
-           sD().isCallExpression(UD) && UD.expression.getText(DD) === JD && FD.push(UD), sD().forEachChild(UD, kD)
-         };
-       return kD(DD), FD
-     }
+         function LI(II) {
+           return uI.noHighlightRe.test(II)
+         }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L850-L872` → after: `L586-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L586-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L586-L620) · [Before (L850-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L850-L872)

```diff
-     function pD(DD, JD, FD, kD) {
-       const UD = (0, xD.i)(DD).file,
-         dD = (DD, JD) => {
-           const FD = sD().isStringLiteral(DD) ? DD.getText(UD)[0] : "";
-           return {
-             from: DD.getStart(UD),
-             to: DD.getEnd(),
-             text: `${FD}${JD}${FD}`
-           }
-         },
-         pD = [],
-         zD = (DD, JD) => {
-           if (sD().isPropertyAssignment(DD) || sD().isShorthandPropertyAssignment(DD)) {
-             const {
-               name: UD
-             } = DD;
- ... (7 more removed lines; see GitHub link above)
+         function XI(II, JI, iI) {
+           let pI = "",
+             rI = "";
+           "object" === typeof JI ? (pI = II, iI = JI.ignoreIllegals, rI = JI.language) : (IJ("10.7.0", "highlight(lang, code, ...args) has been deprecated."), IJ("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), rI … [truncated]
+           const mI = {
+             code: pI,
+             language: rI
+           };
+           CI("before:highlight", mI);
+           const EI = mI.result ? mI.result : HI(mI.language, mI.code, iI);
+           return EI.code = mI.code, CI("after:highlight", EI), EI
+         }
+ 
+         function HI(II, JI, rI, mI) {
+           const wI = Object.create(null);
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L893-L906` → after: `L626-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L626-L636) · [Before (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L893-L906)

```diff
-     function zD(DD, JD, FD) {
-       const kD = (0, xD.i)(DD).file,
-         UD = uD(kD, JD).flatMap((DD => {
-           const JD = DD.arguments,
-             UD = JD.at(-1);
-           return JD.length !== FD || (null === UD || void 0 === UD ? void 0 : UD.kind) !== sD().SyntaxKind.NullKeyword ? [] : [{
-             from: FD > 1 ? JD[FD - 2].getEnd() : UD.getStart(kD),
-             to: UD.getEnd(),
-             text: ""
-           }]
-         }));
-       return (0, xD.c)(DD, UD)
-     }
-     const jD = new Set(["nameTagInfo"]);
+           function xI() {
+             null != CI.subLanguage ? function() {
+               if ("" === AI) return;
+               let II = null;
+               if ("string" === typeof CI.subLanguage) {
+                 if (!pI[CI.subLanguage]) return void NI.addText(AI);
+                 II = HI(CI.subLanguage, AI, !0, FI[CI.subLanguage]), FI[CI.subLanguage] = II._top
+               } else II = qI(AI, CI.subLanguage.length ? CI.subLanguage : null);
+               CI.relevance > 0 && (VI += II.relevance), NI.__addSublanguage(II._emitter, II.language)
+             }() : MI(), AI = ""
+           }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L908-L911` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L638-L640) · [Before (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L908-L911)

```diff
-     function tD(DD, JD) {
-       const FD = DD.arguments[DD.arguments.indexOf(JD) - 1];
-       return void 0 !== FD && sD().isStringLiteralLike(FD) && jD.has(FD.text)
-     }
+           function kI(II, JI) {
+             "" !== II && (NI.startScope(JI), NI.addText(II), NI.endScope())
+           }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L913-L915` → after: `L642-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L642-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L642-L654) · [Before (L913-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L913-L915)

```diff
-     function eD(DD) {
-       return DD.elements.length > 0 && DD.elements.every(yD)
-     }
+           function eI(II, JI) {
+             let iI = 1;
+             const pI = JI.length - 1;
+             for (; iI <= pI;) {
+               if (!II._emit[iI]) {
+                 iI++;
+                 continue
+               }
+               const pI = KI.classNameAliases[II[iI]] || II[iI],
+                 rI = JI[iI];
+               pI ? kI(rI, pI) : (AI = rI, MI(), AI = ""), iI++
+             }
+           }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L917-L922` → after: `L656-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L656-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L656-L662) · [Before (L917-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L917-L922)

```diff
-     function yD(DD) {
-       if (sD().isStringLiteralLike(DD)) return !0;
-       if (!sD().isObjectLiteralExpression(DD)) return !1;
-       const JD = DD.properties.map(xD.j);
-       return (JD.includes("str") || JD.includes("icon")) && JD.every((DD => "str" === DD || "icon" === DD || "style" === DD))
-     }
+           function PI(II, JI) {
+             return II.scope && "string" === typeof II.scope && NI.openNode(KI.classNameAliases[II.scope] || II.scope), II.beginScope && (II.beginScope._wrap ? (kI(AI, KI.classNameAliases[II.beginScope._wrap] || II.beginScope._wrap), AI = "") : II.beginScope._multi && (eI(II.begin … [truncated]
+               parent: {
+                 value: CI
+               }
+             }), CI
+           }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L924-L934` → after: `L664-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L664-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L664-L796) · [Before (L924-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L924-L934)

```diff
-     function hD(DD, JD, FD) {
-       const kD = (0, xD.i)(DD).file,
-         UD = uD(kD, JD).flatMap((DD => DD.arguments.flatMap((JD => sD().isArrayLiteralExpression(JD) && tD(DD, JD) && (0, dD.w)(JD.getText(kD)) === FD ? [JD] : []))));
-       return UD.every(eD) ? (0, xD.c)(DD, UD.map((DD => ({
-         from: DD.getStart(kD),
-         to: DD.getEnd(),
-         text: `{ content: ${DD.getText(kD)} }`
-       })))) : DD
-     }
-     const rD = ["api.setTargetedPlayerSettingForEveryone", "api.setEveryoneSettingForPlayer", "api.setOtherEntitySetting"],
-       GD = /^(?:id|pid|eid|[a-z][a-zA-Z0-9]*(?:Id|ID))$/;
+           function DI(II, JI, pI) {
+             let rI = function(II, JI) {
+               const iI = II && II.exec(JI);
+               return iI && 0 === iI.index
+             }(II.endRe, pI);
+             if (rI) {
+               if (II["on:end"]) {
+                 const pI = new iI(II);
+                 II["on:end"](JI, pI), pI.isMatchIgnored && (rI = !1)
+               }
+               if (rI) {
+                 for (; II.endsParent && II.parent;) II = II.parent;
+                 return II
+               }
+             }
+             if (II.endsWithParent) return DI(II.parent, JI, pI)
+ ... (117 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L936-L942` → after: `L798-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L798-L799) · [Before (L936-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L936-L942)

```diff
-     function BD(DD, JD, FD) {
-       if (!DD.includes("entityName")) return DD;
-       const kD = (0, UD.l)(DD, FD),
-         dD = rD.flatMap((DD => uD(kD, DD).flatMap((DD => DD.arguments.flatMap((FD => !tD(DD, FD) || JD.includes(FD.getText(kD)) ? [] : sD().isObjectLiteralExpression(FD) ? FD.properties.flatMap((DD => {
-           const JD = (0, xD.j)(DD);
-           return !sD().isPropertyAssignment(DD) || "content" !== JD && "subtitle" !== JD ? [] : [DD.initializer]
-         })) : [FD])))))).flatMap((DD => sD().isArrayLiteralExpression(DD) ? DD.elements.flatMap((DD => {
+         function qI(II, JI) {
+           JI = JI || uI.languages || Object.keys(pI);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L944-L995` → after: `L801-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L801-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L801-L823) · [Before (L944-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L944-L995)

```diff
-             if (!sD().isObjectLiteralExpression(DD)) return;
-             const JD = DD.properties.map(xD.j),
-               FD = new Set(JD).size === JD.length && JD.every((DD => "entityName" === DD || "style" === DD)),
-               kD = DD.properties.find((DD => "entityName" === (0, xD.j)(DD)));
-             return FD && kD && sD().isPropertyAssignment(kD) ? kD : void 0
-           }(DD);
-           if (!JD) return [];
-           const FD = JD.initializer,
-             UD = sD().isIdentifier(FD) ? FD : sD().isPropertyAccessExpression(FD) ? FD.name : void 0,
-             dD = void 0 !== UD && sD().isIdentifier(UD) && GD.test(UD.text),
-             uD = sD().isStringLiteralLike(FD),
-             pD = FD.getText(kD),
-             zD = dD ? `api.getEntityName(${pD})` : pD,
-             jD = JD.name.getText(kD);
-           return [{
-             from: JD.getStart(kD),
- ... (36 more removed lines; see GitHub link above)
+               const JI = {
+                 value: gJ(II),
+                 illegal: !1,
+                 relevance: 0,
+                 _top: wI,
+                 _emitter: new uI.__emitter(uI)
+               };
+               return JI._emitter.addText(II), JI
+             }(II),
+             rI = JI.filter(yI).filter(nI).map((JI => HI(JI, II, !1)));
+           rI.unshift(iI);
+           const mI = rI.sort(((II, JI) => {
+               if (II.relevance !== JI.relevance) return JI.relevance - II.relevance;
+               if (II.language && JI.language) {
+                 if (yI(II.language).supersetOf === JI.language) return 1;
+                 if (yI(JI.language).supersetOf === II.language) return -1
+ ... (7 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L997-L999` → after: `L825-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L825-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L825-L868) · [Before (L997-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L997-L999)

```diff
-     function fD(DD, JD) {
-       return sD().isIdentifier(DD) ? DD.text === JD : DD.elements.some((DD => !sD().isOmittedExpression(DD) && fD(DD.name, JD)))
-     }
+         function hI(II) {
+           let JI = null;
+           const iI = function(II) {
+             let JI = II.className + " ";
+             JI += II.parentNode ? II.parentNode.className : "";
+             const iI = uI.languageDetectRe.exec(JI);
+             if (iI) {
+               const JI = yI(iI[1]);
+               return JI || (BI(gI.replace("{}", iI[1])), BI("Falling back to no-highlight mode for this block.", II)), JI ? iI[1] : "no-highlight"
+             }
+             return JI.split(/\s+/).find((II => LI(II) || yI(II)))
+           }(II);
+           if (LI(iI)) return;
+           if (CI("before:highlightElement", {
+               el: II,
+               language: iI
+ ... (28 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1001-L1009` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L870-L875) · [Before (L1001-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1001-L1009)

```diff
-     function nD(DD, JD) {
-       for (const kD of DD) {
-         var FD;
-         if (sD().isVariableStatement(kD)) {
-           const DD = kD.declarationList.declarations.find((DD => fD(DD.name, JD)));
-           if (DD) return sD().isIdentifier(DD.name) ? DD : "other"
-         } else if ((sD().isFunctionDeclaration(kD) || sD().isClassDeclaration(kD)) && (null === (FD = kD.name) || void 0 === FD ? void 0 : FD.text) === JD) return "other"
-       }
-     }
+         function KI() {
+           if ("loading" === document.readyState) return ZI || window.addEventListener("DOMContentLoaded", (function() {
+             KI()
+           }), !1), void(ZI = !0);
+           document.querySelectorAll(uI.cssSelector).forEach(hI)
+         }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1011-L1016` → after: `L877-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L877-L879) · [Before (L1011-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1011-L1016)

```diff
-     function qD(DD) {
-       const {
-         parent: JD
-       } = DD;
-       return (sD().isPropertyAccessExpression(JD) || sD().isPropertyAssignment(JD) || sD().isMethodDeclaration(JD) || sD().isPropertyDeclaration(JD) || sD().isGetAccessorDeclaration(JD) || sD().isSetAccessorDeclaration(JD)) && JD.name === DD || sD().isBindingElement(JD) && JD.pro … [truncated]
-     }
+         function yI(II) {
+           return II = (II || "").toLowerCase(), pI[II] || pI[rI[II]]
+         }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1018-L1027` → after: `L881-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L881-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L881-L887) · [Before (L1018-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1018-L1027)

```diff
-     function ID(DD, JD, FD, kD) {
-       let UD, xD;
-       for (let eD = DD; !UD; eD = eD.parent) {
-         if (sD().isFunctionLike(eD) || sD().isSourceFile(eD)) return;
-         const JD = sD().isForStatement(eD) || sD().isForInStatement(eD) || sD().isForOfStatement(eD) ? eD.initializer : void 0;
-         if (void 0 !== JD && sD().isVariableDeclarationList(JD) && JD.declarations.some((JD => fD(JD.name, DD.text))) || sD().isCatchClause(eD) && void 0 !== eD.variableDeclaration && fD(eD.variableDeclaration.name, DD.text)) return;
-         if (sD().isBlock(eD) || sD().isCaseClause(eD) || sD().isDefaultClause(eD)) {
-           const JD = nD(eD.statements, DD.text);
-           if ("other" === JD || JD && !sD().isBlock(eD)) return;
-           JD && sD().isBlock(eD) && (UD = eD, xD = JD)
+         function cI(II, JI) {
+           let {
+             languageName: iI
+           } = JI;
+           "string" === typeof II && (II = [II]), II.forEach((II => {
+             rI[II.toLowerCase()] = iI
+           }))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1054-L1064` → after: `L890-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L890-L892) · [Before (L1054-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1054-L1064)

```diff
-     function cD(DD, JD, FD) {
-       const kD = SD.get(JD);
-       if (void 0 === kD) return DD;
-       const UD = (0, xD.i)(DD).file,
-         dD = new Set;
-       for (const xD of uD(UD, JD)) {
-         const uD = xD.arguments[kD];
-         if (uD && sD().isIdentifier(uD) && uD.text === FD) {
-           const FD = ID(uD, UD, JD, kD);
-           if (!FD) return DD;
-           dD.add(FD)
+         function nI(II) {
+           const JI = yI(II);
+           return JI && !JI.disableAutodetect
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1074-L1083` → after: `L895-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L895-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L895-L966) · [Before (L1074-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1074-L1083)

```diff
-     function CD(DD, JD, FD) {
-       const kD = (0, xD.i)(DD).file,
-         UD = new Set,
-         pD = new Set,
-         zD = DD => {
-           const JD = sD().isVariableDeclaration(DD) || sD().isParameter(DD) || sD().isBindingElement(DD) || sD().isFunctionDeclaration(DD) || sD().isClassDeclaration(DD) ? DD.name : void 0;
-           if (JD && sD().isIdentifier(JD)) {
-             (sD().isVariableDeclaration(DD) && (0, dD.p)(DD.initializer, kD) ? UD : pD).add(JD.text)
-           } else sD().isIdentifier(DD) && (0, dD.t)(DD) && pD.add(DD.text);
-           sD().forEachChild(DD, zD)
+         function CI(II, JI) {
+           const iI = II;
+           mI.forEach((function(II) {
+             II[iI] && II[iI](JI)
+           }))
+         }
+         Object.assign(II, {
+           highlight: XI,
+           highlightAuto: qI,
+           highlightAll: KI,
+           highlightElement: hI,
+           highlightBlock: function(II) {
+             return IJ("10.7.0", "highlightBlock will be removed entirely in v12.0"), IJ("10.7.0", "Please use highlightElement now."), hI(II)
+           },
+           configure: function(II) {
+             uI = wJ(uI, II)
+ ... (56 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1085-L1096` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L968-L972) · [Before (L1085-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1085-L1096)

```diff
-       zD(kD);
-       for (const sD of pD) UD.delete(sD);
-       const jD = uD(kD, JD).flatMap((DD => {
-         const JD = DD.arguments[FD - 1];
-         return JD && ((0, dD.p)(JD, kD) || sD().isIdentifier(JD) && UD.has(JD.text)) ? [{
-           from: JD.getStart(kD),
-           to: JD.getEnd(),
-           text: `{ customAttributes: ${JD.getText(kD)} }`
-         }] : []
-       }));
-       return (0, xD.c)(DD, jD)
-     }
+         for (const iI in tI) "object" === typeof tI[iI] && JI(tI[iI]);
+         return Object.assign(II, tI), II
+       },
+       xJ = uJ({});
+     xJ.newInstance = () => uJ({}), II.exports = xJ, xJ.HighlightJS = xJ, xJ.default = xJ
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1098` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L974) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1098)

```diff
-   9403: (DD, JD, FD) => {
+   7764: (II, JI, iI) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1100` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L976) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1100)

```diff
-       b: () => sD
+       d: () => pI
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1102-L1119` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L978) · [Before (L1102-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1102-L1119)

```diff
-     var kD = FD(1349);
- 
-     function sD(DD) {
-       let {
-         href: JD,
-         children: FD
-       } = DD;
-       return (0, kD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: JD,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FD, " ", (0, kD.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
- ... (2 more removed lines; see GitHub link above)
+     const pI = iI(7768)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1121-L1127` → after: `L980-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/117.js#L980-L982) · [Before (L1121-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/117.js#L1121-L1127)

```diff
-   55785: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       WorldCodeAiModelList: () => qD,
-       WorldCodeAiModelRow: () => nD,
-       dismissSuperBotXdNotice: () => cD,
-       pickSuperBotXd: () => CD,
-       scrollKeyNameToTop: () => LD
+   7774: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => xI
```
