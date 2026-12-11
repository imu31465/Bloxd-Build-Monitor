# Changed — Bundle Modifications Report (Part 026 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `26 / 118` (**355** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2863 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 897. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7824` → after: `L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7898) · [Before (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7824)

```diff
-         const xr = await (0, qW.c)(or, mr, {}).catch((rr => (console.error(`Failed to parse pre-reconstructed model for ${Wr} - falling back to runtime reconstruction.`, rr, ...null !== rr && void 0 !== rr && rr.innerError ? [rr.innerError] : []), null)));
+         const rx = await (0, JE.d)(Hx, Kx, {}).catch((xx => (console.error(`Failed to parse pre-reconstructed model for ${Ex} - falling back to runtime reconstruction.`, xx, ...null !== xx && void 0 !== xx && xx.innerError ? [xx.innerError] : []), null)));
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7826` → after: `L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7900) · [Before (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7826)

```diff
-         await (0, no.n)(`lifeform ${rr} model`), xr.addAllToScene();
+         await (0, cH.n)(`lifeform ${xx} model`), rx.addAllToScene();
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7838` → after: `L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7912) · [Before (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7838)

```diff
-         if (!Vr) return xr.dispose(), console.error(`Corrupt pre-reconstructed model for ${Wr} (no __root__) - falling back to runtime reconstruction.`), null;
+         if (!vx) return rx.dispose(), console.error(`Corrupt pre-reconstructed model for ${Ex} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7842` → after: `L7916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7916) · [Before (L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7842)

```diff
-         const or = await (0, qW.c)("", Wr, {
+         const Hx = await (0, JE.d)("", Ex, {
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7845` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7919) · [Before (L7845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7845)

```diff
-         await (0, no.n)(`lifeform ${rr} model`), Fr = Qr ? sW.reconstructModel(or, Qr.reconstructionSchema, Wr, nr) : {
+         await (0, cH.n)(`lifeform ${xx} model`), Ax = tx ? WE.reconstructModel(Hx, tx.reconstructionSchema, Ex, px) : {
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7850-L7851` → after: `L7924-L7925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7924-L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7924-L7925) · [Before (L7850-L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7850-L7851)

```diff
-       await (0, no.n)(`lifeform ${rr} meshes`);
-       const ar = (0, Er.f)(),
+       await (0, cH.n)(`lifeform ${xx} meshes`);
+       const bx = (0, Px.e)(),
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7853` → after: `L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7927) · [Before (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7853)

```diff
-           Yn: Cr
+           Op: Qx
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7855-L7856` → after: `L7929-L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7929-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7929-L7930) · [Before (L7855-L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7855-L7856)

```diff
-         Ar = Cr.o4,
-         fr = Vr || !Cr.WG;
+         nx = Qx.YC,
+         wx = vx || !Qx.oq;
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7859-L7860` → after: `L7933-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7933-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7933-L7934) · [Before (L7859-L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7859-L7860)

```diff
-         const rr = (0, cW.c)(xr) ? Kr : null !== (wr = null !== Nr && void 0 !== Nr && Nr.includes(xr.name) ? pr : null) && void 0 !== wr ? wr : Dr;
-         rr && fr && (Vr ? Wr.Rmr(xr, !1) : Cr.kZr(xr)), (0, AW.q)(xr) || (0, AW.y)(xr, 1 / 512), xr.axr(), xr.material = rr, xr.sideOrientation = Sr.b.CounterClockWiseSideOrientation, (0, uW.g)(xr) ? null !== Ur && void 0 !== Ur && Ur.includes(xr.name) && (xr.noSunShadowVertices  … [truncated]
+         const xx = (0, qE.b)(rx) ? ux : null !== (Dx = null !== jx && void 0 !== jx && jx.includes(rx.name) ? Gx : null) && void 0 !== Dx ? Dx : dx;
+         xx && wx && (vx ? Ex.tHx(rx, !1) : Qx.yvx(rx)), (0, QE.s)(rx) || (0, QE.A)(rx, 1 / 512), rx.UKx(), rx.material = xx, rx.sideOrientation = hx.b.CounterClockWiseSideOrientation, (0, mE.e)(rx) ? null !== Yx && void 0 !== Yx && Yx.includes(rx.name) && (rx.noSunShadowVertices  … [truncated]
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7863` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7937) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7863)

```diff
-         ((0, uW.g)(xr) ? !xr.material : !xr.U_().meshes.includes(xr)) && 0 === xr.getChildMeshes().length && xr.YF(!1)
+         ((0, mE.e)(rx) ? !rx.material : !rx.r_().meshes.includes(rx)) && 0 === rx.getChildMeshes().length && rx.JQ(!1)
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7876` → after: `L7950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7950) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7876)

```diff
-         for (const xr of hr) xr.material && Cr.kZr(xr);
+         for (const rx of qx) rx.material && Qx.yvx(rx);
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7878-L7879` → after: `L7952-L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7952-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7952-L7953) · [Before (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7878-L7879)

```diff
-         const rr = (0, cW.d)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           or = await (0, qW.b)("", Wr, {
+         const xx = (0, qE.c)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           Hx = await (0, JE.c)("", Ex, {
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7885` → after: `L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7959) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7885)

```diff
-           } = Wr.p_();
+           } = Ex.v_();
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7887` → after: `L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7961) · [Before (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7887)

```diff
-             (0, AW.q)(Wr) || (0, AW.y)(Wr, 1 / 128), Wr.name = "Cape", Wr.un = Wr.un.scale(.12), Wr.nH = !1, Or = Wr;
+             (0, QE.s)(Ex) || (0, QE.A)(Ex, 1 / 128), Ex.name = "Cape", Ex.mp = Ex.mp.scale(.12), Ex.KJ = !1, Fx = Ex;
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7900` → after: `L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7974) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7900)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (mr = Zr.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== mr ? mr : {}).map((Wr => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Kx = Bx.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Kx ? Kx : {}).map((Ex => {
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7903` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7977) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7903)

```diff
-               numTexturesInAtlas: "default" === mr.numTexturesInAtlas ? "Player" === dr ? gr : mW.n[rr].length : mr.numTexturesInAtlas
+               numTexturesInAtlas: "default" === Kx.numTexturesInAtlas ? "Player" === ox ? cx : HE.p[xx].length : Kx.numTexturesInAtlas
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7907` → after: `L7981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L7981) · [Before (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7907)

```diff
-         br = Vr ? `${rr}Preview` : rr;
+         Vx = vx ? `${xx}Preview` : xx;
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7933` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8007) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7933)

```diff
-       }), Ar.setPickableForType(br, !Vr), Ar.setCullableForType(br, !Vr), (0, HW.l)(kr), {
+       }), nx.setPickableForType(Vx, !vx), nx.setCullableForType(Vx, !vx), (0, eE.r)(Xx), {
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7941-L7942` → after: `L8015-L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8015-L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8015-L8016) · [Before (L7941-L7942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7941-L7942)

```diff
-       return (0, JW.e)({
-         name: `${rr}SpriteSheet${Vr?"":"WithVisibleBackFaces"}`,
+       return (0, ME.d)({
+         name: `${xx}SpriteSheet${vx?"":"WithVisibleBackFaces"}`,
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7951` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8025) · [Before (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7951)

```diff
-             samplingMode: Zo.f.nearest
+             samplingMode: vH.g.nearest
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7962` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8036) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7962)

```diff
-           (0, GW.c)(rr, mr, mr, xr), (0, Ro.j)(rr, tW.b), (0, eW.c)(rr, (0, Er.f)().Yn), (0, MW.d)(rr), (0, Ro.y)(rr)
+           (0, VE.b)(xx, Kx, Kx, rx), (0, BH.p)(xx, IE.e), (0, lE.d)(xx, (0, Px.e)().Op), (0, kE.e)(xx), (0, BH.K)(xx)
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7972-L7974` → after: `L8046-L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8046-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8046-L8048) · [Before (L7972-L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7972-L7974)

```diff
-       const Vr = (0, Er.f)().Yn.o4,
-         Zr = xr ? `${rr}Preview` : rr;
-       if (!Vr.hasType(Zr)) throw new Error(`Thin instance manager not set up for ${rr}`);
+       const vx = (0, Px.e)().Op.YC,
+         Bx = rx ? `${xx}Preview` : xx;
+       if (!vx.hasType(Bx)) throw new Error(`Thin instance manager not set up for ${xx}`);
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7976` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8050) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7976)

```diff
-       or && Vr.YF(dr, !0);
+       Hx && vx.JQ(ox, !0);
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7980` → after: `L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8054) · [Before (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7980)

```diff
-       return Vr.setGroupEnabled(dr, "armour", Rr), Rr && Vr.setGroup(dr, "armour", "aArmourTint", 1, 1, 1, 0), So[rr].meshApi.updateMeshOverlayColour(dr, new mr.f(0, 0, 0, 0)), So[rr].meshApi.updateMeshLightLevels(dr, Xr.b), Vr.getScale(dr).scaleInPlace(Wr), Vr.setDirty(dr, 0), d … [truncated]
+       return vx.setGroupEnabled(ox, "armour", fx), fx && vx.setGroup(ox, "armour", "aArmourTint", 1, 1, 1, 0), TH[xx].meshApi.updateMeshOverlayColour(ox, new Kx.h(0, 0, 0, 0)), TH[xx].meshApi.updateMeshLightLevels(ox, Tx.d), vx.getScale(ox).scaleInPlace(Ex), vx.setDirty(ox, 0), o … [truncated]
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7986` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8060) · [Before (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7986)

```diff
-         Vk: Qr
+         uF: tx
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7989` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8063) · [Before (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7989)

```diff
-       } = (0, Vo.c)(rr), ar = Wr.Yn.o4, Cr = Uo(rr), Ar = ar.RH(Cr, 0);
+       } = (0, rH.e)(xx), bx = Ex.Op.YC, Qx = ZH(xx), nx = bx.HJ(Qx, 0);
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7991` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8065) · [Before (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7991)

```diff
-       "humanoidMesh" === Fr.type ? (fr = VW.l, wr = VW.k) : (fr = VW.g, wr = VW.e), Qr.A_(or, Qr.names.moveState), Qr.A_(or, "genericLifeformState"), Qr.A_(or, "genericLifeform", {
+       "humanoidMesh" === Ax.type ? (wx = rE.l, Dx = rE.k) : (wx = rE.g, Dx = rE.f), tx.T_(Hx, tx.names.moveState), tx.T_(Hx, "genericLifeformState"), tx.T_(Hx, "genericLifeform", {
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L7993-L7995` → after: `L8067-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8067-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8067-L8069) · [Before (L7993-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L7993-L7995)

```diff
-           u6: Cr,
-           O4: Ar
-         }), Qr.A_(or, "eC"), Qr.A_(or, "meshRotation", {
+           ZC: Qx,
+           nC: nx
+         }), tx.T_(Hx, "dD"), tx.T_(Hx, "meshRotation", {
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8001` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8075) · [Before (L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8001)

```diff
-           modelYRotationOffset: null !== (Vr = Fr.modelYRotationOffset) && void 0 !== Vr ? Vr : 0
+           modelYRotationOffset: null !== (vx = Ax.modelYRotationOffset) && void 0 !== vx ? vx : 0
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8004` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8078) · [Before (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8004)

```diff
-           const or = rr.Vk.RRr(Wr),
+           const Hx = xx.uF.vox(Ex),
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8006` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8080) · [Before (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8006)

```diff
-             xr = rr.YL.showPlayersInUnloadedChunks || !1;
+             rx = xx.fR.showPlayersInUnloadedChunks || !1;
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8010` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8084) · [Before (L8010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8010)

```diff
-           rr.Vk.A_(Wr, "inLoadedChunk", {
+           xx.uF.T_(Ex, "inLoadedChunk", {
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8012` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8086) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8012)

```diff
-               Vr = xr, Zr || (mr.setBooleanType("inLoadedChunk", xr), Wr !== rr.ZH && (or.isLifeformMeshEnabled = xr))
+               vx = rx, Bx || (Kx.setBooleanType("inLoadedChunk", rx), Ex !== xx.gM && (Hx.isLifeformMeshEnabled = rx))
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8015-L8016` → after: `L8089-L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8089-L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8089-L8090) · [Before (L8015-L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8015-L8016)

```diff
-           const dr = QW.c.subscribe("showPlayersInUnloadedChunks", (xr => {
-               Zr = xr, Zr ? (mr.setBooleanType("inLoadedChunk", !0), or.isLifeformMeshEnabled = !0) : (mr.setBooleanType("inLoadedChunk", Vr), Wr !== rr.ZH && (or.isLifeformMeshEnabled = Vr))
+           const ox = RE.d.subscribe("showPlayersInUnloadedChunks", (rx => {
+               Bx = rx, Bx ? (Kx.setBooleanType("inLoadedChunk", !0), Hx.isLifeformMeshEnabled = !0) : (Kx.setBooleanType("inLoadedChunk", vx), Ex !== xx.gM && (Hx.isLifeformMeshEnabled = vx))
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8018` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8092) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8018)

```diff
-             Rr = Or.l.subscribe(`lifeformDisposed|${Wr}`, (() => {
+             fx = Fx.l.subscribe(`lifeformDisposed|${Ex}`, (() => {
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8021-L8023` → after: `L8095-L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8095-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8095-L8097) · [Before (L8021-L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8021-L8023)

```diff
-         }(Wr, or), Qr.A_(or, "updateWalkingState", {
-           u6: Cr,
-           O4: Ar,
+         }(Ex, Hx), tx.T_(Hx, "updateWalkingState", {
+           ZC: Qx,
+           nC: nx,
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8025-L8034` → after: `L8099-L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8099-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8099-L8108) · [Before (L8025-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8025-L8034)

```diff
-         }), Qr.A_(or, Qr.names[Fr.type], {
-           u6: Cr,
-           O4: Ar,
-           heldItemPositionParams: null !== (dr = Fr.heldItemPositionParams) && void 0 !== dr ? dr : {},
-           maxWalkingAngleOverride: null !== (Xr = Fr.walkingLegSwingAngle) && void 0 !== Xr ? Xr : null
-         }), Qr.A_(or, "animator", {
-           u6: Cr,
-           O4: Ar,
-           modelLifeformType: null !== (nr = Fr.lifeformTypeForModelOverride) && void 0 !== nr ? nr : rr
-         }), Xo.e.hasAnimation(rr) && Qr.A_(or, "rigAnimation", {
+         }), tx.T_(Hx, tx.names[Ax.type], {
+           ZC: Qx,
+           nC: nx,
+           heldItemPositionParams: null !== (ox = Ax.heldItemPositionParams) && void 0 !== ox ? ox : {},
+           maxWalkingAngleOverride: null !== (Tx = Ax.walkingLegSwingAngle) && void 0 !== Tx ? Tx : null
+         }), tx.T_(Hx, "animator", {
+           ZC: Qx,
+           nC: nx,
+           modelLifeformType: null !== (px = Ax.lifeformTypeForModelOverride) && void 0 !== px ? px : xx
+         }), fH.d.hasAnimation(xx) && tx.T_(Hx, "rigAnimation", {
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8036` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8110) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8036)

```diff
-           u6: Cr
+           ZC: Qx
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8040-L8041` → after: `L8114-L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8114-L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8114-L8115) · [Before (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8040-L8041)

```diff
-             Vk: mr
-           } = Wr, xr = (0, Vo.c)(rr), Vr = mr.RRr(or), dr = mr.getState(or, mr.names.jn);
+             uF: Kx
+           } = Ex, rx = (0, rH.e)(xx), vx = Kx.vox(Hx), ox = Kx.getState(Hx, Kx.names.Cp);
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8044` → after: `L8118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8118) · [Before (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8044)

```diff
-               Vr.meshEnabledCombinator.setBooleanType(rr, Wr), mr.getState(or, mr.names.jn).enabledCombinator.setBooleanType(rr, Wr)
+               vx.meshEnabledCombinator.setBooleanType(xx, Ex), Kx.getState(Hx, Kx.names.Cp).enabledCombinator.setBooleanType(xx, Ex)
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8047` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8121) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8047)

```diff
-               const Vr = mr.getState((0, Zr.d)(or), xr.meshMetadata.type);
+               const vx = Kx.getState((0, Bx.e)(Hx), rx.meshMetadata.type);
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8049` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8123) · [Before (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8049)

```diff
-                 Wr.Yn.o4.setVisibility(Vr.u6, rr)
+                 Ex.Op.YC.setVisibility(vx.ZC, xx)
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8051` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8125) · [Before (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8051)

```diff
-               const dr = (0, Er.e)().getFollowingEntities(or);
+               const ox = (0, Px.d)().getFollowingEntities(Hx);
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8053` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8127) · [Before (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8053)

```diff
-                 const xr = mr.N_(or);
+                 const rx = Kx.Y5(Hx);
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8056` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8130) · [Before (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8056)

```diff
-                     u6: or
+                     ZC: Hx
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8059-L8060` → after: `L8133-L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8133-L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8133-L8134) · [Before (L8059-L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8059-L8060)

```diff
-                     Wr.Yn.o4.YF(or, rr)
-                   } else xr.mesh.name !== zr.b.SKYBOX && (xr.mesh.isVisible = rr)
+                     Ex.Op.YC.JQ(Hx, xx)
+                   } else rx.mesh.name !== Sx.c.SKYBOX && (rx.mesh.isVisible = xx)
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8063` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8137) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8063)

```diff
-               mr.getState(or, mr.names.jn).enabledCombinator.setBooleanType("visible", rr)
+               Kx.getState(Hx, Kx.names.Cp).enabledCombinator.setBooleanType("visible", xx)
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8067` → after: `L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8141) · [Before (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8067)

```diff
-                 dr = Wr.Vk.getState((0, Zr.d)(or), xr.meshMetadata.type);
+                 ox = Ex.uF.getState((0, Bx.e)(Hx), rx.meshMetadata.type);
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8069` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8143) · [Before (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8069)

```diff
-               const gr = (0, Er.f)().Yn.o4,
+               const cx = (0, Px.e)().Op.YC,
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8071` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8145) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8071)

```diff
-                   u6: Xr
+                   ZC: Tx
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8074` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8148) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8074)

```diff
-               const nr = Wr.Vk.getState((0, Zr.d)(or), "animator"),
+               const px = Ex.uF.getState((0, Bx.e)(Hx), "animator"),
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8076` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8150) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8076)

```diff
-                 Br = Sr ? ZW.i : gr.getNodeNames(Xr);
+                 Zx = hx ? vE.l : cx.getNodeNames(Tx);
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8081` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8155) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8081)

```diff
-                   or = null !== (Nr = Vr[rr]) && void 0 !== Nr ? Nr : [1, 1, 1];
+                   Hx = null !== (jx = vx[xx]) && void 0 !== jx ? jx : [1, 1, 1];
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8085` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8159) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8085)

```diff
-             Sr = Wr.KS[Wr.ZH][or];
+             hx = Ex.Yh[Ex.gM][Hx];
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8087` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8161) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8087)

