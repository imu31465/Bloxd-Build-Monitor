# Changed — Bundle Modifications Report (Part 073 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `73 / 134` (**376** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 072](part-072.md) · [Part 074 →](part-074.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/94.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/94.js` (4977 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8)

#### 2499. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19120-L19126` → after: `L18825-L18831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18825-L18831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18825-L18831) · [Before (L19120-L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19120-L19126)

```diff
-             const oF = (0, nF.j)(HF);
-             if (!oF) return console.error(`Pre-reconstructed GLB for ${FF} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const vF = (0, nF.j)(jF);
-             if (!vF) return console.error(`GLB for ${FF} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
-             const WF = (0, nF.c)(oF.base64),
-               tF = (0, dF.h)(pF, vF.base64);
-             if ((0, dF.w)(WF) !== tF) return console.error(`Stale pre-reconstructed model for ${FF} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+             const pV = (0, QV.n)(tV);
+             if (!pV) return console.error(`Pre-reconstructed GLB for ${VV} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const fV = (0, QV.n)(XV);
+             if (!fV) return console.error(`GLB for ${VV} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const IV = (0, QV.e)(pV.base64),
+               SV = (0, BV.k)(PV, fV.base64);
+             if ((0, BV.y)(IV) !== SV) return console.error(`Stale pre-reconstructed model for ${VV} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 2500. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19135` → after: `L18840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18840) · [Before (L19135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19135)

```diff
-       await (0, lj.r)(`lifeform ${FF} materials`);
+       await (0, LX.u)(`lifeform ${VV} materials`);
```

#### 2501. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19146` → after: `L18851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18851) · [Before (L19146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19146)

```diff
-       if (!(0, VF.P)(WF.getArmourMetadata)) {
+       if (!(0, vV.K)(IV.getArmourMetadata)) {
```

#### 2502. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19153` → after: `L18858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18858) · [Before (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19153)

```diff
-           return (0, Fj.d)({
+           return (0, VX.b)({
```

#### 2503. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19155` → after: `L18860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18860) · [Before (L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19155)

```diff
-             CZ: pF,
+             RT: PV,
```

#### 2504. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19157` → after: `L18862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18862) · [Before (L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19157)

```diff
-               transparencyMode: vj.c.MATERIAL_OPAQUE,
+               transparencyMode: fX.b.MATERIAL_OPAQUE,
```

#### 2505. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19162` → after: `L18867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18867) · [Before (L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19162)

```diff
-                 samplingMode: tj.i.nearest,
+                 samplingMode: SX.h.nearest,
```

#### 2506. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19172` → after: `L18877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18877) · [Before (L19172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19172)

```diff
-               (0, Kj.q)(FF, kF.d, {
+               (0, gX.p)(VV, xV.c, {
```

#### 2507. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19174` → after: `L18879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18879) · [Before (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19174)

```diff
-               }), (0, rF.d)(FF, (0, AF.g)().mq), (0, NF.b)(FF), (0, Kj.q)(FF, PF.h), (0, Kj.L)(FF)
+               }), (0, yV.e)(VV, (0, hV.f)().Fc), (0, mV.d)(VV), (0, gX.p)(VV, HV.g), (0, gX.I)(VV)
```

#### 2508. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19178` → after: `L18883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18883) · [Before (L19178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19178)

```diff
-         }(`${FF}ArmourMaterial`, pF, jF), QF = pF.textureOffsets, mF = pF.isArmourVisibleByDefault
+         }(`${VV}ArmourMaterial`, PV, XV), FV = PV.textureOffsets, KV = PV.isArmourVisibleByDefault
```

#### 2509. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19180` → after: `L18885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18885) · [Before (L19180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19180)

```diff
-       const IF = (0, hF.b)(tF);
+       const rV = (0, UV.c)(SV);
```

#### 2510. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19182` → after: `L18887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18887) · [Before (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19182)

```diff
-         const oF = await (0, jj.e)(pF, HF, {}).catch((FF => (console.error(`Failed to parse pre-reconstructed model for ${jF} - falling back to runtime reconstruction.`, FF, ...null !== FF && void 0 !== FF && FF.innerError ? [FF.innerError] : []), null)));
+         const pV = await (0, XX.e)(PV, tV, {}).catch((VV => (console.error(`Failed to parse pre-reconstructed model for ${XV} - falling back to runtime reconstruction.`, VV, ...null !== VV && void 0 !== VV && VV.innerError ? [VV.innerError] : []), null)));
```

#### 2511. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19184-L19186` → after: `L18889-L18891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18889-L18891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18889-L18891) · [Before (L19184-L19186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19184-L19186)

```diff
-         await (0, lj.r)(`lifeform ${FF} model`), oF.addAllToScene();
-         const vF = (0, Hj.i)(oF, HF);
-         if (!vF) return oF.dispose(), console.error(`Corrupt pre-reconstructed model for ${jF} (no __root__) - falling back to runtime reconstruction.`), null;
+         await (0, LX.u)(`lifeform ${VV} model`), pV.addAllToScene();
+         const fV = (0, tX.h)(pV, tV);
+         if (!fV) return pV.dispose(), console.error(`Corrupt pre-reconstructed model for ${XV} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 2512. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19193` → after: `L18898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18898) · [Before (L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19193)

```diff
-         await (0, lj.r)(`lifeform ${FF} model`), TF = IF ? Hj.h.reconstructModel(pF, IF.reconstructionSchema, jF, qF) : {
+         await (0, LX.u)(`lifeform ${VV} model`), dV = rV ? tX.f.reconstructModel(PV, rV.reconstructionSchema, XV, cV) : {
```

#### 2513. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19198-L19199` → after: `L18903-L18904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18903-L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18903-L18904) · [Before (L19198-L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19198-L19199)

```diff
-       await (0, lj.r)(`lifeform ${FF} meshes`);
-       const LF = (0, AF.g)(),
+       await (0, LX.u)(`lifeform ${VV} meshes`);
+       const aV = (0, hV.f)(),
```

#### 2514. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19201` → after: `L18906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18906) · [Before (L19201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19201)

```diff
-           mq: xF
+           Fc: iV
```

#### 2515. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19203-L19204` → after: `L18908-L18909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18908-L18909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18908-L18909) · [Before (L19203-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19203-L19204)

```diff
-         fF = xF.fn,
-         UF = vF || !xF.Zs;
+         zV = iV.pN,
+         qV = fV || !iV.ST;
```

#### 2516. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19207-L19208` → after: `L18912-L18913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18912-L18913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18912-L18913) · [Before (L19207-L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19207-L19208)

```diff
-         const FF = (0, SF.i)(oF) ? XF : null !== (eF = null !== iF && void 0 !== iF && iF.includes(oF.name) ? YF : null) && void 0 !== eF ? eF : OF;
-         FF && UF && (vF ? jF.ZvF(oF, !1) : xF.qB(oF)), (0, dF.o)(oF) || (0, dF.u)(oF, 1 / 512), oF.pB(), oF.material = FF, oF.sideOrientation = vj.c.CounterClockWiseSideOrientation, (0, Wj.h)(oF) ? null !== lF && void 0 !== lF && lF.includes(oF.name) && (oF.noSunShadowVertices =  … [truncated]
+         const VV = (0, NV.h)(pV) ? OV : null !== (GV = null !== kV && void 0 !== kV && kV.includes(pV.name) ? EV : null) && void 0 !== GV ? GV : lV;
+         VV && qV && (fV ? XV.YfV(pV, !1) : iV.vN(pV)), (0, BV.o)(pV) || (0, BV.u)(pV, 1 / 512), pV.kN(), pV.material = VV, pV.sideOrientation = fX.b.CounterClockWiseSideOrientation, (0, IX.e)(pV) ? null !== LV && void 0 !== LV && LV.includes(pV.name) && (pV.noSunShadowVertices =  … [truncated]
```

#### 2517. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19211` → after: `L18916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18916) · [Before (L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19211)

```diff
-         ((0, Wj.h)(oF) ? !oF.material : !oF.TE().meshes.includes(oF)) && 0 === oF.getChildMeshes().length && oF.gR(!1)
+         ((0, IX.e)(pV) ? !pV.material : !pV.xJ().meshes.includes(pV)) && 0 === pV.getChildMeshes().length && pV.bC(!1)
```

#### 2518. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19217` → after: `L18922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18922) · [Before (L19217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19217)

```diff
-           "ArmLeftMesh" === sF.name && sF.translate(oF.wl.LeftReadOnly, FF), "ArmRightMesh" === sF.name && sF.translate(oF.wl.RightReadOnly, FF), "HeadMesh" === sF.name && sF.translate(oF.wl.DownReadOnly, FF), "LegLeftMesh" === sF.name && sF.translate(oF.wl.UpReadOnly, FF), "LegR … [truncated]
+           "ArmLeftMesh" === TV.name && TV.translate(pV.hL.LeftReadOnly, VV), "ArmRightMesh" === TV.name && TV.translate(pV.hL.RightReadOnly, VV), "HeadMesh" === TV.name && TV.translate(pV.hL.DownReadOnly, VV), "LegLeftMesh" === TV.name && TV.translate(pV.hL.UpReadOnly, VV), "LegR … [truncated]
```

#### 2519. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19224` → after: `L18929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18929) · [Before (L19224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19224)

```diff
-         for (const oF of cF) oF.material && xF.qB(oF);
+         for (const pV of MV) pV.material && iV.vN(pV);
```

#### 2520. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19233-L19235` → after: `L18938-L18940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18938-L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18938-L18940) · [Before (L19233-L19235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19233-L19235)

```diff
-           } = jF.KU();
-           if (oF.wl.DistanceSquared(FF.minimum, FF.maximum)) {
-             (0, dF.o)(jF) || (0, dF.u)(jF, 1 / 128), jF.name = "Cape", jF.Xq = jF.Xq.scale(.12), jF.gZ = !1, GF = jF;
+           } = XV.oR();
+           if (pV.hL.DistanceSquared(VV.minimum, VV.maximum)) {
+             (0, BV.o)(XV) || (0, BV.u)(XV, 1 / 128), XV.name = "Cape", XV.Ec = XV.Ec.scale(.12), XV.AT = !1, JV = XV;
```

#### 2521. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19242` → after: `L18947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18947) · [Before (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19242)

```diff
-           CZ: jF,
+           RT: XV,
```

#### 2522. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19248` → after: `L18953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18953) · [Before (L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19248)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (HF = WF.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== HF ? HF : {}).map((jF => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (tV = IV.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== tV ? tV : {}).map((XV => {
```

#### 2523. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19251` → after: `L18956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18956) · [Before (L19251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19251)

```diff
-               numTexturesInAtlas: "default" === HF.numTexturesInAtlas ? "Player" === tF ? zF : DF.o[FF].length : HF.numTexturesInAtlas
+               numTexturesInAtlas: "default" === tV.numTexturesInAtlas ? "Player" === SV ? jV : YV.q[VV].length : tV.numTexturesInAtlas
```

#### 2524. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19255` → after: `L18960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18960) · [Before (L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19255)

```diff
-         zj = vF ? `${FF}Preview` : FF;
+         jX = fV ? `${VV}Preview` : VV;
```

#### 2525. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19257` → after: `L18962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18962) · [Before (L19257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19257)

```diff
-         Nq: 32,
+         yc: 32,
```

#### 2526. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19281` → after: `L18986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18986) · [Before (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19281)

```diff
-       }), fF.setPickableForType(zj, !vF), fF.setCullableForType(zj, !vF), (0, pj.i)(wF), {
+       }), zV.setPickableForType(jX, !fV), zV.setCullableForType(jX, !fV), (0, PX.o)(RV), {
```

#### 2527. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19289-L19291` → after: `L18994-L18996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R18994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L18994-L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L18994-L18996) · [Before (L19289-L19291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19289-L19291)

```diff
-       return (0, Fj.d)({
-         name: `${FF}SpriteSheet${vF?"":"WithVisibleBackFaces"}`,
-         CZ: jF,
+       return (0, VX.b)({
+         name: `${VV}SpriteSheet${fV?"":"WithVisibleBackFaces"}`,
+         RT: XV,
```

#### 2528. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19299` → after: `L19004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19004) · [Before (L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19299)

```diff
-             samplingMode: tj.i.nearest
+             samplingMode: SX.h.nearest
```

#### 2529. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19310` → after: `L19015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19015) · [Before (L19310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19310)

```diff
-           (0, cF.b)(FF, HF, HF, oF), (0, Kj.q)(FF, uF.e), (0, rF.d)(FF, (0, AF.g)().mq), (0, NF.b)(FF), (0, Kj.L)(FF)
+           (0, MV.e)(VV, tV, tV, pV), (0, gX.p)(VV, AV.d), (0, yV.e)(VV, (0, hV.f)().Fc), (0, mV.d)(VV), (0, gX.I)(VV)
```

#### 2530. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19320-L19322` → after: `L19025-L19027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19025-L19027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19025-L19027) · [Before (L19320-L19322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19320-L19322)

```diff
-       const vF = (0, AF.g)().mq.fn,
-         WF = oF ? `${FF}Preview` : FF;
-       if (!vF.hasType(WF)) throw new Error(`Thin instance manager not set up for ${FF}`);
+       const fV = (0, hV.f)().Fc.pN,
+         IV = pV ? `${VV}Preview` : VV;
+       if (!fV.hasType(IV)) throw new Error(`Thin instance manager not set up for ${VV}`);
```

#### 2531. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19324` → after: `L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19029) · [Before (L19324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19324)

```diff
-       pF && vF.gR(tF, !0);
+       PV && fV.bC(SV, !0);
```

#### 2532. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19328` → after: `L19033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19033) · [Before (L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19328)

```diff
-       return vF.setGroupEnabled(tF, "armour", KF), KF && vF.setGroup(tF, "armour", "aArmourTint", 1, 1, 1, 0), sj[FF].meshApi.updateMeshOverlayColour(tF, new HF.b(0, 0, 0, 0)), sj[FF].meshApi.updateMeshLightLevels(tF, zj.e), vF.getScale(tF).scaleInPlace(jF), vF.setDirty(tF, 0), t … [truncated]
+       return fV.setGroupEnabled(SV, "armour", gV), gV && fV.setGroup(SV, "armour", "aArmourTint", 1, 1, 1, 0), TX[VV].meshApi.updateMeshOverlayColour(SV, new tV.c(0, 0, 0, 0)), TX[VV].meshApi.updateMeshLightLevels(SV, jX.b), fV.getScale(SV).scaleInPlace(XV), fV.setDirty(SV, 0), S … [truncated]
```

#### 2533. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19334` → after: `L19039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19039) · [Before (L19334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19334)

```diff
-         HO: hF
+         QE: UV
```

#### 2534. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19337` → after: `L19042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19042) · [Before (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19337)

```diff
-       } = (0, oj.d)(FF), IF = jF.mq.fn, MF = Dj(FF), TF = IF.woF(MF, 0);
+       } = (0, pX.e)(VV), rV = XV.Fc.pN, WV = YX(VV), dV = rV.xpV(WV, 0);
```

#### 2535. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19339` → after: `L19044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19044) · [Before (L19339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19339)

```diff
-       "humanoidMesh" === mF.type ? (aF = bF.q, VF = bF.n) : (aF = bF.i, VF = bF.f), hF.uB(pF, hF.names.moveState), hF.uB(pF, "genericLifeformState"), hF.uB(pF, "genericLifeform", {
+       "humanoidMesh" === KV.type ? (uV = CV.r, vV = CV.n) : (uV = CV.i, vV = CV.g), UV.mN(PV, UV.names.moveState), UV.mN(PV, "genericLifeformState"), UV.mN(PV, "genericLifeform", {
```

#### 2536. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19341-L19343` → after: `L19046-L19048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19046-L19048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19046-L19048) · [Before (L19341-L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19341-L19343)

```diff
-           jB: MF,
-           xoF: TF
-         }), hF.uB(pF, "nD"), hF.uB(pF, "meshRotation", {
+           ZN: WV,
+           DpV: dV
+         }), UV.mN(PV, "OE"), UV.mN(PV, "meshRotation", {
```

#### 2537. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19349` → after: `L19054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19054) · [Before (L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19349)

```diff
-           modelYRotationOffset: null !== (oF = mF.modelYRotationOffset) && void 0 !== oF ? oF : 0
+           modelYRotationOffset: null !== (pV = KV.modelYRotationOffset) && void 0 !== pV ? pV : 0
```

#### 2538. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19352` → after: `L19057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19057) · [Before (L19352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19352)

```diff
-           const pF = FF.HO.SHF(jF),
+           const PV = VV.QE.ytV(XV),
```

#### 2539. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19354` → after: `L19059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19059) · [Before (L19354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19354)

```diff
-             oF = FF.eJ.showPlayersInUnloadedChunks || !1;
+             pV = VV.hU.showPlayersInUnloadedChunks || !1;
```

#### 2540. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19358` → after: `L19063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19063) · [Before (L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19358)

```diff
-           FF.HO.uB(jF, "inLoadedChunk", {
+           VV.QE.mN(XV, "inLoadedChunk", {
```

#### 2541. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19360` → after: `L19065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19065) · [Before (L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19360)

```diff
-               vF = oF, WF || (HF.setBooleanType("inLoadedChunk", oF), jF !== FF.XE && (pF.isLifeformMeshEnabled = oF))
+               fV = pV, IV || (tV.setBooleanType("inLoadedChunk", pV), XV !== VV.GJ && (PV.isLifeformMeshEnabled = pV))
```

#### 2542. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19364` → after: `L19069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19069) · [Before (L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19364)

```diff
-               WF = oF, WF ? (HF.setBooleanType("inLoadedChunk", !0), pF.isLifeformMeshEnabled = !0) : (HF.setBooleanType("inLoadedChunk", vF), jF !== FF.XE && (pF.isLifeformMeshEnabled = vF))
+               IV = pV, IV ? (tV.setBooleanType("inLoadedChunk", !0), PV.isLifeformMeshEnabled = !0) : (tV.setBooleanType("inLoadedChunk", fV), XV !== VV.GJ && (PV.isLifeformMeshEnabled = fV))
```

#### 2543. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19366-L19367` → after: `L19071-L19072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19071-L19072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19071-L19072) · [Before (L19366-L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19366-L19367)

```diff
-             KF = fF.l.subscribe(`lifeformDisposed|${jF}`, (() => {
-               tF(), fF.l.unsubscribe(KF)
+             gV = zV.j.subscribe(`lifeformDisposed|${XV}`, (() => {
+               SV(), zV.j.unsubscribe(gV)
```

#### 2544. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19369-L19371` → after: `L19074-L19076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19074-L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19074-L19076) · [Before (L19369-L19371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19369-L19371)

```diff
-         }(jF, pF), hF.uB(pF, "updateWalkingState", {
-           jB: MF,
-           xoF: TF,
+         }(XV, PV), UV.mN(PV, "updateWalkingState", {
+           ZN: WV,
+           DpV: dV,
```

#### 2545. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19373-L19382` → after: `L19078-L19087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19078-L19087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19078-L19087) · [Before (L19373-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19373-L19382)

```diff
-         }), hF.uB(pF, hF.names[mF.type], {
-           jB: MF,
-           xoF: TF,
-           heldItemPositionParams: null !== (vF = mF.heldItemPositionParams) && void 0 !== vF ? vF : {},
-           maxWalkingAngleOverride: null !== (qF = mF.walkingLegSwingAngle) && void 0 !== qF ? qF : null
-         }), hF.uB(pF, "animator", {
-           jB: MF,
-           xoF: TF,
-           modelLifeformType: null !== (gF = mF.lifeformTypeForModelOverride) && void 0 !== gF ? gF : FF
-         }), ij.d.hasAnimation(FF) && hF.uB(pF, "rigAnimation", {
+         }), UV.mN(PV, UV.names[KV.type], {
+           ZN: WV,
+           DpV: dV,
+           heldItemPositionParams: null !== (fV = KV.heldItemPositionParams) && void 0 !== fV ? fV : {},
+           maxWalkingAngleOverride: null !== (cV = KV.walkingLegSwingAngle) && void 0 !== cV ? cV : null
+         }), UV.mN(PV, "animator", {
+           ZN: WV,
+           DpV: dV,
+           modelLifeformType: null !== (bV = KV.lifeformTypeForModelOverride) && void 0 !== bV ? bV : VV
+         }), kX.d.hasAnimation(VV) && UV.mN(PV, "rigAnimation", {
```

#### 2546. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19384` → after: `L19089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19089) · [Before (L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19384)

```diff
-           jB: MF
+           ZN: WV
```

#### 2547. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19388-L19389` → after: `L19093-L19094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19093-L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19093-L19094) · [Before (L19388-L19389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19388-L19389)

```diff
-             HO: HF
-           } = jF, oF = (0, oj.d)(FF), vF = HF.SHF(pF), KF = HF.getState(pF, HF.names.Lq);
+             QE: tV
+           } = XV, pV = (0, pX.e)(VV), fV = tV.ytV(PV), gV = tV.getState(PV, tV.names.dc);
```

#### 2548. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19392` → after: `L19097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19097) · [Before (L19392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19392)

```diff
-               vF.meshEnabledCombinator.setBooleanType(FF, jF), HF.getState(pF, HF.names.Lq).enabledCombinator.setBooleanType(FF, jF)
+               fV.meshEnabledCombinator.setBooleanType(VV, XV), tV.getState(PV, tV.names.dc).enabledCombinator.setBooleanType(VV, XV)
```

#### 2549. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19395` → after: `L19100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19100) · [Before (L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19395)

```diff
-               const vF = HF.getState((0, WF.d)(pF), oF.meshMetadata.type);
+               const fV = tV.getState((0, IV.e)(PV), pV.meshMetadata.type);
```

#### 2550. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19397` → after: `L19102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19102) · [Before (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19397)

```diff
-                 jF.mq.fn.setVisibility(vF.jB, FF)
+                 XV.Fc.pN.setVisibility(fV.ZN, VV)
```

#### 2551. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19399` → after: `L19104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19104) · [Before (L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19399)

```diff
-               const tF = (0, AF.c)().getFollowingEntities(pF);
+               const SV = (0, hV.d)().getFollowingEntities(PV);
```

#### 2552. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19401` → after: `L19106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19106) · [Before (L19401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19401)

```diff
-                 const oF = HF.JHF(pF);
+                 const pV = tV.CtV(PV);
```

#### 2553. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19404` → after: `L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19109) · [Before (L19404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19404)

```diff
-                     jB: pF
+                     ZN: PV
```

#### 2554. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19407-L19408` → after: `L19112-L19113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19112-L19113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19112-L19113) · [Before (L19407-L19408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19407-L19408)

```diff
-                     jF.mq.fn.gR(pF, FF)
-                   } else oF.mesh.name !== QF.e.SKYBOX && (oF.mesh.isVisible = FF)
+                     XV.Fc.pN.bC(PV, VV)
+                   } else pV.mesh.name !== FV.c.SKYBOX && (pV.mesh.isVisible = VV)
```

#### 2555. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19411` → after: `L19116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19116) · [Before (L19411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19411)

```diff
-               HF.getState(pF, HF.names.Lq).enabledCombinator.setBooleanType("visible", FF)
+               tV.getState(PV, tV.names.dc).enabledCombinator.setBooleanType("visible", VV)
```

#### 2556. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19415` → after: `L19120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19120) · [Before (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19415)

```diff
-                 KF = jF.HO.getState((0, WF.d)(pF), oF.meshMetadata.type);
+                 gV = XV.QE.getState((0, IV.e)(PV), pV.meshMetadata.type);
```

#### 2557. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19417` → after: `L19122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19122) · [Before (L19417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19417)

```diff
-               const zF = (0, AF.g)().mq.fn,
+               const jV = (0, hV.f)().Fc.pN,
```

#### 2558. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19419` → after: `L19124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19124) · [Before (L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19419)

```diff
-                   jB: CF
+                   ZN: ZV
```

#### 2559. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19422` → after: `L19127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19127) · [Before (L19422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19422)

```diff
-               const qF = jF.HO.getState((0, WF.d)(pF), "animator"),
+               const cV = XV.QE.getState((0, IV.e)(PV), "animator"),
```

#### 2560. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19424` → after: `L19129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19129) · [Before (L19424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19424)

```diff
-                 lF = gF ? iF.k : zF.getNodeNames(CF);
+                 LV = bV ? kV.q : jV.getNodeNames(ZV);
```

#### 2561. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19429` → after: `L19134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19134) · [Before (L19429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19429)

```diff
-                   pF = null !== (sF = vF[FF]) && void 0 !== sF ? sF : [1, 1, 1];
+                   PV = null !== (TV = fV[VV]) && void 0 !== TV ? TV : [1, 1, 1];
```

#### 2562. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19433` → after: `L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19138) · [Before (L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19433)

```diff
-             gF = jF.kZ[jF.XE][pF];
+             bV = XV.Nw[XV.GJ][PV];
```

#### 2563. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19435` → after: `L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19140) · [Before (L19435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19435)

```diff
-           const lF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|_isAlive`, (FF => {
+           const LV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|_isAlive`, (VV => {
```

#### 2564. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19438` → after: `L19143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19143) · [Before (L19438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19438)

```diff
-             sF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|canSee`, (FF => {
+             TV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|canSee`, (VV => {
```

#### 2565. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19441` → after: `L19146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19146) · [Before (L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19441)

```diff
-             ZF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|_invisibleEffect`, (FF => {
+             wV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|_invisibleEffect`, (VV => {
```

#### 2566. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19444` → after: `L19149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19149) · [Before (L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19444)

```diff
-             yF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|meshScaling`, (FF => {
+             nV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|meshScaling`, (VV => {
```

#### 2567. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19448` → after: `L19153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19153) · [Before (L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19448)

```diff
-           if (pF === jF.XE) {
+           if (PV === XV.GJ) {
```

#### 2568. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19452-L19453` → after: `L19157-L19158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19157-L19158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19157-L19158) · [Before (L19452-L19453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19452-L19453)

```diff
-             JF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${jF.XE}|_isAlive`, (pF => {
-               const HF = jF.HO.oN(jF.XE);
+             eV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${XV.GJ}|_isAlive`, (PV => {
+               const tV = XV.QE.p_(XV.GJ);
```

#### 2569. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19457` → after: `L19162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19162) · [Before (L19457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19457)

```diff
-               } else FF.gravityMultiplier = HF.gravityMultiplier, HF.gravityMultiplier = 0, HF.aZ[0] = 0, HF.aZ[1] = 0, HF.aZ[2] = 0, HF.Hk[0] = 0, HF.Hk[1] = 0, HF.Hk[2] = 0, HF.zk[0] = 0, HF.zk[1] = 0, HF.zk[2] = 0
+               } else VV.gravityMultiplier = tV.gravityMultiplier, tV.gravityMultiplier = 0, tV.sw[0] = 0, tV.sw[1] = 0, tV.sw[2] = 0, tV.DH[0] = 0, tV.DH[1] = 0, tV.DH[2] = 0, tV.mH[0] = 0, tV.mH[1] = 0, tV.mH[2] = 0
```

#### 2570. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19460-L19461` → after: `L19165-L19166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19165-L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19165-L19166) · [Before (L19460-L19461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19460-L19461)

```diff
-           const RF = fF.l.subscribe(`lifeformDisposed|${pF}`, (() => {
-             fF.l.unsubscribe(lF), fF.l.unsubscribe(sF), fF.l.unsubscribe(ZF), fF.l.unsubscribe(yF), fF.l.unsubscribe(JF), fF.l.unsubscribe(RF)
+           const sV = zV.j.subscribe(`lifeformDisposed|${PV}`, (() => {
+             zV.j.unsubscribe(LV), zV.j.unsubscribe(TV), zV.j.unsubscribe(wV), zV.j.unsubscribe(nV), zV.j.unsubscribe(eV), zV.j.unsubscribe(sV)
```

#### 2571. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19463-L19464` → after: `L19168-L19169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19168-L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19168-L19169) · [Before (L19463-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19463-L19464)

```diff
-         }(FF, jF, pF), hF.uB(pF, hF.names.mesh, {
-           tzF: "humanoidMesh" === mF.type ? FF => {
+         }(VV, XV, PV), UV.mN(PV, UV.names.mesh, {
+           kjV: "humanoidMesh" === KV.type ? VV => {
```

#### 2572. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19466` → after: `L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19171) · [Before (L19466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19466)

```diff
-             const oF = hF.YHF(pF),
+             const pV = UV.rtV(PV),
```

#### 2573. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19470` → after: `L19175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19175) · [Before (L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19470)

```diff
-               WF = null !== (HF = oF.ridingVehicleEId) && void 0 !== HF ? HF : null;
+               IV = null !== (tV = pV.ridingVehicleEId) && void 0 !== tV ? tV : null;
```

#### 2574. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19473-L19474` → after: `L19178-L19179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19178-L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19178-L19179) · [Before (L19473-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19473-L19474)

```diff
-               const HF = jF.bloxd.getEntityHeading(null !== WF && void 0 !== WF ? WF : pF, !0);
-               LF().hZ(FF, vF, LF().ZERO, HF)
+               const tV = XV.bloxd.getEntityHeading(null !== IV && void 0 !== IV ? IV : PV, !0);
+               aV().fw(VV, fV, aV().ZERO, tV)
```

#### 2575. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19476` → after: `L19181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19181) · [Before (L19476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19476)

```diff
-             null !== WF && (0, GF.d)(jF, WF, FF)
+             null !== IV && (0, JV.e)(XV, IV, VV)
```

#### 2576. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19478-L19479` → after: `L19183-L19184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19183-L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19183-L19184) · [Before (L19478-L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19478-L19479)

```diff
-           jB: MF,
-           xoF: TF,
+           ZN: WV,
+           DpV: dV,
```

#### 2577. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19481-L19485` → after: `L19186-L19190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19186-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19186-L19190) · [Before (L19481-L19485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19481-L19485)

```diff
-           gZ: !1,
-           zzF: !1
-         }), hF.uB(pF, hF.names.cape);
-       const EF = (0, CF.b)(jF).getFloating((0, WF.d)(pF));
-       hF.uB(pF, "floating", EF ? {
+           AT: !1,
+           TjV: !1
+         }), UV.mN(PV, UV.names.cape);
+       const DV = (0, ZV.d)(XV).getFloating((0, IV.e)(PV));
+       UV.mN(PV, "floating", DV ? {
```

#### 2578. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19487` → after: `L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19192) · [Before (L19487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19487)

```diff
-         Qp: EF.Qp
+         OP: DV.OP
```

#### 2579. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19489-L19491` → after: `L19194-L19196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19194-L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19194-L19196) · [Before (L19489-L19491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19489-L19491)

```diff
-       const dF = hF.SHF(pF).meshEnabledCombinator.getTotalBooleanVal();
-       if (IF.gR(MF, dF), IF.setEntityId(MF, pF), IF.setPickable(MF, (0, gj.l)(pF)), Tj(FF)) {
-         hF.uB(pF, hF.names.meshAttachments);
+       const BV = UV.ytV(PV).meshEnabledCombinator.getTotalBooleanVal();
+       if (rV.bC(WV, BV), rV.setEntityId(WV, PV), rV.setPickable(WV, (0, bX.j)(PV)), dX(VV)) {
+         UV.mN(PV, UV.names.meshAttachments);
```

#### 2580. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19494` → after: `L19199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19199) · [Before (L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19494)

```diff
-           for (const jF of iF.b) {
+           for (const XV of kV.e) {
```

#### 2581. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19499` → after: `L19204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19204) · [Before (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19499)

```diff
-       if ((0, zF.l)(jF, (0, WF.d)(pF)), "Player" === FF) {
+       if ((0, jV.f)(XV, (0, IV.e)(PV)), "Player" === VV) {
```

#### 2582. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19501-L19502` → after: `L19206-L19207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19206-L19207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19206-L19207) · [Before (L19501-L19502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19501-L19502)

```diff
-         if (KF.b[pF]) {
-           const jF = (0, WF.d)(pF),
+         if (gV.e[PV]) {
+           const XV = (0, IV.e)(PV),
```

#### 2583. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19504` → after: `L19209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19209) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19504)

```diff
-           for (const FF of OF.r) KF.b[pF][FF] && HF.updatePlayerCosmetic(jF, MF, FF, KF.b[pF][FF])
+           for (const VV of lV.y) gV.e[PV][VV] && tV.updatePlayerCosmetic(XV, WV, VV, gV.e[PV][VV])
```

#### 2584. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19506-L19507` → after: `L19211-L19212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19211-L19212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19211-L19212) · [Before (L19506-L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19506-L19507)

```diff
-         pF === jF.XE || null !== (nF = (0, AF.c)().client) && void 0 !== nF && nF.isReplayMode() || (hF.uB(pF, "proximityHide"), fF.l.Hq(`otherPlayerTeleported|${pF}`, {
-           pos: jF.HO.LJ(pF)
+         PV === XV.GJ || null !== (QV = (0, hV.d)().client) && void 0 !== QV && QV.isReplayMode() || (UV.mN(PV, "proximityHide"), zV.j.mZ(`otherPlayerTeleported|${PV}`, {
+           pos: XV.QE.jU(PV)
```

#### 2585. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19510-L19511` → after: `L19215-L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19215-L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19215-L19216) · [Before (L19510-L19511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19510-L19511)

```diff
-       hF.getState(pF, hF.names.Lq).size = YF.c, hF.uB(pF, "proximityFade", {
-         serverOpacity: null !== (lF = null === (sF = jF.kZ[jF.XE][pF]) || void 0 === sF ? void 0 : sF.opacity) && void 0 !== lF ? lF : 1
+       UV.getState(PV, UV.names.dc).size = EV.c, UV.mN(PV, "proximityFade", {
+         serverOpacity: null !== (LV = null === (TV = XV.Nw[XV.GJ][PV]) || void 0 === TV ? void 0 : TV.opacity) && void 0 !== LV ? LV : 1
```

#### 2586. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19514-L19515` → after: `L19219-L19220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19219-L19220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19219-L19220) · [Before (L19514-L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19514-L19515)

```diff
-       pF === jF.XE && (BF = jF.OE, fF.l.subscribe("initInfoReceived", (() => {
-         BF = jF.OE
+       PV === XV.GJ && (oV = XV.QJ, zV.j.subscribe("initInfoReceived", (() => {
+         oV = XV.QJ
```

#### 2587. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19517-L19519` → after: `L19222-L19224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19222-L19224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19222-L19224) · [Before (L19517-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19517-L19519)

```diff
-       const UF = (0, AF.c)().I6(pF);
-       Yj[(0, WF.d)(pF)] = UF, PF(jF, pF, FF, UF);
-       const eF = fF.l.subscribe("otherEntitySettings|opacity", (FF => {
+       const qV = (0, hV.d)().VVV(PV);
+       EX[(0, IV.e)(PV)] = qV, HV(XV, PV, VV, qV);
+       const GV = zV.j.subscribe("otherEntitySettings|opacity", (VV => {
```

#### 2588. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19525` → after: `L19230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19230) · [Before (L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19525)

```diff
-           const vF = jF.HO.PHF(pF);
+           const fV = XV.QE.PpV(PV);
```

#### 2589. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19528` → after: `L19233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19233) · [Before (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19528)

```diff
-         SF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|_invincible`, (FF => {
+         NV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|_invincible`, (VV => {
```

#### 2590. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19533` → after: `L19238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19238) · [Before (L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19533)

```diff
-         !FF && hF.ApF(pF, "flashingMeshOverlay") && hF.HA(pF, "flashingMeshOverlay"), FF && !hF.ApF(pF, "flashingMeshOverlay") && hF.uB(pF, "flashingMeshOverlay")
+         !VV && UV.MPV(PV, "flashingMeshOverlay") && UV.pR(PV, "flashingMeshOverlay"), VV && !UV.MPV(PV, "flashingMeshOverlay") && UV.mN(PV, "flashingMeshOverlay")
```

#### 2591. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19535-L19536` → after: `L19240-L19241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19240-L19241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19240-L19241) · [Before (L19535-L19536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19535-L19536)

```diff
-       wF(null === (ZF = jF.kZ[jF.XE][pF]) || void 0 === ZF ? void 0 : ZF._invincible);
-       const cF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|zIndex`, (FF => {
+       RV(null === (wV = XV.Nw[XV.GJ][PV]) || void 0 === wV ? void 0 : wV._invincible);
+       const MV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|zIndex`, (VV => {
```

#### 2592. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19539-L19540` → after: `L19244-L19245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19244-L19245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19244-L19245) · [Before (L19539-L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19539-L19540)

```diff
-       IF.setRenderingGroupId(MF, null !== (yF = null === (JF = jF.kZ[jF.XE][pF]) || void 0 === JF ? void 0 : JF.zIndex) && void 0 !== yF ? yF : 0);
-       const uF = fF.l.subscribe(`otherEntitySettingsClientifiedEId|${pF}|overlayColour`, (FF => {
+       rV.setRenderingGroupId(WV, null !== (nV = null === (eV = XV.Nw[XV.GJ][PV]) || void 0 === eV ? void 0 : eV.zIndex) && void 0 !== nV ? nV : 0);
+       const AV = zV.j.subscribe(`otherEntitySettingsClientifiedEId|${PV}|overlayColour`, (VV => {
```

#### 2593. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19547-L19548` → after: `L19252-L19253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19252-L19253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19252-L19253) · [Before (L19547-L19548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19547-L19548)

```diff
-           const jF = (0, XF.W)(FF);
-           oF = new HF.b(jF[0] / 255, jF[1] / 255, jF[2] / 255, .5)
+           const XV = (0, OV.X)(VV);
+           pV = new tV.c(XV[0] / 255, XV[1] / 255, XV[2] / 255, .5)
```

#### 2594. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19550` → after: `L19255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19255) · [Before (L19550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19550)

```diff
-         jF.HO.BHF(pF).overlayColourOverride = oF
+         XV.QE.JtV(PV).overlayColourOverride = pV
```

#### 2595. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19552-L19554` → after: `L19257-L19259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19257-L19259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19257-L19259) · [Before (L19552-L19554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19552-L19554)

```diff
-       rF(null !== (RF = null === (DF = jF.kZ[jF.XE][pF]) || void 0 === DF ? void 0 : DF.overlayColour) && void 0 !== RF ? RF : null);
-       const kF = fF.l.subscribe(`entityScale|${pF}`, (HF => {
-         Yj[(0, WF.d)(pF)] = HF, PF(jF, pF, FF, HF)
+       yV(null !== (sV = null === (YV = XV.Nw[XV.GJ][PV]) || void 0 === YV ? void 0 : YV.overlayColour) && void 0 !== sV ? sV : null);
+       const xV = zV.j.subscribe(`entityScale|${PV}`, (tV => {
+         EX[(0, IV.e)(PV)] = tV, HV(XV, PV, VV, tV)
```

#### 2596. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19559-L19560` → after: `L19264-L19265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19264-L19265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19264-L19265) · [Before (L19559-L19560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19559-L19560)

```diff
-         const vF = (0, oj.d)(pF),
-           tF = FF.HO.getState((0, WF.d)(jF), vF.meshMetadata.type);
+         const fV = (0, pX.e)(PV),
+           SV = VV.QE.getState((0, IV.e)(XV), fV.meshMetadata.type);
```

#### 2597. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19563` → after: `L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19268) · [Before (L19563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19563)

```diff
-           jB: KF
+           ZN: gV
```

#### 2598. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19568` → after: `L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19273) · [Before (L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19568)

```diff
-         } = (0, YF.g)(HF, pF), CF = FF.mq.fn, qF = (0, WF.d)(jF);
+         } = (0, EV.d)(tV, PV), ZV = VV.Fc.pN, cV = (0, IV.e)(XV);
```

#### 2599. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19571` → after: `L19276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19276) · [Before (L19571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19571)

```diff
-           const FF = CF.woF(KF, 0).scale;
+           const VV = ZV.xpV(gV, 0).scale;
```

#### 2600. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19574-L19576` → after: `L19279-L19281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19279-L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19279-L19281) · [Before (L19574-L19576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19574-L19576)

```diff
-         const iF = HF * (null !== (oF = vF.modelScale) && void 0 !== oF ? oF : 1);
-         FF.HO.getState(qF, "animator").setNodeOwnScale(0, gF[0] * iF, gF[1] * iF, gF[2] * iF);
-         const lF = FF.HO.getState(qF, FF.HO.names.Lq);
+         const kV = tV * (null !== (pV = fV.modelScale) && void 0 !== pV ? pV : 1);
+         VV.QE.getState(cV, "animator").setNodeOwnScale(0, bV[0] * kV, bV[1] * kV, bV[2] * kV);
+         const LV = VV.QE.getState(cV, VV.QE.names.dc);
```

#### 2601. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19579-L19580` → after: `L19284-L19285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19284-L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19284-L19285) · [Before (L19579-L19580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19579-L19580)

```diff
-       const NF = fF.l.subscribe(`lifeformDisposed|${pF}`, (() => {
-         fF.l.unsubscribe(eF), fF.l.unsubscribe(SF), fF.l.unsubscribe(cF), fF.l.unsubscribe(uF), fF.l.unsubscribe(kF), fF.l.unsubscribe(NF), pF !== jF.XE && delete Oj[pF]
+       const mV = zV.j.subscribe(`lifeformDisposed|${PV}`, (() => {
+         zV.j.unsubscribe(GV), zV.j.unsubscribe(NV), zV.j.unsubscribe(MV), zV.j.unsubscribe(AV), zV.j.unsubscribe(xV), zV.j.unsubscribe(mV), PV !== XV.GJ && delete lX[PV]
```

#### 2602. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19582` → after: `L19287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19287) · [Before (L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19582)

```diff
-       fF.l.Hq(`lifeformSetupFinished|${pF}`)
+       zV.j.mZ(`lifeformSetupFinished|${PV}`)
```

#### 2603. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19588-L19590` → after: `L19293-L19295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19293-L19295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19293-L19295) · [Before (L19588-L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19588-L19590)

```diff
-         av: pF,
-         Vv: HF,
-         Ev: oF
+         df: PV,
+         af: tV,
+         zf: pV
```

#### 2604. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19592-L19594` → after: `L19297-L19299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19297-L19299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19297-L19299) · [Before (L19592-L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19592-L19594)

```diff
-       const vF = (0, WF.d)(pF);
-       KF.b[pF] = {
-         ...KF.b[pF],
+       const fV = (0, IV.e)(PV);
+       gV.e[PV] = {
+         ...gV.e[PV],
```

#### 2605. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19596-L19597` → after: `L19301-L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19301-L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19301-L19302) · [Before (L19596-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19596-L19597)

```diff
-       }, KF.b[vF] = {
-         ...KF.b[vF],
+       }, gV.e[fV] = {
+         ...gV.e[fV],
```

#### 2606. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19600` → after: `L19305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19305) · [Before (L19600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19600)

```diff
-       const tF = (0, AF.g)().HO.rHF(vF);
+       const SV = (0, hV.f)().QE.VpV(fV);
```

#### 2607. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19602-L19604` → after: `L19307-L19309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19307-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19307-L19309) · [Before (L19602-L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19602-L19604)

```diff
-       const zF = null !== (jF = tF.jB) && void 0 !== jF ? jF : null;
-       null !== zF && sj ? sj.Player.meshApi.updatePlayerCosmetic(vF, tF.jB, HF, oF) : console.error(`Error: ${vF} not ready for updateIngamePlayerCustomisation, ${null!==zF} ${!!sj}`)
-     }(0, vF.onGameReset)(KF.e);
+       const jV = null !== (XV = SV.ZN) && void 0 !== XV ? XV : null;
+       null !== jV && TX ? TX.Player.meshApi.updatePlayerCosmetic(fV, SV.ZN, tV, pV) : console.error(`Error: ${fV} not ready for updateIngamePlayerCustomisation, ${null!==jV} ${!!TX}`)
+     }(0, fV.onGameReset)(gV.h);
```

#### 2608. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19610` → after: `L19315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19315) · [Before (L19610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19610)

```diff
-       return null !== (jF = Oj[(0, WF.d)(FF)]) && void 0 !== jF ? jF : {}
+       return null !== (XV = lX[(0, IV.e)(VV)]) && void 0 !== XV ? XV : {}
```

#### 2609. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19615` → after: `L19320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19320) · [Before (L19615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19615)

```diff
-       return null !== (jF = Yj[(0, WF.d)(FF)]) && void 0 !== jF ? jF : 1
+       return null !== (XV = EX[(0, IV.e)(VV)]) && void 0 !== XV ? XV : 1
```

#### 2610. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19620` → after: `L19325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19325) · [Before (L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19620)

```diff
-       return null !== (jF = null === (pF = Oj[(0, WF.d)(FF)]) || void 0 === pF || null === (HF = pF.Helmet) || void 0 === HF ? void 0 : HF.itemName) && void 0 !== jF ? jF : null
+       return null !== (XV = null === (PV = lX[(0, IV.e)(VV)]) || void 0 === PV || null === (tV = PV.Helmet) || void 0 === tV ? void 0 : tV.itemName) && void 0 !== XV ? XV : null
```

#### 2611. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19626-L19627` → after: `L19331-L19332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19331-L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19331-L19332) · [Before (L19626-L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19626-L19627)

```diff
-       const vF = (0, AF.g)(),
-         tF = (0, WF.d)(FF);
+       const fV = (0, hV.f)(),
+         SV = (0, IV.e)(VV);
```

#### 2612. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19635-L19637` → after: `L19340-L19342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19340-L19342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19340-L19342) · [Before (L19635-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19635-L19637)

```diff
-       const KF = vF.HO.rHF(tF);
-       if (null === (null !== (oF = null === KF || void 0 === KF ? void 0 : KF.jB) && void 0 !== oF ? oF : null) || !sj) return;
-       const zF = (0, AF.c)().getLifeformType(tF),
+       const gV = fV.QE.VpV(SV);
+       if (null === (null !== (pV = null === gV || void 0 === gV ? void 0 : gV.ZN) && void 0 !== pV ? pV : null) || !TX) return;
+       const jV = (0, hV.d)().getLifeformType(SV),
```

#### 2613. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19639-L19640` → after: `L19344-L19345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19344-L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19344-L19345) · [Before (L19639-L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19639-L19640)

```diff
-       if (!(CF instanceof wF.d)) return;
-       const qF = pF ? mF.m[pF] : void 0;
+       if (!(ZV instanceof RV.b)) return;
+       const cV = PV ? KV.l[PV] : void 0;
```

#### 2614. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19644-L19645` → after: `L19349-L19350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19349-L19350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19349-L19350) · [Before (L19644-L19645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19644-L19645)

```diff
-         const FF = pF ? (0, mF.j)(pF) : null,
-           oF = pF ? (0, IF.d)(pF) : null;
+         const VV = PV ? (0, KV.i)(PV) : null,
+           pV = PV ? (0, rV.f)(PV) : null;
```

#### 2615. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19651` → after: `L19356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19356) · [Before (L19651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19651)

```diff
-       return "Player" === FF || "Player" === (0, oj.d)(FF).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === VV || "Player" === (0, pX.e)(VV).meshMetadata.lifeformTypeForModelOverride
```

#### 2616. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19654-L19656` → after: `L19359-L19361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19359-L19361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19359-L19361) · [Before (L19654-L19656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19654-L19656)

```diff
-         XE: FF
-       } = (0, AF.g)();
-       for (const jF of iF.b) Mj(FF, jF, null, null);
+         GJ: VV
+       } = (0, hV.f)();
+       for (const XV of kV.e) WX(VV, XV, null, null);
```

#### 2617. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19660` → after: `L19365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19365) · [Before (L19660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19660)

```diff
-   40449: (FF, jF, pF) => {
+   41023: (VV, XV, PV) => {
```

#### 2618. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19662` → after: `L19367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19367) · [Before (L19662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19662)

```diff
-       d: () => zF
+       c: () => jV
```

#### 2619. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19664-L19668` → after: `L19369-L19373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19369-L19373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19369-L19373) · [Before (L19664-L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19664-L19668)

```diff
-     var HF = pF(39503),
-       oF = pF(2511),
-       vF = pF(39796),
-       WF = pF(39408),
-       tF = pF(40451);
+     var tV = PV(40082),
+       pV = PV(2718),
+       fV = PV(40385),
+       IV = PV(39964),
+       SV = PV(41029);
```

#### 2620. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19682` → after: `L19387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19387) · [Before (L19682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19682)

```diff
-           if (void 0 !== pF[KF.name]) KF.pU("aAtlasIdx1", 1), KF.pU("aArmourTint", 4), KF.pU("aEnchantmentColour", 3), KF.pU("aEnchantmentSpeed", 1), KF.vU.aAtlasIdx1 = 0, KF.vU.aArmourTint = new HF.b(1, 1, 1, 0), KF.vU.aEnchantmentColour = new HF.Color3(0, 0, 0), KF.vU.aEnchantm … [truncated]
+           if (void 0 !== PV[gV.name]) gV.bR("aAtlasIdx1", 1), gV.bR("aArmourTint", 4), gV.bR("aEnchantmentColour", 3), gV.bR("aEnchantmentSpeed", 1), gV.uR.aAtlasIdx1 = 0, gV.uR.aArmourTint = new tV.c(1, 1, 1, 0), gV.uR.aEnchantmentColour = new tV.Color3(0, 0, 0), gV.uR.aEnchantm … [truncated]
```

#### 2621. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19684-L19686` → after: `L19389-L19391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19389-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19389-L19391) · [Before (L19684-L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19684-L19686)

```diff
-             const FF = (0, tF.k)(oF.length);
-             for (let jF = 1; jF <= FF; jF++) KF.pU((0, tF.f)(jF), 4);
-             for (let jF = 1; jF <= FF; jF++) KF.vU[(0, tF.f)(jF)] = WF.Vector4.FromArray(oF, 4 * (jF - 1))
+             const VV = (0, SV.n)(pV.length);
+             for (let XV = 1; XV <= VV; XV++) gV.bR((0, SV.i)(XV), 4);
+             for (let XV = 1; XV <= VV; XV++) gV.uR[(0, SV.i)(XV)] = IV.Vector4.FromArray(pV, 4 * (XV - 1))
```

#### 2622. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19688` → after: `L19393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19393) · [Before (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19688)

```diff
-           KF.pU("aOpacity", 1), KF.vU.aOpacity = 1, KF.pU("aLightLevels", 4), KF.vU.aLightLevels = (0, vF.j)()
+           gV.bR("aOpacity", 1), gV.uR.aOpacity = 1, gV.bR("aLightLevels", 4), gV.uR.aLightLevels = (0, fV.p)()
```

#### 2623. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19692` → after: `L19397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19397) · [Before (L19692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19692)

```diff
-         const pF = (0, oF.g)().mq.fn;
+         const PV = (0, pV.f)().Fc.pN;
```

#### 2624. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19697` → after: `L19402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19402) · [Before (L19697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19697)

```diff
-         (0, oF.g)().mq.fn.setGroupEnabled(FF, jF, pF)
+         (0, pV.f)().Fc.pN.setGroupEnabled(VV, XV, PV)
```

#### 2625. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19700-L19701` → after: `L19405-L19406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19405-L19406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19405-L19406) · [Before (L19700-L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19700-L19701)

```diff
-         const pF = (0, oF.g)().mq.fn;
-         pF.set(FF, "aOpacity", jF), pF.hU(FF, "aOpacity", jF)
+         const PV = (0, pV.f)().Fc.pN;
+         PV.set(VV, "aOpacity", XV), PV.JR(VV, "aOpacity", XV)
```

#### 2626. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19704-L19705` → after: `L19409-L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19409-L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19409-L19410) · [Before (L19704-L19705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19704-L19705)

```diff
-         const pF = (0, oF.g)().mq.fn;
-         pF.set(FF, "aLightLevels", jF), pF.hU(FF, "aLightLevels", jF)
+         const PV = (0, pV.f)().Fc.pN;
+         PV.set(VV, "aLightLevels", XV), PV.JR(VV, "aLightLevels", XV)
```

#### 2627. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19708` → after: `L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19413) · [Before (L19708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19708)

```diff
-         const pF = (0, oF.g)().mq.fn;
+         const PV = (0, pV.f)().Fc.pN;
```

#### 2628. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19714-L19715` → after: `L19419-L19420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19419-L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19419-L19420) · [Before (L19714-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19714-L19715)

```diff
-           } = (0, tF.h)(Number(HF));
-           this.playerAtlasVec4s[FF][oF - 1][vF] = jF[HF], pF.setGroup(FF, "notArmour", `aAtlasIdx${oF}`, this.playerAtlasVec4s[FF][oF - 1])
+           } = (0, SV.m)(Number(tV));
+           this.playerAtlasVec4s[VV][pV - 1][fV] = XV[tV], PV.setGroup(VV, "notArmour", `aAtlasIdx${pV}`, this.playerAtlasVec4s[VV][pV - 1])
```

#### 2629. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19720` → after: `L19425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19425) · [Before (L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19720)

```diff
-   40443: (FF, jF, pF) => {
+   41014: (VV, XV, PV) => {
```

#### 2630. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19722` → after: `L19427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19427) · [Before (L19722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19722)

```diff
-       d: () => yF
+       b: () => nV
```

#### 2631. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19724` → after: `L19429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19429) · [Before (L19724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19724)

```diff
-     var HF = pF(375),
+     var tV = PV(420),
```

#### 2632. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19726-L19736` → after: `L19431-L19441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19431-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19431-L19441) · [Before (L19726-L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19726-L19736)

```diff
-       vF = pF(4726),
-       WF = pF(40194),
-       tF = pF(3232),
-       KF = pF(40449),
-       zF = pF(2511),
-       CF = pF(362),
-       qF = pF(40458),
-       gF = pF(3761),
-       iF = pF(39400),
-       lF = pF(39902),
-       sF = pF(40185);
+       fV = PV(5020),
+       IV = PV(40742),
+       SV = PV(3413),
+       gV = PV(41023),
+       jV = PV(2718),
+       ZV = PV(411),
+       cV = PV(41032),
+       bV = PV(3929),
+       kV = PV(39953),
+       LV = PV(40487),
+       TV = PV(40738);
```

#### 2633. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19738` → after: `L19443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19443) · [Before (L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19738)

```diff
-     class yF extends KF.d {
+     class nV extends gV.c {
```

#### 2634. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19745-L19748` → after: `L19450-L19453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19450-L19453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19450-L19453) · [Before (L19745-L19748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19745-L19748)

```diff
-         HF ??= (0, gF.b)(pF);
-         const vF = (0, tF.i)(pF, HF);
-         if (!vF) return void console.error(`Error: ${HF} not a valid cosmetic of type ${pF}`);
-         const WF = (0, zF.g)();
+         tV ??= (0, bV.c)(PV);
+         const fV = (0, SV.o)(PV, tV);
+         if (!fV) return void console.error(`Error: ${tV} not a valid cosmetic of type ${PV}`);
+         const IV = (0, jV.f)();
```

#### 2635. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19753` → after: `L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19458) · [Before (L19753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19753)

```diff
-           const FF = null !== (sF = vF.atlasIdx) && void 0 !== sF ? sF : (0, tF.i)(pF, `${pF}_none`).atlasIdx;
+           const VV = null !== (TV = fV.atlasIdx) && void 0 !== TV ? TV : (0, SV.o)(PV, `${PV}_none`).atlasIdx;
```

#### 2636. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19760` → after: `L19465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19465) · [Before (L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19760)

```diff
-             HO: jF
+             QE: XV
```

#### 2637. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19773-L19775` → after: `L19478-L19480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19478-L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19478-L19480) · [Before (L19773-L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19773-L19775)

```diff
-         const KF = (0, zF.g)(),
-           qF = KF.HO.rHF(FF);
-         if (!qF) return void console.error(`Error: ${FF} not ready for updatePlayerArmour, ${qF}`);
+         const gV = (0, jV.f)(),
+           cV = gV.QE.VpV(VV);
+         if (!cV) return void console.error(`Error: ${VV} not ready for updatePlayerArmour, ${cV}`);
```

#### 2638. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19777` → after: `L19482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19482) · [Before (L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19777)

```diff
-           iF = KF.mq.fn,
+           kV = gV.Fc.pN,
```

#### 2639. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19779` → after: `L19484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19484) · [Before (L19779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19779)

```diff
-             jB: lF
+             ZN: LV
```

#### 2640. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19785-L19786` → after: `L19490-L19491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19490-L19491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19490-L19491) · [Before (L19785-L19786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19785-L19786)

```diff
-             iF.setNode(lF, FF, "aAtlasIdx1", vF.e[pF]);
-             const jF = (0, sF.d)(oF);
+             kV.setNode(LV, VV, "aAtlasIdx1", fV.d[PV]);
+             const XV = (0, TV.b)(pV);
```

#### 2641. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19788` → after: `L19493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19493) · [Before (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19788)

```diff
-             const tF = null !== (ZF = WF.s[oF]) && void 0 !== ZF ? ZF : WF.s.None;
+             const SV = null !== (wV = IV.t[pV]) && void 0 !== wV ? wV : IV.t.None;
```

#### 2642. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19790` → after: `L19495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19495) · [Before (L19790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19790)

```diff
-             const KF = null !== (yF = CF.pb[oF]) && void 0 !== yF ? yF : CF.pb.None;
+             const gV = null !== (nV = ZV.ub[pV]) && void 0 !== nV ? nV : ZV.ub.None;
```

#### 2643. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19797` → after: `L19502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19502) · [Before (L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19797)

```diff
-         const pF = (0, zF.g)(),
+         const PV = (0, jV.f)(),
```

#### 2644. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19799` → after: `L19504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19504) · [Before (L19799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19799)

```diff
-             HO: HF
+             QE: tV
```

#### 2645. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19801-L19803` → after: `L19506-L19508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19506-L19508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19506-L19508) · [Before (L19801-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19801-L19803)

```diff
-           vF = FF === pF.XE ? HF.Y_(FF).Z6 : HF.LJ(FF),
-           WF = FF === pF.XE ? oF().ZERO : pF.rg,
-           tF = pF.mq.fn;
+           fV = VV === PV.GJ ? tV.Z8(VV).I3 : tV.jU(VV),
+           IV = VV === PV.GJ ? pV().ZERO : PV.Mb,
+           SV = PV.Fc.pN;
```

#### 2646. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19808` → after: `L19513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19513) · [Before (L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19808)

```diff
-           vF = FF.woF(jF, 0);
+           fV = VV.xpV(XV, 0);
```

#### 2647. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19836` → after: `L19541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19541) · [Before (L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19836)

```diff
-   40466: (FF, jF, pF) => {
+   41044: (VV, XV, PV) => {
```

#### 2648. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19838` → after: `L19543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19543) · [Before (L19838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19838)

```diff
-       d: () => vj
+       e: () => fX
```

#### 2649. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19840-L19847` → after: `L19545-L19552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19545-L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19545-L19552) · [Before (L19840-L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19840-L19847)

```diff
-     var HF = pF(40778),
-       oF = pF(40787),
-       vF = pF(38745),
-       WF = pF(40419),
-       tF = pF(40469),
-       KF = pF(23),
-       zF = pF(39482),
-       CF = pF(39898);
+     var tV = PV(41396),
+       pV = PV(41402),
+       fV = PV(39230),
+       IV = PV(40993),
+       SV = PV(41052),
+       gV = PV(32),
+       jV = PV(40046),
+       ZV = PV(40481);
```

#### 2650. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19850` → after: `L19555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19555) · [Before (L19850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19850)

```diff
-         this.bloxd = FF, this.eId = jF, this.lifeformType = void 0, this.Lg = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = pF, this.Lg = FF.Lg
+         this.bloxd = VV, this.eId = XV, this.lifeformType = void 0, this.rb = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = PV, this.rb = VV.rb
```

#### 2651. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19854` → after: `L19559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19559) · [Before (L19854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19854)

```diff
-         !this.bloxd.getEntityName(this.eId) && jF.defaultName && this.bloxd.setEntityName(this.eId, jF.defaultName), this.Lg.HO.add([FF.x, FF.y, FF.z], jF.physicsBodyDimensions.width, jF.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.Lg.HO.uB(this.eId, this.Lg. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && XV.defaultName && this.bloxd.setEntityName(this.eId, XV.defaultName), this.rb.QE.add([VV.x, VV.y, VV.z], XV.physicsBodyDimensions.width, XV.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.rb.QE.mN(this.eId, this.rb. … [truncated]
```

#### 2652. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19857-L19860` → after: `L19562-L19565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19562-L19565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19562-L19565) · [Before (L19857-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19857-L19860)

```diff
-           const pF = this.Lg.mq.fn,
-             HF = null !== (FF = null === (jF = this.Lg.HO.JHF(this.eId)) || void 0 === jF ? void 0 : jF.jB) && void 0 !== FF ? FF : null,
-             oF = (0, CF.l)(this.eId);
-           null === HF && console.error(`Error: ${this.eId} not ready for pickability change to ${oF}`), pF.setPickable(HF, oF)
+           const PV = this.rb.Fc.pN,
+             tV = null !== (VV = null === (XV = this.rb.QE.CtV(this.eId)) || void 0 === XV ? void 0 : XV.ZN) && void 0 !== VV ? VV : null,
+             pV = (0, ZV.j)(this.eId);
+           null === tV && console.error(`Error: ${this.eId} not ready for pickability change to ${pV}`), PV.setPickable(tV, pV)
```

#### 2653. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19862` → after: `L19567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19567) · [Before (L19862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19862)

```diff
-         this.canAttackSub = KF.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, pF), this.interactableSub = KF.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, pF), this.multilineTextBoxSub = (0, zF.q)(this.Lg, this.eId), (0, WF.t)(this.lifeformType, this.Lg, t … [truncated]
+         this.canAttackSub = gV.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, PV), this.interactableSub = gV.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, PV), this.multilineTextBoxSub = (0, jV.t)(this.rb, this.eId), (0, IV.s)(this.lifeformType, this.rb, t … [truncated]
```

#### 2654. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19865` → after: `L19570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19570) · [Before (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19865)

```diff
-         const pF = this.Lg.HO.YHF(this.eId);
+         const PV = this.rb.QE.rtV(this.eId);
```

#### 2655. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19869-L19870` → after: `L19574-L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19574-L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19574-L19575) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19869-L19870)

```diff
-             if ("yRotation" === FF ? pF.heading = jF : void 0 !== pF[FF] && (pF[FF] = jF), "armSwinging" === FF && jF) {
-               const FF = this.Lg.HO.rHF(this.eId);
+             if ("yRotation" === VV ? PV.heading = XV : void 0 !== PV[VV] && (PV[VV] = XV), "armSwinging" === VV && XV) {
+               const VV = this.rb.QE.VpV(this.eId);
```

#### 2656. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19872` → after: `L19577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19577) · [Before (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19872)

```diff
-             } else if ("xRotation" === FF || "yRotation" === FF || "zRotation" === FF)(0, zF.t)(this.Lg, this.eId, FF, jF);
+             } else if ("xRotation" === VV || "yRotation" === VV || "zRotation" === VV)(0, jV.v)(this.rb, this.eId, VV, XV);
```

#### 2657. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19875-L19876` → after: `L19580-L19581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19580-L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19580-L19581) · [Before (L19875-L19876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19875-L19876)

```diff
-               const FF = this.Lg.HO.wHF(this.eId);
-               FF.networkedHeldItemName = jF, (0, tF.updateHeldItemState)(this.Lg, FF)
+               const VV = this.rb.QE.xtV(this.eId);
+               VV.networkedHeldItemName = XV, (0, SV.updateHeldItemState)(this.rb, VV)
```

#### 2658. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19878-L19879` → after: `L19583-L19584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19583-L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19583-L19584) · [Before (L19878-L19879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19878-L19879)

```diff
-               const FF = this.Lg.HO.wHF(this.eId);
-               FF.networkedHeldItemEnchantmentTier = jF, (0, tF.updateHeldItemState)(this.Lg, FF)
+               const VV = this.rb.QE.xtV(this.eId);
+               VV.networkedHeldItemEnchantmentTier = XV, (0, SV.updateHeldItemState)(this.rb, VV)
```

#### 2659. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19885` → after: `L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19590) · [Before (L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19885)

```diff
-         this.Lg.HO.deleteEntity(this.eId), KF.l.Hq(`lifeformDisposed|${(0,vF.d)(this.eId)}`), "Player" === this.lifeformType && KF.l.Hq("playerNamesUpdated"), KF.l.unsubscribe(this.canAttackSub), KF.l.unsubscribe(this.interactableSub), KF.l.unsubscribe(this.multilineTextBoxSub)
+         this.rb.QE.deleteEntity(this.eId), gV.j.mZ(`lifeformDisposed|${(0,fV.e)(this.eId)}`), "Player" === this.lifeformType && gV.j.mZ("playerNamesUpdated"), gV.j.unsubscribe(this.canAttackSub), gV.j.unsubscribe(this.interactableSub), gV.j.unsubscribe(this.multilineTextBoxSub)
```

#### 2660. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19888-L19890` → after: `L19593-L19595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19593-L19595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19593-L19595) · [Before (L19888-L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19888-L19890)

```diff
-         this.bloxd.setEntityName(this.eId, FF), this.bloxd.setEntityName((0, vF.d)(this.eId), FF);
-         const jF = this.Lg.HO;
-         if (jF.uHF(this.eId)) KF.l.Hq(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, VV), this.bloxd.setEntityName((0, fV.e)(this.eId), VV);
+         const XV = this.rb.QE;
+         if (XV.mtV(this.eId)) gV.j.mZ(`entityNameChanged|${this.eId}`);
```

#### 2661. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19893` → after: `L19598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19598) · [Before (L19893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19893)

```diff
-           jF.uB(this.eId, jF.names.entityName, {
+           XV.mN(this.eId, XV.names.entityName, {
```

#### 2662. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19897` → after: `L19602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19602) · [Before (L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19897)

```diff
-         "Player" === this.lifeformType && KF.l.Hq("playerNamesUpdated")
+         "Player" === this.lifeformType && gV.j.mZ("playerNamesUpdated")
```

#### 2663. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19900-L19906` → after: `L19605-L19611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19605-L19611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19605-L19611) · [Before (L19900-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19900-L19906)

```diff
-     var gF, iF, lF = pF(40443),
-       sF = pF(646),
-       ZF = pF(39836),
-       yF = pF(2511),
-       JF = pF(2500),
-       RF = pF(2614),
-       DF = pF(40384);
+     var bV, kV, LV = PV(41014),
+       TV = PV(672),
+       wV = PV(40438),
+       nV = PV(2718),
+       eV = PV(2691),
+       sV = PV(2824),
+       YV = PV(40965);
```

#### 2664. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19915-L19916` → after: `L19620-L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19620-L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19620-L19621) · [Before (L19915-L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19915-L19916)

```diff
-           (0, DF.setRigAiState)(this.Lg, this.eId, null !== (pF = sF.i[jF]) && void 0 !== pF ? pF : null)
-         } else "armSwinging" === FF && jF && !this.Lg.HO.rHF(this.eId) && (0, DF.playRigAction)(this.Lg, this.eId, ZF.p)
+           (0, YV.setRigAiState)(this.rb, this.eId, null !== (PV = TV.o[XV]) && void 0 !== PV ? PV : null)
+         } else "armSwinging" === VV && XV && !this.rb.QE.VpV(this.eId) && (0, YV.playRigAction)(this.rb, this.eId, wV.o)
```

#### 2665. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19920` → after: `L19625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19625) · [Before (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19920)

```diff
-         return this.Lg.HO.getState(this.eId, FF.meshMetadata.type).jB
+         return this.rb.QE.getState(this.eId, VV.meshMetadata.type).ZN
```

#### 2666. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19923` → after: `L19628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19628) · [Before (L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19923)

```diff
-         WF.e[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, FF)
+         IV.c[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, VV)
```

#### 2667. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19926` → after: `L19631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19631) · [Before (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19926)

```diff
-     const bF = [1, "b", 0, 209, 3, 9, "g", "e", "f", 4, 8, 255, "length", "c", 231, 169, 47, "undefined", 128, "a", void 0, "d", 63, 6, "fromCodePoint", 7, 12, "push", 2, 178, 36, 91, 116, 8191, 88, 13, 14, 98, 44, "i", !1, !0, 227, "h", 167, 138, 177, 92, 69, 16, 52, 212, 127];
+     const CV = [2, 0, 1, 195, 68, "a", 205, "g", "e", "f", "d", 8, 255, "length", "undefined", void 0, 3, 243, 63, 6, "fromCodePoint", 7, 12, "push", 4, 203, null, 98, 104, 10, "b", 248, 9, 138, 91, 29, 8191, 88, 13, 14, 79, "c", 216, 5, 1023, 65536, 87, 55296, 56320, 154, "i", 2 … [truncated]
```

#### 2668. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19929` → after: `L19634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19634) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19929)

```diff
-       return FF[bF[12]] = bF[0], typeof MF !== bF[17] && MF ? (new MF).decode(new TF(FF[bF[2]])) : typeof LF !== bF[17] && LF ? LF.from(FF[bF[2]]).toString("utf-8") : aF(FF[bF[2]])
+       return VV[CV[13]] = CV[2], typeof WV !== CV[14] && WV ? (new WV).decode(new dV(VV[CV[1]])) : typeof aV !== CV[14] && aV ? aV.from(VV[CV[1]]).toString("utf-8") : uV(VV[CV[1]])
```

#### 2669. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19937-L19967` → after: `L19642-L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19642-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19642-L19675) · [Before (L19937-L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19937-L19967)

```diff
-     XF(gF = {}, iF = ["A<ck~{FMNv%y).d<.l0L~GJ7dUZkhOMPW_F4M4[x", "GlPn[{RbDcyO3*^", '=<.&BX"GcN*Ng.{aK5R$13g_f?]?h.GW,u', "V4vnMGe4SiE)=Mo9CEA~HK2hFUR6AF*<3Nx", "64mkG?<(yl},BZodd_}~zw,y", "#!vno3g_<Uxlt.Qd45;", 'rI:[PZx9R?<XKI=NFfy>rJ4&S[3?~]5e1l{"^4~(VNkF^^)h/[&tb,(yJ^', "R$5$ … [truncated]
-       XF(FF[bF[12]] = bF[2], FF[bF[15]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], FF[bF[0]] = bF[20], FF[bF[13]] = []);
-       try {
-         XF(FF[bF[0]] = Object, FF[bF[13]][bF[27]]("".__proto__.constructor.name))
-       } catch (iF) {}
-       FF: for (FF[-bF[14]] = bF[2]; FF[-bF[14]] < FF[bF[15]][bF[12]]; FF[-bF[14]]++) try {
-         for (FF[bF[0]] = FF[bF[15]][FF[-bF[14]]](), FF[bF[16]] = bF[2]; FF[bF[16]] < FF[bF[13]][bF[12]]; FF[bF[16]]++)
-           if (typeof FF[bF[0]][FF[bF[13]][FF[bF[16]]]] === bF[17]) continue FF;
- ... (15 more removed lines; see GitHub link above)
+     OV(bV = {}, kV = [")QO.?m4~d{S_Y0w22w&7BbqVA@*UP[/0ajX", "fQN/eqdArWgn?_{&4$H", "KTc|y]gVf", "/}=`ziRwmon<cfKxwn?dU", "jn?:xkC", "0L[{b#i,iy?hzijNU$}+*Bc&sd$9k.qFt/>Z_{~V?Qe#YyXLI~WYi(Pqf", "Jwe+$M7#uA{EV?H=Q}C|9^`I7ONn_fFxa+=:__?Ia", "#:N+79C", "IEL+coXjCJJPb$m=`h`QM<~&61B<# … [truncated]
+         var VV, XV, PV, tV = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+           return new Function("return this")()
+         }];
+         OV(VV = void 0, XV = []);
+         try {
+           OV(VV = Object, XV[CV[23]]("".__proto__.constructor.name))
+         } catch (dV) {}
+         VV: for (PV = CV[1]; PV < tV[CV[13]]; PV++) try {
+           var pV;
+ ... (18 more added lines; see GitHub link above)
```

#### 2670. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19969` → after: `L19677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19677) · [Before (L19969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19969)

```diff
-                 XF(FF[bF[25]] += FF[-bF[30]] * bF[31], FF[bF[32]] |= FF[bF[25]] << FF[bF[8]], FF[bF[8]] += (FF[bF[25]] & bF[33]) > bF[34] ? bF[35] : bF[36]);
+                 OV(VV[CV[7]] += VV[CV[6]] * CV[34], VV[CV[8]] |= VV[CV[7]] << VV[CV[9]], VV[CV[9]] += (VV[CV[7]] & CV[36]) > CV[37] ? CV[38] : CV[39]);
```

#### 2671. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19971-L19981` → after: `L19679-L19691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19679-L19691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19679-L19691) · [Before (L19971-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19971-L19981)

```diff
-                   XF(FF[-bF[37]].push(FF[bF[32]] & bF[11]), FF[bF[32]] >>= bF[10], FF[bF[8]] -= bF[10])
-                 } while (FF[bF[8]] > bF[25]);
-                 FF[bF[25]] = -bF[0]
-               } return FF[bF[25]] > -bF[0] && FF[-bF[37]].push((FF[bF[32]] | FF[bF[25]] << FF[bF[8]]) & bF[11]), OF(FF[-bF[37]])
-         }
- 
-         function jF(...jF) {
-           return jF[bF[12]] = bF[0], typeof gF[jF[bF[2]]] === bF[17] ? gF[jF[bF[2]]] = FF(iF[jF[bF[2]]]) : gF[jF[bF[2]]]
-         }
- 
-         function pF(...FF) {
+                   OV(VV[CV[10]].push(VV[CV[8]] & CV[12]), VV[CV[8]] >>= CV[11], VV[CV[9]] -= CV[11])
+                 } while (VV[CV[9]] > CV[21]);
+                 VV[CV[7]] = -CV[2]
+               } return VV[CV[7]] > -CV[2] && VV[CV[10]].push((VV[CV[8]] | VV[CV[7]] << VV[CV[9]]) & CV[12]), lV(VV[CV[10]])
+         }(kV[VV[CV[1]]]) : bV[VV[CV[1]]]
+       }(93) + "S" in EV && function(...VV) {
+         function XV() {}
+         VV[CV[13]] = CV[1], OV(VV[CV[5]] = function(...VV) {
+           for (OV(VV[CV[13]] = CV[0], VV[CV[5]] = CV[1], VV[CV[27]] = CV[1], VV[CV[24]] = new XV(CV[1]), VV[CV[28]] = VV[CV[24]], VV[CV[19]] = VV[CV[1]], VV[CV[25]] = VV[CV[2]]); VV[CV[19]] !== CV[26] || VV[CV[25]] !== CV[26];) OV(VV[CV[27]] = (VV[CV[19]] ? VV[CV[19]].val : CV[1] … [truncated]
+           return VV[CV[5]] && (VV[CV[28]].next = new XV(VV[CV[5]])), VV[CV[24]].next
+         }, console.log(VV[CV[5]]))
+       }(), (() => {
+         if (CV[73]) {
```

#### 2672. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19983-L19994` → after: `L19693-L19702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19693-L19702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19693-L19702) · [Before (L19983-L19994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19983-L19994)

```diff
-             return FF[bF[12]] = bF[0], typeof gF[FF[bF[2]]] === bF[17] ? gF[FF[bF[2]]] = function(...FF) {
-               for (XF(FF[bF[12]] = bF[0], FF[bF[19]] = '#(0+*)<xu][.=|,~"8tFGXS>HDOyP9MqQcCvUwkjW!4?ba3Izo:;E`&6}{Y@lJN5T2/hd%mK7L$nVeRBips1gf_rAZ^', FF[bF[28]] = "" + (FF[bF[2]] || ""), FF[bF[13]] = FF[bF[28]].length, FF[bF[9]] = [], FF[bF[18]] = bF[2], FF[bF[8]] = bF[2], FF[bF[ … [truncated]
-                 if (FF[bF[39]] = FF[bF[19]].indexOf(FF[bF[28]][FF[bF[38]]]), FF[bF[39]] !== -bF[0])
-                   if (FF[bF[25]] < bF[2]) FF[bF[25]] = FF[bF[39]];
-                   else {
-                     XF(FF[bF[25]] += FF[bF[39]] * bF[31], FF[bF[18]] |= FF[bF[25]] << FF[bF[8]], FF[bF[8]] += (FF[bF[25]] & bF[33]) > bF[34] ? bF[35] : bF[36]);
-                     do {
-                       XF(FF[bF[9]].push(FF[bF[18]] & bF[11]), FF[bF[18]] >>= bF[10], FF[bF[8]] -= bF[10])
-                     } while (FF[bF[8]] > bF[25]);
-                     FF[bF[25]] = -bF[0]
-                   } return FF[bF[25]] > -bF[0] && FF[bF[9]].push((FF[bF[18]] | FF[bF[25]] << FF[bF[8]]) & bF[11]), OF(FF[bF[9]])
-             }(iF[FF[bF[2]]]) : gF[FF[bF[2]]]
+             for (OV(VV[CV[13]] = CV[2], VV[CV[5]] = 'cNo,27:DvZEQ4Rja@Hk_O[=5~{rJFL"PUf)3(p`hKW!%]$gMz8G+1n9tIi}Ts#S<mdb&wqxeAY|BVC;u6X*y>.0?^/l', VV[CV[30]] = "" + (VV[CV[1]] || ""), VV[CV[16]] = VV[CV[30]].length, VV[CV[10]] = [], VV[CV[8]] = CV[1], VV[-CV[35]] = CV[1], VV[CV[3 … [truncated]
+               if (VV[CV[32]] = VV[CV[5]].indexOf(VV[CV[30]][VV[CV[31]]]), VV[CV[32]] !== -CV[2])
+                 if (VV[CV[33]] < CV[1]) VV[CV[33]] = VV[CV[32]];
+                 else {
+                   OV(VV[CV[33]] += VV[CV[32]] * CV[34], VV[CV[8]] |= VV[CV[33]] << VV[-CV[35]], VV[-CV[35]] += (VV[CV[33]] & CV[36]) > CV[37] ? CV[38] : CV[39]);
+                   do {
+                     OV(VV[CV[10]].push(VV[CV[8]] & CV[12]), VV[CV[8]] >>= CV[11], VV[-CV[35]] -= CV[11])
+                   } while (VV[-CV[35]] > CV[21]);
+                   VV[CV[33]] = -CV[2]
+                 } return VV[CV[33]] > -CV[2] && VV[CV[10]].push((VV[CV[8]] | VV[CV[33]] << VV[-CV[35]]) & CV[12]), lV(VV[CV[10]])
```

#### 2673. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L19998-L20023` → after: `L19706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19706) · [Before (L19998-L20023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L19998-L20023)

```diff
-             if (FF[bF[12]] = bF[0], !FF[bF[2]]) return -bF[0];
-             const jF = HF(FF[bF[2]].left),
-               pF = HF(FF[bF[2]].right),
-               oF = Math.abs(jF - pF);
-             if (jF === 1 / 0 || pF === 1 / 0 || oF > bF[0]) return 1 / 0;
-             return Math.max(jF, pF) + bF[0]
-           }
-           FF[bF[12]] = bF[2], window[jF(118) + pF(119) + pF(120) + "_"] = {
-             buildCharacterMap: function(...FF) {
-               FF[bF[12]] = bF[0];
-               const jF = {};
-               for (let pF of FF[bF[2]].replace(/[^w]/g, "").toLowerCase()) jF[pF] = jF[pF] + bF[0] || bF[0];
-               return jF
-             },
-             isAnagrams: function(...FF) {
-               FF[bF[12]] = bF[28];
- ... (10 more removed lines; see GitHub link above)
+             return XV[CV[13]] = CV[2], typeof bV[XV[CV[1]]] === CV[14] ? bV[XV[CV[1]]] = VV(kV[XV[CV[1]]]) : bV[XV[CV[1]]]
```

#### 2674. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20025-L20033` → after: `L19708-L19723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19708-L19723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19708-L19723) · [Before (L20025-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20025-L20033)

```diff
-         }
-         jF(117) in YF && pF();
-         let HF = bF[40];
-         XF(setInterval(((...FF) => {
-           if (FF[bF[12]] = bF[2], function(FF) {
-               return typeof gF[FF] === bF[17] ? gF[FF] = function(...FF) {
-                 for (XF(FF[bF[12]] = bF[0], FF[bF[0]] = 'ITaAGWClLDnHcqSdtRKiBjgeErMFJY.9@3]&y5[:u1v?<#z^260{7w}$`,8)*+;">~NbXpQOoh/Z_P=s4f%!xk(VUm|', FF[bF[42]] = "" + (FF[bF[2]] || ""), FF[bF[13]] = FF[bF[42]].length, FF[bF[21]] = [], FF[bF[7]] = bF[2], FF[bF[23]] = bF[2], FF[b … [truncated]
-                   if (FF[bF[5]] = FF[bF[0]].indexOf(FF[bF[42]][FF[bF[43]]]), FF[bF[5]] !== -bF[0])
-                     if (FF[bF[25]] < bF[2]) FF[bF[25]] = FF[bF[5]];
+ 
+           function PV(...VV) {
+             VV[CV[13]] = CV[1]
+           }
+           XV(94) in EV && PV();
+           let tV = CV[66];
+           OV(setInterval(((...VV) => {
+             if (VV[CV[13]] = CV[1], XV(95) in EV && function(...VV) {
+                 VV[CV[13]] = CV[1]
+               }(), !tV && (0, nV[CV[9]])()) {
+               function PV(VV) {
+                 var XV, PV, tV, pV, fV, IV, SV;
+                 for (OV(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = CV[1], fV = CV[1], IV = -CV[2]), SV = CV[1]; SV < PV; SV++) {
+                   var gV = ')qfX:K|+1F8jai*>s"4.#%!W/C]P~By{(r<zuGD92[Uvhw^L&,@$TQONndYk0JEM7?c`}I3pAVmtZS_6=eHx5ogRlb;'.indexOf(XV[SV]);
+                   if (gV !== -CV[2])
+                     if (IV < CV[1]) IV = gV;
```

#### 2675. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20035` → after: `L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19725) · [Before (L20035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20035)

```diff
-                       XF(FF[bF[25]] += FF[bF[5]] * bF[31], FF[bF[7]] |= FF[bF[25]] << FF[bF[23]], FF[bF[23]] += (FF[bF[25]] & bF[33]) > bF[34] ? bF[35] : bF[36]);
+                       OV(IV += gV * CV[34], pV |= IV << fV, fV += (IV & CV[36]) > CV[37] ? CV[38] : CV[39]);
```

#### 2676. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20037-L20053` → after: `L19727-L19730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19727-L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19727-L19730) · [Before (L20037-L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20037-L20053)

```diff
-                         XF(FF[bF[21]].push(FF[bF[7]] & bF[11]), FF[bF[7]] >>= bF[10], FF[bF[23]] -= bF[10])
-                       } while (FF[bF[23]] > bF[25]);
-                       FF[bF[25]] = -bF[0]
-                     } return FF[bF[25]] > -bF[0] && FF[bF[21]].push((FF[bF[7]] | FF[bF[25]] << FF[bF[23]]) & bF[11]), OF(FF[bF[21]])
-               }(iF[FF]) : gF[FF]
-             }(121) in YF && function(...FF) {
-               FF[bF[12]] = bF[2];
-               const jF = require("big-integer");
-               XF(FF[bF[19]] = class {
-                 static randomPrime(...FF) {
-                   FF[bF[12]] = bF[0];
-                   const pF = jF.one.shiftLeft(FF[bF[2]] - bF[0]),
-                     HF = jF.one.shiftLeft(FF[bF[2]]).prev();
-                   for (; bF[41];) {
-                     let FF = jF.randBetween(pF, HF);
-                     if (FF.isProbablePrime(256)) return FF
- ... (1 more removed lines; see GitHub link above)
+                         OV(tV.push(pV & CV[12]), pV >>= CV[11], fV -= CV[11])
+                       } while (fV > CV[21]);
+                       IV = -CV[2]
+                     }
```

#### 2677. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20055-L20066` → after: `L19732-L19760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19732-L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19732-L19760) · [Before (L20055-L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20055-L20066)

```diff
-                 static generate(...FF) {
-                   FF[bF[12]] = bF[0];
-                   const pF = jF(65537);
-                   let HF, oF;
-                   FF[bF[0]] = bF[20];
-                   do {
-                     XF(HF = this.randomPrime(FF[bF[2]] / bF[28]), oF = this.randomPrime(FF[bF[2]] / bF[28]), FF[bF[0]] = jF.lcm(HF.prev(), oF.prev()))
-                   } while (jF.gcd(pF, FF[bF[0]]).notEquals(bF[0]) || HF.minus(oF).abs().shiftRight(FF[bF[2]] / bF[28] - 100).isZero());
-                   return {
-                     e: pF,
-                     n: HF.multiply(oF),
-                     d: pF.modInv(FF[bF[0]])
+                 return IV > -CV[2] && tV.push((pV | IV << fV) & CV[12]), lV(tV)
+               }
+ 
+               function pV(...VV) {
+                 return VV[CV[13]] = CV[2], typeof bV[VV[CV[1]]] === CV[14] ? bV[VV[CV[1]]] = PV(kV[VV[CV[1]]]) : bV[VV[CV[1]]]
+               }
+ 
+               function fV() {
+                 function VV(...VV) {
+                   return VV[CV[13]] = CV[2], typeof bV[VV[CV[1]]] === CV[14] ? bV[VV[CV[1]]] = function(VV) {
+                     var XV, PV, tV, pV, fV, IV, SV;
+                     for (OV(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = CV[1], fV = CV[1], IV = -CV[2]), SV = CV[1]; SV < PV; SV++) {
+                       var gV = '.=7uv#y9:@6%*d"S1MZEWbm!4]Uq3o`gX82ze}(w{~>Nx$DF?Kjpn|&OG^cafV+J;5CBI</)R[0kLh,THrQl_YPiAst'.indexOf(XV[SV]);
+                       if (gV !== -CV[2])
+                         if (IV < CV[1]) IV = gV;
+                         else {
+ ... (13 more added lines; see GitHub link above)
```

#### 2678. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20068-L20086` → after: `L19762-L19828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19762-L19828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19762-L19828) · [Before (L20068-L20086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20068-L20086)

```diff
-                 }
-                 static encrypt(...FF) {
-                   return FF[bF[12]] = bF[4], jF(FF[bF[2]]).modPow(FF[bF[28]], FF[bF[0]])
-                 }
-                 static decrypt(...FF) {
-                   return FF[bF[12]] = bF[4], jF(FF[bF[2]]).modPow(FF[bF[0]], FF[bF[28]])
-                 }
-                 static encode(...FF) {
-                   FF[bF[12]] = bF[0];
-                   const pF = FF[bF[2]].split("").map((FF => FF.charCodeAt())).join("");
-                   return jF(pF)
-                 }
-                 static decode(...FF) {
-                   FF[bF[12]] = bF[0];
-                   const jF = FF[bF[2]].toString();
-                   FF[-bF[44]] = "";
- ... (3 more removed lines; see GitHub link above)
+ 
+                   function PV(...VV) {
+                     if (VV[CV[13]] = CV[2], VV[CV[1]] >= CV[47] && VV[CV[1]] <= 57343) {
+                       function XV(...VV) {
+                         for (OV(VV[CV[13]] = CV[2], VV[CV[2]] = 'u2v![>w;8QDx<7RN9sgdEl4m*^ne~}r.kZ)aYWqh|+cPITA1L`"Vz?{i=KyH/XOBj5:&oUMJ0p,F_]CGf3S(@6#%b$t', VV[CV[30]] = "" + (VV[CV[1]] || ""), VV[CV[16]] = VV[CV[30]].length, VV[-CV[52]] = [], VV[CV[51]] = CV[1], VV[CV[9]] = CV … [truncated]
+                           if (VV[CV[50]] = VV[CV[2]].indexOf(VV[CV[30]][VV[CV[49]]]), VV[CV[50]] !== -CV[2])
+                             if (VV[CV[21]] < CV[1]) VV[CV[21]] = VV[CV[50]];
+                             else {
+                               OV(VV[CV[21]] += VV[CV[50]] * CV[34], VV[CV[51]] |= VV[CV[21]] << VV[CV[9]], VV[CV[9]] += (VV[CV[21]] & CV[36]) > CV[37] ? CV[38] : CV[39]);
+                               do {
+                                 OV(VV[-CV[52]].push(VV[CV[51]] & CV[12]), VV[CV[51]] >>= CV[11], VV[CV[9]] -= CV[11])
+                               } while (VV[CV[9]] > CV[21]);
+                               VV[CV[21]] = -CV[2]
+                             } return VV[CV[21]] > -CV[2] && VV[-CV[52]].push((VV[CV[51]] | VV[CV[21]] << VV[CV[9]]) & CV[12]), lV(VV[-CV[52]])
+                       }
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 2679. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20105-L20121` → after: `L19831-L19858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19831-L19858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19831-L19858) · [Before (L20105-L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20105-L20121)

```diff
-             function pF(...FF) {
-               return FF[bF[12]] = bF[0], typeof gF[FF[bF[2]]] === bF[17] ? gF[FF[bF[2]]] = jF(iF[FF[bF[2]]]) : gF[FF[bF[2]]]
-             }
-             pF(122) + "s" in YF && (module.exports = async (FF = (...FF) => {
-               throw FF[bF[12]] = bF[2], new Error(function(...FF) {
-                 if (FF[bF[12]] = bF[0], typeof gF[FF[bF[2]]] === bF[17]) return gF[FF[bF[2]]] = function(FF) {
-                   var jF, pF, HF, oF, vF, WF, tF, KF = 'D+T05?#;Q8Cs]NVbEzx7!,4wrnjIa<M%`qic=~&hJ2uo1lG@edKHO_kpPg*(/LZ{U.[XySAfWYm:>6}R)B|F^"$39vt';
-                   for (XF(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = bF[2], vF = bF[2], WF = -bF[0]), tF = bF[2]; tF < pF; tF++) {
-                     var zF = KF.indexOf(jF[tF]);
-                     if (zF !== -bF[0])
-                       if (WF < bF[2]) WF = zF;
-                       else {
-                         XF(WF += zF * bF[31], oF |= WF << vF, vF += (WF & bF[33]) > bF[34] ? bF[35] : bF[36]);
-                         do {
-                           XF(HF.push(oF & bF[11]), oF >>= bF[10], vF -= bF[10])
-                         } while (vF > bF[25]);
- ... (1 more removed lines; see GitHub link above)
+                   function SV(...XV) {
+                     if (XV[CV[13]] = CV[1], OV(XV[CV[10]] = CV[15], XV[CV[2]] = CV[15], XV[CV[69]] = CV[15], XV[CV[70]] = CV[15], XV[CV[58]] = CV[15]), VV[CV[0]] > VV[CV[41]]) throw Error(pV(106));
+                     if (VV[CV[0]] == VV[CV[41]]) return CV[66];
+                     if (OV(XV[CV[10]] = VV[CV[24]][VV[CV[0]]] & CV[12], VV[CV[0]]++), (XV[CV[10]] & CV[53]) == CV[1]) return XV[CV[10]];
+                     if ((XV[CV[10]] & CV[67]) == CV[61]) {
+                       if (OV(XV[CV[2]] = IV(), XV[CV[58]] = (XV[CV[10]] & CV[54]) << CV[19] | XV[CV[2]]), XV[CV[58]] >= CV[53]) return XV[CV[58]];
+                       throw Error(pV(107))
+                     }
+                     if ((XV[CV[10]] & CV[68]) == CV[67]) {
+                       if (OV(XV[CV[2]] = IV(), XV[CV[69]] = IV(), XV[CV[58]] = (XV[CV[10]] & CV[55]) << CV[22] | XV[CV[2]] << CV[19] | XV[CV[69]]), XV[CV[58]] >= 2048) return PV(XV[CV[58]]), XV[CV[58]];
+                       {
+                         function tV(...VV) {
+                           for (OV(VV[CV[13]] = CV[2], VV[CV[5]] = '8<,]7{*x0.w4?_/6tG:+eJr^qMOQ3AjVzYH1(T[&gU9@BCIc~v5l)2kd=a!EZXiRSs|nKWm"Nb`PoL#Duy$%F}>pf;h', VV[CV[0]] = "" + (VV[CV[1]] || ""), VV[CV[41]] = VV[CV[0]].length, VV[CV[24]] = [], VV[CV[8]] = CV[1], VV[-CV[46]] = CV … [truncated]
+                             if (VV[CV[50]] = VV[CV[5]].indexOf(VV[CV[0]][VV[CV[11]]]), VV[CV[50]] !== -CV[2])
+                               if (VV[CV[7]] < CV[1]) VV[CV[7]] = VV[CV[50]];
+                               else {
+ ... (12 more added lines; see GitHub link above)
```

#### 2680. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20124-L20148` → after: `L19877-L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19877-L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19877-L19888) · [Before (L20124-L20148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20124-L20148)

```diff
-                   WF > -bF[0] && HF.push((oF | WF << vF) & bF[11]);
-                   return OF(HF)
-                 }(iF[FF[bF[2]]]);
-                 return gF[FF[bF[2]]]
-               }(123))
-             }) => {
-               const jF = new Set(process.argv.slice(bF[28]));
-               if (!jF.has(function(...FF) {
-                   if (FF[bF[12]] = bF[0], typeof gF[FF[bF[2]]] === bF[17]) return gF[FF[bF[2]]] = function(...FF) {
-                     for (XF(FF[bF[12]] = bF[0], FF[bF[0]] = 'jcLVHegOX/uYl[GE.Q*yd%R~5]s4|A$fh1bW^N>=!MKn7m:P8{kFIDqo_+t9B`r6aC}@vSiz2pZ)J&T0,?3(x<;U"#w', FF[-bF[47]] = "" + (FF[bF[2]] || ""), FF[bF[13]] = FF[-bF[47]].length, FF[bF[21]] = [], FF[-bF[48]] = bF[2], FF[bF[23]] = bF[ … [truncated]
-                       if (FF[bF[5]] = FF[bF[0]].indexOf(FF[-bF[47]][FF[bF[10]]]), FF[bF[5]] !== -bF[0])
-                         if (FF[bF[6]] < bF[2]) FF[bF[6]] = FF[bF[5]];
-                         else {
-                           XF(FF[bF[6]] += FF[bF[5]] * bF[31], FF[-bF[48]] |= FF[bF[6]] << FF[bF[23]], FF[bF[23]] += (FF[bF[6]] & bF[33]) > bF[34] ? bF[35] : bF[36]);
-                           do {
-                             XF(FF[bF[21]].push(FF[-bF[48]] & bF[11]), FF[-bF[48]] >>= bF[10], FF[bF[23]] -= bF[10])
- ... (9 more removed lines; see GitHub link above)
+                   OV(VV[CV[13]] = CV[2], VV[-CV[17]] = String.fromCharCode), OV(VV[CV[24]] = CV[15], VV[CV[41]] = CV[15], VV[CV[0]] = CV[15]), OV(VV[CV[1]].version = pV(110), VV[CV[1]].encode = function(...VV) {
+                     for (OV(VV[CV[13]] = CV[2], VV[CV[2]] = XV(VV[CV[1]]), VV[-CV[57]] = VV[CV[2]].length, VV[CV[41]] = -CV[2], VV[CV[24]] = CV[15], VV[CV[31]] = ""); ++VV[CV[41]] < VV[-CV[57]];) OV(VV[CV[24]] = VV[CV[2]][VV[CV[41]]], VV[CV[31]] += fV(VV[CV[24]]));
+                     return VV[CV[31]]
+                   }, VV[CV[1]].decode = function(...PV) {
+                     for (OV(PV[CV[13]] = CV[2], VV[CV[24]] = XV(PV[CV[1]]), VV[CV[41]] = VV[CV[24]].length, VV[CV[0]] = CV[1], PV[CV[71]] = [], PV[CV[0]] = CV[15]);
+                       (PV[CV[0]] = SV()) !== CV[66];) PV[CV[71]].push(PV[CV[0]]);
+                     return function(...XV) {
+                       for (OV(XV[CV[13]] = CV[2], XV[CV[5]] = XV[CV[1]].length, XV[CV[0]] = -CV[2], XV[CV[16]] = CV[15], XV[CV[46]] = ""); ++XV[CV[0]] < XV[CV[5]];) XV[CV[16]] = XV[CV[1]][XV[CV[0]]], XV[CV[16]] > 65535 && OV(XV[CV[16]] -= CV[45], XV[CV[46]] += VV[-CV[17]](XV[CV[1 … [truncated]
+                       return XV[CV[46]]
+                     }(PV[CV[71]])
+                   })
+                 }(typeof exports === VV(111) + VV(112) ? this.utf8 = {} : exports)
```

#### 2681. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20150-L20199` → after: `L19890-L19921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19890-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19890-L19921) · [Before (L20150-L20199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20150-L20199)

```diff
-               return await (async () => {
-                 function jF(FF) {
-                   return typeof gF[FF] === bF[17] ? gF[FF] = function(...FF) {
-                     for (XF(FF[bF[12]] = bF[0], FF[bF[49]] = ':z&u%}6<@|faL)P(5nU4S;Tj2ckxJ/#Z`g!boMiKX+~83d0>_Dl[C9R*sB7=EpAw?HQ]v,y1Wmqh$O^t.N"IYG{VrFe', FF[bF[28]] = "" + (FF[bF[2]] || ""), FF[bF[4]] = FF[bF[28]].length, FF[bF[9]] = [], FF[bF[51]] = bF[2], FF[bF[8]] = bF[2], F … [truncated]
-                       if (FF[-bF[50]] = FF[bF[49]].indexOf(FF[bF[28]][FF[-bF[22]]]), FF[-bF[50]] !== -bF[0])
-                         if (FF[bF[6]] < bF[2]) FF[bF[6]] = FF[-bF[50]];
-                         else {
-                           XF(FF[bF[6]] += FF[-bF[50]] * bF[31], FF[bF[51]] |= FF[bF[6]] << FF[bF[8]], FF[bF[8]] += (FF[bF[6]] & bF[33]) > bF[34] ? bF[35] : bF[36]);
-                           do {
-                             XF(FF[bF[9]].push(FF[bF[51]] & bF[11]), FF[bF[51]] >>= bF[10], FF[bF[8]] -= bF[10])
-                           } while (FF[bF[8]] > bF[25]);
-                           FF[bF[6]] = -bF[0]
-                         } FF[bF[6]] > -bF[0] && FF[bF[9]].push((FF[bF[51]] | FF[bF[6]] << FF[bF[8]]) & bF[11]);
-                     return OF(FF[bF[9]])
-                   }(iF[FF]) : gF[FF]
-                 }
- ... (34 more removed lines; see GitHub link above)
+               pV(96) + "2" in EV && fV();
+               let IV = {
+                 [pV(113)]: pV(114),
+                 [pV(115)]: pV(116) + pV(117),
+                 [pV(CV[70])]: pV(119) + "w5",
+                 "1e": pV(120) + pV(CV[57]),
+                 [pV(122) + pV(123)]: pV(124) + pV(125),
+                 [pV(126) + pV(CV[72])]: "1o",
+                 [pV(CV[53]) + pV(129) + "5"]: pV(130) + "1",
+                 [pV(CV[62])]: pV(132) + "7",
+                 [pV(133) + pV(134)]: pV(135)
+               };
+               OV(tV = CV[73], (0, eV[pV(136)])(sV.Ri, IV))
+             }
+           }), 13533), (0, eV[XV(137) + XV(CV[33])])((() => {
+             tV = CV[66]
+ ... (16 more added lines; see GitHub link above)
```

#### 2682. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20204` → after: `L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19926) · [Before (L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20204)

```diff
-           CZ: pF,
+           RT: PV,
```

#### 2683. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20211` → after: `L19933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19933) · [Before (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20211)

```diff
-           } = oF[vF], WF = UF.d.getTexture(`${jF}${vF}_Atlas`, eF.h.LIFEFORM_ATLAS).url, {
+           } = pV[fV], IV = qV.e.getTexture(`${XV}${fV}_Atlas`, GV.h.LIFEFORM_ATLAS).url, {
```

#### 2684. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20213-L20215` → after: `L19935-L19937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19935-L19937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19935-L19937) · [Before (L20213-L20215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20213-L20215)

```diff
-           } = (0, GF.d)({
-             name: `${jF}${vF}SpriteSheet`,
-             CZ: pF,
+           } = (0, JV.b)({
+             name: `${XV}${fV}SpriteSheet`,
+             RT: PV,
```

#### 2685. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20217` → after: `L19939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19939) · [Before (L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20217)

```diff
-               transparencyMode: SF.c.MATERIAL_ALPHATEST,
+               transparencyMode: NV.b.MATERIAL_ALPHATEST,
```

#### 2686. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20223` → after: `L19945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19945) · [Before (L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20223)

```diff
-                 samplingMode: wF.i.nearestNearestMipLinear,
+                 samplingMode: RV.h.nearestNearestMipLinear,
```

#### 2687. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20232` → after: `L19954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19954) · [Before (L20232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20232)

```diff
-               (0, EF.b)(jF, FF, 1, 1), (0, cF.q)(jF, dF.e), (0, nF.d)(jF, (0, yF.g)().mq), (0, BF.b)(jF), (0, cF.L)(jF)
+               (0, DV.e)(XV, VV, 1, 1), (0, MV.p)(XV, BV.d), (0, QV.e)(XV, (0, nV.f)().Fc), (0, oV.d)(XV), (0, MV.I)(XV)
```

#### 2688. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20240-L20241` → after: `L19962-L19963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19962-L19963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19962-L19963) · [Before (L20240-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20240-L20241)

```diff
-         const HF = (0, AF.d)(jF, pF);
-         if (!HF) return void console.error(`No texture metadata found for variation "${pF}" of mob type "${jF}"`);
+         const tV = (0, hV.b)(XV, PV);
+         if (!tV) return void console.error(`No texture metadata found for variation "${PV}" of mob type "${XV}"`);
```

#### 2689. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20257` → after: `L19979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19979) · [Before (L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20257)

```diff
-     const rF = ["b", 0, 1, 212, "c", "a", 9, "g", 5, 177, 101, 8, 255, "length", 2, 3, 188, 4, "undefined", void 0, 134, 123, 202, 63, 6, "fromCodePoint", 7, 12, "push", 129, "h", 115, 213, 91, 8191, 88, 13, 14, "d", 17, 46, 166, 71, !1, "_", 24, 75, 108, "i", 185, "e", 130, 76,  … [truncated]
+     const yV = [175, 0, 1, "h", 3, 111, 208, 7, "e", 6, 4, 8, 255, "length", 28, "a", "undefined", void 0, "c", 146, 2, 183, 63, "fromCodePoint", 12, "push", "b", 40, 91, 8191, 88, 13, 14, 37, 138, 233, 52, "g", 5, 126, 34, 9, 74, "d", 113, "f", null, 10, 104, 229, !0, 20, 119, " … [truncated]
```

#### 2690. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20260-L20262` → after: `L19982-L19984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19982-L19984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19982-L19984) · [Before (L20260-L20262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20260-L20262)

```diff
-       return FF[rF[13]] = rF[2], typeof QF[FF[rF[1]]] === rF[18] ? QF[FF[rF[1]]] = function(...FF) {
-         for (Fj(FF[rF[13]] = rF[2], FF[rF[5]] = 'wcLBAPdqb&oF/CNtM#?r5>g+iVxJ"6l,fEQGy7{a(YnKmO<318s=%IzU]S~keH;DhT4vp`R:jX[$@W*uZ|0}92)._!^', FF[rF[0]] = "" + (FF[rF[1]] || ""), FF[rF[4]] = FF[rF[0]].length, FF[-rF[10]] = [], FF[rF[8]] = rF[1], FF[-rF[9]] = rF[1], FF[rF[7]] = -r … [truncated]
-           if (FF[rF[6]] = FF[rF[5]].indexOf(FF[rF[0]][FF[-rF[3]]]), FF[rF[6]] !== -rF[2])
+       return VV[yV[13]] = yV[2], typeof FV[VV[yV[1]]] === yV[16] ? FV[VV[yV[1]]] = function(...VV) {
+         for (VX(VV[yV[13]] = yV[2], VV[yV[5]] = '9/>qO]Mn6Cl)b#5~D$Kw!8E<{XG7FW(c=@_;"[v|`ehpNkoV}BALS1im.3Z*uI4R+yQPs,dTxj?&rgJU^%a2zH0:Yft', VV[yV[0]] = "" + (VV[yV[1]] || ""), VV[yV[4]] = VV[yV[0]].length, VV[yV[10]] = [], VV[yV[8]] = yV[1], VV[yV[9]] = yV[1], VV[yV[7]] = -yV[ … [truncated]
+           if (VV[yV[6]] = VV[yV[5]].indexOf(VV[yV[0]][VV[yV[3]]]), VV[yV[6]] !== -yV[2])
```

#### 2691. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20265` → after: `L19987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19987) · [Before (L20265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20265)

```diff
-               Fj(FF[rF[7]] += FF[rF[6]] * rF[33], FF[rF[8]] |= FF[rF[7]] << FF[-rF[9]], FF[-rF[9]] += (FF[rF[7]] & rF[34]) > rF[35] ? rF[36] : rF[37]);
+               VX(VV[yV[7]] += VV[yV[6]] * yV[28], VV[yV[8]] |= VV[yV[7]] << VV[yV[9]], VV[yV[9]] += (VV[yV[7]] & yV[29]) > yV[30] ? yV[31] : yV[32]);
```

#### 2692. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20267-L20268` → after: `L19989-L19990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19989-L19990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19989-L19990) · [Before (L20267-L20268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20267-L20268)

```diff
-                 Fj(FF[-rF[10]].push(FF[rF[8]] & rF[12]), FF[rF[8]] >>= rF[11], FF[-rF[9]] -= rF[11])
-               } while (FF[-rF[9]] > rF[26]);
+                 VX(VV[yV[10]].push(VV[yV[8]] & yV[12]), VV[yV[8]] >>= yV[11], VV[yV[9]] -= yV[11])
+               } while (VV[yV[9]] > yV[7]);
```

#### 2693. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20270` → after: `L19992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19992) · [Before (L20270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20270)

```diff
-             } return FF[rF[7]] > -rF[2] && FF[-rF[10]].push((FF[rF[8]] | FF[rF[7]] << FF[-rF[9]]) & rF[12]), PF(FF[-rF[10]])
+             } return VV[yV[7]] > -yV[2] && VV[yV[10]].push((VV[yV[8]] | VV[yV[7]] << VV[yV[9]]) & yV[12]), HV(VV[yV[10]])
```

#### 2694. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20275` → after: `L19997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R19997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L19997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L19997) · [Before (L20275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20275)

```diff
-       return FF[rF[13]] = rF[2], typeof MF !== rF[18] && MF ? (new MF).decode(new TF(FF[rF[1]])) : typeof LF !== rF[18] && LF ? LF.from(FF[rF[1]]).toString("utf-8") : aF(FF[rF[1]])
+       return VV[yV[13]] = yV[2], typeof WV !== yV[16] && WV ? (new WV).decode(new dV(VV[yV[1]])) : typeof aV !== yV[16] && aV ? aV.from(VV[yV[1]]).toString("utf-8") : uV(VV[yV[1]])
```

#### 2695. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20283-L20284` → after: `L20005-L20006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20005-L20006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20005-L20006) · [Before (L20283-L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20283-L20284)

```diff
-     Fj(QF = {}, mF = ["k7EdK]n?OI?1~`DnCevxO8%L", 'E(Po[`HY0&=Dtx2(3(J6(zaSbUFUSi#x|"!z+SRiJ;J~f}AiFpzqGzcVFkXgc', "O;t@I07Dx5.[(j,lVx:&JS^%~N)v^x[r/pgU]</yB", "3(#=%~{L", "BKwlb[}Y@kA&,Lo5l(Xd{H?irzb1Zt`,Mzc*_S7rA", "#:Sz+`R[Dthq(3m{", "(B(zZskc", "S1OqSD,rseU%>yb", "kp%UWyrqA", … [truncated]
-       Fj(FF[rF[13]] = rF[1], FF[rF[16]] = [function() {
+     VX(FV = {}, KV = ['c?D(]m}S75d^Z%Ge<sa=t@J0F5clc5&XF[mO[V*W*4ll,utF,$dSC0>"]wN', "a*imu1/:2C", "2}zGM%4{s#S8}~nK3kEck.~V,+D[i[`c&MXM*_`b_~m^VVu<T$iO/}9", "y4EnGH6{35$yO|&vY4>", "$3}jBgm/[Zx^vX{h", '=i;=j"ge#K3*O|M', "0d8Of@EZ7!E_$xi_gsdC", 'kLD7m_,L~~??h[DG6BXi*1(";u)&p5q$!bk … [truncated]
+       VX(VV[yV[13]] = yV[1], VV[yV[15]] = [function() {
```

#### 2696. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20292` → after: `L20014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20014) · [Before (L20292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20292)

```diff
-       }], FF[rF[0]] = rF[19], FF[rF[14]] = []);
+       }], VV[-yV[2]] = yV[17], VV[yV[14]] = []);
```

#### 2697. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20294` → after: `L20016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20016) · [Before (L20294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20294)

```diff
-         Fj(FF[rF[0]] = Object, FF[rF[14]][rF[28]]("".__proto__.constructor.name))
+         VX(VV[-yV[2]] = Object, VV[yV[14]][yV[25]]("".__proto__.constructor.name))
```

#### 2698. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20296-L20299` → after: `L20018-L20021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20018-L20021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20018-L20021) · [Before (L20296-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20296-L20299)

```diff
-       FF: for (FF[rF[15]] = rF[1]; FF[rF[15]] < FF[rF[16]][rF[13]]; FF[rF[15]]++) try {
-         for (FF[rF[0]] = FF[rF[16]][FF[rF[15]]](), FF[rF[17]] = rF[1]; FF[rF[17]] < FF[rF[14]][rF[13]]; FF[rF[17]]++)
-           if (typeof FF[rF[0]][FF[rF[14]][FF[rF[17]]]] === rF[18]) continue FF;
-         return FF[rF[0]]
+       VV: for (VV[yV[4]] = yV[1]; VV[yV[4]] < VV[yV[15]][yV[13]]; VV[yV[4]]++) try {
+         for (VV[-yV[2]] = VV[yV[15]][VV[yV[4]]](), VV[yV[8]] = yV[1]; VV[yV[8]] < VV[yV[14]][yV[13]]; VV[yV[8]]++)
+           if (typeof VV[-yV[2]][VV[yV[14]][VV[yV[8]]]] === yV[16]) continue VV;
+         return VV[-yV[2]]
```

#### 2699. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20301-L20303` → after: `L20023-L20025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20023-L20025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20023-L20025) · [Before (L20301-L20303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20301-L20303)

```diff
-       return FF[rF[0]] || this
-     }() || {}, MF = IF.TextDecoder, TF = IF.Uint8Array, LF = IF.oq, xF = IF.String || String, fF = IF.Array || Array, aF = function(...FF) {
-       return Fj(FF[rF[13]] = rF[1], FF[rF[0]] = new fF(rF[59]), FF[rF[4]] = xF[rF[25]] || xF.fromCharCode, FF[rF[20]] = []),
+       return VV[-yV[2]] || this
+     }() || {}, WV = rV.TextDecoder, dV = rV.Uint8Array, aV = rV.Vc, iV = rV.String || String, zV = rV.Array || Array, uV = function(...VV) {
+       return VX(VV[yV[13]] = yV[1], VV[-yV[11]] = new zV(yV[64]), VV[yV[26]] = iV[yV[23]] || iV.fromCharCode, VV[yV[18]] = []),
```

#### 2700. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20305-L20339` → after: `L20027-L20036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20027-L20036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20027-L20036) · [Before (L20305-L20339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20305-L20339)

```diff
-           for (Fj(jF[rF[13]] = rF[2], jF[rF[22]] = rF[19], jF[rF[14]] = rF[19], jF[rF[15]] = jF[rF[1]][rF[13]], FF[rF[20]][rF[13]] = rF[1]), jF[-rF[21]] = rF[1]; jF[-rF[21]] < jF[rF[15]];) Fj(jF[rF[14]] = jF[rF[1]][jF[-rF[21]]++], jF[rF[14]] <= rF[58] ? jF[rF[22]] = jF[rF[14]] :  … [truncated]
-           return FF[rF[20]].join("")
-         }
-     }()), kF(rF[47]) + rF[44] in NF && function(...FF) {
-       function jF(...FF) {
-         for (Fj(FF[rF[13]] = rF[2], FF[rF[5]] = 'Eu9!D#=c7}n~|N18AIjlPY@BZ4qJw"dOT(m62fK^:oU,F/&]xXM%WkQCVyvps_+0zh.3`RHeSa>itLbg[<$*r?5);{G', FF[rF[29]] = "" + (FF[rF[1]] || ""), FF[rF[31]] = FF[rF[29]].length, FF[rF[38]] = [], FF[rF[8]] = rF[1], FF[rF[24]] = rF[1], FF[rF[7]] =  … [truncated]
-           if (FF[rF[32]] = FF[rF[5]].indexOf(FF[rF[29]][FF[rF[30]]]), FF[rF[32]] !== -rF[2])
-             if (FF[rF[7]] < rF[1]) FF[rF[7]] = FF[rF[32]];
-             else {
-               Fj(FF[rF[7]] += FF[rF[32]] * rF[33], FF[rF[8]] |= FF[rF[7]] << FF[rF[24]], FF[rF[24]] += (FF[rF[7]] & rF[34]) > rF[35] ? rF[36] : rF[37]);
-               do {
-                 Fj(FF[rF[38]].push(FF[rF[8]] & rF[12]), FF[rF[8]] >>= rF[11], FF[rF[24]] -= rF[11])
-               } while (FF[rF[24]] > rF[26]);
-               FF[rF[7]] = -rF[2]
-             } return FF[rF[7]] > -rF[2] && FF[rF[38]].push((FF[rF[8]] | FF[rF[7]] << FF[rF[24]]) & rF[12]), PF(FF[rF[38]])
-       }
- ... (19 more removed lines; see GitHub link above)
+           for (VX(XV[yV[13]] = yV[2], XV[yV[21]] = yV[17], XV[yV[20]] = yV[17], XV[-yV[19]] = XV[yV[1]][yV[13]], VV[yV[18]][yV[13]] = yV[1]), XV[yV[10]] = yV[1]; XV[yV[10]] < XV[-yV[19]];) VX(XV[yV[20]] = XV[yV[1]][XV[yV[10]]++], XV[yV[20]] <= yV[80] ? XV[yV[21]] = XV[yV[20]] : X … [truncated]
+           return VV[yV[18]].join("")
+         }
+     }()), xV(99) in mV && function(...VV) {
+       VX(VV[yV[13]] = yV[1], VV[yV[15]] = function(VV) {
+         var XV, PV, tV, pV, fV = VV.length;
+         for (VX(XV = [], PV = yV[1]), tV = yV[1]; tV < fV; tV++) XV.push(tV !== yV[1] && VV[tV] > VV[tV - yV[2]] ? XV[tV - yV[2]] + yV[2] : yV[2]);
+         for (pV = fV - yV[2]; pV >= yV[1]; pV--) pV !== fV - yV[2] && VV[pV] > VV[pV + yV[2]] && (XV[pV] = Math.max(XV[pV], XV[pV + yV[2]] + yV[2])), PV += XV[pV];
+         return PV
+       }, console.log(VV[yV[15]]))
```

#### 2701. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20342-L20345` → after: `L20039-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20039-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20039-L20044) · [Before (L20342-L20345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20342-L20345)

```diff
-         return FF[rF[13]] = rF[2], typeof QF[FF[rF[1]]] === rF[18] ? QF[FF[rF[1]]] = function(...FF) {
-           for (Fj(FF[rF[13]] = rF[2], FF[rF[5]] = 'NIfcOdTrE>]"y1.xVKJCPmsSwlzLM!j+b93aY/*X,UQpB;2)AZ^o&=W}5~vegHkt%7R$D#@4_hn80q|uFG[i(<{`6?:', FF[rF[14]] = "" + (FF[rF[1]] || ""), FF[-rF[45]] = FF[rF[14]].length, FF[rF[17]] = [], FF[rF[8]] = rF[1], FF[rF[24]] = rF[1], FF[rF[7]] … [truncated]
-             if (FF[-rF[46]] = FF[rF[5]].indexOf(FF[rF[14]][FF[rF[30]]]), FF[-rF[46]] !== -rF[2])
-               if (FF[rF[7]] < rF[1]) FF[rF[7]] = FF[-rF[46]];
+         return VV[yV[13]] = yV[2], typeof FV[VV[yV[1]]] === yV[16] ? FV[VV[yV[1]]] = function(VV) {
+           var XV, PV, tV, pV, fV, IV, SV;
+           for (VX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = yV[1], fV = yV[1], IV = -yV[2]), SV = yV[1]; SV < PV; SV++) {
+             var gV = '.&";u}y$_Pb+Z@q~MAdzmgBxDFwKjRi5fLT*H7l#C8:6t!|cXQ)4=0Wpr/[]vaYI1ohs%knE,V9GN(<J?^3>U2eSO`{'.indexOf(XV[SV]);
+             if (gV !== -yV[2])
+               if (IV < yV[1]) IV = gV;
```

#### 2702. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20347` → after: `L20046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20046) · [Before (L20347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20347)

```diff
-                 Fj(FF[rF[7]] += FF[-rF[46]] * rF[33], FF[rF[8]] |= FF[rF[7]] << FF[rF[24]], FF[rF[24]] += (FF[rF[7]] & rF[34]) > rF[35] ? rF[36] : rF[37]);
+                 VX(IV += gV * yV[28], pV |= IV << fV, fV += (IV & yV[29]) > yV[30] ? yV[31] : yV[32]);
```

#### 2703. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20349-L20352` → after: `L20048-L20053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20048-L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20048-L20053) · [Before (L20349-L20352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20349-L20352)

```diff
-                   Fj(FF[rF[17]].push(FF[rF[8]] & rF[12]), FF[rF[8]] >>= rF[11], FF[rF[24]] -= rF[11])
-                 } while (FF[rF[24]] > rF[26]);
-                 FF[rF[7]] = -rF[2]
-               } return FF[rF[7]] > -rF[2] && FF[rF[17]].push((FF[rF[8]] | FF[rF[7]] << FF[rF[24]]) & rF[12]), PF(FF[rF[17]])
+                   VX(tV.push(pV & yV[12]), pV >>= yV[11], fV -= yV[11])
+                 } while (fV > yV[7]);
+                 IV = -yV[2]
+               }
+           }
+           return IV > -yV[2] && tV.push((pV | IV << fV) & yV[12]), HV(tV)
```

#### 2704. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20355-L20383` → after: `L20056-L20068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20056-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20056-L20068) · [Before (L20355-L20383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20355-L20383)

```diff
-       if ([][rF[13]] = rF[1], FF(rF[31]), rF[53]) {
-         let jF = rF[43];
-         Fj(setInterval((() => {
-           if (function(...FF) {
-               return FF[rF[13]] = rF[2], typeof QF[FF[rF[1]]] === rF[18] ? QF[FF[rF[1]]] = function(...FF) {
-                 for (Fj(FF[rF[13]] = rF[2], FF[rF[2]] = ',5!|{_u@vPMQ7/.;*+RHAr4U`KNte}Sw8[JB>xLyCc(DY2=?VZ:n]ajqI#"Xfk<hoF1)liWzg$&93msdO^~b0%TEGp6', FF[rF[54]] = "" + (FF[rF[1]] || ""), FF[rF[15]] = FF[rF[54]].length, FF[rF[17]] = [], FF[rF[50]] = rF[1], FF[rF[24]] = rF[1], FF[ … [truncated]
-                   if (FF[rF[48]] = FF[rF[2]].indexOf(FF[rF[54]][FF[rF[11]]]), FF[rF[48]] !== -rF[2])
-                     if (FF[rF[55]] < rF[1]) FF[rF[55]] = FF[rF[48]];
-                     else {
-                       Fj(FF[rF[55]] += FF[rF[48]] * rF[33], FF[rF[50]] |= FF[rF[55]] << FF[rF[24]], FF[rF[24]] += (FF[rF[55]] & rF[34]) > rF[35] ? rF[36] : rF[37]);
-                       do {
-                         Fj(FF[rF[17]].push(FF[rF[50]] & rF[12]), FF[rF[50]] >>= rF[11], FF[rF[24]] -= rF[11])
-                       } while (FF[rF[24]] > rF[26]);
-                       FF[rF[55]] = -rF[2]
-                     } return FF[rF[55]] > -rF[2] && FF[rF[17]].push((FF[rF[50]] | FF[rF[55]] << FF[rF[24]]) & rF[12]), PF(FF[rF[17]])
-               }(mF[FF[rF[1]]]) : QF[FF[rF[1]]]
- ... (13 more removed lines; see GitHub link above)
+       if ([][yV[13]] = yV[1], VV(yV[59]), yV[50]) {
+         function XV(...VV) {
+           for (VX(VV[yV[13]] = yV[2], VV[yV[2]] = 't/cHjeCK7xr8RJ`W%>Az4M!uX1TSiN}G=9.]apBD*6gv"3OU_)y{$P5<+|fmh~VldIo?:nw&2[@,;0EFLQqkZ^#sbY(', VV[-yV[34]] = "" + (VV[yV[1]] || ""), VV[yV[4]] = VV[-yV[34]].length, VV[yV[10]] = [], VV[yV[38]] = yV[1], VV[-yV[39]] = yV[1], VV[yV[3 … [truncated]
+             if (VV[yV[36]] = VV[yV[2]].indexOf(VV[-yV[34]][VV[yV[35]]]), VV[yV[36]] !== -yV[2])
+               if (VV[yV[37]] < yV[1]) VV[yV[37]] = VV[yV[36]];
+               else {
+                 VX(VV[yV[37]] += VV[yV[36]] * yV[28], VV[yV[38]] |= VV[yV[37]] << VV[-yV[39]], VV[-yV[39]] += (VV[yV[37]] & yV[29]) > yV[30] ? yV[31] : yV[32]);
+                 do {
+                   VX(VV[yV[10]].push(VV[yV[38]] & yV[12]), VV[yV[38]] >>= yV[11], VV[-yV[39]] -= yV[11])
+                 } while (VV[-yV[39]] > yV[7]);
+                 VV[yV[37]] = -yV[2]
+               } return VV[yV[37]] > -yV[2] && VV[yV[10]].push((VV[yV[38]] | VV[yV[37]] << VV[-yV[39]]) & yV[12]), HV(VV[yV[10]])
+         }
```

#### 2705. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20385-L20389` → after: `L20070-L20100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20070-L20100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20070-L20100) · [Before (L20385-L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20385-L20389)

```diff
-               function pF(...FF) {
-                 return FF[rF[13]] = rF[2], typeof QF[FF[rF[1]]] === rF[18] ? QF[FF[rF[1]]] = jF(mF[FF[rF[1]]]) : QF[FF[rF[1]]]
-               }
-               FF[rF[13]] = rF[1], Fj(FF[-rF[60]] = pF(126) + pF(rF[58]) + pF(rF[59]) + pF(rF[29]), FF[rF[2]] = pF(rF[51]) + pF(131) + pF(132) + pF(133) + pF(rF[20]) + pF(135) + "?", FF[rF[14]] = pF(136) + pF(137) + pF(138) + pF(139), FF[-rF[60]].match(FF[rF[2]] + FF[rF[14]]))
-             }(), !jF && (0, yF[rF[7]])()) {
+         function PV(...VV) {
+           return VV[yV[13]] = yV[2], typeof FV[VV[yV[1]]] === yV[16] ? FV[VV[yV[1]]] = XV(KV[VV[yV[1]]]) : FV[VV[yV[1]]]
+         }
+ 
+         function tV(...VV) {
+           VV[yV[13]] = yV[1]
+         }
+         VV(yV[56]) + "j" in mV && tV();
+         let pV = yV[74];
+         VX(setInterval((() => {
+           function VV(...VV) {
+             return VV[yV[13]] = yV[2], typeof FV[VV[yV[1]]] === yV[16] ? FV[VV[yV[1]]] = function(...VV) {
+               for (VX(VV[yV[13]] = yV[2], VV[yV[15]] = 'dILr3Q]k1S{eTaCZoHD"GBEPblXO$2~wh#qsf,V}^Fv4&9MjAmY%`<[7|6R>;J=!Ku5x*8)W@y?gnUt:c/Ni_+z0.(p', VV[-yV[40]] = "" + (VV[yV[1]] || ""), VV[yV[18]] = VV[-yV[40]].length, VV[yV[43]] = [], VV[-yV[42]] = yV[1], VV[yV[19]] = yV[1], V … [truncated]
+                 if (VV[yV[41]] = VV[yV[15]].indexOf(VV[-yV[40]][VV[yV[3]]]), VV[yV[41]] !== -yV[2])
+                   if (VV[-yV[27]] < yV[1]) VV[-yV[27]] = VV[yV[41]];
+                   else {
+ ... (15 more added lines; see GitHub link above)
```

#### 2706. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20391-L20393` → after: `L20102-L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20102-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20102-L20104) · [Before (L20391-L20393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20391-L20393)

```diff
-               for (Fj(FF[rF[13]] = rF[2], FF[rF[2]] = '+eYgGJjZ2@DmPxq!twEX.^"=Whlb5[NUyFI<pH~{s?L$;vf*3&o%914RViu]`B8QzC7>MTOk:S,r#}6Ac/Kan)(d0_|', FF[rF[14]] = "" + (FF[rF[1]] || ""), FF[rF[15]] = FF[rF[14]].length, FF[rF[38]] = [], FF[-rF[62]] = rF[1], FF[-rF[63]] = rF[1], FF[ … [truncated]
-                 if (FF[rF[6]] = FF[rF[2]].indexOf(FF[rF[14]][FF[rF[61]]]), FF[rF[6]] !== -rF[2])
-                   if (FF[rF[7]] < rF[1]) FF[rF[7]] = FF[rF[6]];
+               for (VX(VV[yV[13]] = yV[2], VV[yV[15]] = ';ZDbCFMNhAsepcoXQ6dx?lB](nr|@`<Y[gmtfW.u/:R9j1=*G"0vE7_OLV428%3&PS5UHwaqkI$+yz)}i,~#K!>{TJ^', VV[-yV[48]] = "" + (VV[yV[1]] || ""), VV[yV[18]] = VV[-yV[48]].length, VV[yV[43]] = [], VV[yV[8]] = yV[1], VV[yV[49]] = yV[1], VV[ … [truncated]
+                 if (VV[yV[41]] = VV[yV[15]].indexOf(VV[-yV[48]][VV[yV[11]]]), VV[yV[41]] !== -yV[2])
+                   if (VV[yV[37]] < yV[1]) VV[yV[37]] = VV[yV[41]];
```

#### 2707. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20395` → after: `L20106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20106) · [Before (L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20395)

```diff
-                     Fj(FF[rF[7]] += FF[rF[6]] * rF[33], FF[-rF[62]] |= FF[rF[7]] << FF[-rF[63]], FF[-rF[63]] += (FF[rF[7]] & rF[34]) > rF[35] ? rF[36] : rF[37]);
+                     VX(VV[yV[37]] += VV[yV[41]] * yV[28], VV[yV[8]] |= VV[yV[37]] << VV[yV[49]], VV[yV[49]] += (VV[yV[37]] & yV[29]) > yV[30] ? yV[31] : yV[32]);
```

#### 2708. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20397-L20400` → after: `L20108-L20111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20108-L20111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20108-L20111) · [Before (L20397-L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20397-L20400)

```diff
-                       Fj(FF[rF[38]].push(FF[-rF[62]] & rF[12]), FF[-rF[62]] >>= rF[11], FF[-rF[63]] -= rF[11])
-                     } while (FF[-rF[63]] > rF[26]);
-                     FF[rF[7]] = -rF[2]
-                   } return FF[rF[7]] > -rF[2] && FF[rF[38]].push((FF[-rF[62]] | FF[rF[7]] << FF[-rF[63]]) & rF[12]), PF(FF[rF[38]])
+                       VX(VV[yV[43]].push(VV[yV[8]] & yV[12]), VV[yV[8]] >>= yV[11], VV[yV[49]] -= yV[11])
+                     } while (VV[yV[49]] > yV[7]);
+                     VV[yV[37]] = -yV[2]
+                   } return VV[yV[37]] > -yV[2] && VV[yV[43]].push((VV[yV[8]] | VV[yV[37]] << VV[yV[49]]) & yV[12]), HV(VV[yV[43]])
```

#### 2709. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20404` → after: `L20115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20115) · [Before (L20404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20404)

```diff
-               return jF[rF[13]] = rF[2], typeof QF[jF[rF[1]]] === rF[18] ? QF[jF[rF[1]]] = FF(mF[jF[rF[1]]]) : QF[jF[rF[1]]]
+               return VV[yV[13]] = yV[2], typeof FV[VV[yV[1]]] === yV[16] ? FV[VV[yV[1]]] = XV(KV[VV[yV[1]]]) : FV[VV[yV[1]]]
```

#### 2710. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20407-L20410` → after: `L20118-L20121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20118-L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20118-L20121) · [Before (L20407-L20410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20407-L20410)

```diff
-               [pF(140) + rF[4]]: pF(141),
-               [pF(142)]: pF(143) + "p",
-               "1q": pF(144) + "6m",
-               [pF(145) + pF(146)]: pF(147) + pF(rF[56])
+               [VV(yV[48]) + yV[18]]: PV(105),
+               [PV(106)]: PV(107) + "p",
+               "1q": PV(108) + "6m",
+               [PV(109) + PV(110)]: PV(yV[5]) + PV(112)
```

#### 2711. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20412` → after: `L20123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20123) · [Before (L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20412)

```diff
-             Fj(jF = rF[53], (0, JF[pF(149)])(RF.Ni, HF))
+             VX(pV = yV[50], (0, eV[PV(yV[44])])(sV.Xi, tV))
```

#### 2712. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20414-L20428` → after: `L20125-L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20125-L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20125-L20207) · [Before (L20414-L20428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20414-L20428)

```diff
-         }), 12892), (0, JF[FF(150) + FF(151)])(((...FF) => {
-           FF[rF[13]] = rF[1],
-             function(...FF) {
-               return FF[rF[13]] = rF[2], typeof QF[FF[rF[1]]] === rF[18] ? QF[FF[rF[1]]] = function(FF) {
-                 var jF, pF, HF, oF, vF, WF, tF;
-                 for (Fj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = rF[1], vF = rF[1], WF = -rF[2]), tF = rF[1]; tF < pF; tF++) {
-                   var KF = '7HSDt,y+U_gI#6E@Tx]!X(FRKJf1<)/qnW~8eoz3s>rjbdaG?^hZ{lL`ckNO":}$[Q5A4=uB%v2.|PY9wCi0Mp*&m;V'.indexOf(jF[tF]);
-                   if (KF !== -rF[2])
-                     if (WF < rF[1]) WF = KF;
-                     else {
-                       Fj(WF += KF * rF[33], oF |= WF << vF, vF += (WF & rF[34]) > rF[35] ? rF[36] : rF[37]);
-                       do {
-                         Fj(HF.push(oF & rF[12]), oF >>= rF[11], vF -= rF[11])
-                       } while (vF > rF[26]);
-                       WF = -rF[2]
+         }), 17597), (0, eV[PV(114) + PV(115)])(((...VV) => {
+           function XV(...VV) {
+             return VV[yV[13]] = yV[2], typeof FV[VV[yV[1]]] === yV[16] ? FV[VV[yV[1]]] = function(VV) {
+               var XV, PV, tV, pV, fV, IV, SV;
+               for (VX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = yV[1], fV = yV[1], IV = -yV[2]), SV = yV[1]; SV < PV; SV++) {
+                 var gV = '5791iAavk4d#LxYPOujWT_BmQeKwcb(n8,}!RqsCX@yhZM{?<zEIV&%roNg:fJ*[)p.G`6$"tS+0=U3~|Fl]^2;D>/H'.indexOf(XV[SV]);
+                 if (gV !== -yV[2])
+                   if (IV < yV[1]) IV = gV;
+                   else {
+                     VX(IV += gV * yV[28], pV |= IV << fV, fV += (IV & yV[29]) > yV[30] ? yV[31] : yV[32]);
+                     do {
+                       VX(tV.push(pV & yV[12]), pV >>= yV[11], fV -= yV[11])
+                     } while (fV > yV[7]);
+                     IV = -yV[2]
+                   }
+               }
+ ... (67 more added lines; see GitHub link above)
```

#### 2713. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20438-L20447` → after: `L20213-L20214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20213-L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20213-L20214) · [Before (L20438-L20447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20438-L20447)

```diff
-               function jF(...FF) {
-                 switch (FF[rF[13]] = rF[2], ((FF[rF[1]] & rF[64]) !== rF[1]) * rF[2] + (FF[rF[1]] < rF[1]) * rF[14]) {
-                   case rF[1]:
-                     return [FF[rF[1]] % rF[64], Math.trunc(FF[rF[1]] / rF[65])];
-                   case rF[2]:
-                     return [FF[rF[1]] % rF[64] - rF[64], Math.trunc(FF[rF[1]] / rF[65]) + rF[2]];
-                   case rF[14]:
-                     return [((FF[rF[1]] + rF[64]) % rF[64] + rF[64]) % rF[64], Math.round(FF[rF[1]] / rF[65])];
-                   case rF[15]:
-                     return [FF[rF[1]] % rF[64], Math.trunc(FF[rF[1]] / rF[65])]
+                 function SV(...XV) {
+                   return XV[yV[13]] = yV[20], VV[yV[2]](XV[yV[1]] >> XV[yV[2]] & yV[22] | yV[64])
```

#### 2714. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20449-L20457` → after: `L20216-L20308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20216-L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20216-L20308) · [Before (L20449-L20457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20449-L20457)

```diff
-               }
-               let pF = FF([rF[14], rF[17]]),
-                 HF = FF([rF[2], rF[14]]),
-                 oF = pF + HF,
-                 vF = oF - HF,
-                 WF = vF * rF[14],
-                 tF = WF / rF[14];
-               Fj(console.log(jF(oF)), console.log(jF(vF)), console.log(jF(WF)), console.log(jF(tF)))
-             }(), jF = rF[43]
+ 
+                 function gV(XV) {
+                   var PV;
+                   return (4294967168 & XV) == yV[1] ? VV[yV[2]](XV) : (PV = "", (4294965248 & XV) == yV[1] ? PV = VV[yV[2]](XV >> yV[9] & yV[65] | yV[72]) : (4294901760 & XV) == yV[1] ? VX(IV(XV), PV = VV[yV[2]](XV >> yV[24] & yV[66] | yV[75]), PV += SV(XV, yV[9])) : (4292870144  … [truncated]
+                 }
+ 
+                 function jV(...VV) {
+                   for (VX(VV[yV[13]] = yV[2], VV[yV[15]] = pV(VV[yV[1]]), VV[yV[20]] = VV[yV[15]].length, VV[yV[18]] = -yV[2], VV[-yV[68]] = yV[17], VV[yV[8]] = ""); ++VV[yV[18]] < VV[yV[20]];) VX(VV[-yV[68]] = VV[yV[15]][VV[yV[18]]], VV[yV[8]] += gV(VV[-yV[68]]));
+                   return VV[yV[8]]
+                 }
+ 
+                 function ZV(...PV) {
+                   function tV(...VV) {
+                     for (VX(VV[yV[13]] = yV[2], VV[yV[15]] = '8CZfr=Dk>|1K5T%#&oqINz`utiQb+HS@(U;M*9g/j~Jc}n!P{mv2F?G[A^pY._4wBEy<3aLe,7sx6):]"lX0$ORWhdV', VV[yV[26]] = "" + (VV[yV[1]] || ""), VV[yV[18]] = VV[yV[26]].length, VV[yV[43]] = [], VV[yV[38]] = yV[1], VV[yV[45]] = yV[1] … [truncated]
+                       if (VV[yV[70]] = VV[yV[15]].indexOf(VV[yV[26]][VV[yV[69]]]), VV[yV[70]] !== -yV[2])
+                         if (VV[yV[37]] < yV[1]) VV[yV[37]] = VV[yV[70]];
+ ... (77 more added lines; see GitHub link above)
```

#### 2715. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20461` → after: `L20312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20312) · [Before (L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20461)

```diff
-     var jj = pF(654);
+     var XX = PV(674);
```

#### 2716. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20584` → after: `L20435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20435) · [Before (L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20584)

```diff
-     class Hj extends lF.d {
+     class tX extends LV.b {
```

#### 2717. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20586` → after: `L20437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20437) · [Before (L20586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20586)

```diff
-         if (super(FF), FF.lifeformType !== oj) throw new Error(`NPC Meshes are not supported for lifeform type "${FF.lifeformType}"`)
+         if (super(VV), VV.lifeformType !== pX) throw new Error(`NPC Meshes are not supported for lifeform type "${VV.lifeformType}"`)
```

#### 2718. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20589` → after: `L20440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20440) · [Before (L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20589)

```diff
-         const HF = (0, yF.g)().mq.fn.getEntityId(FF),
+         const tV = (0, nV.f)().Fc.pN.getEntityId(VV),
```

#### 2719. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20610` → after: `L20461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20461) · [Before (L20610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20610)

```diff
-               WF.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", FF)
+               IV.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", VV)
```

#### 2720. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20618` → after: `L20469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20469) · [Before (L20618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20618)

```diff
-               WF.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", FF)
+               IV.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", VV)
```

#### 2721. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20626` → after: `L20477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20477) · [Before (L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20626)

```diff
-               WF.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", FF)
+               IV.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", VV)
```

#### 2722. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20635` → after: `L20486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20486) · [Before (L20635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20635)

```diff
-             super.onChangeClient(FF, jF), "ownerDbId" === FF && this.setCollarVisible(!(0, jj.P)(jF))
+             super.onChangeClient(VV, XV), "ownerDbId" === VV && this.setCollarVisible(!(0, XX.K)(XV))
```

#### 2723. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20638` → after: `L20489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20489) · [Before (L20638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20638)

```diff
-             WF.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", FF)
+             IV.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", VV)
```

#### 2724. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20643` → after: `L20494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20494) · [Before (L20643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20643)

```diff
-         Player: lF.d,
+         Player: LV.b,
```

#### 2725. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20646` → after: `L20497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20497) · [Before (L20646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20646)

```diff
-       Kj = Object.fromEntries(Object.entries(HF.e).map((FF => {
+       gX = Object.fromEntries(Object.entries(tV.d).map((VV => {
```

#### 2726. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20649-L20650` → after: `L20500-L20501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20500-L20501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20500-L20501) · [Before (L20649-L20650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20649-L20650)

```diff
-         const vF = (0, oF.b)(pF),
-           WF = null !== (jF = tj[pF]) && void 0 !== jF ? jF : uF,
+         const fV = (0, pV.c)(PV),
+           IV = null !== (XV = SX[PV]) && void 0 !== XV ? XV : AV,
```

#### 2727. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20664` → after: `L20515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20515) · [Before (L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20664)

```diff
-                 atlas: null === FF.atlasTexture ? UF.d.getArmourAtlas() : UF.d.getTexture(FF.atlasTexture, eF.h.LIFEFORM_ATLAS).url,
+                 atlas: null === VV.atlasTexture ? qV.e.getArmourAtlas() : qV.e.getTexture(VV.atlasTexture, GV.h.LIFEFORM_ATLAS).url,
```

#### 2728. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20673` → after: `L20524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20524) · [Before (L20673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20673)

```diff
-           sW: Wj[HF.handler],
+           nS: IX[tV.handler],
```

#### 2729. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20679` → after: `L20530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20530) · [Before (L20679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20679)

```diff
-   40423: (FF, jF, pF) => {
+   40998: (VV, XV, PV) => {
```

#### 2730. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20683` → after: `L20534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20534) · [Before (L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20683)

```diff
-     var HF = pF(39492);
+     var tV = PV(40061);
```

#### 2731. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20686` → after: `L20537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20537) · [Before (L20686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20686)

```diff
-       return null !== jF && void 0 !== jF ? jF : HF.e[FF]
+       return null !== XV && void 0 !== XV ? XV : tV.b[VV]
```

#### 2732. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20689` → after: `L20540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20540) · [Before (L20689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20689)

```diff
-   40431: (FF, jF, pF) => {
+   41002: (VV, XV, PV) => {
```

#### 2733. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20691-L20692` → after: `L20542-L20543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20542-L20543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20542-L20543) · [Before (L20691-L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20691-L20692)

```diff
-       b: () => HF,
-       e: () => oF
+       e: () => tV,
+       h: () => pV
```

#### 2734. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20700` → after: `L20551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20551) · [Before (L20700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20700)

```diff
-   39615: (FF, jF, pF) => {
+   40200: (VV, XV, PV) => {
```

#### 2735. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20702-L20703` → after: `L20553-L20554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20553-L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20553-L20554) · [Before (L20702-L20703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20702-L20703)

```diff
-       c: () => gF,
-       g: () => qF
+       e: () => bV,
+       i: () => cV
```

#### 2736. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20705-L20710` → after: `L20556-L20561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20556-L20561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20556-L20561) · [Before (L20705-L20710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20705-L20710)

```diff
-     var HF = pF(39551),
-       oF = pF(39661),
-       vF = pF(39638),
-       WF = pF(39619),
-       tF = pF(39633),
-       KF = pF(39479);
+     var tV = PV(40125),
+       pV = PV(40243),
+       fV = PV(40220),
+       IV = PV(40202),
+       SV = PV(40215),
+       gV = PV(40042);
```

#### 2737. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20715` → after: `L20566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20566) · [Before (L20715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20715)

```diff
-       return zF.get((0, KF.d)(FF, jF))
+       return jV.get((0, gV.h)(VV, XV))
```

#### 2738. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20719` → after: `L20570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20570) · [Before (L20719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20719)

```diff
-       const gF = (0, KF.d)(jF, pF);
+       const bV = (0, gV.h)(XV, PV);
```

#### 2739. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20722-L20724` → after: `L20573-L20575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20573-L20575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20573-L20575) · [Before (L20722-L20724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20722-L20724)

```diff
-         const CF = await (0, KF.f)(jF, FF.mq.CZ),
-           iF = (0, KF.c)(null !== pF && void 0 !== pF ? pF : jF, FF.mq.CZ, (jF => {
-             (0, HF.q)(jF, tF.e), (0, vF.d)(jF, FF.mq), (0, WF.b)(jF), (0, HF.L)(jF)
+         const ZV = await (0, gV.j)(XV, VV.Fc.RT),
+           kV = (0, gV.e)(null !== PV && void 0 !== PV ? PV : XV, VV.Fc.RT, (XV => {
+             (0, tV.p)(XV, SV.d), (0, fV.e)(XV, VV.Fc), (0, IV.d)(XV), (0, tV.I)(XV)
```

#### 2740. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20726` → after: `L20577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20577) · [Before (L20726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20726)

```diff
-         (0, KF.h)(CF, iF, {
+         (0, gV.l)(ZV, kV, {
```

#### 2741. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20730` → after: `L20581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20581) · [Before (L20730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20730)

```diff
-             (0, oF.h)(FF) || FF.TE().zB(FF)
+             (0, pV.e)(VV) || VV.xJ().iN(VV)
```

#### 2742. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20738` → after: `L20589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20589) · [Before (L20738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20738)

```diff
-   39479: (FF, jF, pF) => {
+   40042: (VV, XV, PV) => {
```

#### 2743. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20741-L20743` → after: `L20592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20592) · [Before (L20741-L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20741-L20743)

```diff
-       c: () => DF,
-       d: () => ZF,
-       f: () => yF,
+       e: () => YV,
```

#### 2744. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20745-L20746` → after: `L20594-L20597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20594-L20597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20594-L20597) · [Before (L20745-L20746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20745-L20746)

```diff
-       i: () => RF,
-       k: () => YF
+       j: () => nV,
+       l: () => UV,
+       o: () => sV,
+       s: () => EV
```

#### 2745. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20748-L20755` → after: `L20599-L20606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20599-L20606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20599-L20606) · [Before (L20748-L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20748-L20755)

```diff
-     var HF = pF(39482),
-       oF = pF(39494),
-       vF = pF(39503),
-       WF = pF(39499),
-       tF = pF(39566),
-       KF = pF(39551),
-       zF = pF(39594),
-       CF = pF(192);
+     var tV = PV(40046),
+       pV = PV(40070),
+       fV = PV(40082),
+       IV = PV(40077),
+       SV = PV(40148),
+       gV = PV(40125),
+       jV = PV(40183),
+       ZV = PV(230);
```

#### 2746. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20757-L20760` → after: `L20608-L20611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20608-L20611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20608-L20611) · [Before (L20757-L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20757-L20760)

```diff
-     var gF = pF(39408),
-       iF = pF(39518),
-       lF = pF(39538),
-       sF = pF(39583);
+     var bV = PV(39964),
+       kV = PV(40091),
+       LV = PV(40120),
+       TV = PV(40171);
```

#### 2747. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20763` → after: `L20614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20614) · [Before (L20763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20763)

```diff
-       return jF ? `${FF}|${jF}` : FF
+       return XV ? `${VV}|${XV}` : VV
```

#### 2748. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20767` → after: `L20618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20618) · [Before (L20767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20767)

```diff
-       const pF = (0, HF.n)("Player", `${FF}.glb`).replace("model/gltf-binary;", "");
+       const PV = (0, tV.n)("Player", `${VV}.glb`).replace("model/gltf-binary;", "");
```

#### 2749. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20774` → after: `L20625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20625) · [Before (L20774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20774)

```diff
-       FF.position.OjF(0), FF.rotation = gF.wl.Zero(), FF.Xq.OjF(1), FF.pB();
+       VV.position.KXV(0), VV.rotation = bV.hL.Zero(), VV.Ec.KXV(1), VV.kN();
```

#### 2750. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20781` → after: `L20632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20632) · [Before (L20781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20781)

```diff
-         FF.position.OjF(0), FF.rotationQuaternion ? FF.rotationQuaternion.set(0, 0, 0, 1) : FF.rotation.OjF(0), FF.Xq.OjF(1), FF.pB();
+         VV.position.KXV(0), VV.rotationQuaternion ? VV.rotationQuaternion.set(0, 0, 0, 1) : VV.rotation.KXV(0), VV.Ec.KXV(1), VV.kN();
```

#### 2751. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20789-L20791` → after: `L20640-L20642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20640-L20642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20640-L20642) · [Before (L20789-L20791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20789-L20791)

```diff
-       return (0, lF.d)({
-         name: `${FF}Attachment`,
-         CZ: jF,
+       return (0, LV.b)({
+         name: `${VV}Attachment`,
+         RT: XV,
```

#### 2752. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20794` → after: `L20645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20645) · [Before (L20794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20794)

```diff
-           transparencyMode: WF.c.MATERIAL_ALPHATEST,
+           transparencyMode: IV.b.MATERIAL_ALPHATEST,
```

#### 2753. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20797` → after: `L20648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20648) · [Before (L20797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20797)

```diff
-             url: (0, HF.n)("Player", `${FF}.png`),
+             url: (0, tV.n)("Player", `${VV}.png`),
```

#### 2754. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20800` → after: `L20651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20651) · [Before (L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20800)

```diff
-             samplingMode: tF.i.nearestNearestMipLinear,
+             samplingMode: SV.h.nearestNearestMipLinear,
```

#### 2755. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20809` → after: `L20660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20660) · [Before (L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20809)

```diff
-           (0, KF.q)(jF, iF.d);
+           (0, gV.p)(XV, kV.d);
```

#### 2756. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20812` → after: `L20663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20663) · [Before (L20812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20812)

```diff
-           HF && (0, KF.q)(jF, zF.e, (0, zF.f)(HF)), null === pF || void 0 === pF || pF(jF)
+           tV && (0, gV.p)(XV, jV.c, (0, jV.d)(tV)), null === PV || void 0 === PV || PV(XV)
```

#### 2757. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20824` → after: `L20675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20675) · [Before (L20824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20824)

```diff
-         if (tF.getVerticesData("uv")) tF.material = jF, (0, oF.o)(tF) || (0, oF.u)(tF, 1 / 512), bF(tF), tF.sideOrientation = null !== pF && void 0 !== pF && pF.backFaceCulling ? WF.c.ClockWiseSideOrientation : WF.c.CounterClockWiseSideOrientation, null === pF || void 0 === pF || … [truncated]
+         if (SV.getVerticesData("uv")) SV.material = XV, (0, pV.o)(SV) || (0, pV.u)(SV, 1 / 512), CV(SV), SV.sideOrientation = null !== PV && void 0 !== PV && PV.backFaceCulling ? IV.b.ClockWiseSideOrientation : IV.b.CounterClockWiseSideOrientation, null === PV || void 0 === PV || … [truncated]
```

#### 2758. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20830` → after: `L20681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20681) · [Before (L20830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20830)

```diff
-       FF.pU("aHueColour", 4), FF.vU.aHueColour = new vF.b(0, 0, 0, 0)
+       VV.bR("aHueColour", 4), VV.uR.aHueColour = new fV.c(0, 0, 0, 0)
```

#### 2759. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20841-L20842` → after: `L20692-L20693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20692-L20693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20692-L20693) · [Before (L20841-L20842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20841-L20842)

```diff
-       const pF = jF ? new vF.b(jF[0] / 255, jF[1] / 255, jF[2] / 255, 1) : new vF.b(0, 0, 0, 0);
-       for (const HF of [FF, ...FF.getChildMeshes()]) HF.vU && (HF.vU.aHueColour = pF)
+       const PV = XV ? new fV.c(XV[0] / 255, XV[1] / 255, XV[2] / 255, 1) : new fV.c(0, 0, 0, 0);
+       for (const tV of [VV, ...VV.getChildMeshes()]) tV.uR && (tV.uR.aHueColour = PV)
```

#### 2760. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20845` → after: `L20696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20696) · [Before (L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20845)

```diff
-   39482: (FF, jF, pF) => {
+   40046: (VV, XV, PV) => {
```

#### 2761. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20848-L20850` → after: `L20700-L20701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20700-L20701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20700-L20701) · [Before (L20848-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20848-L20850)

```diff
-       e: () => gF,
-       i: () => KF,
-       k: () => lF,
+       h: () => gV,
+       j: () => LV,
```

#### 2762. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20852-L20854` → after: `L20703-L20705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20703-L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20703-L20705) · [Before (L20852-L20854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20852-L20854)

```diff
-       p: () => sF,
-       q: () => zF,
-       t: () => qF
+       r: () => TV,
+       t: () => jV,
+       v: () => cV
```

#### 2763. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20856-L20859` → after: `L20707-L20710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20707-L20710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20707-L20710) · [Before (L20856-L20859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20856-L20859)

```diff
-     var HF = pF(23),
-       oF = pF(39492),
-       vF = pF(38745),
-       WF = pF(2511);
+     var tV = PV(32),
+       pV = PV(40061),
+       fV = PV(39230),
+       IV = PV(2718);
```

#### 2764. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20862` → after: `L20713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20713) · [Before (L20862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20862)

```diff
-       return pF(39485)(`./${FF}/${jF}`)
+       return PV(40052)(`./${VV}/${XV}`)
```

#### 2765. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20871` → after: `L20722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20722) · [Before (L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20871)

```diff
-       const vF = HF.l.subscribe(`otherEntitySettingsClientifiedEId|${jF}|multilineTextBox`, (pF => {
+       const fV = tV.j.subscribe(`otherEntitySettingsClientifiedEId|${XV}|multilineTextBox`, (PV => {
```

#### 2766. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20874` → after: `L20725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20725) · [Before (L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20874)

```diff
-       return CF(FF, jF, null === (pF = FF.kZ[FF.XE]) || void 0 === pF || null === (oF = pF[jF]) || void 0 === oF ? void 0 : oF.multilineTextBox), vF
+       return ZV(VV, XV, null === (PV = VV.Nw[VV.GJ]) || void 0 === PV || null === (pV = PV[XV]) || void 0 === pV ? void 0 : pV.multilineTextBox), fV
```

#### 2767. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20878-L20879` → after: `L20729-L20730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20729-L20730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20729-L20730) · [Before (L20878-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20878-L20879)

```diff
-       const HF = FF.HO.ApF(jF, "entityMultilineTextBox");
-       null === pF || void 0 === pF ? HF && FF.HO.HA(jF, "entityMultilineTextBox") : HF || FF.HO.uB(jF, "entityMultilineTextBox")
+       const tV = VV.QE.MPV(XV, "entityMultilineTextBox");
+       null === PV || void 0 === PV ? tV && VV.QE.pR(XV, "entityMultilineTextBox") : tV || VV.QE.mN(XV, "entityMultilineTextBox")
```

#### 2768. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20884` → after: `L20735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20735) · [Before (L20884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20884)

```diff
-         vF = FF.HO.getState(jF, "meshRotation");
+         fV = VV.QE.getState(XV, "meshRotation");
```

#### 2769. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20889-L20892` → after: `L20740-L20743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20740-L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20740-L20743) · [Before (L20889-L20892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20889-L20892)

```diff
-       const jF = (0, WF.g)();
-       if (jF.kZ[jF.XE][FF]) return;
-       const pF = (0, vF.d)(FF);
-       jF.kZ[jF.XE][FF] = {}, jF.kZ[jF.XE][pF] = {}, jF.kZ[jF.OE][FF] = {}, jF.kZ[jF.OE][pF] = {}
+       const XV = (0, IV.f)();
+       if (XV.Nw[XV.GJ][VV]) return;
+       const PV = (0, fV.e)(VV);
+       XV.Nw[XV.GJ][VV] = {}, XV.Nw[XV.GJ][PV] = {}, XV.Nw[XV.QJ][VV] = {}, XV.Nw[XV.QJ][PV] = {}
```

#### 2770. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20896-L20898` → after: `L20747-L20749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20747-L20749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20747-L20749) · [Before (L20896-L20898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20896-L20898)

```diff
-       const HF = (0, WF.g)(),
-         oF = (0, vF.d)(FF);
-       HF.kZ[HF.XE][FF][jF] = pF, HF.kZ[HF.XE][oF][jF] = pF, HF.kZ[HF.OE][FF][jF] = pF, HF.kZ[HF.OE][oF][jF] = pF, lF(FF, jF, pF)
+       const tV = (0, IV.f)(),
+         pV = (0, fV.e)(VV);
+       tV.Nw[tV.GJ][VV][XV] = PV, tV.Nw[tV.GJ][pV][XV] = PV, tV.Nw[tV.QJ][VV][XV] = PV, tV.Nw[tV.QJ][pV][XV] = PV, LV(VV, XV, PV)
```

#### 2771. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20902-L20904` → after: `L20753-L20755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20753-L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20753-L20755) · [Before (L20902-L20904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20902-L20904)

```diff
-       const WF = void 0 === pF ? oF.e[jF] : pF,
-         tF = (0, vF.d)(FF);
-       HF.l.Hq(`otherEntitySettings|${jF}`, {
+       const IV = void 0 === PV ? pV.b[XV] : PV,
+         SV = (0, fV.e)(VV);
+       tV.j.mZ(`otherEntitySettings|${XV}`, {
```

#### 2772. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20907` → after: `L20758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20758) · [Before (L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20907)

```diff
-       }), HF.l.Hq(`otherEntitySettings|${FF}|${jF}`, WF), HF.l.Hq(`otherEntitySettingsClientifiedEId|${tF}|${jF}`, WF)
+       }), tV.j.mZ(`otherEntitySettings|${VV}|${XV}`, IV), tV.j.mZ(`otherEntitySettingsClientifiedEId|${SV}|${XV}`, IV)
```

#### 2773. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20911-L20912` → after: `L20762-L20763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20762-L20763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20762-L20763) · [Before (L20911-L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20911-L20912)

```diff
-       const HF = FF.HO.JHF(jF);
-       HF && (null !== HF.jB ? FF.mq.fn.gR(HF.jB, pF) : FF.mq.WCF(HF.mesh, pF))
+       const tV = VV.QE.CtV(XV);
+       tV && (null !== tV.ZN ? VV.Fc.pN.bC(tV.ZN, PV) : VV.Fc.LZV(tV.mesh, PV))
```

#### 2774. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20915` → after: `L20766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20766) · [Before (L20915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20915)

```diff
-   40396: (FF, jF, pF) => {
+   40979: (VV, XV, PV) => {
```

#### 2775. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20918` → after: `L20769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20769) · [Before (L20918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20918)

```diff
-       const oF = null === (pF = FF.HO.wHF(jF)) || void 0 === pF ? void 0 : pF.nD;
+       const pV = null === (PV = VV.QE.xtV(XV)) || void 0 === PV ? void 0 : PV.OE;
```

#### 2776. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20922` → after: `L20773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20773) · [Before (L20922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20922)

```diff
-       c: () => HF
+       b: () => tV
```

#### 2777. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20925` → after: `L20776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20776) · [Before (L20925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20925)

```diff
-   40252: (FF, jF, pF) => {
+   40819: (VV, XV, PV) => {
```

#### 2778. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20927` → after: `L20778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20778) · [Before (L20927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20927)

```diff
-       b: () => KF,
+       e: () => gV,
```

#### 2779. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20929` → after: `L20780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20780) · [Before (L20929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20929)

```diff
-       i: () => zF
+       h: () => jV
```

#### 2780. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20931-L20935` → after: `L20782-L20786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20782-L20786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20782-L20786) · [Before (L20931-L20935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20931-L20935)

```diff
-     var HF = pF(39551),
-       oF = pF(39796),
-       vF = pF(40261),
-       WF = pF(39638),
-       tF = pF(2511);
+     var tV = PV(40125),
+       pV = PV(40385),
+       fV = PV(40826),
+       IV = PV(40220),
+       SV = PV(2718);
```

#### 2781. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20939-L20940` → after: `L20790-L20791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20790-L20791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20790-L20791) · [Before (L20939-L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20939-L20940)

```diff
-         const jF = (0, HF.Z)(FF);
-         jF && !(0, HF.u)(jF, WF.e.name) && (0, WF.d)(jF, (0, tF.g)().mq)
+         const XV = (0, tV.eb)(VV);
+         XV && !(0, tV.u)(XV, IV.f.name) && (0, IV.e)(XV, (0, SV.f)().Fc)
```

#### 2782. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20949` → after: `L20800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20800) · [Before (L20949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20949)

```diff
-       FF.pU("aLightLevels", 4), FF.vU.aLightLevels = (0, oF.j)()
+       VV.bR("aLightLevels", 4), VV.uR.aLightLevels = (0, pV.p)()
```

#### 2783. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20952` → after: `L20803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20803) · [Before (L20952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20952)

```diff
-   39398: (FF, jF, pF) => {
+   39950: (VV, XV, PV) => {
```

#### 2784. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20954-L20956` → after: `L20805-L20807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20805-L20807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20805-L20807) · [Before (L20954-L20956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20954-L20956)

```diff
-       e: () => RF,
-       h: () => yF,
-       l: () => JF
+       b: () => sV,
+       d: () => nV,
+       f: () => eV
```

#### 2785. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20958-L20970` → after: `L20809-L20821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20809-L20821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20809-L20821) · [Before (L20958-L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20958-L20970)

```diff
-     var HF = pF(39796),
-       oF = pF(39664),
-       vF = pF(39499),
-       WF = pF(2511),
-       tF = pF(2500),
-       KF = pF(38745),
-       zF = pF(39400),
-       CF = pF(39902),
-       qF = pF(39921),
-       gF = pF(39408),
-       iF = pF(3120),
-       lF = pF(39929),
-       sF = pF(39461);
+     var tV = PV(40385),
+       pV = PV(40249),
+       fV = PV(40077),
+       IV = PV(2718),
+       SV = PV(2691),
+       gV = PV(39230),
+       jV = PV(39953),
+       ZV = PV(40487),
+       cV = PV(40504),
+       bV = PV(39964),
+       kV = PV(3333),
+       LV = PV(40511),
+       TV = PV(40024);
```

#### 2786. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20982-L20985` → after: `L20833-L20836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20833-L20836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20833-L20836) · [Before (L20982-L20985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20982-L20985)

```diff
-           Kp: pF,
-           zp: HF,
-           Cp: oF
-         } = jF, vF = (0, KF.d)(pF), WF = (0, sF.b)(FF);
+           gP: PV,
+           jP: tV,
+           ZP: pV
+         } = XV, fV = (0, gV.e)(PV), IV = (0, TV.d)(VV);
```

#### 2787. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20987-L20988` → after: `L20838-L20839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20838-L20839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20838-L20839) · [Before (L20987-L20988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20987-L20988)

```diff
-         const tF = FF.HO.JHF(vF);
-         if (tF && null === tF.jB) return;
+         const SV = VV.QE.CtV(fV);
+         if (SV && null === SV.ZN) return;
```

#### 2788. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20994` → after: `L20845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20845) · [Before (L20994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20994)

```diff
-       for (const pF of (0, sF.b)(FF).getAttachments(jF)) DF(FF, pF)
+       for (const PV of (0, TV.d)(VV).getAttachments(XV)) YV(VV, PV)
```

#### 2789. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L20998` → after: `L20849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20849) · [Before (L20998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L20998)

```diff
-       (0, sF.b)((0, WF.g)()).clearAttachments((0, KF.d)(FF))
+       (0, TV.d)((0, IV.f)()).clearAttachments((0, gV.e)(VV))
```

#### 2790. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21004-L21007` → after: `L20855-L20858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20855-L20858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20855-L20858) · [Before (L21004-L21007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21004-L21007)

```diff
-           Kp: pF,
-           zp: HF,
-           Cp: oF
-         } = jF, vF = (0, KF.d)(pF), WF = FF.HO.JHF(vF);
+           gP: PV,
+           jP: tV,
+           ZP: pV
+         } = XV, fV = (0, gV.e)(PV), IV = VV.QE.CtV(fV);
```

#### 2791. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21009-L21011` → after: `L20860-L20862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20860-L20862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20860-L20862) · [Before (L21009-L21011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21009-L21011)

```diff
-         const tF = WF.jB;
-         if (null === tF) return console.error(`attachMeshToEntity: parent ${pF} has no thin instance - not supported`), null;
-         const zF = FF.mq.fn,
+         const SV = IV.ZN;
+         if (null === SV) return console.error(`attachMeshToEntity: parent ${PV} has no thin instance - not supported`), null;
+         const jV = VV.Fc.pN,
```

#### 2792. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21013` → after: `L20864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20864) · [Before (L21013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21013)

```diff
-         return null === CF ? (console.error(`Couldn't find node ${HF} on ${pF} to attach mesh ${oF}`), null) : {
+         return null === ZV ? (console.error(`Couldn't find node ${tV} on ${PV} to attach mesh ${pV}`), null) : {
```

#### 2793. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21029` → after: `L20880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20880) · [Before (L21029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21029)

```diff
-       }(FF, pF), jF.Cp && function(FF, jF, pF) {
+       }(VV, PV), XV.ZP && function(VV, XV, PV) {
```

#### 2794. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21031-L21035` → after: `L20882-L20886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20882-L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20882-L20886) · [Before (L21031-L21035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21031-L21035)

```diff
-           Kp: HF,
-           Cp: tF,
-           zp: KF,
-           qp: zF,
-           gp: CF
+           gP: tV,
+           ZP: SV,
+           jP: gV,
+           cP: jV,
+           bP: ZV
```

#### 2795. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21041` → after: `L20892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20892) · [Before (L21041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21041)

```diff
-         } = jF, DF = (0, iF.q)(tF);
+         } = XV, YV = (0, kV.n)(SV);
```

#### 2796. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21046` → after: `L20897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20897) · [Before (L21046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21046)

```diff
-         } = DF, LF = (0, sF.b)(FF).bumpAttachmentGeneration(RF, KF), xF = {
+         } = YV, aV = (0, TV.d)(VV).bumpAttachmentGeneration(sV, gV), iV = {
```

#### 2797. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21049-L21050` → after: `L20900-L20901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20900-L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20900-L20901) · [Before (L21049-L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21049-L21050)

```diff
-           qp: zF,
-           gp: CF,
+           cP: jV,
+           bP: ZV,
```

#### 2798. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21052` → after: `L20903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20903) · [Before (L21052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21052)

```diff
-           zp: KF,
+           jP: gV,
```

#### 2799. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21064` → after: `L20915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20915) · [Before (L21064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21064)

```diff
-             [CF, qF, gF] = Array.isArray(vF) ? vF : [vF, vF, vF],
+             [ZV, cV, bV] = Array.isArray(fV) ? fV : [fV, fV, fV],
```

#### 2800. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21071` → after: `L20922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20922) · [Before (L21071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21071)

```diff
-             ZF = lF.h.includes(tF) ? tF : void 0;
+             wV = LV.f.includes(SV) ? SV : void 0;
```

#### 2801. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21073` → after: `L20924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20924) · [Before (L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21073)

```diff
-             dz: !1,
+             Zg: !1,
```

#### 2802. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21080` → after: `L20931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20931) · [Before (L21080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21080)

```diff
-         const aF = (0, WF.c)().client.meshCreator.getEntityMesh(MF, TF, (jF => {
+         const uV = (0, IV.d)().client.meshCreator.getEntityMesh(WV, dV, (XV => {
```

#### 2803. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21082` → after: `L20933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20933) · [Before (L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21082)

```diff
-             if (oF = pF, !("uE" in oF) || !0 !== oF.uE) return void console.error(`Box attachment ${pF.name} is not an instance`);
+             if (pV = PV, !("mJ" in pV) || !0 !== pV.mJ) return void console.error(`Box attachment ${PV.name} is not an instance`);
```

#### 2804. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21085` → after: `L20936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20936) · [Before (L21085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21085)

```diff
-               tF = OF(pF.Xq, WF),
+               SV = lV(PV.Ec, IV),
```

#### 2805. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21087-L21089` → after: `L20938-L20940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20938-L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20938-L20940) · [Before (L21087-L21089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21087-L21089)

```diff
-                 const oF = pF.vU.aShaderPackItem,
-                   WF = (0, qF.g)(HF),
-                   tF = `nodeAttachment|${pF.name}|${pF.uniqueId}|${WF}`;
+                 const pV = PV.uR.aShaderPackItem,
+                   IV = (0, cV.i)(tV),
+                   SV = `nodeAttachment|${PV.name}|${PV.uniqueId}|${IV}`;
```

#### 2806. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21091-L21093` → after: `L20942-L20944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20942-L20944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20942-L20944) · [Before (L21091-L21093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21091-L21093)

```diff
-                   const KF = pF.clone(`thinNodeAttachment_${pF.name}|${WF}`, null);
-                   KF.makeGeometryUnique(), HF && (KF.sideOrientation = vF.c.ClockWiseSideOrientation), jF.newObjectType(tF, KF, {
-                     Nq: 4,
+                   const gV = PV.clone(`thinNodeAttachment_${PV.name}|${IV}`, null);
+                   gV.makeGeometryUnique(), tV && (gV.sideOrientation = fV.b.ClockWiseSideOrientation), XV.newObjectType(SV, gV, {
+                     yc: 4,
```

#### 2807. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21095-L21096` → after: `L20946-L20947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20946-L20947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20946-L20947) · [Before (L21095-L21096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21095-L21096)

```diff
-                     strides: oF ? IF : mF
-                   }), jF.setPickableForType(tF, !1), FF.mq.qB(KF)
+                     strides: pV ? rV : KV
+                   }), XV.setPickableForType(SV, !1), VV.Fc.vN(gV)
```

#### 2808. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21101` → after: `L20952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20952) · [Before (L21101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21101)

```diff
-               }(FF, jF, pF.AKF, YF(tF, WF));
+               }(VV, XV, PV.RgV, EV(SV, IV));
```

#### 2809. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21108` → after: `L20959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20959) · [Before (L21108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21108)

```diff
-           jB: EF
+           ZN: DV
```

#### 2810. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21111-L21113` → after: `L20962-L20964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20962-L20964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20962-L20964) · [Before (L21111-L21113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21111-L21113)

```diff
-         VF && !VF.BX() && (! function(FF, jF, pF, HF) {
-           (0, oF.u)(jF, pF[0], pF[1], pF[2]), jF.rotation.set(HF[0], HF[1], HF[2])
-         }(FF.mq, VF, zF, CF), gF.attachTransformNode(VF, yF, JF))
+         vV && !vV.WK() && (! function(VV, XV, PV, tV) {
+           (0, pV.s)(XV, PV[0], PV[1], PV[2]), XV.rotation.set(tV[0], tV[1], tV[2])
+         }(VV.Fc, vV, jV, ZV), bV.attachTransformNode(vV, nV, eV))
```

#### 2811. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21118` → after: `L20969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20969) · [Before (L21118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21118)

```diff
-       return !jF.has(pF.parentThinObjectId) || (0, sF.b)(FF).getAttachmentGeneration(pF.clientifiedAttachToEId, pF.zp) !== pF.generation
+       return !XV.has(PV.parentThinObjectId) || (0, TV.d)(VV).getAttachmentGeneration(PV.clientifiedAttachToEId, PV.jP) !== PV.generation
```

#### 2812. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21126` → after: `L20977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20977) · [Before (L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21126)

```diff
-       return new gF.wl(jF ? -FF.x : FF.x, FF.y, FF.z)
+       return new bV.hL(XV ? -VV.x : VV.x, VV.y, VV.z)
```

#### 2813. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21130` → after: `L20981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20981) · [Before (L21130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21130)

```diff
-       return (0, qF.e)(FF.x * FF.y * FF.z < 0, jF)
+       return (0, cV.g)(VV.x * VV.y * VV.z < 0, XV)
```

#### 2814. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21138-L21139` → after: `L20989-L20990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20989-L20990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20989-L20990) · [Before (L21138-L21139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21138-L21139)

```diff
-         qp: qF,
-         gp: gF,
+         cP: cV,
+         bP: bV,
```

#### 2815. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21142` → after: `L20993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20993) · [Before (L21142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21142)

```diff
-       QF(jF, pF, qF, gF), jF.setScale(pF, oF.x, oF.y, oF.z), jF.attachThinObject(pF, KF, zF), jF.set(pF, "aOpacity", (0, CF.holderAttachmentOpacity)(FF, iF)), jF.set(pF, "aLightLevels", null !== (WF = null === (tF = FF.HO.BHF(iF)) || void 0 === tF ? void 0 : tF._lightLevels) && v … [truncated]
+       FV(XV, PV, cV, bV), XV.setScale(PV, pV.x, pV.y, pV.z), XV.attachThinObject(PV, gV, jV), XV.set(PV, "aOpacity", (0, ZV.holderAttachmentOpacity)(VV, kV)), XV.set(PV, "aLightLevels", null !== (IV = null === (SV = VV.QE.JtV(kV)) || void 0 === SV ? void 0 : SV._lightLevels) && v … [truncated]
```

#### 2816. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21148` → after: `L20999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R20999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L20999) · [Before (L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21148)

```diff
-       const FF = (0, WF.g)();
+       const VV = (0, IV.f)();
```

#### 2817. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21150-L21156` → after: `L21001-L21007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21001-L21007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21001-L21007) · [Before (L21150-L21156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21150-L21156)

```diff
-           zp: pF
-         }] of(0, sF.b)(FF).iterateAttachments()) DF(FF, {
-         Kp: jF,
-         zp: pF,
-         Cp: null,
-         qp: [0, 0, 0],
-         gp: [0, 0, 0]
+           jP: PV
+         }] of(0, TV.d)(VV).iterateAttachments()) YV(VV, {
+         gP: XV,
+         jP: PV,
+         ZP: null,
+         cP: [0, 0, 0],
+         bP: [0, 0, 0]
```

#### 2818. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21169` → after: `L21020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21020) · [Before (L21169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21169)

```diff
-   40264: (FF, jF, pF) => {
+   40834: (VV, XV, PV) => {
```

#### 2819. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21171-L21172` → after: `L21022-L21023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21022-L21023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21022-L21023) · [Before (L21171-L21172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21171-L21172)

```diff
-       d: () => WF,
-       e: () => tF
+       b: () => IV,
+       f: () => SV
```

#### 2820. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21174-L21176` → after: `L21025-L21027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21025-L21027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21025-L21027) · [Before (L21174-L21176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21174-L21176)

```diff
-     var HF = pF(40261),
-       oF = pF(39619),
-       vF = pF(39551);
+     var tV = PV(40826),
+       pV = PV(40202),
+       fV = PV(40125);
```

#### 2821. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21180-L21182` → after: `L21031-L21033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21031-L21033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21031-L21033) · [Before (L21180-L21182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21180-L21182)

```diff
-       FF.pU("aOpacity", 1), FF.vU.aOpacity = 1, FF.material && (jF = FF.material, (0, HF.e)(jF, (FF => {
-         const jF = (0, vF.Z)(FF);
-         jF && (0, oF.b)(jF, !0)
+       VV.bR("aOpacity", 1), VV.uR.aOpacity = 1, VV.material && (XV = VV.material, (0, tV.e)(XV, (VV => {
+         const XV = (0, fV.eb)(VV);
+         XV && (0, pV.d)(XV, !0)
```

#### 2822. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21195` → after: `L21046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21046) · [Before (L21195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21195)

```diff
-         vU: pF
+         uR: PV
```

#### 2823. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21200` → after: `L21051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21051) · [Before (L21200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21200)

```diff
-   38745: (FF, jF, pF) => {
+   39230: (VV, XV, PV) => {
```

#### 2824. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21202-L21203` → after: `L21053-L21054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21053-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21053-L21054) · [Before (L21202-L21203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21202-L21203)

```diff
-       d: () => vF,
-       h: () => zF,
+       e: () => fV,
+       f: () => jV,
```

#### 2825. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21205` → after: `L21056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21056) · [Before (L21205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21205)

```diff
-       l: () => tF
+       j: () => SV
```

#### 2826. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21207-L21208` → after: `L21058-L21059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21058-L21059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21058-L21059) · [Before (L21207-L21208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21207-L21208)

```diff
-     var HF = pF(654),
-       oF = pF(2511);
+     var tV = PV(674),
+       pV = PV(2718);
```

#### 2827. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21211` → after: `L21062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21062) · [Before (L21211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21211)

```diff
-       return FF === (0, oF.g)().OE ? (0, oF.g)().XE : FF
+       return VV === (0, pV.f)().QJ ? (0, pV.f)().GJ : VV
```

#### 2828. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21216` → after: `L21067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21067) · [Before (L21216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21216)

```diff
-       return String(pF) === String(FF.XE) ? FF.XE : pF
+       return String(PV) === String(VV.GJ) ? VV.GJ : PV
```

#### 2829. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21220` → after: `L21071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21071) · [Before (L21220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21220)

```diff
-       return !(0, HF.P)(FF) && vF(FF) === (0, oF.g)().XE
+       return !(0, tV.K)(VV) && fV(VV) === (0, pV.f)().GJ
```

#### 2830. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21225` → after: `L21076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21076) · [Before (L21225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21225)

```diff
-       return (0, oF.g)().physics[KF][1]
+       return (0, pV.f)().physics[gV][1]
```

#### 2831. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21227-L21233` → after: `L21078-L21084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21078-L21084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21078-L21084) · [Before (L21227-L21233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21227-L21233)

```diff
-   },
-   40766: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => CF,
-       f: () => qF,
-       g: () => oF,
-       h: () => vF
+   },
+   41385: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => ZV,
+       i: () => cV,
+       k: () => pV,
+       o: () => fV
```

#### 2832. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21235` → after: `L21086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21086) · [Before (L21235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21235)

```diff
-     var HF = pF(2511);
+     var tV = PV(2718);
```

#### 2833. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21239` → after: `L21090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21090) · [Before (L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21239)

```diff
-       const jF = (0, HF.c)().client;
+       const XV = (0, tV.d)().client;
```

#### 2834. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21253` → after: `L21104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21104) · [Before (L21253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21253)

```diff
-       (WF = !1, null !== FF && void 0 !== FF && FF.isChargeable()) ? FF.clearChargingPose(): null === (pF = jF.HO.getState(jF.XE, "playerCameraAdjustment")) || void 0 === pF || pF.fovMultiplier.removeMultiplier("chargeableZoom")
+       (IV = !1, null !== VV && void 0 !== VV && VV.isChargeable()) ? VV.clearChargingPose(): null === (PV = XV.QE.getState(XV.GJ, "playerCameraAdjustment")) || void 0 === PV || PV.fovMultiplier.removeMultiplier("chargeableZoom")
```

#### 2835. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21266` → after: `L21117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21117) · [Before (L21266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21266)

```diff
-       } = pF, qF = FF.HO.PHF(jF);
+       } = PV, cV = VV.QE.PpV(XV);
```

#### 2836. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21268-L21269` → after: `L21119-L21120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21119-L21120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21119-L21120) · [Before (L21268-L21269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21268-L21269)

```diff
-       const gF = FF.HO.wHF(jF),
-         iF = FF.HO.cHF(jF);
+       const bV = VV.QE.xtV(XV),
+         kV = VV.QE.HtV(XV);
```

#### 2837. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21273` → after: `L21124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21124) · [Before (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21273)

```diff
-         gF.replayUseFirstPersonMesh = HF, FF !== HF && (null === iF || void 0 === iF || iF.bqF())
+         bV.replayUseFirstPersonMesh = tV, VV !== tV && (null === kV || void 0 === kV || kV.FcV())
```

#### 2838. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21275` → after: `L21126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21126) · [Before (L21275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21275)

```diff
-       const sF = FF.HO.BHF(jF);
+       const TV = VV.QE.JtV(XV);
```

#### 2839. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21285` → after: `L21136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21136) · [Before (L21285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21285)

```diff
-       const pF = FF.HO.PHF(jF);
+       const PV = VV.QE.PpV(XV);
```

#### 2840. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21287-L21290` → after: `L21138-L21141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21138-L21141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21138-L21141) · [Before (L21287-L21290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21287-L21290)

```diff
-       const HF = FF.HO.wHF(jF),
-         oF = FF.HO.cHF(jF);
-       void 0 !== (null === HF || void 0 === HF ? void 0 : HF.replayUseFirstPersonMesh) && (HF.replayUseFirstPersonMesh = void 0, null === oF || void 0 === oF || oF.bqF());
-       const vF = FF.HO.BHF(jF);
+       const tV = VV.QE.xtV(XV),
+         pV = VV.QE.HtV(XV);
+       void 0 !== (null === tV || void 0 === tV ? void 0 : tV.replayUseFirstPersonMesh) && (tV.replayUseFirstPersonMesh = void 0, null === pV || void 0 === pV || pV.FcV());
+       const fV = VV.QE.JtV(XV);
```

#### 2841. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21294` → after: `L21145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21145) · [Before (L21294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21294)

```diff
-   39590: (FF, jF, pF) => {
+   40180: (VV, XV, PV) => {
```

#### 2842. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21297` → after: `L21148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21148) · [Before (L21297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21297)

```diff
-       e: () => HF
+       f: () => tV
```

#### 2843. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21314` → after: `L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21165) · [Before (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21314)

```diff
-   39583: (FF, jF, pF) => {
+   40171: (VV, XV, PV) => {
```

#### 2844. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21318-L21319` → after: `L21169-L21170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21169-L21170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21169-L21170) · [Before (L21318-L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21318-L21319)

```diff
-       i: () => CF,
-       m: () => WF
+       g: () => ZV,
+       j: () => IV
```

#### 2845. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21321` → after: `L21172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21172) · [Before (L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21321)

```diff
-     var HF = pF(39590);
+     var tV = PV(40180);
```

#### 2846. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21325` → after: `L21176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21176) · [Before (L21325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21325)

```diff
-       return oF ??= Promise.all([pF.e(248), pF.e(253)]).then((() => pF(54924))).then((FF => FF), (FF => {
+       return pV ??= Promise.all([PV.e(248), PV.e(253)]).then((() => PV(55306))).then((VV => VV), (VV => {
```

#### 2847. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21340` → after: `L21191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21191) · [Before (L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21340)

```diff
-         HF.e.failed++;
+         tV.f.failed++;
```

#### 2848. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21350` → after: `L21201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21201) · [Before (L21350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21350)

```diff
-         return FF.loadGlbTree(pF, jF, null !== (oF = HF.rootUrl) && void 0 !== oF ? oF : "", !1, HF.materials)
+         return VV.loadGlbTree(PV, XV, null !== (pV = tV.rootUrl) && void 0 !== pV ? pV : "", !1, tV.materials)
```

#### 2849. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21357` → after: `L21208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21208) · [Before (L21357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21357)

```diff
-         return FF.loadGlbTree(pF, jF, null !== (oF = HF.rootUrl) && void 0 !== oF ? oF : "", !0, HF.materials)
+         return VV.loadGlbTree(PV, XV, null !== (pV = tV.rootUrl) && void 0 !== pV ? pV : "", !0, tV.materials)
```

#### 2850. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21366` → after: `L21217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21217) · [Before (L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21366)

```diff
-         return FF.loadGlbAsset(pF, jF, null !== (oF = HF.rootUrl) && void 0 !== oF ? oF : "", vF)
+         return VV.loadGlbAsset(PV, XV, null !== (pV = tV.rootUrl) && void 0 !== pV ? pV : "", fV)
```

#### 2851. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21370` → after: `L21221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21221) · [Before (L21370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21370)

```diff
-   40217: (FF, jF, pF) => {
+   40775: (VV, XV, PV) => {
```

#### 2852. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21372-L21373` → after: `L21223-L21224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21223-L21224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21223-L21224) · [Before (L21372-L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21372-L21373)

```diff
-       b: () => zF,
-       e: () => CF
+       c: () => jV,
+       g: () => ZV
```

#### 2853. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21375-L21376` → after: `L21226-L21227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21226-L21227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21226-L21227) · [Before (L21375-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21375-L21376)

```diff
-     var HF = pF(39551),
-       oF = pF(39503);
+     var tV = PV(40125),
+       pV = PV(40082);
```

#### 2854. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21387` → after: `L21238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21238) · [Before (L21387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21387)

```diff
-     var tF = pF(39570);
+     var SV = PV(40154);
```

#### 2855. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21404` → after: `L21255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21255) · [Before (L21404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21404)

```diff
-         emissiveTexture: FF.emissionColorTexture ? (0, tF.D)(FF.emissionColorTexture) : null,
+         emissiveTexture: VV.emissionColorTexture ? (0, SV.y)(VV.emissionColorTexture) : null,
```

#### 2856. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21423` → after: `L21274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21274) · [Before (L21423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21423)

```diff
-           return HF && (FF.baseColor = oF.Color3.FromArray(HF), FF.geometryOpacity = HF[3]), jF.unlit ? FF.isUnlit = !0 : FF.emissionColor = jF.emissiveFactor ? oF.Color3.FromArray(jF.emissiveFactor) : new oF.Color3(0, 0, 0), jF.doubleSided && (FF.backFaceCulling = !1, FF.twoSide … [truncated]
+           return tV && (VV.baseColor = pV.Color3.FromArray(tV), VV.geometryOpacity = tV[3]), XV.unlit ? VV.isUnlit = !0 : VV.emissionColor = XV.emissiveFactor ? pV.Color3.FromArray(XV.emissiveFactor) : new pV.Color3(0, 0, 0), XV.doubleSided && (VV.backFaceCulling = !1, VV.twoSide … [truncated]
```

#### 2857. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21445` → after: `L21296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21296) · [Before (L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21445)

```diff
-   40496: (FF, jF, pF) => {
+   41078: (VV, XV, PV) => {
```

#### 2858. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21447` → after: `L21298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21298) · [Before (L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21447)

```diff
-       e: () => vF
+       b: () => fV
```

#### 2859. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21449` → after: `L21300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21300) · [Before (L21449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21449)

```diff
-     var HF = pF(654);
+     var tV = PV(674);
```

#### 2860. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21452` → after: `L21303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21303) · [Before (L21452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21452)

```diff
-       const HF = jF => FF.Lg.bloxd.getMetaInfo(jF).rootName,
+       const tV = XV => VV.rb.bloxd.getMetaInfo(XV).rootName,
```

#### 2861. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21454` → after: `L21305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21305) · [Before (L21454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21454)

```diff
-       return oF && HF(oF.name) === HF(pF) ? oF : null
+       return pV && tV(pV.name) === tV(PV) ? pV : null
```

#### 2862. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21468` → after: `L21319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21319) · [Before (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21468)

```diff
-         return !(!WF || (null !== (vF = WF.amount) && void 0 !== vF ? vF : 1) < jF) && HF.removeItem(FF, jF)
+         return !(!IV || (null !== (fV = IV.amount) && void 0 !== fV ? fV : 1) < XV) && tV.removeItem(VV, XV)
```

#### 2863. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21485` → after: `L21336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21336) · [Before (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21485)

```diff
-       return vF => FF.craftItem(jF, vF.playerInventory, pF, HF, oF).Et === oF
+       return fV => VV.craftItem(XV, fV.playerInventory, PV, tV, pV).qS === pV
```

#### 2864. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21490` → after: `L21341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21341) · [Before (L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21490)

```diff
-         return null !== vF && pF <= (null !== (oF = vF.amount) && void 0 !== oF ? oF : 0) && FF.salvageItem(HF.playerInventory, jF, vF.name, pF)
+         return null !== fV && PV <= (null !== (pV = fV.amount) && void 0 !== pV ? pV : 0) && VV.salvageItem(tV.playerInventory, XV, fV.name, PV)
```

#### 2865. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21505` → after: `L21356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21356) · [Before (L21505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21505)

```diff
-         return !!WF && (vF.playerInventory.setItemSlot(FF, pF, 1, null !== HF && void 0 !== HF ? HF : WF.attributes), !0)
+         return !!IV && (fV.playerInventory.setItemSlot(VV, PV, 1, null !== tV && void 0 !== tV ? tV : IV.attributes), !0)
```

#### 2866. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21511` → after: `L21362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21362) · [Before (L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21511)

```diff
-         return (null === tF || void 0 === tF ? void 0 : tF.name) === jF && (1 === tF.amount || null === tF.amount ? (WF.setItemSlot(FF, pF, 1, {}), !0) : !(null === oF || oF < 0 || oF >= HF.t || null !== WF.getItemAtIdx(oF)) && (WF.setItemSlot(FF, jF, tF.amount - 1, {}), WF.setIt … [truncated]
+         return (null === SV || void 0 === SV ? void 0 : SV.name) === XV && (1 === SV.amount || null === SV.amount ? (IV.setItemSlot(VV, PV, 1, {}), !0) : !(null === pV || pV < 0 || pV >= tV.s || null !== IV.getItemAtIdx(pV)) && (IV.setItemSlot(VV, XV, SV.amount - 1, {}), IV.setIt … [truncated]
```

#### 2867. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21514` → after: `L21365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21365) · [Before (L21514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21514)

```diff
-       return HF => !!oF(HF, jF, pF) && (HF.Lg.bloxd.removeEatenItem(FF, HF.playerInventory, jF), !0)
+       return tV => !!pV(tV, XV, PV) && (tV.rb.bloxd.removeEatenItem(VV, tV.playerInventory, XV), !0)
```

#### 2868. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21523` → after: `L21374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21374) · [Before (L21523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21523)

```diff
-   40122: (FF, jF, pF) => {
+   40682: (VV, XV, PV) => {
```

#### 2869. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21525` → after: `L21376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21376) · [Before (L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21525)

```diff
-       c: () => HF
+       e: () => tV
```

#### 2870. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21532` → after: `L21383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21383) · [Before (L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21532)

```diff
-   40202: (FF, jF, pF) => {
+   40754: (VV, XV, PV) => {
```

#### 2871. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21534-L21536` → after: `L21385-L21387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21385-L21387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21385-L21387) · [Before (L21534-L21536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21534-L21536)

```diff
-       d: () => ZF,
-       e: () => zF,
-       g: () => YF
+       b: () => wV,
+       c: () => jV,
+       e: () => EV
```

#### 2872. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21538-L21543` → after: `L21389-L21394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21389-L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21389-L21394) · [Before (L21538-L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21538-L21543)

```diff
-     var HF = pF(192),
-       oF = pF(10797),
-       vF = pF(2247),
-       WF = pF(2500),
-       tF = pF(23),
-       KF = pF(2511);
+     var tV = PV(230),
+       pV = PV(11060),
+       fV = PV(2323),
+       IV = PV(2691),
+       SV = PV(32),
+       gV = PV(2718);
```

#### 2873. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21558` → after: `L21409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21409) · [Before (L21558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21558)

```diff
-       return (null === pF || void 0 === pF ? void 0 : pF.name) === jF ? pF : void 0
+       return (null === PV || void 0 === PV ? void 0 : PV.name) === XV ? PV : void 0
```

#### 2874. `bundles/preprod.bloxd.io/chunks/js/94.js` (Changed code · before: `L21578` → after: `L21429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8R21429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a021d3560a1c48bc66b1dee70f69e276b8167c5c5cfbf2d85f58a0b2d690cca8) · [After (L21429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/94.js#L21429) · [Before (L21578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/94.js#L21578)

```diff
-       return oF.i[FF.name].ttb
+       return pV.j[VV.name].ttb
```