```diff
-           const Br = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|_isAlive`, (rr => {
+           const Zx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|_isAlive`, (xx => {
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8090` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8164) · [Before (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8090)

```diff
-             Nr = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|canSee`, (rr => {
+             jx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|canSee`, (xx => {
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8093` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8167) · [Before (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8093)

```diff
-             Ur = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|_invisibleEffect`, (rr => {
+             Yx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|_invisibleEffect`, (xx => {
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8096` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8170) · [Before (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8096)

```diff
-             Dr = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|meshScaling`, (rr => {
+             dx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|meshScaling`, (xx => {
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8100` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8174) · [Before (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8100)

```diff
-           if (or === Wr.ZH) {
+           if (Hx === Ex.gM) {
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8104-L8105` → after: `L8178-L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8178-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8178-L8179) · [Before (L8104-L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8104-L8105)

```diff
-             pr = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${Wr.ZH}|_isAlive`, (or => {
-               const mr = Wr.Vk.txr(Wr.ZH);
+             Gx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Ex.gM}|_isAlive`, (Hx => {
+               const Kx = Ex.uF.NKx(Ex.gM);
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8109` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8183) · [Before (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8109)

```diff
-               } else rr.gravityMultiplier = mr.gravityMultiplier, mr.gravityMultiplier = 0, mr.nU[0] = 0, mr.nU[1] = 0, mr.nU[2] = 0, mr.pVr[0] = 0, mr.pVr[1] = 0, mr.pVr[2] = 0, mr.KVr[0] = 0, mr.KVr[1] = 0, mr.KVr[2] = 0
+               } else xx.gravityMultiplier = Kx.gravityMultiplier, Kx.gravityMultiplier = 0, Kx.KY[0] = 0, Kx.KY[1] = 0, Kx.KY[2] = 0, Kx.Frx[0] = 0, Kx.Frx[1] = 0, Kx.Frx[2] = 0, Kx.Xrx[0] = 0, Kx.Xrx[1] = 0, Kx.Xrx[2] = 0
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8112` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8186) · [Before (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8112)

```diff
-           const Kr = Or.l.subscribe(`lifeformDisposed|${or}`, (() => {
+           const ux = Fx.l.subscribe(`lifeformDisposed|${Hx}`, (() => {
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8115-L8116` → after: `L8189-L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8189-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8189-L8190) · [Before (L8115-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8115-L8116)

```diff
-         }(rr, Wr, or), Qr.A_(or, Qr.names.mesh, {
-           AVr: "humanoidMesh" === Fr.type ? rr => {
+         }(xx, Ex, Hx), tx.T_(Hx, tx.names.mesh, {
+           Urx: "humanoidMesh" === Ax.type ? xx => {
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8118` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8192) · [Before (L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8118)

```diff
-             const Vr = Qr.VRr(or),
+             const vx = tx.Hox(Hx),
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8122` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8196) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8122)

```diff
-               dr = null !== (mr = Vr.ridingVehicleEId) && void 0 !== mr ? mr : null;
+               ox = null !== (Kx = vx.ridingVehicleEId) && void 0 !== Kx ? Kx : null;
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8125-L8126` → after: `L8199-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8199-L8200) · [Before (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8125-L8126)

```diff
-               const mr = Wr.bloxd.getEntityHeading(null !== dr && void 0 !== dr ? dr : or, !0);
-               lW().EE(rr, Zr, lW().ZERO, mr)
+               const Kx = Ex.bloxd.getEntityHeading(null !== ox && void 0 !== ox ? ox : Hx, !0);
+               aE().GP(xx, Bx, aE().ZERO, Kx)
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8130` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8204) · [Before (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8130)

```diff
-               const Vr = rr.Vk.getState(Wr, "animator");
+               const vx = xx.uF.getState(Ex, "animator");
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8134` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8208) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8134)

```diff
-                 u6: dr
+                 ZC: ox
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8136-L8137` → after: `L8210-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8210-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8210-L8211) · [Before (L8136-L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8136-L8137)

```diff
-               if ((0, kr.f)(rr, Wr, dr)) return;
-               const Rr = null !== (mr = Vr.getDrawnNode(OW)) && void 0 !== mr ? mr : Vr.getDrawnNode(kW);
+               if ((0, Xx.e)(xx, Ex, ox)) return;
+               const fx = null !== (Kx = vx.getDrawnNode(DE)) && void 0 !== Kx ? Kx : vx.getDrawnNode(FE);
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8143-L8144` → after: `L8217-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8217-L8218) · [Before (L8143-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8143-L8144)

```diff
-           u6: Cr,
-           O4: Ar,
+           ZC: Qx,
+           nC: nx,
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8146-L8150` → after: `L8220-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8220-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8220-L8224) · [Before (L8146-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8146-L8150)

```diff
-           nH: !1,
-           f_: !1
-         }), Qr.A_(or, Qr.names.cape);
-       const hr = (0, pr.d)(Wr).getFloating((0, Zr.d)(or));
-       Qr.A_(or, "floating", hr ? {
+           KJ: !1,
+           p_: !1
+         }), tx.T_(Hx, tx.names.cape);
+       const qx = (0, Gx.c)(Ex).getFloating((0, Bx.e)(Hx));
+       tx.T_(Hx, "floating", qx ? {
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8152` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8226) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8152)

```diff
-         PW: hr.PW
+         Dx: qx.Dx
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8154-L8156` → after: `L8228-L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8228-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8228-L8230) · [Before (L8154-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8154-L8156)

```diff
-       const cr = Qr.RRr(or).meshEnabledCombinator.getTotalBooleanVal();
-       if (ar.YF(Cr, cr), ar.setEntityId(Cr, or), ar.setPickable(Cr, (0, go.i)(or)), Fo(rr)) {
-         Qr.A_(or, Qr.names.meshAttachments);
+       const gx = tx.vox(Hx).meshEnabledCombinator.getTotalBooleanVal();
+       if (bx.JQ(Qx, gx), bx.setEntityId(Qx, Hx), bx.setPickable(Qx, (0, oH.c)(Hx)), aH(xx)) {
+         tx.T_(Hx, tx.names.meshAttachments);
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8159` → after: `L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8233) · [Before (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8159)

```diff
-           for (const Wr of ZW.c) {
+           for (const Ex of vE.b) {
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8165-L8166` → after: `L8239-L8240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8239-L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8239-L8240) · [Before (L8165-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8165-L8166)

```diff
-           for (const or of (0, pr.d)(rr).getAttachments(Wr)) Lr(rr, or)
-         }(Wr, (0, Zr.d)(or)), "Player" === rr) {
+           for (const Hx of (0, Gx.c)(xx).getAttachments(Ex)) ax(xx, Hx)
+         }(Ex, (0, Bx.e)(Hx)), "Player" === xx) {
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8169` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8243) · [Before (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8169)

```diff
-           const Wr = (0, Zr.d)(or),
+           const Ex = (0, Bx.e)(Hx),
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8173-L8174` → after: `L8247-L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8247-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8247-L8248) · [Before (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8173-L8174)

```diff
-         or === Wr.ZH || null !== (br = (0, Er.e)().client) && void 0 !== br && br.isReplayMode() || (Qr.A_(or, "proximityHide"), Or.l.Un(`otherPlayerTeleported|${or}`, {
-           pos: Wr.Vk.GK(or)
+         Hx === Ex.gM || null !== (Vx = (0, Px.d)().client) && void 0 !== Vx && Vx.isReplayMode() || (tx.T_(Hx, "proximityHide"), Fx.l.ap(`otherPlayerTeleported|${Hx}`, {
+           pos: Ex.uF.kG(Hx)
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8177-L8178` → after: `L8251-L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8251-L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8251-L8252) · [Before (L8177-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8177-L8178)

```diff
-       Qr.getState(or, Qr.names.jn).size = nW, Qr.A_(or, "proximityFade", {
-         serverOpacity: null !== (Sr = null === (Br = Wr.KS[Wr.ZH][or]) || void 0 === Br ? void 0 : Br.opacity) && void 0 !== Sr ? Sr : 1
+       tx.getState(Hx, tx.names.Cp).size = TE, tx.T_(Hx, "proximityFade", {
+         serverOpacity: null !== (hx = null === (Zx = Ex.Yh[Ex.gM][Hx]) || void 0 === Zx ? void 0 : Zx.opacity) && void 0 !== hx ? hx : 1
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8181-L8182` → after: `L8255-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8255-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8255-L8256) · [Before (L8181-L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8181-L8182)

```diff
-       or === Wr.ZH && (Gr = Wr.WH, Or.l.subscribe("initInfoReceived", (() => {
-         Gr = Wr.WH
+       Hx === Ex.gM && (Ix = Ex.XM, Fx.l.subscribe("initInfoReceived", (() => {
+         Ix = Ex.XM
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8184-L8185` → after: `L8258-L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8258-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8258-L8259) · [Before (L8184-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8184-L8185)

```diff
-       const tr = (0, Er.e)().JH(or);
-       po[(0, Zr.d)(or)] = tr, ur(Wr, or, rr, tr);
+       const lx = (0, Px.d)().WJ(Hx);
+       SH[(0, Bx.e)(Hx)] = lx, Lx(Ex, Hx, xx, lx);
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8192` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8266) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8192)

```diff
-           const Vr = Wr.Vk.dRr(or);
+           const vx = Ex.uF.rox(Hx);
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8195` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8269) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8195)

```diff
-         Ir = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|_invincible`, (rr => {
+         Ux = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|_invincible`, (xx => {
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8200` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8274) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8200)

```diff
-         !rr && Qr.Yxr(or, "flashingMeshOverlay") && Qr.Hxr(or, "flashingMeshOverlay"), rr && !Qr.Yxr(or, "flashingMeshOverlay") && Qr.A_(or, "flashingMeshOverlay")
+         !xx && tx.vrx(Hx, "flashingMeshOverlay") && tx.Hrx(Hx, "flashingMeshOverlay"), xx && !tx.vrx(Hx, "flashingMeshOverlay") && tx.T_(Hx, "flashingMeshOverlay")
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8202-L8203` → after: `L8276-L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8276-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8276-L8277) · [Before (L8202-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8202-L8203)

```diff
-       vr(null === (Nr = Wr.KS[Wr.ZH][or]) || void 0 === Nr ? void 0 : Nr._invincible);
-       const Mr = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|zIndex`, (rr => {
+       kx(null === (jx = Ex.Yh[Ex.gM][Hx]) || void 0 === jx ? void 0 : jx._invincible);
+       const Mx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|zIndex`, (xx => {
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8206-L8207` → after: `L8280-L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8280-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8280-L8281) · [Before (L8206-L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8206-L8207)

```diff
-       ar.setRenderingGroupId(Cr, null !== (Ur = null === (Dr = Wr.KS[Wr.ZH][or]) || void 0 === Dr ? void 0 : Dr.zIndex) && void 0 !== Ur ? Ur : 0);
-       const Jr = Or.l.subscribe(`otherEntitySettingsClientifiedEId|${or}|overlayColour`, (rr => {
+       bx.setRenderingGroupId(Qx, null !== (Yx = null === (dx = Ex.Yh[Ex.gM][Hx]) || void 0 === dx ? void 0 : dx.zIndex) && void 0 !== Yx ? Yx : 0);
+       const Jx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|overlayColour`, (xx => {
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8214-L8215` → after: `L8288-L8289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8288-L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8288-L8289) · [Before (L8214-L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8214-L8215)

```diff
-           const Wr = (0, zW.Z)(rr);
-           xr = new mr.f(Wr[0] / 255, Wr[1] / 255, Wr[2] / 255, .5)
+           const Ex = (0, YE.P)(xx);
+           rx = new Kx.h(Ex[0] / 255, Ex[1] / 255, Ex[2] / 255, .5)
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8217` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8291) · [Before (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8217)

```diff
-         Wr.Vk.mRr(or).overlayColourOverride = xr
+         Ex.uF.xox(Hx).overlayColourOverride = rx
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8219-L8221` → after: `L8293-L8295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8293-L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8293-L8295) · [Before (L8219-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8219-L8221)

```diff
-       qr(null !== (Kr = null === (lr = Wr.KS[Wr.ZH][or]) || void 0 === lr ? void 0 : lr.overlayColour) && void 0 !== Kr ? Kr : null);
-       const Hr = Or.l.subscribe(`entityScale|${or}`, (mr => {
-         po[(0, Zr.d)(or)] = mr, ur(Wr, or, rr, mr)
+       ex(null !== (ux = null === (Rx = Ex.Yh[Ex.gM][Hx]) || void 0 === Rx ? void 0 : Rx.overlayColour) && void 0 !== ux ? ux : null);
+       const mx = Fx.l.subscribe(`entityScale|${Hx}`, (Kx => {
+         SH[(0, Bx.e)(Hx)] = Kx, Lx(Ex, Hx, xx, Kx)
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8226-L8227` → after: `L8300-L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8300-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8300-L8301) · [Before (L8226-L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8226-L8227)

```diff
-         const Vr = (0, Vo.c)(or),
-           dr = rr.Vk.getState((0, Zr.d)(Wr), Vr.meshMetadata.type);
+         const vx = (0, rH.e)(Hx),
+           ox = xx.uF.getState((0, Bx.e)(Ex), vx.meshMetadata.type);
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8230` → after: `L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8304) · [Before (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8230)

```diff
-           u6: Rr
+           ZC: fx
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8235` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8309) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8235)

```diff
-         } = UW(mr, or), Xr = rr.Yn.o4, nr = (0, Zr.d)(Wr);
+         } = jE(Kx, Hx), Tx = xx.Op.YC, px = (0, Bx.e)(Ex);
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8238` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8312) · [Before (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8238)

```diff
-           const rr = Xr.RH(Rr, 0).scale;
+           const xx = Tx.HJ(fx, 0).scale;
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8241-L8243` → after: `L8315-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8315-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8315-L8317) · [Before (L8241-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8241-L8243)

```diff
-         const Er = mr * (null !== (xr = Vr.modelScale) && void 0 !== xr ? xr : 1);
-         rr.Vk.getState(nr, "animator").setNodeOwnScale(0, Sr[0] * Er, Sr[1] * Er, Sr[2] * Er);
-         const Br = rr.Vk.getState(nr, rr.Vk.names.jn);
+         const Px = Kx * (null !== (rx = vx.modelScale) && void 0 !== rx ? rx : 1);
+         xx.uF.getState(px, "animator").setNodeOwnScale(0, hx[0] * Px, hx[1] * Px, hx[2] * Px);
+         const Zx = xx.uF.getState(px, xx.uF.names.Cp);
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8246-L8247` → after: `L8320-L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8320-L8321) · [Before (L8246-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8246-L8247)

```diff
-       const Tr = Or.l.subscribe(`lifeformDisposed|${or}`, (() => {
-         Or.l.unsubscribe(er), Or.l.unsubscribe(Ir), Or.l.unsubscribe(Mr), Or.l.unsubscribe(Jr), Or.l.unsubscribe(Hr), Or.l.unsubscribe(Tr), or !== Wr.ZH && delete Do[or]
+       const Ox = Fx.l.subscribe(`lifeformDisposed|${Hx}`, (() => {
+         Fx.l.unsubscribe(yx), Fx.l.unsubscribe(Ux), Fx.l.unsubscribe(Mx), Fx.l.unsubscribe(Jx), Fx.l.unsubscribe(mx), Fx.l.unsubscribe(Ox), Hx !== Ex.gM && delete YH[Hx]
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8249` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8323) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8249)

```diff
-       Or.l.Un(`lifeformSetupFinished|${or}`)
+       Fx.l.ap(`lifeformSetupFinished|${Hx}`)
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8258` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8332) · [Before (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8258)

```diff
-       return null !== (Wr = null === (or = Do[(0, Zr.d)(rr)]) || void 0 === or || null === (mr = or.Helmet) || void 0 === mr ? void 0 : mr.itemName) && void 0 !== Wr ? Wr : null
+       return null !== (Ex = null === (Hx = YH[(0, Bx.e)(xx)]) || void 0 === Hx || null === (Kx = Hx.Helmet) || void 0 === Kx ? void 0 : Kx.itemName) && void 0 !== Ex ? Ex : null
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8264-L8265` → after: `L8338-L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8338-L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8338-L8339) · [Before (L8264-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8264-L8265)

```diff
-       const Vr = (0, Er.f)(),
-         dr = (0, Zr.d)(rr);
+       const vx = (0, Px.e)(),
+         ox = (0, Bx.e)(xx);
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8273-L8275` → after: `L8347-L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8347-L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8347-L8349) · [Before (L8273-L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8273-L8275)

```diff
-       const Rr = Vr.Vk.URr(dr);
-       if (null === (null !== (xr = null === Rr || void 0 === Rr ? void 0 : Rr.u6) && void 0 !== xr ? xr : null) || !So) return;
-       const gr = (0, Er.e)().getLifeformType(dr),
+       const fx = vx.uF.Yox(ox);
+       if (null === (null !== (rx = null === fx || void 0 === fx ? void 0 : fx.ZC) && void 0 !== rx ? rx : null) || !TH) return;
+       const cx = (0, Px.d)().getLifeformType(ox),
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8278-L8279` → after: `L8352-L8353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8352-L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8352-L8353) · [Before (L8278-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8278-L8279)

```diff
-       const nr = or ? DW.l[or] : void 0;
-       if (nr) Xr.updatePlayerArmour(dr, Wr, null, null, null), (0, Br.f)(dr, Wr, nr) && (0, Nr.d)(Vr, dr);
+       const px = Hx ? SE.q[Hx] : void 0;
+       if (px) Tx.updatePlayerArmour(ox, Ex, null, null, null), (0, Zx.f)(ox, Ex, px) && (0, jx.e)(vx, ox);
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8282-L8283` → after: `L8356-L8357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8356-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8356-L8357) · [Before (L8282-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8282-L8283)

```diff
-         const rr = or ? (0, DW.k)(or) : null,
-           xr = or ? (0, pW.f)(or) : null;
+         const xx = Hx ? (0, SE.n)(Hx) : null,
+           rx = Hx ? (0, dE.e)(Hx) : null;
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8285` → after: `L8359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8359) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8285)

```diff
-       }(0, Br.g)(dr)
+       }(0, Zx.j)(ox)
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8289` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8363) · [Before (L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8289)

```diff
-       return "Player" === rr || "Player" === (0, Vo.c)(rr).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === xx || "Player" === (0, rH.e)(xx).meshMetadata.lifeformTypeForModelOverride
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8292-L8294` → after: `L8366-L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8366-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8366-L8368) · [Before (L8292-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8292-L8294)

```diff
-         ZH: rr
-       } = (0, Er.f)();
-       for (const Wr of ZW.c) Qo(rr, Wr, null, null);
+         gM: xx
+       } = (0, Px.e)();
+       for (const Ex of vE.b) uH(xx, Ex, null, null);
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8298` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8372) · [Before (L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8298)

```diff
-   42926: (rr, Wr, or) => {
+   43093: (xx, Ex, Hx) => {
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8300` → after: `L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8374) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8300)

```diff
-       e: () => gr
+       b: () => cx
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8302-L8306` → after: `L8376-L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8376-L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8376-L8380) · [Before (L8302-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8302-L8306)

```diff
-     var mr = or(41782),
-       xr = or(3030),
-       Vr = or(42769),
-       Zr = or(41790),
-       dr = or(42929);
+     var Kx = Hx(41937),
+       rx = Hx(3130),
+       vx = Hx(42946),
+       Bx = Hx(41945),
+       ox = Hx(43102);
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8320` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8394) · [Before (L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8320)

```diff
-           if (void 0 !== or[Rr.name]) Rr.Oxr("aAtlasIdx1", 1), Rr.Oxr("aArmourTint", 4), Rr.Oxr("aEnchantmentColour", 3), Rr.Oxr("aEnchantmentSpeed", 1), Rr.Cxr.aAtlasIdx1 = 0, Rr.Cxr.aArmourTint = new mr.f(1, 1, 1, 0), Rr.Cxr.aEnchantmentColour = new mr.d(0, 0, 0), Rr.Cxr.aEncha … [truncated]
+           if (void 0 !== Hx[fx.name]) fx.mKx("aAtlasIdx1", 1), fx.mKx("aArmourTint", 4), fx.mKx("aEnchantmentColour", 3), fx.mKx("aEnchantmentSpeed", 1), fx.kKx.aAtlasIdx1 = 0, fx.kKx.aArmourTint = new Kx.h(1, 1, 1, 0), fx.kKx.aEnchantmentColour = new Kx.e(0, 0, 0), fx.kKx.aEncha … [truncated]
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8322-L8324` → after: `L8396-L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8396-L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8396-L8398) · [Before (L8322-L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8322-L8324)

```diff
-             const rr = (0, dr.i)(xr.length);
-             for (let Wr = 1; Wr <= rr; Wr++) Rr.Oxr((0, dr.d)(Wr), 4);
-             for (let Wr = 1; Wr <= rr; Wr++) Rr.Cxr[(0, dr.d)(Wr)] = Zr.m.FromArray(xr, 4 * (Wr - 1))
+             const xx = (0, ox.l)(rx.length);
+             for (let Ex = 1; Ex <= xx; Ex++) fx.mKx((0, ox.d)(Ex), 4);
+             for (let Ex = 1; Ex <= xx; Ex++) fx.kKx[(0, ox.d)(Ex)] = Bx.o.FromArray(rx, 4 * (Ex - 1))
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8326` → after: `L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8400) · [Before (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8326)

```diff
-           Rr.Oxr("aOpacity", 1), Rr.Cxr.aOpacity = 1, Rr.Oxr("aLightLevels", 4), Rr.Cxr.aLightLevels = (0, Vr.m)()
+           fx.mKx("aOpacity", 1), fx.kKx.aOpacity = 1, fx.mKx("aLightLevels", 4), fx.kKx.aLightLevels = (0, vx.m)()
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8330` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8404) · [Before (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8330)

```diff
-         const or = (0, xr.f)().Yn.o4;
+         const Hx = (0, rx.e)().Op.YC;
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8335` → after: `L8409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8409) · [Before (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8335)

```diff
-         (0, xr.f)().Yn.o4.setGroupEnabled(rr, Wr, or)
+         (0, rx.e)().Op.YC.setGroupEnabled(xx, Ex, Hx)
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8338-L8339` → after: `L8412-L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8412-L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8412-L8413) · [Before (L8338-L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8338-L8339)

```diff
-         const or = (0, xr.f)().Yn.o4;
-         or.set(rr, "aOpacity", Wr), or.h_(rr, "aOpacity", Wr)
+         const Hx = (0, rx.e)().Op.YC;
+         Hx.set(xx, "aOpacity", Ex), Hx.P_(xx, "aOpacity", Ex)
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8342-L8343` → after: `L8416-L8417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8416-L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8416-L8417) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8342-L8343)

```diff
-         const or = (0, xr.f)().Yn.o4;
-         or.set(rr, "aLightLevels", Wr), or.h_(rr, "aLightLevels", Wr)
+         const Hx = (0, rx.e)().Op.YC;
+         Hx.set(xx, "aLightLevels", Ex), Hx.P_(xx, "aLightLevels", Ex)
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8346` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8420) · [Before (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8346)

```diff
-         const or = (0, xr.f)().Yn.o4;
+         const Hx = (0, rx.e)().Op.YC;
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8353` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8427) · [Before (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8353)

```diff
-           this.playerAtlasVec4s[rr][xr - 1][Vr] = Wr[mr], or.setGroup(rr, "notArmour", `aAtlasIdx${xr}`, this.playerAtlasVec4s[rr][xr - 1])
+           this.playerAtlasVec4s[xx][rx - 1][vx] = Ex[Kx], Hx.setGroup(xx, "notArmour", `aAtlasIdx${rx}`, this.playerAtlasVec4s[xx][rx - 1])
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8358` → after: `L8432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8432) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8358)

```diff
-   42914: (rr, Wr, or) => {
+   43082: (xx, Ex, Hx) => {
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8362` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8436) · [Before (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8362)

```diff
-     var mr = or(440),
+     var Kx = Hx(480),
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8364-L8375` → after: `L8438-L8449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8438-L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8438-L8449) · [Before (L8364-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8364-L8375)

```diff
-       Vr = or(5546),
-       Zr = or(42919),
-       dr = or(2950),
-       Rr = or(42926),
-       gr = or(3030),
-       Xr = or(423),
-       nr = or(42944),
-       Sr = or(4217),
-       Er = or(42522),
-       Br = or(42877),
-       Nr = or(42935),
-       Ur = or(42941);
+       vx = Hx(5653),
+       Bx = Hx(43091),
+       ox = Hx(3058),
+       fx = Hx(43093),
+       cx = Hx(3130),
+       Tx = Hx(468),
+       px = Hx(43118),
+       hx = Hx(4293),
+       Px = Hx(42703),
+       Zx = Hx(43053),
+       jx = Hx(43110),
+       Yx = Hx(43113);
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8377` → after: `L8451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8451) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8377)

```diff
-     class Dr extends Rr.e {
+     class dx extends fx.b {
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8385` → after: `L8459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8459) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8385)

```diff
-           const Wr = null === rr || xr ? null : (0, gr.f)().Vk.URr(rr);
+           const Ex = null === xx || rx ? null : (0, cx.e)().uF.Yox(xx);
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8387` → after: `L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8461) · [Before (L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8387)

```diff
-           if (Wr) Wr.walk = (0, Ur.e)(null !== (Vr = mr) && void 0 !== Vr ? Vr : (0, Sr.b)("walk"));
+           if (Ex) Ex.walk = (0, Yx.e)(null !== (vx = Kx) && void 0 !== vx ? vx : (0, hx.d)("walk"));
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8390` → after: `L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8464) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8390)

```diff
-         mr ??= (0, Sr.b)(or);
+         Kx ??= (0, hx.d)(Hx);
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8392-L8393` → after: `L8466-L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8466-L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8466-L8467) · [Before (L8392-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8392-L8393)

```diff
-         if (!Zr) return void console.error(`Error: ${mr} not a valid cosmetic of type ${or}`);
-         const Rr = (0, gr.f)();
+         if (!Bx) return void console.error(`Error: ${Kx} not a valid cosmetic of type ${Hx}`);
+         const fx = (0, cx.e)();
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8395` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8469) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8395)

```diff
-         const Nr = nr.b.indexOf(or);
+         const jx = px.c.indexOf(Hx);
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8398` → after: `L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8472) · [Before (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8398)

```diff
-           const rr = null !== (zr = Zr.atlasIdx) && void 0 !== zr ? zr : (0, dr.m)(or, `${or}_none`).atlasIdx;
+           const xx = null !== (Sx = Bx.atlasIdx) && void 0 !== Sx ? Sx : (0, ox.m)(Hx, `${Hx}_none`).atlasIdx;
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8405` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8479) · [Before (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8405)

```diff
-             Vk: Wr
+             uF: Ex
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8410` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8484) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8410)

```diff
-           const Wr = (0, Er.i)(rr, or, Zr);
+           const Ex = (0, Px.k)(xx, Hx, Bx);
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8413` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8487) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8413)

```diff
-         Xr && !xr && (0, Br.d)(Rr, rr)
+         Tx && !rx && (0, Zx.e)(fx, xx)
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8418-L8420` → after: `L8492-L8494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8492-L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8492-L8494) · [Before (L8418-L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8418-L8420)

```diff
-         const Rr = (0, gr.f)(),
-           nr = Rr.Vk.URr(rr);
-         if (!nr) return void console.error(`Error: ${rr} not ready for updatePlayerArmour, ${nr}`);
+         const fx = (0, cx.e)(),
+           px = fx.uF.Yox(xx);
+         if (!px) return void console.error(`Error: ${xx} not ready for updatePlayerArmour, ${px}`);
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8422` → after: `L8496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8496) · [Before (L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8422)

```diff
-           Er = Rr.Yn.o4,
+           Px = fx.Op.YC,
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8424` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8498) · [Before (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8424)

```diff
-             u6: Br
+             ZC: Zx
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8430-L8431` → after: `L8504-L8505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8504-L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8504-L8505) · [Before (L8430-L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8430-L8431)

```diff
-             Er.setNode(Br, rr, "aAtlasIdx1", Vr.g[or]);
-             const Wr = (0, Nr.e)(xr);
+             Px.setNode(Zx, xx, "aAtlasIdx1", vx.i[Hx]);
+             const Ex = (0, jx.d)(rx);
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8433` → after: `L8507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8507) · [Before (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8433)

```diff
-             const dr = null !== (Ur = Zr.o[xr]) && void 0 !== Ur ? Ur : Zr.o.None;
+             const ox = null !== (Yx = Bx.i[rx]) && void 0 !== Yx ? Yx : Bx.i.None;
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8435` → after: `L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8509) · [Before (L8435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8435)

```diff
-             const Rr = null !== (zr = Xr.rb[xr]) && void 0 !== zr ? zr : Xr.rb.None;
+             const fx = null !== (Sx = Tx.ib[rx]) && void 0 !== Sx ? Sx : Tx.ib.None;
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8442` → after: `L8516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8516) · [Before (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8442)

```diff
-         const or = (0, gr.f)(),
+         const Hx = (0, cx.e)(),
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8444` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8518) · [Before (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8444)

```diff
-             Vk: mr
+             uF: Kx
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8446-L8448` → after: `L8520-L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8520-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8520-L8522) · [Before (L8446-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8446-L8448)

```diff
-           Vr = rr === or.ZH ? mr.m_(rr).R_ : mr.GK(rr),
-           Zr = rr === or.ZH ? xr().ZERO : or.JB,
-           dr = or.Yn.o4;
+           vx = xx === Hx.gM ? Kx.K8(xx).B3 : Kx.kG(xx),
+           Bx = xx === Hx.gM ? rx().ZERO : Hx.gZ,
+           ox = Hx.Op.YC;
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8453` → after: `L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8527) · [Before (L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8453)

```diff
-           Vr = rr.RH(Wr, 0);
+           vx = xx.HJ(Ex, 0);
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8481` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8555) · [Before (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8481)

```diff
-   42966: (rr, Wr, or) => {
+   43133: (xx, Ex, Hx) => {
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8483` → after: `L8557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8557) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8483)

```diff
-       c: () => UZ
+       e: () => hB
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8485-L8489` → after: `L8559-L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8559-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8559-L8563) · [Before (L8485-L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8485-L8489)

```diff
-     var mr = or(43334),
-       xr = or(43342),
-       Vr = or(40112),
-       Zr = or(42513),
-       dr = or(440),
+     var Kx = Hx(43528),
+       rx = Hx(43533),
+       vx = Hx(40309),
+       Bx = Hx(42694),
+       ox = Hx(480),
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8491-L8498` → after: `L8565-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8565-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8565-L8572) · [Before (L8491-L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8491-L8498)

```diff
-       gr = or(42969),
-       Xr = or(42503),
-       nr = or(3011);
-     var Sr = or(3030),
-       Er = (or(42885), or(3132)),
-       Br = or(41782),
-       Nr = or(41790);
-     new Br.d(.2, .65, 1), new Br.d(1, .15, .05);
+       cx = Hx(43136),
+       Tx = Hx(42675),
+       px = Hx(3118);
+     var hx = Hx(3130),
+       Px = (Hx(43057), Hx(3216)),
+       Zx = Hx(41937),
+       jx = Hx(41945);
+     new Zx.e(.2, .65, 1), new Zx.e(1, .15, .05);
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8500` → after: `L8574-L8589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8574-L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8574-L8589) · [Before (L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8500)

```diff
-     const Dr = [1, "b", 0, 8, 46, 2, 196, "e", 217, 87, 255, "length", 3, "a", "undefined", void 0, "c", 192, 63, 6, "fromCodePoint", 7, 12, "push", 58, "d", 70, 114, "h", 9, 91, 55, 8191, 88, 13, 14, 4, 172, null, 5, 10, "f", 107, 29, 201, "g", 127, 128, !0, !1, 104, 166, 175, 1 … [truncated]
+     const dx = [1, "b", 0, 210, 3, 224, 7, 222, 6, 186, 8, 255, "length", "c", 2, "e", 173, 4, "undefined", 63, "fromCodePoint", 12, "push", 216, 79, void 0, 60, "a", !0, 229, 9, 91, 5, "f", 8191, 88, 13, 14, 157, 100, "1", !1, 113, 57, 189, "g", 204, "d", 127, "h", "i", 65, 246, … [truncated]
+ 
+     function Gx(...xx) {
+       return xx[dx[12]] = dx[0], typeof Yx[xx[dx[2]]] === dx[18] ? Yx[xx[dx[2]]] = function(...xx) {
+         for (Rx(xx[dx[12]] = dx[0], xx[dx[0]] = '<1`wJs4lI&^d:Htz]0SDRX;NTVh,b?mM3j#=)gG[{Q}|q+oY_~@A7nuZF/9yfpBOa*>KCPeUrEW"(v%xLc!i256k.8$', xx[dx[1]] = "" + (xx[dx[2]] || ""), xx[dx[4]] = xx[dx[1]].length, xx[dx[9]] = [], xx[dx[7]] = dx[2], xx[dx[8]] = dx[2], xx[dx[6]] = -dx[0 … [truncated]
+           if (xx[dx[5]] = xx[dx[0]].indexOf(xx[dx[1]][xx[dx[3]]]), xx[dx[5]] !== -dx[0])
+             if (xx[dx[6]] < dx[2]) xx[dx[6]] = xx[dx[5]];
+             else {
+               Rx(xx[dx[6]] += xx[dx[5]] * dx[31], xx[dx[7]] |= xx[dx[6]] << xx[dx[8]], xx[dx[8]] += (xx[dx[6]] & dx[34]) > dx[35] ? dx[36] : dx[37]);
+               do {
+                 Rx(xx[dx[9]].push(xx[dx[7]] & dx[11]), xx[dx[7]] >>= dx[10], xx[dx[8]] -= dx[10])
+               } while (xx[dx[8]] > dx[6]);
+               xx[dx[6]] = -dx[0]
+             } return xx[dx[6]] > -dx[0] && xx[dx[9]].push((xx[dx[7]] | xx[dx[6]] << xx[dx[8]]) & dx[11]), ux(xx[dx[9]])
+       }(Sx[xx[dx[2]]]) : Yx[xx[dx[2]]]
+     }
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8503` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8592) · [Before (L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8503)

```diff
-       return rr[Dr[11]] = Dr[0], typeof sV !== Dr[14] && sV ? (new sV).decode(new yV(rr[Dr[2]])) : typeof iV !== Dr[14] && iV ? iV.from(rr[Dr[2]]).toString("utf-8") : rZ(rr[Dr[2]])
+       return xx[dx[12]] = dx[0], typeof Lv !== dx[18] && Lv ? (new Lv).decode(new Ov(xx[dx[2]])) : typeof Wv !== dx[18] && Wv ? Wv.from(xx[dx[2]]).toString("utf-8") : Nv(xx[dx[2]])
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8511-L8512` → after: `L8600-L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8600-L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8600-L8601) · [Before (L8511-L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8511-L8512)

```diff
-     Lr(Ur = {}, zr = ["?&G52L3pP^qfWuq~5o=ivrs}27Ry5uGe|GqJ}", "@bzgf(Ea0{xs7oPSq``i3*]j", "R~f5RVO=LSI:y}c::g0:s", "/yzsnGhpJ?}yBo4h$Pv:8![Lt6abB>Hnvw}rfoV.{,kC?3tOd6Ki", "K{_7SbSj", "*&|#Glf=guUC$LZe#b}wN", "]^26~]wj4S4`hUKd@i`{PL,=9%D#nD[SJZ6!h{v..Pi+UW.[5&fl#(8V}%", "FgbJ[3h, … [truncated]
-       Lr(rr[Dr[11]] = Dr[2], rr[Dr[13]] = [function() {
+     Rx(Yx = {}, Sx = ["|M+W8(|=,txI*Tbm4UChj~XDtX", ",R{&KBwOK&HxUh`So|)^Jo^e9R|ymsN?}*34.jrml9Z=ztjTYB+7G~<", "##W3Y!(:vBV^Yt|D_<", "@:3~[!(9j/614sUTJ=NJ?5~1", ";*n(_C<", "UB84=Lba!uV^}~Z=nR/4DP8lmON(V]JVlh6bM%7L(IINDtWMxEh3i/S`", "%4ZEDiO=?X{7,@amVNEA]@o7>f$s0rm}?Up7eW%70S*bhs" … [truncated]
+       Rx(xx[dx[12]] = dx[2], xx[-dx[16]] = [function() {
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8520` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8609) · [Before (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8520)

```diff
-       }], rr[Dr[0]] = Dr[15], rr[Dr[5]] = []);
+       }], xx[dx[13]] = dx[25], xx[dx[14]] = []);
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8522` → after: `L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8611) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8522)

```diff
-         Lr(rr[Dr[0]] = Object, rr[Dr[5]][Dr[23]]("".__proto__.constructor.name))
+         Rx(xx[dx[13]] = Object, xx[dx[14]][dx[22]]("".__proto__.constructor.name))
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8524-L8527` → after: `L8613-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8613-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8613-L8616) · [Before (L8524-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8524-L8527)

```diff
-       rr: for (rr[Dr[12]] = Dr[2]; rr[Dr[12]] < rr[Dr[13]][Dr[11]]; rr[Dr[12]]++) try {
-         for (rr[Dr[0]] = rr[Dr[13]][rr[Dr[12]]](), rr[Dr[7]] = Dr[2]; rr[Dr[7]] < rr[Dr[5]][Dr[11]]; rr[Dr[7]]++)
-           if (typeof rr[Dr[0]][rr[Dr[5]][rr[Dr[7]]]] === Dr[14]) continue rr;
-         return rr[Dr[0]]
+       xx: for (xx[dx[15]] = dx[2]; xx[dx[15]] < xx[-dx[16]][dx[12]]; xx[dx[15]]++) try {
+         for (xx[dx[13]] = xx[-dx[16]][xx[dx[15]]](), xx[dx[17]] = dx[2]; xx[dx[17]] < xx[dx[14]][dx[12]]; xx[dx[17]]++)
+           if (typeof xx[dx[13]][xx[dx[14]][xx[dx[17]]]] === dx[18]) continue xx;
+         return xx[dx[13]]
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8529-L8534` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8618-L8624) · [Before (L8529-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8529-L8534)

```diff
-       return rr[Dr[0]] || this
-     }() || {}, sV = YV.TextDecoder, yV = YV.Uint8Array, iV = YV.zn, PV = YV.String || String, jV = YV.Array || Array, rZ = function(...rr) {
-       return Lr(rr[Dr[11]] = Dr[2], rr[Dr[24]] = new jV(Dr[47]), rr[Dr[0]] = PV[Dr[20]] || PV.fromCharCode, rr[Dr[16]] = []),
-         function(...Wr) {
-           for (Lr(Wr[Dr[11]] = Dr[0], Wr[Dr[0]] = Dr[15], Wr[Dr[17]] = Dr[15], Wr[Dr[16]] = Wr[Dr[2]][Dr[11]], rr[Dr[16]][Dr[11]] = Dr[2]), Wr[Dr[4]] = Dr[2]; Wr[Dr[4]] < Wr[Dr[16]];) Lr(Wr[Dr[17]] = Wr[Dr[2]][Wr[Dr[4]]++], Wr[Dr[17]] <= Dr[46] ? Wr[Dr[0]] = Wr[Dr[17]] : Wr[Dr[17 … [truncated]
-           return rr[Dr[16]].join("")
+       return xx[dx[13]] || this
+     }() || {}, Lv = mv.TextDecoder, Ov = mv.Uint8Array, Wv = mv.Rp, iv = mv.String || String, zv = mv.Array || Array, Nv = function(...xx) {
+       return Rx(xx[dx[12]] = dx[2], xx[-dx[23]] = new zv(dx[56]), xx[-dx[24]] = iv[dx[20]] || iv.fromCharCode, xx[dx[14]] = []),
+         function(Ex) {
+           var Hx, Kx, rx, vx;
+           for (Rx(Kx = void 0, rx = Ex[dx[12]], xx[dx[14]][dx[12]] = dx[2]), vx = dx[2]; vx < rx;) Rx(Kx = Ex[vx++], Kx <= dx[48] ? Hx = Kx : Kx <= 223 ? Hx = (31 & Kx) << dx[8] | Ex[vx++] & dx[19] : Kx <= 239 ? Hx = (15 & Kx) << dx[21] | (Ex[vx++] & dx[19]) << dx[8] | Ex[vx++] & … [truncated]
+           return xx[dx[14]].join("")
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8537-L8577` → after: `L8627-L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8627-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8627-L8701) · [Before (L8537-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8537-L8577)

```diff
-       if (Dr[48]) {
-         function rr(...rr) {
-           for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[0]] = 'DWxOYZh>#ucidK`LHn8U7jG=+<^q*,5p%oEr_3N.e)A;:f(ba12tVmzXB6kvRlF/QswC!J0~gP4yI{$SM@]}|&9?["T', rr[Dr[1]] = "" + (rr[Dr[2]] || ""), rr[-Dr[27]] = rr[Dr[1]].length, rr[Dr[36]] = [], rr[-Dr[26]] = Dr[2], rr[Dr[31]] = Dr[2], rr[Dr[21] … [truncated]
-             if (rr[Dr[29]] = rr[Dr[0]].indexOf(rr[Dr[1]][rr[Dr[28]]]), rr[Dr[29]] !== -Dr[0])
-               if (rr[Dr[21]] < Dr[2]) rr[Dr[21]] = rr[Dr[29]];
-               else {
-                 Lr(rr[Dr[21]] += rr[Dr[29]] * Dr[30], rr[-Dr[26]] |= rr[Dr[21]] << rr[Dr[31]], rr[Dr[31]] += (rr[Dr[21]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
-                 do {
-                   Lr(rr[Dr[36]].push(rr[-Dr[26]] & Dr[10]), rr[-Dr[26]] >>= Dr[3], rr[Dr[31]] -= Dr[3])
-                 } while (rr[Dr[31]] > Dr[21]);
-                 rr[Dr[21]] = -Dr[0]
-               } return rr[Dr[21]] > -Dr[0] && rr[Dr[36]].push((rr[-Dr[26]] | rr[Dr[21]] << rr[Dr[31]]) & Dr[10]), pr(rr[Dr[36]])
-         }
- 
-         function Wr(...Wr) {
-           return Wr[Dr[11]] = Dr[0], typeof Ur[Wr[Dr[2]]] === Dr[14] ? Ur[Wr[Dr[2]]] = rr(zr[Wr[Dr[2]]]) : Ur[Wr[Dr[2]]]
- ... (25 more removed lines; see GitHub link above)
+       if ([][dx[12]] = dx[2], Gx(90) + "9" in ax && function(...xx) {
+           xx[dx[12]] = dx[2];
+           const Ex = require("big-integer");
+           Rx(xx[dx[27]] = class {
+             static randomPrime(...xx) {
+               xx[dx[12]] = dx[0];
+               const Hx = Ex.one.shiftLeft(xx[dx[2]] - dx[0]),
+                 Kx = Ex.one.shiftLeft(xx[dx[2]]).prev();
+               for (; dx[28];) {
+                 let xx = Ex.randBetween(Hx, Kx);
+                 if (xx.isProbablePrime(256)) return xx
+               }
+             }
+             static generate(...xx) {
+               xx[dx[12]] = dx[0];
+               const Hx = Ex(65537);
+ ... (59 more added lines; see GitHub link above)
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8579` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8703) · [Before (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8579)

```diff
-                     Lr(rr[Dr[45]] += rr[Dr[44]] * Dr[30], rr[Dr[39]] |= rr[Dr[45]] << rr[Dr[41]], rr[Dr[41]] += (rr[Dr[45]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
+                     Rx(Bx += fx * dx[31], rx |= Bx << vx, vx += (Bx & dx[34]) > dx[35] ? dx[36] : dx[37]);
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8581-L8584` → after: `L8705-L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8705-L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8705-L8710) · [Before (L8581-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8581-L8584)

```diff
-                       Lr(rr[Dr[36]].push(rr[Dr[39]] & Dr[10]), rr[Dr[39]] >>= Dr[3], rr[Dr[41]] -= Dr[3])
-                     } while (rr[Dr[41]] > Dr[21]);
-                     rr[Dr[45]] = -Dr[0]
-                   } return rr[Dr[45]] > -Dr[0] && rr[Dr[36]].push((rr[Dr[39]] | rr[Dr[45]] << rr[Dr[41]]) & Dr[10]), pr(rr[Dr[36]])
+                       Rx(Kx.push(rx & dx[11]), rx >>= dx[10], vx -= dx[10])
+                     } while (vx > dx[6]);
+                     Bx = -dx[0]
+                   }
+               }
+               return Bx > -dx[0] && Kx.push((rx | Bx << vx) & dx[11]), ux(Kx)
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8588` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8714) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8588)

```diff
-               return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = or(zr[rr[Dr[2]]]) : Ur[rr[Dr[2]]]
+               return Ex[dx[12]] = dx[0], typeof Yx[Ex[dx[2]]] === dx[18] ? Yx[Ex[dx[2]]] = xx(Sx[Ex[dx[2]]]) : Yx[Ex[dx[2]]]
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8591-L8598` → after: `L8717-L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8717-L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8717-L8724) · [Before (L8591-L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8591-L8598)

```diff
-               [xr(117)]: xr(Dr[78]) + xr(119),
-               bf: xr(120),
-               [xr(121) + "6"]: xr(Dr[67]),
-               [xr(123) + "s"]: xr(124) + xr(125),
-               [xr(126)]: xr(Dr[46]) + "iq",
-               [xr(Dr[47]) + xr(129)]: xr(130) + xr(131) + Dr[45],
-               [xr(Dr[73])]: xr(Dr[58]),
-               [xr(134) + "ie"]: xr(135) + xr(136)
+               [Ex(dx[31])]: Ex(92) + Ex(93),
+               [Ex(94) + Ex(95) + dx[40]]: Ex(96) + "u",
+               [Ex(97) + Ex(98)]: "1y",
+               "1a": Ex(99) + Ex(dx[39]),
+               [Ex(101)]: Ex(102) + dx[40],
+               [Ex(103) + Ex(104)]: Ex(105) + Ex(106),
+               [Ex(107)]: Ex(108),
+               [Ex(109)]: Ex(110) + Ex(111)
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8600` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8726) · [Before (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8600)

```diff
-             Lr(mr = Dr[48], (0, nr[xr(137)])(Er.kc, Vr))
+             Rx(Hx = dx[28], (0, px[Ex(112)])(Px.Sb, Kx))
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8602-L8603` → after: `L8728-L8729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8728-L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8728-L8729) · [Before (L8602-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8602-L8603)

```diff
-         }), 7712), (0, nr[Wr(138) + Wr(139)])((() => {
-           mr = Dr[49]
+         }), 12157), (0, px[Ex(dx[42]) + Ex(114)])((() => {
+           Hx = dx[41]
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8607-L8611` → after: `L8733-L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8733-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8733-L8737) · [Before (L8607-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8607-L8611)

```diff
-       if ([][Dr[11]] = Dr[2], function(...rr) {
-           return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = function(...rr) {
-             for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[13]] = 'DwqSKLGtBFjVAUedOh`p#{Xl>,^y%6a_7RnME1fQzsT5Ngx&Yb!H<I.;i?]2c=J|0v+8)P~/}*3rZ9m$Wk4uC@("o:[', rr[Dr[50]] = "" + (rr[Dr[2]] || ""), rr[Dr[51]] = rr[Dr[50]].length, rr[Dr[25]] = [], rr[-Dr[52]] = Dr[2], rr[Dr[53]] = Dr[2], rr[Dr … [truncated]
-               if (rr[Dr[29]] = rr[Dr[13]].indexOf(rr[Dr[50]][rr[Dr[28]]]), rr[Dr[29]] !== -Dr[0])
-                 if (rr[Dr[45]] < Dr[2]) rr[Dr[45]] = rr[Dr[29]];
+       if (function(...xx) {
+           return xx[dx[12]] = dx[0], typeof Yx[xx[dx[2]]] === dx[18] ? Yx[xx[dx[2]]] = function(...xx) {
+             for (Rx(xx[dx[12]] = dx[0], xx[dx[0]] = 'fIe*0v%=F6Vh:K5>Man3Y}R<EDNLHU^89bwCqo]B@&zJ+"/~P_1`yt;(O)x7.{?g,2A[jiSm|!plu$s#4GXTkZQdWrc', xx[-dx[42]] = "" + (xx[dx[2]] || ""), xx[dx[43]] = xx[-dx[42]].length, xx[dx[47]] = [], xx[dx[46]] = dx[2], xx[dx[8]] = dx[2], xx[dx[ … [truncated]
+               if (xx[dx[44]] = xx[dx[0]].indexOf(xx[-dx[42]][xx[dx[10]]]), xx[dx[44]] !== -dx[0])
+                 if (xx[dx[45]] < dx[2]) xx[dx[45]] = xx[dx[44]];
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8613` → after: `L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8739) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8613)

```diff
-                   Lr(rr[Dr[45]] += rr[Dr[29]] * Dr[30], rr[-Dr[52]] |= rr[Dr[45]] << rr[Dr[53]], rr[Dr[53]] += (rr[Dr[45]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
+                   Rx(xx[dx[45]] += xx[dx[44]] * dx[31], xx[dx[46]] |= xx[dx[45]] << xx[dx[8]], xx[dx[8]] += (xx[dx[45]] & dx[34]) > dx[35] ? dx[36] : dx[37]);
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8615-L8616` → after: `L8741-L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8741-L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8741-L8742) · [Before (L8615-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8615-L8616)

```diff
-                     Lr(rr[Dr[25]].push(rr[-Dr[52]] & Dr[10]), rr[-Dr[52]] >>= Dr[3], rr[Dr[53]] -= Dr[3])
-                   } while (rr[Dr[53]] > Dr[21]);
+                     Rx(xx[dx[47]].push(xx[dx[46]] & dx[11]), xx[dx[46]] >>= dx[10], xx[dx[8]] -= dx[10])
+                   } while (xx[dx[8]] > dx[6]);
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8618` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8744) · [Before (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8618)

```diff
-                 } return rr[Dr[45]] > -Dr[0] && rr[Dr[25]].push((rr[-Dr[52]] | rr[Dr[45]] << rr[Dr[53]]) & Dr[10]), pr(rr[Dr[25]])
+                 } return xx[dx[45]] > -dx[0] && xx[dx[47]].push((xx[dx[46]] | xx[dx[45]] << xx[dx[8]]) & dx[11]), ux(xx[dx[47]])
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8620-L8640` → after: `L8746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8746) · [Before (L8620-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8620-L8640)

```diff
-         }(Dr[79]) + "B" in Kr && function(...rr) {
-           rr[Dr[11]] = Dr[2]
-         }(), Dr[48]) {
-         function rr(...rr) {
-           for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[13]] = 'GAr8e|73_#hJt:FSP$@sla~?p/Bu4fi}wCkq]YdmRVbjMEHLWU^5+0*[2zo<(Qg=Z&NXIDO`%nTK;>vx1!9{).y6"c,', rr[Dr[5]] = "" + (rr[Dr[2]] || ""), rr[Dr[12]] = rr[Dr[5]].length, rr[Dr[57]] = [], rr[Dr[55]] = Dr[2], rr[Dr[56]] = Dr[2], rr[Dr[28]] … [truncated]
-             if (rr[Dr[54]] = rr[Dr[13]].indexOf(rr[Dr[5]][rr[Dr[3]]]), rr[Dr[54]] !== -Dr[0])
-               if (rr[Dr[28]] < Dr[2]) rr[Dr[28]] = rr[Dr[54]];
-               else {
-                 Lr(rr[Dr[28]] += rr[Dr[54]] * Dr[30], rr[Dr[55]] |= rr[Dr[28]] << rr[Dr[56]], rr[Dr[56]] += (rr[Dr[28]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
-                 do {
-                   Lr(rr[Dr[57]].push(rr[Dr[55]] & Dr[10]), rr[Dr[55]] >>= Dr[3], rr[Dr[56]] -= Dr[3])
-                 } while (rr[Dr[56]] > Dr[21]);
-                 rr[Dr[28]] = -Dr[0]
-               } return rr[Dr[28]] > -Dr[0] && rr[Dr[57]].push((rr[Dr[55]] | rr[Dr[28]] << rr[Dr[56]]) & Dr[10]), pr(rr[Dr[57]])
-         }
- 
- ... (5 more removed lines; see GitHub link above)
+         }(115) in ax && function(...xx) {
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8642-L8653` → after: `L8748-L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8748-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8748-L8757) · [Before (L8642-L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8642-L8653)

```diff
-             return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = function(...rr) {
-               for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[60]] = '0RpZAsf=j,2FQ+d%8/v1@3kTY{];WOu}JoC)XHz~aKmx#.E4_7ih`lb:N|*ycLwVn6Sr&<egtqP!BI"$(GUM?9[^D>5', rr[Dr[5]] = "" + (rr[Dr[2]] || ""), rr[Dr[16]] = rr[Dr[5]].length, rr[Dr[36]] = [], rr[Dr[7]] = Dr[2], rr[-Dr[58]] = Dr[2], rr[Dr[ … [truncated]
-                 if (rr[Dr[29]] = rr[Dr[60]].indexOf(rr[Dr[5]][rr[Dr[59]]]), rr[Dr[29]] !== -Dr[0])
-                   if (rr[Dr[21]] < Dr[2]) rr[Dr[21]] = rr[Dr[29]];
-                   else {
-                     Lr(rr[Dr[21]] += rr[Dr[29]] * Dr[30], rr[Dr[7]] |= rr[Dr[21]] << rr[-Dr[58]], rr[-Dr[58]] += (rr[Dr[21]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
-                     do {
-                       Lr(rr[Dr[36]].push(rr[Dr[7]] & Dr[10]), rr[Dr[7]] >>= Dr[3], rr[-Dr[58]] -= Dr[3])
-                     } while (rr[-Dr[58]] > Dr[21]);
-                     rr[Dr[21]] = -Dr[0]
-                   } return rr[Dr[21]] > -Dr[0] && rr[Dr[36]].push((rr[Dr[7]] | rr[Dr[21]] << rr[-Dr[58]]) & Dr[10]), pr(rr[Dr[36]])
-             }(zr[rr[Dr[2]]]) : Ur[rr[Dr[2]]]
+             for (Rx(xx[dx[12]] = dx[0], xx[dx[27]] = ',24v}$9a|#V1/whEx_]^[DSGupq*8gndC"H:f6`RW.~YOUmQBTtLs)!X%;<5Przok73Z+(IKc&yi?>0M{Aj=elJFNb@', xx[dx[1]] = "" + (xx[dx[2]] || ""), xx[dx[13]] = xx[dx[1]].length, xx[dx[47]] = [], xx[dx[48]] = dx[2], xx[dx[8]] = dx[2], xx[dx[6]] … [truncated]
+               if (xx[dx[50]] = xx[dx[27]].indexOf(xx[dx[1]][xx[dx[49]]]), xx[dx[50]] !== -dx[0])
+                 if (xx[dx[6]] < dx[2]) xx[dx[6]] = xx[dx[50]];
+                 else {
+                   Rx(xx[dx[6]] += xx[dx[50]] * dx[31], xx[dx[48]] |= xx[dx[6]] << xx[dx[8]], xx[dx[8]] += (xx[dx[6]] & dx[34]) > dx[35] ? dx[36] : dx[37]);
+                   do {
+                     Rx(xx[dx[47]].push(xx[dx[48]] & dx[11]), xx[dx[48]] >>= dx[10], xx[dx[8]] -= dx[10])
+                   } while (xx[dx[8]] > dx[6]);
+                   xx[dx[6]] = -dx[0]
+                 } return xx[dx[6]] > -dx[0] && xx[dx[47]].push((xx[dx[48]] | xx[dx[6]] << xx[dx[8]]) & dx[11]), ux(xx[dx[47]])
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8688-L8690` → after: `L8760-L8762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8760-L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8760-L8762) · [Before (L8688-L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8688-L8690)

```diff
-               function Vr(...Wr) {
-                 return Wr[Dr[11]] = Dr[0], (4294967168 & Wr[Dr[2]]) == Dr[2] ? rr[Dr[0]](Wr[Dr[2]]) : (Wr[Dr[0]] = "", (4294965248 & Wr[Dr[2]]) == Dr[2] ? Wr[Dr[0]] = rr[Dr[0]](Wr[Dr[2]] >> Dr[19] & Dr[70] | Dr[17]) : (4294901760 & Wr[Dr[2]]) == Dr[2] ? Lr(mr(Wr[Dr[2]]), Wr[Dr[0] … [truncated]
-               }
+           function Hx(...xx) {
+             return xx[dx[12]] = dx[0], typeof Yx[xx[dx[2]]] === dx[18] ? Yx[xx[dx[2]]] = Ex(Sx[xx[dx[2]]]) : Yx[xx[dx[2]]]
+           }
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8692-L8705` → after: `L8764-L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8764-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8764-L8769) · [Before (L8692-L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8692-L8705)

```diff
-               function Zr(...or) {
-                 if (or[Dr[11]] = Dr[2], rr[Dr[1]] >= rr[Dr[16]]) {
-                   function mr(...rr) {
-                     for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[0]] = 'ubAqNHGRotTfrSlK|O%U{_v*2n6psVB}?1k</EI,e+.w`dJ!LPg)3MijD(;Q~X$xWCYy]m>^@7z8FZ5"40&a[=h:9c#', rr[Dr[1]] = "" + (rr[Dr[2]] || ""), rr[Dr[75]] = rr[Dr[1]].length, rr[Dr[25]] = [], rr[Dr[39]] = Dr[2], rr[Dr[77]] = Dr[2], r … [truncated]
-                       if (rr[Dr[29]] = rr[Dr[0]].indexOf(rr[Dr[1]][rr[Dr[28]]]), rr[Dr[29]] !== -Dr[0])
-                         if (rr[-Dr[76]] < Dr[2]) rr[-Dr[76]] = rr[Dr[29]];
-                         else {
-                           Lr(rr[-Dr[76]] += rr[Dr[29]] * Dr[30], rr[Dr[39]] |= rr[-Dr[76]] << rr[Dr[77]], rr[Dr[77]] += (rr[-Dr[76]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
-                           do {
-                             Lr(rr[Dr[25]].push(rr[Dr[39]] & Dr[10]), rr[Dr[39]] >>= Dr[3], rr[Dr[77]] -= Dr[3])
-                           } while (rr[Dr[77]] > Dr[21]);
-                           rr[-Dr[76]] = -Dr[0]
-                         } return rr[-Dr[76]] > -Dr[0] && rr[Dr[25]].push((rr[Dr[39]] | rr[-Dr[76]] << rr[Dr[77]]) & Dr[10]), pr(rr[Dr[25]])
-                   }
+           function Kx(...xx) {
+             xx[dx[12]] = dx[0];
+             const Ex = {};
+             for (let Hx of xx[dx[2]].replace(/[^w]/g, "").toLowerCase()) Ex[Hx] = Ex[Hx] + dx[0] || dx[0];
+             return Ex
+           }
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8707-L8714` → after: `L8771-L8778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8771-L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8771-L8778) · [Before (L8707-L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8707-L8714)

```diff
-                   function xr(...rr) {
-                     return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = mr(zr[rr[Dr[2]]]) : Ur[rr[Dr[2]]]
-                   }
-                   throw Error(xr(148))
-                 }
-                 if (Lr(or[Dr[13]] = rr[Dr[36]][rr[Dr[1]]] & Dr[10], rr[Dr[1]]++), (or[Dr[13]] & Dr[17]) == Dr[47]) return or[Dr[13]] & Dr[18];
-                 throw Error(Wr(Dr[77]))
-               }
+           function rx(...xx) {
+             xx[dx[12]] = dx[14];
+             const Ex = buildCharMap(xx[dx[2]]),
+               Hx = buildCharMap(xx[dx[0]]);
+             for (let Kx in Ex)
+               if (Ex[Kx] !== Hx[Kx]) return dx[41];
+             return Object.keys(Ex).length !== Object.keys(Hx).length ? dx[41] : dx[28]
+           }
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8716-L8730` → after: `L8780-L8782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8780-L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8780-L8782) · [Before (L8716-L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8716-L8730)

```diff
-               function dr() {
-                 var or, xr, Vr, dr, Rr;
-                 if (Lr(xr = void 0, Vr = void 0, dr = void 0, Rr = void 0), rr[Dr[1]] > rr[Dr[16]]) {
-                   function gr(...rr) {
-                     for (Lr(rr[Dr[11]] = Dr[0], rr[-Dr[29]] = 'XSfTDtB82"n`[IZ,jk;&}NAJmR/dVu?:53L>._C4cHE%p6QM]l9qU0#Ya~<hFo7|PiGO1*vgb^$)sKywWe!x@=(z{r+', rr[Dr[78]] = "" + (rr[Dr[2]] || ""), rr[Dr[12]] = rr[Dr[78]].length, rr[-Dr[81]] = [], rr[Dr[39]] = Dr[2], rr[Dr[19]] = Dr[ … [truncated]
-                       if (rr[-Dr[0]] = rr[-Dr[29]].indexOf(rr[Dr[78]][rr[-Dr[79]]]), rr[-Dr[0]] !== -Dr[0])
-                         if (rr[Dr[80]] < Dr[2]) rr[Dr[80]] = rr[-Dr[0]];
-                         else {
-                           Lr(rr[Dr[80]] += rr[-Dr[0]] * Dr[30], rr[Dr[39]] |= rr[Dr[80]] << rr[Dr[19]], rr[Dr[19]] += (rr[Dr[80]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
-                           do {
-                             Lr(rr[-Dr[81]].push(rr[Dr[39]] & Dr[10]), rr[Dr[39]] >>= Dr[3], rr[Dr[19]] -= Dr[3])
-                           } while (rr[Dr[19]] > Dr[21]);
-                           rr[Dr[80]] = -Dr[0]
-                         } return rr[Dr[80]] > -Dr[0] && rr[-Dr[81]].push((rr[Dr[39]] | rr[Dr[80]] << rr[Dr[19]]) & Dr[10]), pr(rr[-Dr[81]])
-                   }
+           function vx(xx) {
+             return Bx(xx) !== 1 / 0
+           }
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8732-L8761` → after: `L8784-L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8784-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8784-L8809) · [Before (L8732-L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8732-L8761)

```diff
-                   function Xr(...rr) {
-                     return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = gr(zr[rr[Dr[2]]]) : Ur[rr[Dr[2]]]
-                   }
-                   throw Error(Xr(150))
-                 }
-                 if (rr[Dr[1]] == rr[Dr[16]]) return Dr[49];
-                 if (Lr(or = rr[Dr[36]][rr[Dr[1]]] & Dr[10], rr[Dr[1]]++), (or & Dr[47]) == Dr[2]) return or;
-                 if ((or & Dr[82]) == Dr[17]) {
-                   if (Lr(xr = Zr(), Rr = (or & Dr[70]) << Dr[19] | xr), Rr >= Dr[47]) return Rr;
-                   throw Error(Wr(Dr[77]))
-                 }
-                 if ((or & Dr[83]) == Dr[82]) {
-                   if (Lr(xr = Zr(), Vr = Zr(), Rr = (or & Dr[71]) << Dr[22] | xr << Dr[19] | Vr), Rr >= 2048) return mr(Rr), Rr;
-                   throw Error(Wr(Dr[77]))
-                 }
-                 if ((248 & or) == Dr[83] && (Lr(xr = Zr(), Vr = Zr(), dr = Zr(), Rr = (or & Dr[21]) << Dr[72] | xr << Dr[22] | Vr << Dr[19] | dr), Rr >= Dr[64] && Rr <= 1114111)) return Rr;
- ... (14 more removed lines; see GitHub link above)
+           function Bx(...xx) {
+             if (xx[dx[12]] = dx[0], !xx[dx[2]]) return -dx[0];
+             const Ex = Bx(xx[dx[2]].left),
+               Hx = Bx(xx[dx[2]].right),
+               Kx = Math.abs(Ex - Hx);
+             if (Ex === 1 / 0 || Hx === 1 / 0 || Kx > dx[0]) return 1 / 0;
+             return Math.max(Ex, Hx) + dx[0]
+           }
+           xx[dx[12]] = dx[2], window[Hx(116) + Hx(117) + Hx(118) + "_"] = {
+             buildCharacterMap: Kx,
+             isAnagrams: rx,
+             isBalanced: vx,
+             getHeightBalanced: Bx
+           }
+         }(), dx[28]) {
+         function xx(...xx) {
+ ... (10 more added lines; see GitHub link above)
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8789-L8796` → after: `L8812-L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8812-L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8812-L8817) · [Before (L8789-L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8789-L8796)

```diff
-             function xr(rr) {
-               return typeof Ur[rr] === Dr[14] ? Ur[rr] = or(zr[rr]) : Ur[rr]
-             }
-             let Vr = Dr[15];
-             Lr(mr = Dr[48], (0, nr[xr(156)])(Er.nc, Vr))
-           }
-         }), 3743), (0, nr[Wr(157) + Wr(158)])(((...rr) => {
-           rr[Dr[11]] = Dr[2], Wr(159) in Kr && (module.exports = async (rr = (...rr) => {
+         function Ex(...Ex) {
+           return Ex[dx[12]] = dx[0], typeof Yx[Ex[dx[2]]] === dx[18] ? Yx[Ex[dx[2]]] = xx(Sx[Ex[dx[2]]]) : Yx[Ex[dx[2]]]
+         }
+         let Hx = dx[41];
+         Rx(setInterval((() => {
+           if (!Hx && (0, hx[dx[15]])()) {
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8798-L8800` → after: `L8819-L8821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8819-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8819-L8821) · [Before (L8798-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8798-L8800)

```diff
-               for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[87]] = 'e`xAYmhT![FPsLSV*]5(RzBtJ;Iui&^"jvDl7WGc6$pd:=}<w4Qy{%8a,Eb?|U9g+_N)#2>MO1Z~@K3/XHC0foqknr.', rr[Dr[1]] = "" + (rr[Dr[2]] || ""), rr[Dr[16]] = rr[Dr[1]].length, rr[Dr[36]] = [], rr[Dr[7]] = Dr[2], rr[Dr[41]] = Dr[2], rr[Dr[4 … [truncated]
-                 if (rr[Dr[88]] = rr[Dr[87]].indexOf(rr[Dr[1]][rr[Dr[28]]]), rr[Dr[88]] !== -Dr[0])
-                   if (rr[Dr[45]] < Dr[2]) rr[Dr[45]] = rr[Dr[88]];
+               for (Rx(xx[dx[12]] = dx[0], xx[dx[0]] = '*&wF(2Uv.k1fg_YO3`GZy+zPS{#K]HxIqomDb;)X0,$p6>~c89[B@%W=C!4t"T7jlARMQd^L<Ee}sa5uVJ/:?ihNn|r', xx[dx[14]] = "" + (xx[dx[2]] || ""), xx[dx[13]] = xx[dx[14]].length, xx[dx[17]] = [], xx[dx[32]] = dx[2], xx[dx[8]] = dx[2], xx[-dx … [truncated]
+                 if (xx[dx[50]] = xx[dx[0]].indexOf(xx[dx[14]][xx[-dx[54]]]), xx[dx[50]] !== -dx[0])
+                   if (xx[-dx[55]] < dx[2]) xx[-dx[55]] = xx[dx[50]];
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8802` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8823) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8802)

```diff
-                     Lr(rr[Dr[45]] += rr[Dr[88]] * Dr[30], rr[Dr[7]] |= rr[Dr[45]] << rr[Dr[41]], rr[Dr[41]] += (rr[Dr[45]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
+                     Rx(xx[-dx[55]] += xx[dx[50]] * dx[31], xx[dx[32]] |= xx[-dx[55]] << xx[dx[8]], xx[dx[8]] += (xx[-dx[55]] & dx[34]) > dx[35] ? dx[36] : dx[37]);
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8804-L8807` → after: `L8825-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8825-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8825-L8828) · [Before (L8804-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8804-L8807)

```diff
-                       Lr(rr[Dr[36]].push(rr[Dr[7]] & Dr[10]), rr[Dr[7]] >>= Dr[3], rr[Dr[41]] -= Dr[3])
-                     } while (rr[Dr[41]] > Dr[21]);
-                     rr[Dr[45]] = -Dr[0]
-                   } return rr[Dr[45]] > -Dr[0] && rr[Dr[36]].push((rr[Dr[7]] | rr[Dr[45]] << rr[Dr[41]]) & Dr[10]), pr(rr[Dr[36]])
+                       Rx(xx[dx[17]].push(xx[dx[32]] & dx[11]), xx[dx[32]] >>= dx[10], xx[dx[8]] -= dx[10])
+                     } while (xx[dx[8]] > dx[6]);
+                     xx[-dx[55]] = -dx[0]
+                   } return xx[-dx[55]] > -dx[0] && xx[dx[17]].push((xx[dx[32]] | xx[-dx[55]] << xx[dx[8]]) & dx[11]), ux(xx[dx[17]])
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8811` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8832) · [Before (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8811)

```diff
-               return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = Wr(zr[rr[Dr[2]]]) : Ur[rr[Dr[2]]]
+               return Ex[dx[12]] = dx[0], typeof Yx[Ex[dx[2]]] === dx[18] ? Yx[Ex[dx[2]]] = xx(Sx[Ex[dx[2]]]) : Yx[Ex[dx[2]]]
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8813-L8818` → after: `L8834-L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8834-L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8834-L8852) · [Before (L8813-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8813-L8818)

```diff
-             throw rr[Dr[11]] = Dr[2], new Error(or(160))
-           }) => {
-             function Wr(...rr) {
-               for (Lr(rr[Dr[11]] = Dr[0], rr[Dr[13]] = 'w!vNYai8.Gub_gxCBP)jSJ1M{d*=:k$?+@;X5}VU/%ps7F4rnzetqEWTH(~[,L2y`6h#mfc3"OR>QZ&DK^9Ao|0]I<l', rr[Dr[1]] = "" + (rr[Dr[2]] || ""), rr[Dr[16]] = rr[Dr[1]].length, rr[-Dr[89]] = [], rr[Dr[39]] = Dr[2], rr[Dr[41]] = Dr[2], rr[Dr … [truncated]
-                 if (rr[Dr[88]] = rr[Dr[13]].indexOf(rr[Dr[1]][rr[Dr[28]]]), rr[Dr[88]] !== -Dr[0])
-                   if (rr[Dr[21]] < Dr[2]) rr[Dr[21]] = rr[Dr[88]];
+             let Kx = {
+               [Ex(119)]: Ex(120) + "ki",
+               [Ex(121) + "tg"]: Ex(122) + Ex(123) + dx[33],
+               [Ex(124)]: Ex(dx[57]) + "0",
+               "1n": Ex(126) + "y9",
+               [Ex(dx[48]) + "s"]: Ex(dx[56]),
+               [Ex(129) + Ex(130)]: Ex(131) + Ex(132),
+               [Ex(133)]: Ex(134) + "th",
+               [Ex(135)]: Ex(136),
+               [Ex(137) + Ex(138)]: Ex(139) + Ex(140)
+             };
+             Rx(Hx = dx[28], (0, px[Ex(141)])(Px.Vb, Kx))
+           }
+         }), 7539), (0, px[Ex(142) + Ex(143)])((() => {
+           (function(...xx) {
+             return xx[dx[12]] = dx[0], typeof Yx[xx[dx[2]]] === dx[18] ? Yx[xx[dx[2]]] = function(...xx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8820` → after: `L8854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8854) · [Before (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8820)

```diff
-                     Lr(rr[Dr[21]] += rr[Dr[88]] * Dr[30], rr[Dr[39]] |= rr[Dr[21]] << rr[Dr[41]], rr[Dr[41]] += (rr[Dr[21]] & Dr[32]) > Dr[33] ? Dr[34] : Dr[35]);
+                     Rx(xx[dx[6]] += xx[dx[50]] * dx[31], xx[dx[32]] |= xx[dx[6]] << xx[dx[33]], xx[dx[33]] += (xx[dx[6]] & dx[34]) > dx[35] ? dx[36] : dx[37]);
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8822-L8837` → after: `L8856-L8870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8856-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8856-L8870) · [Before (L8822-L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8822-L8837)

```diff
-                       Lr(rr[-Dr[89]].push(rr[Dr[39]] & Dr[10]), rr[Dr[39]] >>= Dr[3], rr[Dr[41]] -= Dr[3])
-                     } while (rr[Dr[41]] > Dr[21]);
-                     rr[Dr[21]] = -Dr[0]
-                   } return rr[Dr[21]] > -Dr[0] && rr[-Dr[89]].push((rr[Dr[39]] | rr[Dr[21]] << rr[Dr[41]]) & Dr[10]), pr(rr[-Dr[89]])
-             }
- 
-             function or(...rr) {
-               return rr[Dr[11]] = Dr[0], typeof Ur[rr[Dr[2]]] === Dr[14] ? Ur[rr[Dr[2]]] = Wr(zr[rr[Dr[2]]]) : Ur[rr[Dr[2]]]
-             }
-             const mr = new Set(process.argv.slice(Dr[5]));
-             if (!mr.has(or(Dr[84]))) {
-               if (mr.size !== Dr[0]) return Dr[49];
-               if (!mr.has("-v")) return Dr[49]
-             }
-             return await (async (Wr, mr) => mr === await rr() ? or(164) + "l)" : "")(), Dr[48]
-           }), mr = Dr[49]
+                       Rx(xx[-dx[59]].push(xx[dx[32]] & dx[11]), xx[dx[32]] >>= dx[10], xx[dx[33]] -= dx[10])
+                     } while (xx[dx[33]] > dx[6]);
+                     xx[dx[6]] = -dx[0]
+                   } return xx[dx[6]] > -dx[0] && xx[-dx[59]].push((xx[dx[32]] | xx[dx[6]] << xx[dx[33]]) & dx[11]), ux(xx[-dx[59]])
+             }(Sx[xx[dx[2]]]) : Yx[xx[dx[2]]]
+           })(144) in ax && function(...xx) {
+             Rx(xx[dx[12]] = dx[2], xx[-dx[60]] = function(...Ex) {
+               return Rx(Ex[dx[12]] = dx[14], Ex[dx[27]] = [], Ex[dx[4]] = Ex[dx[2]].length, Ex[dx[2]].sort(((xx, Ex) => xx - Ex)), xx[dx[1]](Ex[dx[27]], [], dx[2], Ex[dx[4]], Ex[dx[2]], Ex[dx[0]])), Ex[dx[27]]
+             }, xx[dx[1]] = function(...Ex) {
+               if (Rx(Ex[dx[12]] = dx[8], Ex[dx[8]] = null), !(Ex[dx[32]] < dx[2])) {
+                 if (Ex[dx[32]] === dx[2]) return Ex[dx[2]].push(Ex[dx[0]]);
+                 for (Ex[dx[6]] = Ex[dx[14]]; Ex[dx[6]] < Ex[dx[4]] && !(Ex[dx[17]][Ex[dx[6]]] > Ex[dx[32]]); Ex[dx[6]]++) Ex[dx[6]] > Ex[dx[14]] && Ex[dx[17]][Ex[dx[6]]] === Ex[dx[17]][Ex[dx[6]] - dx[0]] || Rx(Ex[dx[8]] = Array.from(Ex[dx[0]]), Ex[dx[8]].push(Ex[dx[17]][Ex[dx[6]] … [truncated]
+               }
+             }, console.log(xx[-dx[60]]))
+           }(), Hx = dx[41]
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8841-L8845` → after: `L8874-L8878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8874-L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8874-L8878) · [Before (L8841-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8841-L8845)

```diff
-     var lr = or(423),
-       Qr = or(25),
-       Fr = or(41111),
-       ar = or(727),
-       Cr = or(697);
+     var tx = Hx(468),
+       Ax = Hx(30),
+       bx = Hx(41272),
+       Qx = Hx(759),
+       nx = Hx(732);
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8856` → after: `L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8889) · [Before (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8856)

```diff
-           ...Object.fromEntries(lr.Oc.map((Wr => [`Invisible ${Wr} Light`, {
+           ...Object.fromEntries(tx.Uc.map((Ex => [`Invisible ${Ex} Light`, {
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8858` → after: `L8891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8891) · [Before (L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8858)

```diff
-             altNames: [`${Wr} Light Block`]
+             altNames: [`${Ex} Light Block`]
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L8866` → after: `L8899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R8899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L8899) · [Before (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L8866)

```diff
-       fr = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
+       Dx = ["Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Dry Grass Block", "Sand", "Red Sand", "Ash", "Clay", "Snow", "Ice", "Maple Log", "Ancient Maple Log", "Maple Wood Planks", "Stone", "Messy Stone", "Smooth Stone", "Diorite", "Smooth Diorite", "Andesite" … [truncated]
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10173` → after: `L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10206) · [Before (L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10173)

```diff
-       ...Object.fromEntries(ar.s.map((rr => [rr, {
+       ...Object.fromEntries(Qx.q.map((xx => [xx, {
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10272` → after: `L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10305) · [Before (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10272)

```diff
-       return Object.fromEntries(Cr.o.map((rr => [(0, lr.hc)(rr), br(rr, [`Mob ${rr} Spawn Egg`])])))
+       return Object.fromEntries(nx.r.map((xx => [(0, tx.fc)(xx), Ix(xx, [`Mob ${xx} Spawn Egg`])])))
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10276` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10309) · [Before (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10276)

```diff
-       return Object.fromEntries(Cr.o.map((rr => [(0, lr.lc)(rr), br(rr, [`${rr} Mob Spawner Block`])])))
+       return Object.fromEntries(nx.r.map((xx => [(0, tx.ic)(xx), Ix(xx, [`${xx} Mob Spawner Block`])])))
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10280` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10313) · [Before (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10280)

```diff
-       const or = Cr.h.includes(rr);
+       const Hx = nx.i.includes(xx);
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10284-L10295` → after: `L10317-L10328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10317-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10317-L10328) · [Before (L10284-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10284-L10295)

```diff
-         isDisabled: or ? wr : void 0
-       }
-     }
-     var Gr = or(400),
-       tr = (or(43131), or(11879), or(11845)),
-       er = or(860),
-       Ir = or(42769),
-       vr = or(3673);
-     or(43143), or(43118);
-     var Mr = or(42875),
-       Jr = (or(43087), or(8664), or(3668));
-     new Map(Object.entries(Jr.g).map((rr => {
+         isDisabled: Hx ? Fx : void 0
+       }
+     }
+     var lx = Hx(444),
+       yx = (Hx(43307), Hx(12090), Hx(12047)),
+       Ux = Hx(873),
+       kx = Hx(42946),
+       Mx = Hx(3722);
+     Hx(43317), Hx(43289);
+     var Jx = Hx(43049),
+       ex = (Hx(43255), Hx(8841), Hx(3720));
+     new Map(Object.entries(ex.e).map((xx => {
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10305` → after: `L10338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10338) · [Before (L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10305)

```diff
-       } = or, Xr = (null !== dr && void 0 !== dr ? dr : []).map((rr => {
+       } = Hx, Tx = (null !== ox && void 0 !== ox ? ox : []).map((xx => {
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10313` → after: `L10346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10346) · [Before (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10313)

```diff
-         food: new Set([...null !== xr && void 0 !== xr ? xr : [], ...null !== Vr && void 0 !== Vr ? Vr : [], ...null !== Zr && void 0 !== Zr ? Zr : [], ...Xr]),
+         food: new Set([...null !== rx && void 0 !== rx ? rx : [], ...null !== vx && void 0 !== vx ? vx : [], ...null !== Bx && void 0 !== Bx ? Bx : [], ...Tx]),
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10315` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10348) · [Before (L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10315)

```diff
-         saddle: Rr ? null !== gr && void 0 !== gr ? gr : "Saddle" : null
+         saddle: fx ? null !== cx && void 0 !== cx ? cx : "Saddle" : null
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10318-L10319` → after: `L10351-L10352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10351-L10352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10351-L10352) · [Before (L10318-L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10318-L10319)

```diff
-     var qr = or(40089),
-       Hr = (or(40094), or(43147)),
+     var mx = Hx(40301),
+       Lx = (Hx(12032), Hx(43321)),
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10321-L10322` → after: `L10354-L10355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10354-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10354-L10355) · [Before (L10321-L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10321-L10322)

```diff
-     or(43159), or(43163);
-     or(43163), or(43159), or(43166), or(43172), or(43233), or(43241);
+     Hx(43337), Hx(43346);
+     Hx(43346), Hx(43337), Hx(43353), Hx(43362), Hx(43426), Hx(43435);
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10325` → after: `L10358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10358) · [Before (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10325)

```diff
-     var Yr = or(41100);
+     var ix = Hx(41257);
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10327` → after: `L10360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10360) · [Before (L10327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10327)

```diff
-         let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yr.d;
+         let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ix.b;
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10329` → after: `L10362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10362) · [Before (L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10329)

```diff
-           Vr = (0, lr.Ib)(or),
+           vx = (0, tx.Cb)(Hx),
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10336` → after: `L10369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10369) · [Before (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10336)

```diff
-         const nr = tr.g[rr].id,
+         const px = yx.h[xx].id,
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10360` → after: `L10393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10393) · [Before (L10360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10360)

```diff
-         let Vr = (0, lr.Ib)(or);
+         let vx = (0, tx.Cb)(Hx);
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10362` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10395) · [Before (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10362)

```diff
-         const Zr = (0, lr.Pb)(Vr);
+         const Bx = (0, tx.Ib)(vx);
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10371` → after: `L10404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10404) · [Before (L10371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10371)

```diff
-         const Xr = tr.g[rr].id,
+         const Tx = yx.h[xx].id,
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10373` → after: `L10406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10406) · [Before (L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10373)

```diff
-           Sr = tr.g[`Maple Ladder${nr}`].id,
+           hx = yx.h[`Maple Ladder${px}`].id,
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10398` → after: `L10431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10431) · [Before (L10398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10398)

```diff
-               Vr = tr.g[rr].id;
+               vx = yx.h[xx].id;
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10419-L10420` → after: `L10452-L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10452-L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10452-L10453) · [Before (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10419-L10420)

```diff
-         ...lr.Oc.reduce(((rr, Wr) => (rr[`${Wr} Popup Tower`] = {
-           block: `${Wr} Wool`,
+         ...tx.Uc.reduce(((xx, Ex) => (xx[`${Ex} Popup Tower`] = {
+           block: `${Ex} Wool`,
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10435` → after: `L10468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10468) · [Before (L10435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10435)

```diff
-     var jr = or(699);
+     var xE = Hx(735);
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10438` → after: `L10471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10471) · [Before (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10438)

```diff
-       const mr = Wr => rr.oE.bloxd.getMetaInfo(Wr).rootName,
+       const Kx = Ex => xx.Oh.bloxd.getMetaInfo(Ex).rootName,
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10440` → after: `L10473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10473) · [Before (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10440)

```diff
-       return xr && mr(xr.name) === mr(or) ? xr : null
+       return rx && Kx(rx.name) === Kx(Hx) ? rx : null
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10454` → after: `L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10487) · [Before (L10454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10454)

```diff
-         return !(!Vr || (null !== (xr = Vr.amount) && void 0 !== xr ? xr : 1) < Wr) && mr.removeItem(rr, Wr)
+         return !(!vx || (null !== (rx = vx.amount) && void 0 !== rx ? rx : 1) < Ex) && Kx.removeItem(xx, Ex)
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10471` → after: `L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10504) · [Before (L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10471)

```diff
-       return Vr => rr.craftItem(Wr, Vr.playerInventory, or, mr, xr).Eg === xr
+       return vx => xx.craftItem(Ex, vx.playerInventory, Hx, Kx, rx).rf === rx
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10476` → after: `L10509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10509) · [Before (L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10476)

```diff
-         return null !== Vr && or <= (null !== (xr = Vr.amount) && void 0 !== xr ? xr : 0) && rr.salvageItem(mr.playerInventory, Wr, Vr.name, or)
+         return null !== vx && Hx <= (null !== (rx = vx.amount) && void 0 !== rx ? rx : 0) && xx.salvageItem(Kx.playerInventory, Ex, vx.name, Hx)
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10491` → after: `L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10524) · [Before (L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10491)

```diff
-         return !!Vr && (xr.playerInventory.setItemSlot(rr, or, 1, null !== mr && void 0 !== mr ? mr : Vr.attributes), !0)
+         return !!vx && (rx.playerInventory.setItemSlot(xx, Hx, 1, null !== Kx && void 0 !== Kx ? Kx : vx.attributes), !0)
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10497` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10530) · [Before (L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10497)

```diff
-         return (null === Zr || void 0 === Zr ? void 0 : Zr.name) === Wr && (1 === Zr.amount || null === Zr.amount ? (Vr.setItemSlot(rr, or, 1, {}), !0) : !(null === mr || mr < 0 || mr >= jr.h || null !== Vr.getItemAtIdx(mr)) && (Vr.setItemSlot(rr, Wr, Zr.amount - 1, {}), Vr.setIt … [truncated]
+         return (null === Bx || void 0 === Bx ? void 0 : Bx.name) === Ex && (1 === Bx.amount || null === Bx.amount ? (vx.setItemSlot(xx, Hx, 1, {}), !0) : !(null === Kx || Kx < 0 || Kx >= xE.m || null !== vx.getItemAtIdx(Kx)) && (vx.setItemSlot(xx, Ex, Bx.amount - 1, {}), vx.setIt … [truncated]
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10500` → after: `L10533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10533) · [Before (L10500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10500)

```diff
-       return mr => !!rW(mr, Wr, or) && (mr.oE.bloxd.removeEatenItem(rr, mr.playerInventory, Wr), !0)
+       return Kx => !!EE(Kx, Ex, Hx) && (Kx.Oh.bloxd.removeEatenItem(xx, Kx.playerInventory, Ex), !0)
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10510` → after: `L10543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10543) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10510)

```diff
-         Rr().copy(mW, rr.nU), mW[1] = 0, Rr().set(rr.pVr, 0, 0, 0), Rr().set(rr.KVr, 0, 0, 0), Rr().copy(rr.nU, mW)
+         fx().copy(rE, xx.KY), rE[1] = 0, fx().set(xx.Frx, 0, 0, 0), fx().set(xx.Xrx, 0, 0, 0), fx().copy(xx.KY, rE)
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10520-L10523` → after: `L10553-L10556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10553-L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10553-L10556) · [Before (L10520-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10520-L10523)

```diff
-           const Vr = (0, Sr.e)(),
-             Zr = mr.Vk.GK(mr.ZH);
-           if (!Vr.posSatisfiesModifyConstraints(mr.ZH, ...Zr)) return !1;
-           const dr = null !== (xr = mr.nRr) && void 0 !== xr ? xr : mr.camera.pxr(),
+           const vx = (0, hx.d)(),
+             Bx = Kx.uF.kG(Kx.gM);
+           if (!vx.posSatisfiesModifyConstraints(Kx.gM, ...Bx)) return !1;
+           const ox = null !== (rx = Kx.pox) && void 0 !== rx ? rx : Kx.camera.XKx(),
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10526` → after: `L10559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10559) · [Before (L10526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10526)

```diff
-           const Xr = Vr.getItemStat(mr.ZH, rr, "bridgeLength"),
+           const Tx = vx.getItemStat(Kx.gM, xx, "bridgeLength"),
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10532-L10533` → after: `L10565-L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10565-L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10565-L10566) · [Before (L10532-L10533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10532-L10533)

```diff
-             of Br) Vr.LS(rr[0], rr[1], rr[2], tr.g[Wr].id);
-           const Nr = Vr.zRr(mr.ZH).getSelectedSlotIndex(),
+             of Zx) vx.Sh(xx[0], xx[1], xx[2], yx.h[Ex].id);
+           const jx = vx.Sox(Kx.gM).getSelectedSlotIndex(),
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10535-L10539` → after: `L10568-L10572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10568-L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10568-L10572) · [Before (L10535-L10539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10535-L10539)

```diff
-           return (0, nr.sendColyMessage)(Er.qb, {
-             bg: gr,
-             Gg: Wr,
-             aZ: dr,
-             CZ: Ur
+           return (0, px.sendColyMessage)(Px.cb, {
+             AT: cx,
+             bT: Ex,
+             pB: ox,
+             ZB: Yx
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10544-L10546` → after: `L10577-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10577-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10577-L10579) · [Before (L10544-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10544-L10546)

```diff
-     or(43125), or(40753), or(11972);
-     var VW = or(5179),
-       ZW = or(43090),
+     Hx(43297), Hx(40932), Hx(12190);
+     var BE = Hx(5250),
+       oE = Hx(43263),
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10639` → after: `L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10672) · [Before (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10639)

```diff
-     const XW = new(or(39592).e)(new URL(or.p + or.u(63), or.b), {
+     const pE = new(Hx(39793).c)(new URL(Hx.p + Hx.u(63), Hx.b), {
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10705` → after: `L10738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10738) · [Before (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10705)

```diff
-         const mr = Array.isArray(Wr) ? Wr : null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.transfer) && void 0 !== or ? or : [];
+         const Kx = Array.isArray(Ex) ? Ex : null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.transfer) && void 0 !== Hx ? Hx : [];
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10743` → after: `L10776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10776) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10743)

```diff
-     var SW = or(5271);
+     var PE = Hx(5381);
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10797` → after: `L10830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10830) · [Before (L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10797)

```diff
-         const rr = await or.e(271).then((() => or(63789)));
+         const xx = await Hx.e(278).then((() => Hx(64043)));
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10807` → after: `L10840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10840) · [Before (L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10807)

```diff
-         rr instanceof ErrorEvent || (0, SW.c)("The world couldn't load. Refresh the page to keep playing.")
+         xx instanceof ErrorEvent || (0, PE.e)("The world couldn't load. Refresh the page to keep playing.")
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10811-L10812` → after: `L10844-L10845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10844-L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10844-L10845) · [Before (L10811-L10812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10811-L10812)

```diff
-     or(5774);
-     var NW = or(20);
+     Hx(5914);
+     var YE = Hx(25);
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10815` → after: `L10848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10848) · [Before (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10815)

```diff
-       rr && (rr.AZr = NW.d.get("clientEscMenuOptions").chunkFadeIn)
+       xx && (xx.gvx = YE.d.get("clientEscMenuOptions").chunkFadeIn)
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10821` → after: `L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10854) · [Before (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10821)

```diff
-       Wr || (0, Sr.f)().Yn.odr(1500)
+       Ex || (0, hx.e)().Op.vBx(1500)
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10824` → after: `L10857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10857) · [Before (L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10824)

```diff
-       UW(null === (rr = (0, Sr.f)()) || void 0 === rr ? void 0 : rr.Yn)
+       SE(null === (xx = (0, hx.e)()) || void 0 === xx ? void 0 : xx.Op)
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10827-L10828` → after: `L10860-L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10860-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10860-L10861) · [Before (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10827-L10828)

```diff
-     var pW = or(42230),
-       KW = or(6820);
+     var uE = Hx(42396),
+       aE = Hx(6999);
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10832` → after: `L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10865) · [Before (L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10832)

```diff
-     var QW = or(42225);
+     var AE = Hx(42390);
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10835-L10837` → after: `L10868-L10870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10868-L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10868-L10870) · [Before (L10835-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10835-L10837)

```diff
-     var CW = or(5781),
-       AW = (or(5258), or(42746)),
-       fW = or(43107);
+     var nE = Hx(5923),
+       wE = (Hx(5375), Hx(42932)),
+       DE = Hx(43278);
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10841` → after: `L10874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10874) · [Before (L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10841)

```diff
-         this.vRr = null
+         this.mox = null
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10844-L10845` → after: `L10877-L10878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10877-L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10877-L10878) · [Before (L10844-L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10844-L10845)

```diff
-         var mr = (0, AW.i)(rr, Wr, or);
-         this.vRr || (this.vRr = new Map), this.vRr.has(mr) || this.vRr.set(mr, [rr, Wr, or])
+         var Kx = (0, wE.g)(xx, Ex, Hx);
+         this.mox || (this.mox = new Map), this.mox.has(Kx) || this.mox.set(Kx, [xx, Ex, Hx])
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10848` → after: `L10881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10881) · [Before (L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10848)

```diff
-         this.vRr && this.vRr.delete((0, AW.i)(rr, Wr, or))
+         this.mox && this.mox.delete((0, wE.g)(xx, Ex, Hx))
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10851` → after: `L10884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10884) · [Before (L10851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10851)

```diff
-         this.vRr && this.vRr.clear()
+         this.mox && this.mox.clear()
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10854` → after: `L10887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10887) · [Before (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10854)

```diff
-         this.vRr && this.vRr.forEach((Wr => rr(Wr)))
+         this.mox && this.mox.forEach((Ex => xx(Ex)))
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10861` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10894) · [Before (L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10861)

```diff
-       this.oE = rr, this.i4 = !1, this.mor = 0, this.MRr = [0, 0, 0], this.Umr = Wr, this.HS = Zr, this.KJ = dr, this.i = or, this.j = mr, this.k = xr, this.size = Vr, this.x = or * Vr, this.y = mr * Vr, this.z = xr * Vr, this.pos = [this.x, this.y, this.z], this.VVr = !1, this.q … [truncated]
+       this.Oh = xx, this.JC = !1, this.wEx = 0, this.Lox = [0, 0, 0], this.qHx = Ex, this.Vh = Bx, this.Wy = ox, this.i = Hx, this.j = Kx, this.k = rx, this.size = vx, this.x = Hx * vx, this.y = Kx * vx, this.z = rx * vx, this.pos = [this.x, this.y, this.z], this.jrx = !1, this.W … [truncated]
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10863` → after: `L10896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10896) · [Before (L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10863)

```diff
-       this.PRr = dW()(Xr, [3, 3, 3]).lo(1, 1, 1), this.PRr.set(0, 0, 0, this), this.jRr = 0, this.rgr = 0, this.Wgr = !1, this.mgr = 0, this.xgr = !1, this.Vgr = !1, this.Zgr = null, this.dgr = new OW, this.kG = null, this.ggr = !1, this.Xgr = !1, this.ngr = !1, bW(this, gr)
+       this.xfx = fE()(Tx, [3, 3, 3]).lo(1, 1, 1), this.xfx.set(0, 0, 0, this), this.Efx = 0, this.Hfx = 0, this.Kfx = !1, this.vfx = 0, this.Bfx = !1, this.ofx = !1, this.ffx = null, this.cfx = new XE, this.jV = null, this.pfx = !1, this.hfx = !1, this.Pfx = !1, IE(this, cx)
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10878` → after: `L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10911) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10878)

```diff
-         for (var or = Wr.Yq, mr = 0; mr < or.length; mr++) {
+         for (var Hx = Ex.YM, Kx = 0; Kx < Hx.length; Kx++) {
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10880` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10913) · [Before (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10880)

```diff
-           GW(rr, rr.HS.data[xr], xr >> 10, xr >> 5 & 31, 31 & xr)
+           lE(xx, xx.Vh.data[rx], rx >> 10, rx >> 5 & 31, 31 & rx)
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10882` → after: `L10915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10915) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10882)

```diff
-         rr.eN.set(Wr.Ggr), rr.yRr = Wr.WJ, rr.iRr = Wr.Mn, rr.VVr = !rr.iRr
+         xx.Fj.set(Ex.yfx), xx.Cox = Ex.vy, xx.sox = Ex.kp, xx.jrx = !xx.sox
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10885-L10886` → after: `L10918-L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10918-L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10918-L10919) · [Before (L10885-L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10885-L10886)

```diff
-         for (var or = rr.HS, mr = or.data, xr = or.shape[0], Vr = rr.oE.wn.Qgr, Zr = rr.oE.wn.Fgr, dr = rr.oE.wn.cgr, Rr = rr.oE.wn.lgr, gr = !0, Xr = !0, nr = 0; nr < xr; ++nr) {
-           var Sr = rr.eN[nr];
+         for (var Hx = xx.Vh, Kx = Hx.data, rx = Hx.shape[0], vx = xx.Oh.Xp.bfx, Bx = xx.Oh.Xp.Qfx, ox = xx.Oh.Xp.lfx, fx = xx.Oh.Xp.Afx, cx = !0, Tx = !0, px = 0; px < rx; ++px) {
+           var hx = xx.Fj[px];
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10893` → after: `L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10926) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10893)

```diff
-             Er !== wW && (rr.eN[nr] = Er)
+             Px !== FE && (xx.Fj[px] = Px)
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10896` → after: `L10929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10929) · [Before (L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10896)

```diff
-         rr.yRr = gr, rr.iRr = Xr, rr.VVr = !rr.iRr
+         xx.Cox = cx, xx.sox = Tx, xx.jrx = !xx.sox
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10901-L10903` → after: `L10934-L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10934-L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10934-L10936) · [Before (L10901-L10903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10901-L10903)

```diff
-       rr.oE.wn.lgr[Wr] && (rr.oE.sRr.Cgr(rr, Wr, or, mr, xr), rr.qRr = !0);
-       var Vr = rr.oE.wn.Fgr[Wr];
-       Vr && (rr.dgr.add(or, mr, xr), cW(rr, Vr, "onLoad", or, mr, xr))
+       xx.Oh.Xp.Afx[Ex] && (xx.Oh.Nox.wfx(xx, Ex, Hx, Kx, rx), xx.Wox = !0);
+       var vx = xx.Oh.Xp.Qfx[Ex];
+       vx && (xx.cfx.add(Hx, Kx, rx), VE(xx, vx, "onLoad", Hx, Kx, rx))
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10907-L10909` → after: `L10940-L10942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10940-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10940-L10942) · [Before (L10907-L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10907-L10909)

```diff
-       var or = rr.HS,
-         mr = rr.oE.wn.Fgr;
-       rr.dgr.forEach((xr => {
+       var Hx = xx.Vh,
+         Kx = xx.Oh.Xp.Qfx;
+       xx.cfx.forEach((rx => {
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10915` → after: `L10948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10948) · [Before (L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10915)

```diff
-     kW.prototype.Sgr = function(rr) {
+     qE.prototype.Zfx = function(xx) {
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10918-L10925` → after: `L10951-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10951-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10951-L10958) · [Before (L10918-L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10918-L10925)

```diff
-       tW(this, "Egr");
-       var mr = this.iRr;
-       this.oE.sRr.Bgr(this), this.oE.Nk.Bgr(this), this.HS = rr, this.oE.WS.pG.Ngr(this.i, this.j, this.k, rr), this.mor++;
-       for (var xr = 0; xr < 3; xr++) this.MRr[xr]++;
-       this.VVr = !1, this.qRr = !1, this.JRr = !0, this.mgr = 0, this.xgr = !1, this.dgr.empty(), this.oE.sRr.YRr(this), this.oE.Nk.YRr(this);
-       var Vr = !!this.kG;
-       (0, fW.c)(this), this.Vgr = !1, this.Zgr = null, this.Xgr = !1, this.ngr = !1, this.Ugr(), Wr !== wW ? this.eN.fill(Wr) : this.eN.fill(wW), bW(this, or), this.oE.Nk.zgr(this, mr), Vr && this.oE.Nk.Dgr(this)
-     }, kW.prototype.Ugr = function() {
+       yE(this, "jfx");
+       var Kx = this.sox;
+       this.Oh.Nox.Yfx(this), this.Oh.mF.Yfx(this), this.Vh = xx, this.Oh.xh.Fq.Sfx(this.i, this.j, this.k, xx), this.wEx++;
+       for (var rx = 0; rx < 3; rx++) this.Lox[rx]++;
+       this.jrx = !1, this.Wox = !1, this.Oox = !0, this.vfx = 0, this.Bfx = !1, this.cfx.empty(), this.Oh.Nox.zox(this), this.Oh.mF.zox(this);
+       var vx = !!this.jV;
+       (0, DE.c)(this), this.ofx = !1, this.ffx = null, this.hfx = !1, this.Pfx = !1, this.dfx(), Ex !== FE ? this.Fj.fill(Ex) : this.Fj.fill(FE), IE(this, Hx), this.Oh.mF.Gfx(this, Kx), vx && this.Oh.mF.ufx(this)
+     }, qE.prototype.dfx = function() {
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10931` → after: `L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10964) · [Before (L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10931)

```diff
-               var xr = this.PRr.get(Wr, or, mr);
+               var rx = this.xfx.get(Ex, Hx, Kx);
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10933-L10934` → after: `L10966-L10967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10966-L10967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10966-L10967) · [Before (L10933-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10933-L10934)

```diff
-                 var Vr = xr.Xgr;
-                 xr.Xgr = !1, rr && Vr && xr.rgr > 0 && (xr.VVr = !0, this.oE.WS.pgr(xr))
+                 var vx = rx.hfx;
+                 rx.hfx = !1, xx && vx && rx.Hfx > 0 && (rx.jrx = !0, this.Oh.xh.afx(rx))
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10938-L10940` → after: `L10971-L10973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10971-L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10971-L10973) · [Before (L10938-L10940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10938-L10940)

```diff
-       return this.HS.get(rr, Wr, or)
-     }, kW.prototype.Kgr = function(rr, Wr, or) {
-       return this.oE.wn.KN[this.HS.get(rr, Wr, or)]
+       return this.Vh.get(xx, Ex, Hx)
+     }, qE.prototype.Rfx = function(xx, Ex, Hx) {
+       return this.Oh.Xp.hj[this.Vh.get(xx, Ex, Hx)]
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10942` → after: `L10975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10975) · [Before (L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10942)

```diff
-       var xr = this.HS.get(rr, Wr, or);
+       var rx = this.Vh.get(xx, Ex, Hx);
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10944-L10949` → after: `L10977-L10982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10977-L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10977-L10982) · [Before (L10944-L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10944-L10949)

```diff
-       this.Xgr = !1, this.HS.set(rr, Wr, or, mr), this.mor++;
-       var Vr = this.oE.wn.KN,
-         Zr = this.oE.wn.lgr,
-         dr = this.oE.wn.Qgr,
-         Rr = this.oE.wn.Fgr;
-       dr[mr] || (this.yRr = !1), 0 !== mr && this.iRr && (this.iRr = !1, this.oE.Nk.zgr(this, !0)), this.eN[Wr] !== mr && (this.eN[Wr] = wW);
+       this.hfx = !1, this.Vh.set(xx, Ex, Hx, Kx), this.wEx++;
+       var vx = this.Oh.Xp.hj,
+         Bx = this.Oh.Xp.Afx,
+         ox = this.Oh.Xp.bfx,
+         fx = this.Oh.Xp.Qfx;
+       ox[Kx] || (this.Cox = !1), 0 !== Kx && this.sox && (this.sox = !1, this.Oh.mF.Gfx(this, !0)), this.Fj[Ex] !== Kx && (this.Fj[Ex] = FE);
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10952-L10953` → after: `L10985-L10986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10985-L10986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10985-L10986) · [Before (L10952-L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10952-L10953)

```diff
-       gr && cW(this, gr, "agr", rr, Wr, or), Xr ? (cW(this, Xr, "I6", rr, Wr, or), this.dgr.add(rr, Wr, or)) : this.dgr.remove(rr, Wr, or);
-       var nr = this.oE.sRr,
+       cx && VE(this, cx, "nfx", xx, Ex, Hx), Tx ? (VE(this, Tx, "pC", xx, Ex, Hx), this.cfx.add(xx, Ex, Hx)) : this.cfx.remove(xx, Ex, Hx);
+       var px = this.Oh.Nox,
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10956` → after: `L10989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10989) · [Before (L10956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10956)

```diff
-       Sr && nr.Cgr(this, 0, rr, Wr, or), Er && nr.Cgr(this, mr, rr, Wr, or);
+       hx && px.wfx(this, 0, xx, Ex, Hx), Px && px.wfx(this, Kx, xx, Ex, Hx);
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10961-L10966` → after: `L10994-L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R10994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L10994-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L10994-L10999) · [Before (L10961-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10961-L10966)

```diff
-       (Sr || Er) && (this.qRr = !0), (Br || Nr || Ur || zr) && (this.VVr = !0, this.JRr = !0);
-       const Dr = this.VVr || this.qRr;
-       Dr && (this.VVr && (this.xgr = !0), this.oE.WS.pgr(this, !0));
-       var pr = this.oE.wn.Agr,
-         Kr = this.oE.wn.fgr,
-         Lr = this.oE.wn.wgr,
+       (hx || Px) && (this.Wox = !0), (Zx || jx || Yx || Sx) && (this.jrx = !0, this.Oox = !0);
+       const dx = this.jrx || this.Wox;
+       dx && (this.jrx && (this.Bfx = !0), this.Oh.xh.afx(this, !0));
+       var Gx = this.Oh.Xp.Dfx,
+         ux = this.Oh.Xp.Ffx,
+         ax = this.Oh.Xp.Xfx,
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10981` → after: `L11014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11014) · [Before (L10981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10981)

```diff
-         rr === Cr && this.MRr[0]++, Wr === Cr && this.MRr[1]++, or === Cr && this.MRr[2]++
+         xx === Qx && this.Lox[0]++, Ex === Qx && this.Lox[1]++, Hx === Qx && this.Lox[2]++
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10988-L10993` → after: `L11021-L11026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11021-L11026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11021-L11026) · [Before (L10988-L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10988-L10993)

```diff
-                 var tr = this.PRr.get(cr, br, Gr);
-                 tr && (Fr && (tr.Xgr = !1), ar && (tr.VVr = !0, tr.JRr = !0, tr.xgr = !0, this.oE.WS.pgr(tr, !0)))
-               }(lr || Qr) && (this.oE.Yn.rG ? (this.VVr = !0, this.xgr = !0, Dr || this.oE.WS.pgr(this, !0)) : this.Vgr = !1)
-     }, kW.prototype.Ogr = function() {
-       this.VVr && (this.oE.Nk.kgr(this) && (this.rgr++, this.VVr = !1, this.JRr = !1, this.mgr || (this.xgr = !1), this.oE.Nk.zgr(this)));
-       this.qRr && (this.oE.sRr.hgr(), this.qRr = !1)
+                 var lx = this.xfx.get(gx, Vx, Ix);
+                 lx && (Ax && (lx.hfx = !1), bx && (lx.jrx = !0, lx.Oox = !0, lx.Bfx = !0, this.Oh.xh.afx(lx, !0)))
+               }(Rx || tx) && (this.Oh.Op.lX ? (this.jrx = !0, this.Bfx = !0, dx || this.Oh.xh.afx(this, !0)) : this.ofx = !1)
+     }, qE.prototype.qfx = function() {
+       this.jrx && (this.Oh.mF.Vfx(this) && (this.Hfx++, this.jrx = !1, this.Oox = !1, this.vfx || (this.Bfx = !1), this.Oh.mF.Gfx(this)));
+       this.Wox && (this.Oh.Nox.Ifx(), this.Wox = !1)
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10995` → after: `L11028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11028) · [Before (L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10995)

```diff
-       tW(this, "Egr"), this.dgr.empty(), this.oE.sRr.Bgr(this), this.oE.Nk.Bgr(this), this.HS.data = null, this.HS = null, this.PRr.data = null, this.PRr = null, (0, fW.c)(this), this.i4 = !0
+       yE(this, "jfx"), this.cfx.empty(), this.Oh.Nox.Yfx(this), this.Oh.mF.Yfx(this), this.Vh.data = null, this.Vh = null, this.xfx.data = null, this.xfx = null, (0, DE.c)(this), this.JC = !0
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L10997-L11000` → after: `L11030-L11033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11030-L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11030-L11033) · [Before (L10997-L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L10997-L11000)

```diff
-     var eW = or(1452);
-     const IW = er.c.Gn,
-       vW = (0, tr.i)("Air"),
-       MW = (0, tr.i)("Grass Block");
+     var UE = Hx(1524);
+     const kE = Ux.f.lp,
+       ME = (0, yx.l)("Air"),
+       JE = (0, yx.l)("Grass Block");
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11003` → after: `L11036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11036) · [Before (L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11003)

```diff
-       return `${rr}|${Wr}|${or}`
+       return `${xx}|${Ex}|${Hx}`
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11009` → after: `L11042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11042) · [Before (L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11009)

```diff
-     or(5262);
+     Hx(5378);
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11013` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11046) · [Before (L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11013)

```diff
-           oW: Wr
+           yE: Ex
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11016-L11017` → after: `L11049-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11049-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11049-L11050) · [Before (L11016-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11016-L11017)

```diff
-         if (!(0, Sr.e)().tgr(Wr[0], Wr[1], Wr[2])) {
-           const rr = `${(0,jr.U)(Wr)}|${TW}`;
+         if (!(0, hx.d)().Ufx(Ex[0], Ex[1], Ex[2])) {
+           const xx = `${(0,xE.O)(Ex)}|${WE}`;
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11033` → after: `L11066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11066) · [Before (L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11033)

```diff
-           Gn: er.c.Gn,
+           lp: Ux.f.lp,
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11043` → after: `L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11076) · [Before (L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11043)

```diff
-         return null !== (rr = this.worker) && void 0 !== rr ? rr : this.startWorker()
+         return null !== (xx = this.worker) && void 0 !== xx ? xx : this.startWorker()
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11064` → after: `L11097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11097) · [Before (L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11064)

```diff
-             } = Wr, xr = dW()(new Uint16Array(or.data.buffer), [er.c.Gn, er.c.Gn, er.c.Gn]);
+             } = Ex, rx = fE()(new Uint16Array(Hx.data.buffer), [Ux.f.lp, Ux.f.lp, Ux.f.lp]);
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11102-L11104` → after: `L11135-L11137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11135-L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11135-L11137) · [Before (L11102-L11104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11102-L11104)

```diff
-           Po: or,
-           rm: mr
-         }), this.generatorInitReqCounts.set(rr, (null !== (xr = this.generatorInitReqCounts.get(rr)) && void 0 !== xr ? xr : 0) + 1)
+           XK: Hx,
+           gK: Kx
+         }), this.generatorInitReqCounts.set(xx, (null !== (rx = this.generatorInitReqCounts.get(xx)) && void 0 !== rx ? rx : 0) + 1)
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11108` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11141) · [Before (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11108)

```diff
-         const mr = (null !== (Wr = this.generatorInitReqCounts.get(rr)) && void 0 !== Wr ? Wr : 0) - 1;
+         const Kx = (null !== (Ex = this.generatorInitReqCounts.get(xx)) && void 0 !== Ex ? Ex : 0) - 1;
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11117` → after: `L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11150) · [Before (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11117)

```diff
-           Rr = null !== (Zr = this.waitingChunkCallbacks[dr]) && void 0 !== Zr ? Zr : [];
+           fx = null !== (Bx = this.waitingChunkCallbacks[ox]) && void 0 !== Bx ? Bx : [];
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11139` → after: `L11172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11172) · [Before (L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11139)

```diff
-     VW.d.setWorldgenStatsProvider((() => uW.getAndResetWorkerThroughputStats()));
+     BE.e.setWorldgenStatsProvider((() => OE.getAndResetWorkerThroughputStats()));
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11162` → after: `L11195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11195) · [Before (L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11162)

```diff
-             Vm: Math.floor(rr) + 199
+             yK: Math.floor(xx) + 199
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11209` → after: `L11242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11242) · [Before (L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11209)

```diff
-         for (let Vr = or.y; Vr <= or.Vm; Vr++) {
+         for (let vx = Hx.y; vx <= Hx.yK; vx++) {
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11261` → after: `L11294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11294) · [Before (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11261)

```diff
-     const sW = ["length", 0, 71, 1, "a", 113, "getPro", "pVal", "kojo63", "onb", 3, void 0, 55, 4, "e", 12, 1023, "d", 20, "c", 65536, 129, 10, 55296, 56320, 6, 63, 128, 225, 86, "b", 5, 192, 2, 54, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 240, 15, 7, 18,  … [truncated]
+     const zE = ["length", 0, 60, "b", 3, "a", 1, 2, "d", 47, 8, 16, 18, 4, "g3Bdva", 512, "012345", 15, 159, "/", 133, 6, 5, 247, 32, 1023, 63, 128, 12, 255, 120, 179, 158, 24, 7, 10, 19, 64, "c", 65535, "getPro", "pVal", "kojo63", "onb", null, void 0, 256, 111, 82, 143, "e", 114 … [truncated]
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11268-L11279` → after: `L11301-L11305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11301-L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11301-L11305) · [Before (L11268-L11279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11268-L11279)

```diff
-       rr[sW[0]] = sW[1], "K4yMc0" in yW && function(...rr) {
-         rr[sW[0]] = sW[1]
-       }(), iW(rr[sW[4]] = sW[1], YW = (...Wr) => {
-         if (iW(Wr[sW[0]] = sW[1], Wr[-sW[5]] = "0|0|0"), rr[sW[4]]++ === sW[10]) return iW(rr[sW[4]] = sW[1], Wr[-sW[5]] = sW[17]), Wr[-sW[5]];
-         if ((sW[1], nr[sW[6] + sW[7]])(sW[8] + sW[9])) Wr[-sW[5]] = (sW[1], nr[sW[6] + sW[7]])(sW[8] + sW[9]);
-         else if ((sW[1], nr[sW[6] + sW[7]])("iojfwe83j")) Wr[-sW[5]] = sW[120];
-         else if (function(rr) {
-             const Wr = rr.Vk.ZRr(rr.ZH);
-             return zW && DW && (Wr.isInCobweb !== zW || Wr.isInFluid !== DW)
-           }((sW[1], Sr[sW[80]])())) {
-           function or() {
-             ! function(...rr) {
+       CE(xx[zE[0]] = zE[1], xx[zE[3]] = zE[1], iE = (...Ex) => {
+         if (CE(Ex[zE[0]] = zE[1], Ex[zE[5]] = "0|-1|1"), xx[zE[3]]++ === zE[4]) return CE(xx[zE[3]] = zE[1], Ex[zE[5]] = zE[8]), Ex[zE[5]];
+         if ((0, px[zE[40] + zE[41]])(zE[42] + zE[43])) {
+           function Hx(...xx) {
+             CE(xx[zE[0]] = zE[1], xx[zE[3]] = function(...xx) {
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11281-L11282` → after: `L11307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11307) · [Before (L11281-L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11281-L11282)

```diff
-                 for (iW(rr[sW[0]] = sW[3], rr[-sW[15]] = [], rr[-sW[12]] = sW[1], rr[sW[10]] = rr[sW[1]].length, rr[sW[13]] = sW[11], rr[sW[14]] = sW[11]); rr[-sW[12]] < rr[sW[10]];) iW(rr[sW[13]] = rr[sW[1]].charCodeAt(rr[-sW[12]]++), rr[sW[13]] >= sW[23] && rr[sW[13]] <= sW[49] … [truncated]
-                 return rr[-sW[15]]
+                 return xx[zE[0]] = zE[7], vx(Kx(Bx(xx[zE[1]]), Bx(xx[zE[6]])))
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11286-L11290` → after: `L11311-L11322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11311-L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11311-L11322) · [Before (L11286-L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11286-L11290)

```diff
-                 if (rr[sW[0]] = sW[3], rr[sW[1]] >= sW[23] && rr[sW[1]] <= sW[54]) throw Error(sW[55] + sW[56] + sW[57] + rr[sW[1]].toString(sW[58]).toUpperCase() + " is not a scalar valu" + sW[14])
-               }
- 
-               function mr(Wr, or) {
-                 return rr[-sW[21]](Wr >> or & sW[26] | sW[27])
+                 return xx[zE[0]] = zE[4],
+                   function(...xx) {
+                     var Ex, Hx, Kx, rx;
+                     for (CE(xx[zE[0]] = zE[7], xx[zE[7]] = xx[zE[6]].length, xx[zE[4]] = Array()), xx[zE[23]] = Array(Math.ceil(xx[zE[1]].length / zE[7])), Ex = zE[1]; Ex < xx[zE[23]].length; Ex++) xx[zE[23]][Ex] = xx[zE[1]].charCodeAt(Ex * zE[7]) << zE[10] | xx[zE[1]].charCodeAt … [truncated]
+                     for (; xx[zE[23]].length > zE[1];) {
+                       for (CE(rx = Array(), Kx = zE[1]), Ex = zE[1]; Ex < xx[zE[23]].length; Ex++) CE(Kx = (Kx << zE[11]) + xx[zE[23]][Ex], Hx = Math.floor(Kx / xx[zE[7]]), Kx -= Hx * xx[zE[7]]), (rx.length > zE[1] || Hx > zE[1]) && (rx[rx.length] = Hx);
+                       CE(xx[zE[4]][xx[zE[4]].length] = Kx, xx[zE[23]] = rx)
+                     }
+                     for (xx[-zE[24]] = "", Ex = xx[zE[4]].length - zE[6]; Ex >= zE[1]; Ex--) xx[-zE[24]] += xx[zE[6]].charAt(xx[zE[4]][Ex]);
+                     for (xx[zE[21]] = Math.ceil(xx[zE[1]].length * zE[10] / (Math.log(xx[zE[6]].length) / Math.log(zE[7]))), Ex = xx[-zE[24]].length; Ex < xx[zE[21]]; Ex++) xx[-zE[24]] = xx[zE[6]][zE[1]] + xx[-zE[24]];
+                     return xx[-zE[24]]
+                   }(Kx(Bx(xx[zE[1]]), Bx(xx[zE[6]])), xx[zE[7]])
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11294` → after: `L11326-L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11326-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11326-L11332) · [Before (L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11294)

```diff
-                 return Wr[sW[0]] = sW[3], (Wr[sW[1]] & sW[59]) == sW[1] ? rr[-sW[21]](Wr[sW[1]]) : (Wr[sW[4]] = "", (Wr[sW[1]] & sW[60]) == sW[1] ? Wr[sW[4]] = rr[-sW[21]](Wr[sW[1]] >> sW[25] & sW[38] | sW[32]) : (Wr[sW[1]] & sW[61]) == sW[1] ? iW(or(Wr[sW[1]]), Wr[sW[4]] = rr[-s … [truncated]
+                 CE(xx[zE[0]] = zE[7], xx[zE[9]] = ox(xx[zE[1]])), xx[zE[9]].length > zE[11] && (xx[zE[9]] = Sx(xx[zE[9]], xx[zE[1]].length * zE[10]));
+                 var Ex = Array(zE[11]),
+                   Hx = Array(zE[11]);
+                 for (xx[-zE[12]] = zE[1]; xx[-zE[12]] < zE[11]; xx[-zE[12]]++) CE(Ex[xx[-zE[12]]] = 909522486 ^ xx[zE[9]][xx[-zE[12]]], Hx[xx[-zE[12]]] = 1549556828 ^ xx[zE[9]][xx[-zE[12]]]);
+                 return xx[zE[13]] = Sx(Ex.concat(ox(xx[zE[6]])), zE[15] + xx[zE[6]].length * zE[10]), fx(Sx(Hx.concat(xx[zE[13]]), function(...xx) {
+                   if (xx[zE[0]] = zE[4], xx[zE[1]] === zE[14]) return xx[zE[6]] + xx[zE[7]]
+                 }(zE[14], zE[15], zE[46])))
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11297-L11301` → after: `L11335-L11343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11335-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11335-L11343) · [Before (L11297-L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11297-L11301)

```diff
-               function Vr() {
-                 var Wr;
-                 if (rr[sW[30]] >= rr[sW[34]]) throw Error(sW[35]);
-                 if (iW(Wr = rr[sW[17]][rr[sW[30]]] & sW[36], rr[sW[30]]++), (Wr & sW[32]) == sW[27]) return Wr & sW[26];
-                 throw Error(sW[39])
+               function rx(...Ex) {
+                 Ex[zE[0]] = zE[6];
+                 try {
+                   xx[zE[5]]
+                 } catch (Hx) {
+                   xx[zE[5]] = zE[1]
+                 }
+                 for (CE(Ex[zE[5]] = xx[zE[5]] ? zE[16] + "6789ABCDEF" : zE[16] + "6789abcdef", Ex[zE[7]] = "", Ex[zE[4]] = zE[45]), Ex[zE[13]] = zE[1]; Ex[zE[13]] < Ex[zE[1]].length; Ex[zE[13]]++) CE(Ex[zE[4]] = Ex[zE[1]].charCodeAt(Ex[zE[13]]), Ex[zE[7]] += Ex[zE[5]].charAt(Ex[z … [truncated]
+                 return Ex[zE[7]]
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11305-L11314` → after: `L11347-L11351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11347-L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11347-L11351) · [Before (L11305-L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11305-L11314)

```diff
-                 if (iW(Wr[sW[0]] = sW[1], Wr[sW[4]] = sW[11], Wr[sW[3]] = sW[11], Wr[sW[33]] = sW[11], Wr[sW[10]] = sW[11], Wr[sW[14]] = sW[11]), rr[sW[30]] > rr[sW[34]]) throw Error(sW[35]);
-                 if (rr[sW[30]] == rr[sW[34]]) return sW[44];
-                 if (iW(Wr[sW[4]] = rr[sW[17]][rr[sW[30]]] & sW[36], rr[sW[30]]++), (Wr[sW[4]] & sW[27]) == sW[1]) return Wr[sW[4]];
-                 if ((Wr[sW[4]] & sW[37]) == sW[32]) {
-                   if (iW(Wr[sW[3]] = Vr(), Wr[sW[14]] = (Wr[sW[4]] & sW[38]) << sW[25] | Wr[sW[3]]), Wr[sW[14]] >= sW[27]) return Wr[sW[14]];
-                   throw Error(sW[39])
-                 }
-                 if ((Wr[sW[4]] & sW[40]) == sW[37]) {
-                   if (iW(Wr[sW[3]] = Vr(), Wr[sW[33]] = Vr(), Wr[sW[14]] = (Wr[sW[4]] & sW[41]) << sW[15] | Wr[sW[3]] << sW[25] | Wr[sW[33]]), Wr[sW[14]] >= sW[67]) return or(Wr[sW[14]]), Wr[sW[14]];
-                   throw Error(sW[39])
+                 Ex[zE[0]] = zE[6];
+                 try {
+                   xx[-zE[18]]
+                 } catch (Hx) {
+                   xx[-zE[18]] = ""
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11316-L11317` → after: `L11353-L11355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11353-L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11353-L11355) · [Before (L11316-L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11316-L11317)

```diff
-                 if ((Wr[sW[4]] & sW[48]) == sW[40] && (iW(Wr[sW[3]] = Vr(), Wr[sW[33]] = Vr(), Wr[sW[10]] = Vr(), Wr[sW[14]] = (Wr[sW[4]] & sW[42]) << sW[43] | Wr[sW[3]] << sW[15] | Wr[sW[33]] << sW[25] | Wr[sW[10]]), Wr[sW[14]] >= sW[20] && Wr[sW[14]] <= sW[68])) return Wr[sW[14 … [truncated]
-                 throw Error(sW[69])
+                 for (CE(Ex[zE[5]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + zE[19], Ex[zE[7]] = "", Ex[-zE[20]] = Ex[zE[1]].length), Ex[zE[13]] = zE[1]; Ex[zE[13]] < Ex[-zE[20]]; Ex[zE[13]] += zE[4])
+                   for (Ex[zE[22]] = Ex[zE[1]].charCodeAt(Ex[zE[13]]) << zE[11] | (Ex[zE[13]] + zE[6] < Ex[-zE[20]] ? Ex[zE[1]].charCodeAt(Ex[zE[13]] + zE[6]) << zE[10] : zE[1]) | (Ex[zE[13]] + zE[7] < Ex[-zE[20]] ? Ex[zE[1]].charCodeAt(Ex[zE[13]] + zE[7]) : zE[1]), Ex[zE[21]] = z … [truncated]
+                 return Ex[zE[7]]
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11319-L11322` → after: `L11357-L11358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11357-L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11357-L11358) · [Before (L11319-L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11319-L11322)

```diff
-               iW(rr[sW[0]] = sW[3], rr[-sW[21]] = String.fromCharCode), iW(rr[sW[17]] = sW[11], rr[sW[34]] = sW[11], rr[sW[30]] = sW[11]), iW(rr[sW[1]].version = sW[71], rr[sW[1]].encode = function(...rr) {
-                 for (iW(rr[sW[0]] = sW[3], rr[-sW[28]] = Wr(rr[sW[1]]), rr[sW[30]] = rr[-sW[28]].length, rr[sW[29]] = -sW[3], rr[sW[17]] = sW[11], rr[sW[31]] = ""); ++rr[sW[29]] < rr[sW[30]];) iW(rr[sW[17]] = rr[-sW[28]][rr[sW[29]]], rr[sW[31]] += xr(rr[sW[17]]));
-                 return rr[sW[31]]
-               }, rr[sW[1]].decode = function(or) {
+ 
+               function Bx(...xx) {
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11324-L11339` → after: `L11360-L11361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11360-L11361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11360-L11361) · [Before (L11324-L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11324-L11339)

```diff
-                 for (iW(rr[sW[17]] = Wr(or), rr[sW[34]] = rr[sW[17]].length, rr[sW[30]] = sW[1], mr = [], xr = void 0);
-                   (xr = Zr()) !== sW[44];) mr.push(xr);
-                 return function(...Wr) {
-                   for (iW(Wr[sW[0]] = sW[3], Wr[sW[3]] = Wr[sW[1]].length, Wr[sW[18]] = -sW[3], Wr[sW[19]] = sW[11], Wr[sW[17]] = ""); ++Wr[sW[18]] < Wr[sW[3]];) Wr[sW[19]] = Wr[sW[1]][Wr[sW[18]]], Wr[sW[19]] > sW[53] && iW(Wr[sW[19]] -= sW[20], Wr[sW[17]] += rr[-sW[21]](Wr[sW[19 … [truncated]
-                   return Wr[sW[17]]
-                 }(mr)
-               })
-             }(typeof exports === sW[72] + sW[73] ? this.utf8 = {} : exports)
-           }
-           "aZSf4s_" in yW && or(), Wr[-sW[5]] = "3"
-         } else if ((sW[1], nr[sW[6] + sW[7]])("kpj")) {
-           function mr(...rr) {
-             iW(rr[sW[0]] = sW[1], rr[sW[4]] = function(...rr) {
-               for (iW(rr[sW[0]] = sW[3], rr[sW[3]] = sW[1], rr[-sW[45]] = {}, rr[sW[10]] = sW[1], rr[sW[13]] = sW[1], rr[-sW[47]] = sW[1], rr[sW[25]] = rr[sW[1]].length), rr[sW[42]] = sW[1]; rr[sW[42]] < rr[sW[25]]; rr[sW[42]]++) {
-                 for (iW(rr[-sW[45]] = {}, rr[sW[10]] = sW[1], rr[sW[13]] = sW[3]), rr[sW[46]] = rr[sW[42]] + sW[3]; rr[sW[46]] < rr[sW[25]]; rr[sW[46]]++) rr[sW[1]][rr[sW[42]]].x !== rr[sW[1]][rr[sW[46]]].x || rr[sW[1]][rr[sW[42]]].y !== rr[sW[1]][rr[sW[46]]].y ? (rr[sW[1]][rr[sW … [truncated]
-                 iW(rr[sW[10]] += rr[sW[13]], rr[sW[3]] = Math.max(rr[sW[3]], rr[sW[10]]))
+                 for (CE(xx[zE[0]] = zE[6], xx[-zE[13]] = "", xx[zE[7]] = -zE[6]); ++xx[zE[7]] < xx[zE[1]].length;) CE(Ex = xx[zE[1]].charCodeAt(xx[zE[7]]), Hx = xx[zE[7]] + zE[6] < xx[zE[1]].length ? xx[zE[1]].charCodeAt(xx[zE[7]] + zE[6]) : zE[1]), 55296 <= Ex && Ex <= 56319 &&  … [truncated]
+                 return xx[-zE[13]]
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11341-L11348` → after: `L11363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11363) · [Before (L11341-L11348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11341-L11348)

```diff
-               return rr[sW[3]]
-             }, console.log(rr[sW[4]]))
-           }
-           "S_FUAN" in yW && mr(), Wr[-sW[5]] = "4"
-         } else if ((sW[1], nr[sW[6] + sW[7]])("urhrff")) Wr[-sW[5]] = "5";
-         else {
-           function xr() {
-             ! function(...rr) {
+ 
```

#### 1176. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11350-L11351` → after: `L11365-L11367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11365-L11367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11365-L11367) · [Before (L11350-L11351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11350-L11351)

```diff
-                 for (iW(rr[sW[0]] = sW[3], rr[sW[3]] = [], rr[sW[30]] = sW[1], rr[sW[19]] = rr[sW[1]].length, rr[sW[17]] = sW[11], rr[sW[48]] = sW[11]); rr[sW[30]] < rr[sW[19]];) iW(rr[sW[17]] = rr[sW[1]].charCodeAt(rr[sW[30]]++), rr[sW[17]] >= sW[23] && rr[sW[17]] <= sW[49] && r … [truncated]
-                 return rr[sW[3]]
+                 for (CE(xx[zE[0]] = zE[6], xx[zE[5]] = Array(xx[zE[1]].length >> zE[7])), xx[zE[32]] = zE[1]; xx[zE[32]] < xx[zE[5]].length; xx[zE[32]]++) xx[zE[5]][xx[zE[32]]] = zE[1];
+                 for (xx[zE[32]] = zE[1]; xx[zE[32]] < xx[zE[1]].length * zE[10]; xx[zE[32]] += zE[10]) xx[zE[5]][xx[zE[32]] >> zE[22]] |= (xx[zE[1]].charCodeAt(xx[zE[32]] / zE[10]) & zE[29]) << zE[33] - xx[zE[32]] % zE[24];
+                 return xx[zE[5]]
```

#### 1177. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11354-L11355` → after: `L11370-L11372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11370-L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11370-L11372) · [Before (L11354-L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11354-L11355)

```diff
-               function or(rr) {
-                 if (rr >= sW[23] && rr <= sW[54]) throw Error(sW[55] + sW[56] + sW[57] + rr.toString(sW[58]).toUpperCase() + (sW[88] + sW[89] + sW[90] + sW[91]))
+               function fx(...xx) {
+                 for (CE(xx[zE[0]] = zE[6], xx[zE[5]] = ""), xx[zE[3]] = zE[1]; xx[zE[3]] < xx[zE[1]].length * zE[24]; xx[zE[3]] += zE[10]) xx[zE[5]] += String.fromCharCode(xx[zE[1]][xx[zE[3]] >> zE[22]] >>> zE[33] - xx[zE[3]] % zE[24] & zE[29]);
+                 return xx[zE[5]]
```

#### 1178. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11359` → after: `L11376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11376) · [Before (L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11359)

```diff
-                 return Wr[sW[0]] = sW[33], rr[sW[4]](Wr[sW[1]] >> Wr[sW[3]] & sW[26] | sW[27])
+                 return xx[zE[0]] = zE[7], xx[zE[1]] >>> xx[zE[6]] | xx[zE[1]] << zE[24] - xx[zE[6]]
```

#### 1179. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11363` → after: `L11380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11380) · [Before (L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11363)

```diff
-                 return Wr[sW[0]] = sW[3], (Wr[sW[1]] & sW[59]) == sW[1] ? rr[sW[4]](Wr[sW[1]]) : (Wr[sW[4]] = "", (Wr[sW[1]] & sW[60]) == sW[1] ? Wr[sW[4]] = rr[sW[4]](Wr[sW[1]] >> sW[25] & sW[38] | sW[32]) : (Wr[sW[1]] & sW[61]) == sW[1] ? iW(or(Wr[sW[1]]), Wr[sW[4]] = rr[sW[4]] … [truncated]
+                 return xx[zE[0]] = zE[7], xx[zE[1]] >>> xx[zE[6]]
```

#### 1180. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11366-L11369` → after: `L11383-L11384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11383-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11383-L11384) · [Before (L11366-L11369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11366-L11369)

```diff
-               function Vr(...Wr) {
-                 if (Wr[sW[0]] = sW[1], rr[sW[30]] >= rr[sW[10]]) throw Error(sW[35]);
-                 if (iW(Wr[sW[4]] = rr[sW[17]][rr[sW[30]]] & sW[36], rr[sW[30]]++), (Wr[sW[4]] & sW[32]) == sW[27]) return Wr[sW[4]] & sW[26];
-                 throw Error(sW[39])
+               function px(xx, Ex, Hx) {
+                 return xx & Ex ^ ~xx & Hx
```

#### 1181. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11373-L11385` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11388) · [Before (L11373-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11373-L11385)

```diff
-                 if (iW(Wr[sW[0]] = sW[1], Wr[-sW[64]] = sW[11], Wr[sW[3]] = sW[11], Wr[sW[66]] = sW[11], Wr[sW[10]] = sW[11], Wr[sW[63]] = sW[11]), rr[sW[30]] > rr[sW[10]]) throw Error(sW[35]);
-                 if (rr[sW[30]] == rr[sW[10]]) return sW[44];
-                 if (iW(Wr[-sW[64]] = rr[sW[17]][rr[sW[30]]] & sW[36], rr[sW[30]]++), (Wr[-sW[64]] & sW[27]) == sW[1]) return Wr[-sW[64]];
-                 if ((Wr[-sW[64]] & sW[37]) == sW[32]) {
-                   if (iW(Wr[sW[3]] = Vr(), Wr[sW[63]] = (Wr[-sW[64]] & sW[38]) << sW[25] | Wr[sW[3]]), Wr[sW[63]] >= sW[27]) return Wr[sW[63]];
-                   throw Error(sW[39])
-                 }
-                 if ((Wr[-sW[64]] & sW[40]) == sW[37]) {
-                   if (iW(Wr[sW[3]] = Vr(), Wr[sW[66]] = Vr(), Wr[sW[63]] = (Wr[-sW[64]] & sW[41]) << sW[15] | Wr[sW[3]] << sW[25] | Wr[sW[66]]), Wr[sW[63]] >= sW[67]) return or(Wr[sW[63]]), Wr[sW[63]];
-                   throw Error(sW[39])
-                 }
-                 if ((Wr[-sW[64]] & sW[48]) == sW[40] && (iW(Wr[sW[3]] = Vr(), Wr[sW[66]] = Vr(), Wr[sW[10]] = Vr(), Wr[sW[63]] = (Wr[-sW[64]] & sW[42]) << sW[43] | Wr[sW[3]] << sW[15] | Wr[sW[66]] << sW[25] | Wr[sW[10]]), Wr[sW[63]] >= sW[20] && Wr[sW[63]] <= sW[68])) return Wr[s … [truncated]
-                 throw Error(sW[69])
+                 return xx[zE[0]] = zE[4], xx[zE[1]] & xx[zE[6]] ^ xx[zE[1]] & xx[zE[7]] ^ xx[zE[6]] & xx[zE[7]]
```

#### 1182. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11387-L11401` → after: `L11390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11390) · [Before (L11387-L11401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11387-L11401)

```diff
-               iW(rr[sW[0]] = sW[3], rr[sW[4]] = String.fromCharCode), iW(rr[sW[17]] = sW[11], rr[sW[10]] = sW[11], rr[sW[30]] = sW[11]), iW(rr[sW[1]].version = sW[71], rr[sW[1]].encode = function(...rr) {
-                 for (iW(rr[sW[0]] = sW[3], rr[-sW[63]] = Wr(rr[sW[1]]), rr[sW[33]] = rr[-sW[63]].length, rr[-sW[64]] = -sW[3], rr[-sW[65]] = sW[11], rr[sW[14]] = ""); ++rr[-sW[64]] < rr[sW[33]];) iW(rr[-sW[65]] = rr[-sW[63]][rr[-sW[64]]], rr[sW[14]] += xr(rr[-sW[65]]));
-                 return rr[sW[14]]
-               }, rr[sW[1]].decode = function(...or) {
-                 for (iW(or[sW[0]] = sW[3], rr[sW[17]] = Wr(or[sW[1]]), rr[sW[10]] = rr[sW[17]].length, rr[sW[30]] = sW[1], or[-sW[10]] = [], or[-sW[70]] = sW[11]);
-                   (or[-sW[70]] = Zr()) !== sW[44];) or[-sW[10]].push(or[-sW[70]]);
-                 return function(...Wr) {
-                   for (iW(Wr[sW[0]] = sW[3], Wr[sW[3]] = Wr[sW[1]].length, Wr[sW[51]] = -sW[3], Wr[-sW[52]] = sW[11], Wr[sW[13]] = ""); ++Wr[sW[51]] < Wr[sW[3]];) Wr[-sW[52]] = Wr[sW[1]][Wr[sW[51]]], Wr[-sW[52]] > sW[53] && iW(Wr[-sW[52]] -= sW[20], Wr[sW[13]] += rr[sW[4]](Wr[-sW … [truncated]
-                   return Wr[sW[13]]
-                 }(or[-sW[10]])
-               })
-             }(typeof exports === sW[72] + sW[73] ? this.utf8 = {} : exports)
-           }
-           if ("ja0eoYz" in yW && xr(), atob.toString().includes("native")) {
-             function Vr(...rr) {
+ 
```

#### 1183. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11403` → after: `L11392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11392) · [Before (L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11403)

```diff
-                 return rr[sW[0]] = sW[3], rr[sW[1]][sW[3]] * sW[75] + (rr[sW[1]][sW[1]] < sW[1] ? sW[74] | rr[sW[1]][sW[1]] : rr[sW[1]][sW[1]])
+                 return xx[zE[0]] = zE[6], cx(xx[zE[1]], zE[7]) ^ cx(xx[zE[1]], 13) ^ cx(xx[zE[1]], 22)
```

#### 1184. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11422` → after: `L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11396) · [Before (L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11422)

```diff
-                 rr[sW[0]] = sW[1]
+                 return xx[zE[0]] = zE[6], cx(xx[zE[1]], zE[21]) ^ cx(xx[zE[1]], 11) ^ cx(xx[zE[1]], 25)
```

#### 1185. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11424-L11425` → after: `L11398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11398) · [Before (L11424-L11425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11424-L11425)

```diff
-               "lja_dD" in yW && Zr(), Wr[-sW[5]] = sW[80]
-             } else if ((sW[1], nr[sW[6] + sW[7]])("y4ynb")) {
+ 
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11427-L11438` → after: `L11400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11400) · [Before (L11427-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11427-L11438)

```diff
-                 iW(rr[sW[0]] = sW[1], rr[sW[4]] = function(...Wr) {
-                   return Wr[sW[0]] = sW[33], rr[sW[3]]({}, Wr[sW[1]], Wr[sW[3]])
-                 }, rr[sW[3]] = function(...Wr) {
-                   if (iW(Wr[sW[0]] = sW[10], Wr[sW[4]] = {}), Wr[sW[1]][Wr[sW[3]] + Wr[sW[33]]] !== sW[11]) return Wr[sW[1]][Wr[sW[3]] + Wr[sW[33]]];
-                   if (Wr[sW[3]] === Wr[sW[33]]) return sW[82];
-                   for (Wr[sW[13]] = sW[1]; Wr[sW[13]] < Wr[sW[3]].length; Wr[sW[13]]++) Wr[sW[4]][Wr[sW[3]][Wr[sW[13]]]] === sW[11] && (Wr[sW[4]][Wr[sW[3]][Wr[sW[13]]]] = sW[1]), Wr[sW[4]][Wr[sW[33]][Wr[sW[13]]]] === sW[11] && (Wr[sW[4]][Wr[sW[33]][Wr[sW[13]]]] = sW[1]), iW(Wr[sW … [truncated]
-                   for (Wr[sW[31]] in Wr[sW[4]])
-                     if (Wr[sW[4]][Wr[sW[31]]] !== sW[1]) return Wr[sW[1]][Wr[sW[3]] + Wr[sW[33]]] = sW[44], sW[44];
-                   for (Wr[sW[81]] = sW[3]; Wr[sW[81]] < Wr[sW[3]].length; Wr[sW[81]]++)
-                     if (rr[sW[3]](Wr[sW[1]], Wr[sW[3]].substr(sW[1], Wr[sW[81]]), Wr[sW[33]].substr(sW[1], Wr[sW[81]])) && rr[sW[3]](Wr[sW[1]], Wr[sW[3]].substr(Wr[sW[81]]), Wr[sW[33]].substr(Wr[sW[81]])) || rr[sW[3]](Wr[sW[1]], Wr[sW[3]].substr(sW[1], Wr[sW[81]]), Wr[sW[33]].sub … [truncated]
-                   return Wr[sW[1]][Wr[sW[3]] + Wr[sW[33]]] = sW[44], sW[44]
-                 }, console.log(rr[sW[4]]))
+                 return xx[zE[0]] = zE[6], cx(xx[zE[1]], zE[34]) ^ cx(xx[zE[1]], zE[12]) ^ Tx(xx[zE[1]], zE[4])
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11440-L11441` → after: `L11402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11402) · [Before (L11440-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11440-L11441)

```diff
-               "bQysxC" in yW && dr(), Wr[-sW[5]] = "p"
-             } else if ((sW[1], nr[sW[6] + sW[7]])("y4ynl")) {
+ 
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11443-L11447` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11404) · [Before (L11443-L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11443-L11447)

```diff
-                 iW(rr[sW[0]] = sW[1], rr[sW[4]] = function(...rr) {
-                   for (iW(rr[sW[0]] = sW[3], rr[sW[4]] = rr[sW[1]].length, rr[sW[30]] = [], rr[-sW[84]] = sW[1]), rr[sW[13]] = sW[1]; rr[sW[13]] < rr[sW[4]]; rr[sW[13]]++) rr[sW[30]].push(rr[sW[13]] !== sW[1] && rr[sW[1]][rr[sW[13]]] > rr[sW[1]][rr[sW[13]] - sW[3]] ? rr[sW[30]][r … [truncated]
-                   for (rr[-sW[83]] = rr[sW[4]] - sW[3]; rr[-sW[83]] >= sW[1]; rr[-sW[83]]--) rr[-sW[83]] !== rr[sW[4]] - sW[3] && rr[sW[1]][rr[-sW[83]]] > rr[sW[1]][rr[-sW[83]] + sW[3]] && (rr[sW[30]][rr[-sW[83]]] = Math.max(rr[sW[30]][rr[-sW[83]]], rr[sW[30]][rr[-sW[83]] + sW[3] … [truncated]
-                   return rr[-sW[84]]
-                 }, console.log(rr[sW[4]]))
+                 return xx[zE[0]] = zE[6], cx(xx[zE[1]], 17) ^ cx(xx[zE[1]], zE[36]) ^ Tx(xx[zE[1]], zE[35])
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11458-L11460` → after: `L11407-L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11407-L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11407-L11414) · [Before (L11458-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11458-L11460)

```diff
-                   function or(...rr) {
-                     if (rr[sW[0]] = sW[3], rr[sW[1]] >= sW[23] && rr[sW[1]] <= sW[54]) throw Error(sW[55] + sW[56] + sW[57] + rr[sW[1]].toString(sW[58]).toUpperCase() + (sW[88] + sW[89] + sW[90] + sW[91]))
-                   }
+               function Sx(...Ex) {
+                 var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, Sx, Gx, ux;
+                 for (CE(Ex[zE[0]] = zE[7], Ex[zE[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Ex[zE[4]] = new Array(zE[37])), CE(Ex[zE[1]][Ex[zE[6]] >> zE[22]] |= zE[27] << zE[33] - Ex[zE[6]] % zE[24], Ex[zE[1] … [truncated]
+                   for (CE(Hx = Ex[zE[5]][zE[1]], Kx = Ex[zE[5]][zE[6]], rx = Ex[zE[5]][zE[7]], vx = Ex[zE[5]][zE[4]], Bx = Ex[zE[5]][zE[13]], ox = Ex[zE[5]][zE[22]], fx = Ex[zE[5]][zE[21]], cx = Ex[zE[5]][zE[34]]), Sx = zE[1]; Sx < zE[37]; Sx++) CE(Ex[zE[4]][Sx] = Sx < zE[11] ? E … [truncated]
+                   CE(Ex[zE[5]][zE[1]] = dx(Hx, Ex[zE[5]][zE[1]]), Ex[zE[5]][zE[6]] = dx(Kx, Ex[zE[5]][zE[6]]), Ex[zE[5]][zE[7]] = dx(rx, Ex[zE[5]][zE[7]]), Ex[zE[5]][zE[4]] = dx(vx, Ex[zE[5]][zE[4]]), Ex[zE[5]][zE[13]] = dx(Bx, Ex[zE[5]][zE[13]]), Ex[zE[5]][zE[22]] = dx(ox, Ex[zE … [truncated]
+                 }
+                 return Ex[zE[5]]
+               }
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11462-L11463` → after: `L11416-L11461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11416-L11461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11416-L11461) · [Before (L11462-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11462-L11463)

```diff
-                   function mr(...Wr) {
-                     return Wr[sW[0]] = sW[33], rr[sW[77]](Wr[sW[1]] >> Wr[sW[3]] & sW[26] | sW[27])
+               function dx(...xx) {
+                 return CE(xx[zE[0]] = zE[7], xx[zE[5]] = (xx[zE[1]] & zE[39]) + (xx[zE[6]] & zE[39]), xx[zE[3]] = (xx[zE[1]] >> zE[11]) + (xx[zE[6]] >> zE[11]) + (xx[zE[5]] >> zE[11])), xx[zE[3]] << zE[11] | xx[zE[5]] & zE[39]
+               }
+               return CE(xx[zE[0]] = zE[1], xx[zE[5]] = zE[1], xx[-zE[18]] = ""), xx[zE[38]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -168007 … [truncated]
+                 hex: function(...xx) {
+                   return xx[zE[0]] = zE[6], rx(function(...xx) {
+                     return xx[zE[0]] = zE[6], fx(Sx(ox(xx[zE[1]]), xx[zE[1]].length * zE[10]))
+                   }(Bx(xx[zE[1]])))
+                 },
+                 b64: Ex,
+                 any: Hx,
+                 hex_hmac: function(...xx) {
+                   return xx[zE[0]] = zE[7], rx(Kx(Bx(xx[zE[1]]), Bx(xx[zE[6]])))
+                 },
+                 b64_hmac: Ex,
+                 any_hmac: Hx
+ ... (30 more added lines; see GitHub link above)
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11465-L11467` → after: `L11463-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11463-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11463-L11475) · [Before (L11465-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11465-L11467)

```diff
- 
-                   function xr(...Wr) {
-                     return Wr[sW[0]] = sW[3], (Wr[sW[1]] & sW[59]) == sW[1] ? rr[sW[77]](Wr[sW[1]]) : (Wr[-sW[92]] = "", (Wr[sW[1]] & sW[60]) == sW[1] ? Wr[-sW[92]] = rr[sW[77]](Wr[sW[1]] >> sW[25] & sW[38] | sW[32]) : (Wr[sW[1]] & sW[61]) == sW[1] ? iW(or(Wr[sW[1]]), Wr[-sW[92]] … [truncated]
+                 }
+                 static generate(...xx) {
+                   xx[zE[0]] = zE[6];
+                   const Hx = Ex(65537);
+                   let Kx, rx;
+                   xx[-zE[47]] = zE[45];
+                   do {
+                     CE(Kx = this.randomPrime(xx[zE[1]] / zE[7]), rx = this.randomPrime(xx[zE[1]] / zE[7]), xx[-zE[47]] = Ex.lcm(Kx.prev(), rx.prev()))
+                   } while (Ex.gcd(Hx, xx[-zE[47]]).notEquals(zE[6]) || Kx.minus(rx).abs().shiftRight(xx[zE[1]] / zE[7] - 100).isZero());
+                   return {
+                     e: Hx,
+                     n: Kx.multiply(rx),
+                     d: Hx.modInv(xx[-zE[47]])
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11469-L11473` → after: `L11477-L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11477-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11477-L11495) · [Before (L11469-L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11469-L11473)

```diff
- 
-                   function Vr(...Wr) {
-                     if (Wr[sW[0]] = sW[1], rr[sW[30]] >= rr[sW[19]]) throw Error(sW[35]);
-                     if (iW(Wr[-sW[94]] = rr[sW[17]][rr[sW[30]]] & sW[36], rr[sW[30]]++), (Wr[-sW[94]] & sW[32]) == sW[27]) return Wr[-sW[94]] & sW[26];
-                     throw Error(sW[39])
+                 }
+                 static encrypt(...xx) {
+                   return xx[zE[0]] = zE[4], Ex(xx[zE[1]]).modPow(xx[zE[7]], xx[zE[6]])
+                 }
+                 static decrypt(...xx) {
+                   return xx[zE[0]] = zE[4], Ex(xx[zE[1]]).modPow(xx[zE[6]], xx[zE[7]])
+                 }
+                 static encode(...xx) {
+                   xx[zE[0]] = zE[6];
+                   const Hx = xx[zE[1]].split("").map((xx => xx.charCodeAt())).join("");
+                   return Ex(Hx)
+                 }
+                 static decode(...xx) {
+                   xx[zE[0]] = zE[6];
+                   const Ex = xx[zE[1]].toString();
+                   xx[-zE[48]] = "";
+ ... (3 more added lines; see GitHub link above)
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11475-L11489` → after: `L11497-L11509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11497-L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11497-L11509) · [Before (L11475-L11489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11475-L11489)

```diff
- 
-                   function Zr(...Wr) {
-                     if (iW(Wr[sW[0]] = sW[1], Wr[-sW[95]] = sW[11], Wr[sW[3]] = sW[11], Wr[sW[17]] = sW[11], Wr[sW[14]] = sW[11], Wr[sW[13]] = sW[11]), rr[sW[30]] > rr[sW[19]]) throw Error(sW[35]);
-                     if (rr[sW[30]] == rr[sW[19]]) return sW[44];
-                     if (iW(Wr[-sW[95]] = rr[sW[17]][rr[sW[30]]] & sW[36], rr[sW[30]]++), (Wr[-sW[95]] & sW[27]) == sW[1]) return Wr[-sW[95]];
-                     if ((Wr[-sW[95]] & sW[37]) == sW[32]) {
-                       if (iW(Wr[sW[3]] = Vr(), Wr[sW[13]] = (Wr[-sW[95]] & sW[38]) << sW[25] | Wr[sW[3]]), Wr[sW[13]] >= sW[27]) return Wr[sW[13]];
-                       throw Error(sW[39])
-                     }
-                     if ((Wr[-sW[95]] & sW[40]) == sW[37]) {
-                       if (iW(Wr[sW[3]] = Vr(), Wr[sW[17]] = Vr(), Wr[sW[13]] = (Wr[-sW[95]] & sW[41]) << sW[15] | Wr[sW[3]] << sW[25] | Wr[sW[17]]), Wr[sW[13]] >= sW[67]) return or(Wr[sW[13]]), Wr[sW[13]];
-                       throw Error(sW[39])
-                     }
-                     if ((Wr[-sW[95]] & sW[48]) == sW[40] && (iW(Wr[sW[3]] = Vr(), Wr[sW[17]] = Vr(), Wr[sW[14]] = Vr(), Wr[sW[13]] = (Wr[-sW[95]] & sW[42]) << sW[43] | Wr[sW[3]] << sW[15] | Wr[sW[17]] << sW[25] | Wr[sW[14]]), Wr[sW[13]] >= sW[20] && Wr[sW[13]] <= sW[68])) return  … [truncated]
-                     throw Error(sW[69])
+                   return xx[-zE[48]]
+                 }
+               }, module.exports = xx[zE[5]])
+             }
+             if ("lNS7XQ" in NE && rx(), (0, px[zE[40] + zE[41]])("y4ynl")) Ex[zE[5]] = "o";
+             else {
+               function vx(...xx) {
+                 CE(xx[zE[0]] = zE[1], xx[-zE[49]] = function(...Ex) {
+                   return CE(Ex[zE[0]] = zE[7], Ex[zE[7]] = [], Ex[zE[4]] = Ex[zE[1]].length, Ex[zE[1]].sort(((xx, Ex) => xx - Ex)), xx[zE[6]](Ex[zE[7]], [], zE[1], Ex[zE[4]], Ex[zE[1]], Ex[zE[6]])), Ex[zE[7]]
+                 }, xx[zE[6]] = function(...Ex) {
+                   if (CE(Ex[zE[0]] = zE[21], Ex[zE[5]] = zE[44]), !(Ex[zE[22]] < zE[1])) {
+                     if (Ex[zE[22]] === zE[1]) return Ex[zE[1]].push(Ex[zE[6]]);
+                     for (Ex[zE[3]] = Ex[zE[7]]; Ex[zE[3]] < Ex[zE[4]] && !(Ex[zE[13]][Ex[zE[3]]] > Ex[zE[22]]); Ex[zE[3]]++) Ex[zE[3]] > Ex[zE[7]] && Ex[zE[13]][Ex[zE[3]]] === Ex[zE[13]][Ex[zE[3]] - zE[6]] || CE(Ex[zE[5]] = Array.from(Ex[zE[6]]), Ex[zE[5]].push(Ex[zE[13]][Ex[zE[3 … [truncated]
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11491-L11502` → after: `L11511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11511) · [Before (L11491-L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11491-L11502)

```diff
-                   iW(rr[sW[0]] = sW[3], rr[sW[77]] = String.fromCharCode), iW(rr[sW[17]] = sW[11], rr[sW[19]] = sW[11], rr[sW[30]] = sW[11]), iW(rr[sW[1]].version = sW[71], rr[sW[1]].encode = function(...rr) {
-                     for (iW(rr[sW[0]] = sW[3], rr[sW[3]] = Wr(rr[sW[1]]), rr[sW[33]] = rr[sW[3]].length, rr[sW[10]] = -sW[3], rr[sW[93]] = sW[11], rr[sW[14]] = ""); ++rr[sW[10]] < rr[sW[33]];) iW(rr[sW[93]] = rr[sW[3]][rr[sW[10]]], rr[sW[14]] += xr(rr[sW[93]]));
-                     return rr[sW[14]]
-                   }, rr[sW[1]].decode = function(...or) {
-                     for (iW(or[sW[0]] = sW[3], rr[sW[17]] = Wr(or[sW[1]]), rr[sW[19]] = rr[sW[17]].length, rr[sW[30]] = sW[1], or[sW[3]] = [], or[sW[30]] = sW[11]);
-                       (or[sW[30]] = Zr()) !== sW[44];) or[sW[3]].push(or[sW[30]]);
-                     return function(...Wr) {
-                       for (iW(Wr[sW[0]] = sW[3], Wr[sW[3]] = Wr[sW[1]].length, Wr[sW[87]] = -sW[3], Wr[sW[19]] = sW[11], Wr[-sW[64]] = ""); ++Wr[sW[87]] < Wr[sW[3]];) Wr[sW[19]] = Wr[sW[1]][Wr[sW[87]]], Wr[sW[19]] > sW[53] && iW(Wr[sW[19]] -= sW[20], Wr[-sW[64]] += rr[sW[77]](Wr[ … [truncated]
-                       return Wr[-sW[64]]
-                     }(or[sW[3]])
-                   })
-                 }(typeof exports === sW[72] + sW[73] ? this.utf8 = {} : exports)
+                 }, console.log(xx[-zE[49]]))
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11504-L11544` → after: `L11513-L11542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11513-L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11513-L11542) · [Before (L11504-L11544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11504-L11544)

```diff
-               if ("S5I_dZ" + sW[125] in yW && gr(), (sW[1], nr[sW[6] + sW[7]])("y4yns")) Wr[-sW[5]] = "v";
-               else {
-                 function Xr() {
-                   ! function(...rr) {
-                     function Wr(...rr) {
-                       for (iW(rr[sW[0]] = sW[3], rr[sW[3]] = [], rr[sW[33]] = sW[1], rr[sW[19]] = rr[sW[1]].length, rr[sW[28]] = sW[11], rr[sW[31]] = sW[11]); rr[sW[33]] < rr[sW[19]];) iW(rr[sW[28]] = rr[sW[1]].charCodeAt(rr[sW[33]]++), rr[sW[28]] >= sW[23] && rr[sW[28]] <= sW[49 … [truncated]
-                       return rr[sW[3]]
-                     }
- 
-                     function or(...rr) {
-                       if (rr[sW[0]] = sW[3], rr[sW[1]] >= sW[23] && rr[sW[1]] <= sW[54]) throw Error(sW[55] + sW[56] + sW[57] + rr[sW[1]].toString(sW[58]).toUpperCase() + (sW[88] + sW[89] + sW[90] + sW[91]))
-                     }
- 
-                     function mr(...Wr) {
-                       return Wr[sW[0]] = sW[33], rr[sW[96]](Wr[sW[1]] >> Wr[sW[3]] & sW[26] | sW[27])
-                     }
- ... (25 more removed lines; see GitHub link above)
+               if ("O5daJV" in NE && vx(), (0, px[zE[40] + zE[41]])("y4yns")) {
+                 function Bx(...xx) {
+                   var Ex;
+                   CE(xx[zE[0]] = zE[1], Ex = function(...xx) {
+                     CE(xx[zE[0]] = zE[6], this.capacity = xx[zE[1]], this.length = zE[1], this.map = {}, this.head = zE[44], this.tail = zE[44])
+                   }, Ex.prototype.get = function(...xx) {
+                     var Ex;
+                     return CE(xx[zE[0]] = zE[6], Ex = this.map[xx[zE[1]]]), Ex ? (this.remove(Ex), this.insert(Ex.key, Ex.val), Ex.val) : -zE[6]
+                   }, Ex.prototype.put = function(...xx) {
+                     CE(xx[zE[0]] = zE[7], this.map[xx[zE[1]]] ? (this.remove(this.map[xx[zE[1]]]), this.insert(xx[zE[1]], xx[zE[6]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(xx[zE[1]], xx[zE[6]])) : (this.insert(xx[zE[1]], xx[zE[6]]), this.length++) … [truncated]
+                   }, Ex.prototype.remove = function(...xx) {
+                     CE(xx[zE[0]] = zE[6], xx[zE[6]] = xx[zE[1]].prev, xx[zE[7]] = xx[zE[1]].next), xx[zE[7]] && (xx[zE[7]].prev = xx[zE[6]]), xx[zE[6]] && (xx[zE[6]].next = xx[zE[7]]), this.head === xx[zE[1]] && (this.head = xx[zE[7]]), this.tail === xx[zE[1]] && (this.tail = xx[ … [truncated]
+                   }, Ex.prototype.insert = function(...xx) {
+                     CE(xx[zE[0]] = zE[7], xx[zE[5]] = new List(xx[zE[1]], xx[zE[6]]), this.tail ? (this.tail.next = xx[zE[5]], xx[zE[5]].prev = this.tail, this.tail = xx[zE[5]]) : (this.tail = xx[zE[5]], this.head = xx[zE[5]]), this.map[xx[zE[1]]] = xx[zE[5]])
+                   }, console.log(Ex))
+                 }
+ ... (14 more added lines; see GitHub link above)
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11546-L11558` → after: `L11544-L11545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11544-L11545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11544-L11545) · [Before (L11546-L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11546-L11558)

```diff
-                     iW(rr[sW[0]] = sW[3], rr[sW[96]] = String.fromCharCode), iW(rr[sW[13]] = sW[11], rr[sW[10]] = sW[11], rr[sW[30]] = sW[11]), iW(rr[sW[1]].version = sW[71], rr[sW[1]].encode = function(...rr) {
-                       for (iW(rr[sW[0]] = sW[3], rr[sW[98]] = Wr(rr[sW[1]]), rr[sW[30]] = rr[sW[98]].length, rr[sW[10]] = -sW[3], rr[sW[17]] = sW[11], rr[-sW[28]] = ""); ++rr[sW[10]] < rr[sW[30]];) iW(rr[sW[17]] = rr[sW[98]][rr[sW[10]]], rr[-sW[28]] += xr(rr[sW[17]]));
-                       return rr[-sW[28]]
-                     }, rr[sW[1]].decode = function(...or) {
-                       for (iW(or[sW[0]] = sW[3], rr[sW[13]] = Wr(or[sW[1]]), rr[sW[10]] = rr[sW[13]].length, rr[sW[30]] = sW[1], or[sW[4]] = [], or[sW[33]] = sW[11]);
-                         (or[sW[33]] = Zr()) !== sW[44];) or[sW[4]].push(or[sW[33]]);
-                       return function(Wr) {
-                         var or, mr, xr, Vr = Wr.length;
-                         for (iW(or = -sW[3], mr = void 0, xr = ""); ++or < Vr;)(mr = Wr[or]) > sW[53] && iW(mr -= sW[20], xr += rr[sW[96]](mr >>> sW[22] & sW[16] | sW[23]), mr = sW[24] | mr & sW[16]), xr += rr[sW[96]](mr);
-                         return xr
-                       }(or[sW[4]])
-                     })
-                   }(typeof exports === sW[72] + sW[73] ? this.utf8 = {} : exports)
+                     return xx[zE[5]]
+                   }, console.log(xx[zE[58]]))
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11560-L11569` → after: `L11547-L11549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11547-L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11547-L11549) · [Before (L11560-L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11560-L11569)

```diff
-                 if ("yrghUmw" in yW && Xr(), (sW[1], nr[sW[6] + sW[7]])("hteyjet")) {
-                   function Er(...rr) {
-                     iW(rr[sW[0]] = sW[1], rr[sW[103]] = function(...rr) {
-                       for (iW(rr[sW[0]] = sW[3], rr[-sW[37]] = rr[sW[1]].length, rr[sW[33]] = [], rr[-sW[26]] = sW[1]), rr[sW[13]] = sW[1]; rr[sW[13]] < rr[-sW[37]]; rr[sW[13]]++) rr[sW[33]].push(rr[sW[13]] !== sW[1] && rr[sW[1]][rr[sW[13]]] > rr[sW[1]][rr[sW[13]] - sW[3]] ? rr[s … [truncated]
-                       for (rr[sW[14]] = rr[-sW[37]] - sW[3]; rr[sW[14]] >= sW[1]; rr[sW[14]]--) rr[sW[14]] !== rr[-sW[37]] - sW[3] && rr[sW[1]][rr[sW[14]]] > rr[sW[1]][rr[sW[14]] + sW[3]] && (rr[sW[33]][rr[sW[14]]] = Math.max(rr[sW[33]][rr[sW[14]]], rr[sW[33]][rr[sW[14]] + sW[3]] … [truncated]
-                       return rr[-sW[26]]
-                     }, console.log(rr[sW[103]]))
-                   }
-                   "LoV1VI" in yW && Er(), Wr[-sW[5]] = "q"
-                 } else {
+                 if ("rHD45T" + zE[53] in NE && fx(), (0, px[zE[40] + zE[41]])(zE[59] + zE[60])) Ex[zE[5]] = (0, uE.E)((0, px[zE[40] + zE[41]])(zE[59] + zE[60]));
+                 else if ((0, px[zE[40] + zE[41]])("lasedkhas")) Ex[zE[5]] = "u";
+                 else if ((0, px[zE[40] + zE[41]])("qmzf8k3n")) {
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11571-L11576` → after: `L11551-L11556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11551-L11556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11551-L11556) · [Before (L11571-L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11571-L11576)

```diff
-                     iW(rr[sW[0]] = sW[1], rr[sW[102]] = function(...Wr) {
-                       return iW(Wr[sW[0]] = sW[3], Wr[sW[3]] = []), (Wr[sW[1]] === sW[3] || Wr[sW[1]] >= sW[13]) && rr[sW[30]](Wr[sW[3]], [], Wr[sW[1]], sW[1]), Wr[sW[3]]
-                     }, rr[sW[30]] = function(...Wr) {
-                       for (Wr[sW[0]] = sW[13], Wr[-sW[104]] = Wr[sW[10]]; Wr[-sW[104]] < Wr[sW[33]]; Wr[-sW[104]]++) {
-                         if (Wr[sW[3]].length !== Wr[-sW[104]]) return;
-                         for (Wr[sW[30]] = sW[1]; Wr[sW[30]] < Wr[sW[33]]; Wr[sW[30]]++) rr[sW[33]](Wr[sW[3]], [Wr[-sW[104]], Wr[sW[30]]]) && (iW(Wr[sW[3]].push([Wr[-sW[104]], Wr[sW[30]]]), rr[sW[30]](Wr[sW[1]], Wr[sW[3]], Wr[sW[33]], Wr[-sW[104]] + sW[3])), Wr[sW[3]].length === W … [truncated]
+                     CE(xx[zE[0]] = zE[1], xx[zE[5]] = function(...Ex) {
+                       return CE(Ex[zE[0]] = zE[6], Ex[zE[5]] = []), (Ex[zE[1]] === zE[6] || Ex[zE[1]] >= zE[13]) && xx[zE[3]](Ex[zE[5]], [], Ex[zE[1]], zE[1]), Ex[zE[5]]
+                     }, xx[zE[3]] = function(...Ex) {
+                       for (Ex[zE[0]] = zE[13], Ex[zE[13]] = Ex[zE[4]]; Ex[zE[13]] < Ex[zE[7]]; Ex[zE[13]]++) {
+                         if (Ex[zE[6]].length !== Ex[zE[13]]) return;
+                         for (Ex[zE[26]] = zE[1]; Ex[zE[26]] < Ex[zE[7]]; Ex[zE[26]]++) xx[zE[7]](Ex[zE[6]], [Ex[zE[13]], Ex[zE[26]]]) && (CE(Ex[zE[6]].push([Ex[zE[13]], Ex[zE[26]]]), xx[zE[3]](Ex[zE[1]], Ex[zE[6]], Ex[zE[7]], Ex[zE[13]] + zE[6])), Ex[zE[6]].length === Ex[zE[7]] & … [truncated]
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11578-L11582` → after: `L11558-L11565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11558-L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11558-L11565) · [Before (L11578-L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11578-L11582)

```diff
-                     }, rr[sW[17]] = function(rr) {
-                       var Wr, or, mr = [];
-                       for (Wr = rr.length, or = sW[1]; or < Wr; or++) {
-                         var xr;
-                         for (mr[or] = "", xr = sW[1]; xr < Wr; xr++) mr[or] += rr[or][sW[3]] === xr ? "Q" : "."
+                     }, xx[zE[8]] = function(...xx) {
+                       for (CE(xx[zE[0]] = zE[6], xx[zE[6]] = [], xx[zE[48]] = xx[zE[1]].length), xx[-zE[61]] = zE[1]; xx[-zE[61]] < xx[zE[48]]; xx[-zE[61]]++)
+                         for (xx[zE[6]][xx[-zE[61]]] = "", xx[zE[26]] = zE[1]; xx[zE[26]] < xx[zE[48]]; xx[zE[26]]++) xx[zE[6]][xx[-zE[61]]] += xx[zE[1]][xx[-zE[61]]][zE[6]] === xx[zE[26]] ? "Q" : ".";
+                       return xx[zE[6]]
+                     }, xx[zE[7]] = function(...xx) {
+                       for (CE(xx[zE[0]] = zE[7], xx[zE[5]] = xx[zE[1]].length), xx[zE[3]] = zE[1]; xx[zE[3]] < xx[zE[5]]; xx[zE[3]]++) {
+                         if (xx[zE[1]][xx[zE[3]]][zE[1]] === xx[zE[6]][zE[1]] || xx[zE[1]][xx[zE[3]]][zE[6]] === xx[zE[6]][zE[6]]) return zE[62];
+                         if (Math.abs((xx[zE[1]][xx[zE[3]]][zE[1]] - xx[zE[6]][zE[1]]) / (xx[zE[1]][xx[zE[3]]][zE[6]] - xx[zE[6]][zE[6]])) === zE[6]) return zE[62]
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11584-L11591` → after: `L11567-L11568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11567-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11567-L11568) · [Before (L11584-L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11584-L11591)

```diff
-                       return mr
-                     }, rr[sW[33]] = function(...rr) {
-                       for (iW(rr[sW[0]] = sW[33], rr[sW[33]] = rr[sW[1]].length), rr[sW[30]] = sW[1]; rr[sW[30]] < rr[sW[33]]; rr[sW[30]]++) {
-                         if (rr[sW[1]][rr[sW[30]]][sW[1]] === rr[sW[3]][sW[1]] || rr[sW[1]][rr[sW[30]]][sW[3]] === rr[sW[3]][sW[3]]) return sW[44];
-                         if (Math.abs((rr[sW[1]][rr[sW[30]]][sW[1]] - rr[sW[3]][sW[1]]) / (rr[sW[1]][rr[sW[30]]][sW[3]] - rr[sW[3]][sW[3]])) === sW[3]) return sW[44]
-                       }
-                       return sW[82]
-                     }, console.log(rr[sW[102]]))
+                       return zE[63]
+                     }, console.log(xx[zE[5]]))
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11593-L11697` → after: `L11570-L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11570-L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11570-L11575) · [Before (L11593-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11593-L11697)

```diff
-                   if ("BcxVBo" in yW && Br(), (sW[1], nr[sW[6] + sW[7]])("ksafdu")) Wr[-sW[5]] = "r";
-                   else if ((sW[1], nr[sW[6] + sW[7]])("dfgaasdas")) Wr[-sW[5]] = sW[105];
-                   else if ((sW[1], nr[sW[6] + sW[7]])(sW[107] + sW[108])) {
-                     function Nr(...rr) {
-                       function Wr(...rr) {
-                         return rr[sW[0]] = sW[3], rr[sW[1]][sW[3]] * sW[75] + (rr[sW[1]][sW[1]] < sW[1] ? sW[74] | rr[sW[1]][sW[1]] : rr[sW[1]][sW[1]])
-                       }
- 
-                       function or(...rr) {
-                         switch (rr[sW[0]] = sW[3], ((rr[sW[1]] & sW[74]) !== sW[1]) * sW[3] + (rr[sW[1]] < sW[1]) * sW[33]) {
-                           case sW[1]:
-                             return [rr[sW[1]] % sW[74], Math.trunc(rr[sW[1]] / sW[75])];
-                           case sW[3]:
-                             return [rr[sW[1]] % sW[74] - sW[74], Math.trunc(rr[sW[1]] / sW[75]) + sW[3]];
-                           case sW[33]:
-                             return [((rr[sW[1]] + sW[74]) % sW[74] + sW[74]) % sW[74], Math.round(rr[sW[1]] / sW[75])];
- ... (89 more removed lines; see GitHub link above)
+                   "dUQQCs" in NE && cx(), Ex[zE[5]] = zE[5]
+                 } else if ((0, px[zE[40] + zE[41]])("nb7fq2")) Ex[zE[5]] = zE[3];
+                 else if ((0, px[zE[40] + zE[41]])("lkq3m")) Ex[zE[5]] = "mk:lk";
+                 else if ((0, px[zE[40] + zE[41]])(zE[64])) {
+                   function Tx(...xx) {
+                     xx[zE[0]] = zE[1]
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11702` → after: `L11598-L11603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11598-L11603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11598-L11603) · [Before (L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11702)

```diff
-           } else Wr[-sW[5]] = sW[106]
+           } else {
+             function Zx(...xx) {
+               xx[zE[0]] = zE[1]
+             }
+             "mI2ZqIJ" in NE && Zx(), Ex[zE[5]] = "g"
+           }
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11704` → after: `L11605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11605) · [Before (L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11704)

```diff
-         return Wr[-sW[5]]
+         return Ex[zE[5]]
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11707-L11708` → after: `L11608-L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11608-L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11608-L11609) · [Before (L11707-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11707-L11708)

```diff
-     or(1303), or(113);
-     var PW = or(691);
+     Hx(1358), Hx(127);
+     var sE = Hx(730);
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11794` → after: `L11695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11695) · [Before (L11794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11794)

```diff
-         const xr = null !== (mr = null === Wr || void 0 === Wr ? void 0 : Wr.rootName) && void 0 !== mr ? mr : rr.substring(0, or);
+         const rx = null !== (Kx = null === Ex || void 0 === Ex ? void 0 : Ex.rootName) && void 0 !== Kx ? Kx : xx.substring(0, Hx);
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11796-L11797` → after: `L11697-L11698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11697-L11698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11697-L11698) · [Before (L11796-L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11796-L11797)

```diff
-           const mr = Wr ? Wr.metaStr ? `|${Wr.metaStr}` : "" : rr.substring(or);
-           return `${ro[xr]}${mr}`
+           const Kx = Ex ? Ex.metaStr ? `|${Ex.metaStr}` : "" : xx.substring(Hx);
+           return `${EH[rx]}${Kx}`
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11811-L11813` → after: `L11712-L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11712-L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11712-L11714) · [Before (L11811-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11811-L11813)

```diff
-     var Vo = or(43113),
-       Zo = or(40632),
-       Ro = or(42997);
+     var BH = Hx(43284),
+       oH = Hx(40830),
+       fH = Hx(43160);
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11820` → after: `L11721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11721) · [Before (L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11820)

```diff
-       return (0, Vo.c)(Yr.n[rr], Wr)
+       return (0, BH.c)(ix.o[xx], Ex)
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11824` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11725) · [Before (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11824)

```diff
-         this.oE = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.oE = rr, this.state = Wr, this.numSlots = or, this.items = new Array(this.numSlots) … [truncated]
+         this.Oh = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.Oh = xx, this.state = Ex, this.numSlots = Hx, this.items = new Array(this.numSlots) … [truncated]
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11839` → after: `L11740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11740) · [Before (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11839)

```diff
-               name: null !== (mr = Yr.n[rr]) && void 0 !== mr && mr.keepMetaInChest ? rr : this.oE.bloxd.getMetaInfo(rr).rootName,
+               name: null !== (Kx = ix.o[xx]) && void 0 !== Kx && Kx.keepMetaInChest ? xx : this.Oh.bloxd.getMetaInfo(xx).rootName,
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11844` → after: `L11745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11745) · [Before (L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11844)

```diff
-         return (0, jr.x)(or)
+         return (0, xE.y)(Hx)
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11850` → after: `L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11751) · [Before (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11850)

```diff
-           xr = or ? oo : mo,
+           rx = Hx ? KH : rH,
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11859-L11860` → after: `L11760-L11761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11760-L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11760-L11761) · [Before (L11859-L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11859-L11860)

```diff
-           rr.name = xr(rr.name, null === (Zr = this.oE.bloxd.wn.metadatas[rr.name]) || void 0 === Zr ? void 0 : Zr.meta);
-           if (xo(rr, void 0 !== this.oE.bloxd.wn.metadatas[rr.name] && this.oE.bloxd.getItemTypeObj(rr.name).stackable), !this.checkItem(rr)) {
+           xx.name = rx(xx.name, null === (Bx = this.Oh.bloxd.Xp.metadatas[xx.name]) || void 0 === Bx ? void 0 : Bx.meta);
+           if (vH(xx, void 0 !== this.Oh.bloxd.Xp.metadatas[xx.name] && this.Oh.bloxd.getItemTypeObj(xx.name).stackable), !this.checkItem(xx)) {
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11872` → after: `L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11773) · [Before (L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11872)

```diff
-             typeObj: this.oE.bloxd.getItemTypeObj(Wr)
+             typeObj: this.Oh.bloxd.getItemTypeObj(Ex)
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11882` → after: `L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11783) · [Before (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11882)

```diff
-           inventory: new no(this.oE, Eo(this.state.Txr, null), 0),
+           inventory: new pH(this.Oh, PH(this.state.rrx, null), 0),
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11885` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11786) · [Before (L11885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11885)

```diff
-         rr.oE = this.oE, rr.state.Txr = this.state.Txr, rr.numSlots = this.numSlots, rr._selectedSlotI = this._selectedSlotI, rr.items.length = this.items.length, Wr.length > this.items.length && (Wr.length = this.items.length);
+         xx.Oh = this.Oh, xx.state.rrx = this.state.rrx, xx.numSlots = this.numSlots, xx._selectedSlotI = this._selectedSlotI, xx.items.length = this.items.length, Ex.length > this.items.length && (Ex.length = this.items.length);
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11899` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11800) · [Before (L11899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11899)

```diff
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PW.c.length;
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sE.b.length;
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11906-L11907` → after: `L11807-L11808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11807-L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11807-L11808) · [Before (L11906-L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11906-L11907)

```diff
-           if (rr.typeObj.stackable && (0 === rr.amount || null === rr.amount)) return console.error(new Error(`Stackable object ${rr.name} is being picked up with amount ${rr.amount}. Nothing will be added to inventory.`).stack), or;
-           if (rr.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${rr.name} ${rr.amount}`).stack), or
+           if (xx.typeObj.stackable && (0 === xx.amount || null === xx.amount)) return console.error(new Error(`Stackable object ${xx.name} is being picked up with amount ${xx.amount}. Nothing will be added to inventory.`).stack), Hx;
+           if (xx.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${xx.name} ${xx.amount}`).stack), Hx
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11916-L11918` → after: `L11817-L11819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11817-L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11817-L11819) · [Before (L11916-L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11916-L11918)

```diff
-             if (Wr && (0, Zo.d)(Wr, rr)) {
-               if (Wr.amount <= 0 || null === Wr.amount) return console.error(new Error(`Found item with different amount type to current item ${rr.name} ${Wr.name} ${rr.amount} ${Wr.amount}`).stack), or;
-               if (Wr.amount + mr <= er.c.maxItemStackSize) return Wr.amount += mr, this.update(!0), {
+             if (Ex && (0, oH.c)(Ex, xx)) {
+               if (Ex.amount <= 0 || null === Ex.amount) return console.error(new Error(`Found item with different amount type to current item ${xx.name} ${Ex.name} ${xx.amount} ${Ex.amount}`).stack), Hx;
+               if (Ex.amount + Kx <= Ux.f.maxItemStackSize) return Ex.amount += Kx, this.update(!0), {
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11923-L11924` → after: `L11824-L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11824-L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11824-L11825) · [Before (L11923-L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11923-L11924)

```diff
-               if (Wr.amount < er.c.maxItemStackSize) {
-                 const rr = er.c.maxItemStackSize - Wr.amount;
+               if (Ex.amount < Ux.f.maxItemStackSize) {
+                 const xx = Ux.f.maxItemStackSize - Ex.amount;
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11932` → after: `L11833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11833) · [Before (L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11932)

```diff
-           const Zr = null === mr ? null : Math.min(mr, er.c.maxItemStackSize);
+           const Bx = null === Kx ? null : Math.min(Kx, Ux.f.maxItemStackSize);
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11943` → after: `L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11844) · [Before (L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11943)

```diff
-           mr -= Math.min(mr, er.c.maxItemStackSize)
+           Kx -= Math.min(Kx, Ux.f.maxItemStackSize)
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11956` → after: `L11857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11857) · [Before (L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11956)

```diff
-         return null !== this.items[rr] && (null === this.items[rr].amount ? this.items[rr] = null : (this.items[rr].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[rr].name} ${this.items[rr].amount}`)), this.items[rr].amount  … [truncated]
+         return null !== this.items[xx] && (null === this.items[xx].amount ? this.items[xx] = null : (this.items[xx].amount <= 0 && console.error(new Error(`Found item with amount less than or equal to zero ${this.items[xx].name} ${this.items[xx].amount}`)), this.items[xx].amount  … [truncated]
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11985` → after: `L11886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11886) · [Before (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11985)

```diff
-           const xr = this.oE.bloxd.getItemTypeObj(Wr);
+           const rx = this.Oh.bloxd.getItemTypeObj(Ex);
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L11997` → after: `L11898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11898) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L11997)

```diff
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.c.length;
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sE.b.length;
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12001` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11902) · [Before (L12001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12001)

```diff
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.c.length,
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sE.b.length,
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12007` → after: `L11908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11908) · [Before (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12007)

```diff
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - PW.c.length;
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length - sE.b.length;
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12025` → after: `L11926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11926) · [Before (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12025)

```diff
-         this.state.selectedItem = this.items[this._selectedSlotI], mr && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || rr : null === (Wr = (or = this.state).onInventoryUpdate) || void 0 === Wr || Wr.call(or, rr))
+         this.state.selectedItem = this.items[this._selectedSlotI], Kx && (this.updatesHeld ? this.heldUpdate = this.heldUpdate || xx : null === (Ex = (Hx = this.state).onInventoryUpdate) || void 0 === Ex || Ex.call(Hx, xx))
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12050` → after: `L11951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11951) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12050)

```diff
-               console.error(new Error(`Found item ${or.name} with amount ${or.amount}`).stack);
+               console.error(new Error(`Found item ${Hx.name} with amount ${Hx.amount}`).stack);
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12063` → after: `L11964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11964) · [Before (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12063)

```diff
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PW.c.length,
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sE.b.length,
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12071-L12073` → after: `L11972-L11974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11972-L11974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11972-L11974) · [Before (L12071-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12071-L12073)

```diff
-         if (!this.oE.bloxd.wn.metadatas[rr.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${rr.name}`).stack), !1;
-         const Wr = this.oE.bloxd.getItemTypeObj(rr.name);
-         return Wr.stackable && null === rr.amount ? (console.error(new Error(`Checked stackable item ${rr.name} with null amount`).stack), !1) : Wr.stackable || null === rr.amount ? Wr.stackable && rr.amount <= 0 ? (console.error(new Error(`Checked stackable item ${rr.name} with  … [truncated]
+         if (!this.Oh.bloxd.Xp.metadatas[xx.name]) return console.warn(new Error(`Checked item with unknown/outdated name ${xx.name}`).stack), !1;
+         const Ex = this.Oh.bloxd.getItemTypeObj(xx.name);
+         return Ex.stackable && null === xx.amount ? (console.error(new Error(`Checked stackable item ${xx.name} with null amount`).stack), !1) : Ex.stackable || null === xx.amount ? Ex.stackable && xx.amount <= 0 ? (console.error(new Error(`Checked stackable item ${xx.name} with  … [truncated]
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12080` → after: `L11981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11981) · [Before (L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12080)

```diff
-         mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jr.f;
+         Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE.i;
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12088` → after: `L11989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11989) · [Before (L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12088)

```diff
-         Txr: rr,
+         rrx: xx,
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12097` → after: `L11998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R11998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L11998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L11998) · [Before (L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12097)

```diff
-         this.callbacks = or, this.oE = void 0, this.playerInventory = void 0, this.oo = null, this.mo = null, this.xo = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.oE = rr, this.playerInventory = Wr
+         this.callbacks = Hx, this.Oh = void 0, this.playerInventory = void 0, this.NH = null, this.CH = null, this.sH = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.Oh = xx, this.playerInventory = Ex
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12100-L12101` → after: `L12001-L12002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12001-L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12001-L12002) · [Before (L12100-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12100-L12101)

```diff
-         let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jr.f;
-         this.loadOpenChestFromStr(rr, xr), this.chestOpenedWithExistingInventory(this.oo, Wr, or, mr)
+         let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xE.i;
+         this.loadOpenChestFromStr(xx, rx), this.chestOpenedWithExistingInventory(this.NH, Ex, Hx, Kx)
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12104` → after: `L12005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12005) · [Before (L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12104)

```diff
-         this.oo = rr, this.mo = Wr, this.xo = or, this.holdChestUpdates()
+         this.NH = xx, this.CH = Ex, this.sH = Hx, this.holdChestUpdates()
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12107` → after: `L12008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12008) · [Before (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12107)

```diff
-         this.oo = null, this.mo = null, this.xo = null
+         this.NH = null, this.CH = null, this.sH = null
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12110` → after: `L12011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12011) · [Before (L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12110)

```diff
-         this.playerInventory.loadFromString(xr), this.oo ? this.oo.loadFromString(rr) : this.chestOpened(rr, Wr, or, null, mr)
+         this.playerInventory.loadFromString(rx), this.NH ? this.NH.loadFromString(xx) : this.chestOpened(xx, Ex, Hx, null, Kx)
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12113` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12014) · [Before (L12113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12113)

```diff
-         return !(rr >= this.playerInventory.numSlots && !this.oo && !this.inCreative) && (rr < this.playerInventory.numSlots ? this.playerInventory.removeItem(rr, Wr) : this.oo ? this.oo.removeItem(rr - this.playerInventory.numSlots, Wr) : (console.assert(this.inCreative, "Must b … [truncated]
+         return !(xx >= this.playerInventory.numSlots && !this.NH && !this.inCreative) && (xx < this.playerInventory.numSlots ? this.playerInventory.removeItem(xx, Ex) : this.NH ? this.NH.removeItem(xx - this.playerInventory.numSlots, Ex) : (console.assert(this.inCreative, "Must b … [truncated]
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12116` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12017) · [Before (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12116)

```diff
-         if (!this.oo && !this.inCreative && (rr >= this.playerInventory.numSlots || Wr >= this.playerInventory.numSlots)) return !1;
+         if (!this.NH && !this.inCreative && (xx >= this.playerInventory.numSlots || Ex >= this.playerInventory.numSlots)) return !1;
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12121` → after: `L12022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12022) · [Before (L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12121)

```diff
-         if (Zr && mr && (0, lr.Fb)(mr.name) !== Zr || Vr && xr && (0, lr.Fb)(xr.name) !== Vr) return !1;
+         if (Bx && Kx && (0, tx.yb)(Kx.name) !== Bx || vx && rx && (0, tx.yb)(rx.name) !== vx) return !1;
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12123-L12124` → after: `L12024-L12025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12024-L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12024-L12025) · [Before (L12123-L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12123-L12124)

```diff
-           if ("Name Tag" === mr.name && mr.attributes.customAttributes.text && null === xr.amount && !er.c.nonRenameableItems.includes(xr.name)) return this.oE.bloxd.renameItem(xr, mr, or), this.setItemAtIdx(rr, xr), this.removeItem(Wr, 1), this.update(), !0;
-           if ("Name Tag" === xr.name && xr.attributes.customAttributes.text && null === mr.amount && !er.c.nonRenameableItems.includes(mr.name)) return this.oE.bloxd.renameItem(mr, xr, or), this.setItemAtIdx(Wr, mr), this.removeItem(rr, 1), this.update(), !0
+           if ("Name Tag" === Kx.name && Kx.attributes.customAttributes.text && null === rx.amount && !Ux.f.nonRenameableItems.includes(rx.name)) return this.Oh.bloxd.renameItem(rx, Kx, Hx), this.setItemAtIdx(xx, rx), this.removeItem(Ex, 1), this.update(), !0;
+           if ("Name Tag" === rx.name && rx.attributes.customAttributes.text && null === Kx.amount && !Ux.f.nonRenameableItems.includes(Kx.name)) return this.Oh.bloxd.renameItem(Kx, rx, Hx), this.setItemAtIdx(Ex, Kx), this.removeItem(xx, 1), this.update(), !0
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12129` → after: `L12030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12030) · [Before (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12129)

```diff
-         return this.inCreative && !this.oo && rr >= this.playerInventory.numSlots
+         return this.inCreative && !this.NH && xx >= this.playerInventory.numSlots
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12132` → after: `L12033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12033) · [Before (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12132)

```diff
-         if (!this.oo && !this.inCreative && (rr >= this.playerInventory.numSlots || Wr >= this.playerInventory.numSlots)) return !1;
+         if (!this.NH && !this.inCreative && (xx >= this.playerInventory.numSlots || Ex >= this.playerInventory.numSlots)) return !1;
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12137` → after: `L12038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12038) · [Before (L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12137)

```diff
-         if (xr && (!(0, Zo.d)(mr, xr) || xr.amount + or > er.c.maxItemStackSize)) return !1;
+         if (rx && (!(0, oH.c)(Kx, rx) || rx.amount + Hx > Ux.f.maxItemStackSize)) return !1;
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12139` → after: `L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12040) · [Before (L12139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12139)

```diff
-         if (mr.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${mr.name} with amount ${mr.amount}`).stack), !1;
+         if (Kx.amount <= 0) return console.error(new Error(`movePosWithAmt found item ${Kx.name} with amount ${Kx.amount}`).stack), !1;
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12142` → after: `L12043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12043) · [Before (L12142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12142)

```diff
-         if (Vr && (0, lr.Fb)(mr.name) !== Vr) return !1;
+         if (vx && (0, tx.yb)(Kx.name) !== vx) return !1;
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12155` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12056) · [Before (L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12155)

```diff
-         if (null !== Vr.amount && Vr.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${Vr.name} with amount ${Vr.amount}`).stack), xr;
+         if (null !== vx.amount && vx.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${vx.name} with amount ${vx.amount}`).stack), rx;
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12163` → after: `L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12064) · [Before (L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12163)

```diff
-             if (rr && (0, Zo.d)(rr, Vr)) {
+             if (xx && (0, oH.c)(xx, vx)) {
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12165` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12066) · [Before (L12165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12165)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${rr.name} with amount ${rr.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${xx.name} with amount ${xx.amount}`).stack);
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L12169` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/121.js#L12070) · [Before (L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/121.js#L12169)

```diff
-               if (rr.amount + dr <= er.c.maxItemStackSize) return rr.amount += dr, Vr.amount -= dr, Vr.amount <= 0 && (this.setItemAtIdx(or, null), Vr.amount < 0 && !(this.inCreative && !this.oo && or >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (xx.amount + ox <= Ux.f.maxItemStackSize) return xx.amount += ox, vx.amount -= ox, vx.amount <= 0 && (this.setItemAtIdx(Hx, null), vx.amount < 0 && !(this.inCreative && !this.NH && Hx >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```
