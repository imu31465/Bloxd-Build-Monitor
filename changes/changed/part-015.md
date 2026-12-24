# Changed — Bundle Modifications Report (Part 015 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `15 / 84` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 50. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L906-L911` → after: `L730-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L730-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L730-L764) · [Before (L906-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L906-L911)

```diff
-     function vV(VV, GV, FV) {
-       return void 0 === EV(VV.name) ? (0, iV.I)(VV.url(), GV, FV) : (0, iV.I)(VV.url(), GV, {
-         ...FV,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, KV.n)(VV.url()), FV.onDownloaded?.()
+     function ji(ii) {
+       const {
+         hooks: ui,
+         moduleCodes: Ui,
+         reads: Si
+       } = ii;
+       return Array.from(ii.variantFlags, ((ii, Pi) => {
+         const Di = Pi * Wi,
+           si = Ui[Ri + Pi];
+         return {
+           key: Ti(Pi),
+           hooks: {
+             vertex: ti(ui[Di]),
+             surface: ti(ui[Di + 1]),
+             light: ti(ui[Di + 2])
+           },
+ ... (19 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L913-L922` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L766) · [Before (L913-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L913-L922)

```diff
-       })
-     }
-     async function SV(VV, GV, FV, lV) {
-       const fV = ZV(VV);
-       if (null === fV) return null;
-       try {
-         return await (0, iV.ab)(fV, ((VV, kV, iV) => aV(fV, GV, VV, kV, iV, FV, lV)))
-       } catch (KV) {
-         return console.warn(`${(0,kV.g)(KV)}: loading ${VV.url().href} instead`), null
-       }
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202];
+ export const ids = [202, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L4-L426) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   10393: (VV, GV, FV) => {
+   41544: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       CAPPED_COUNTS_VISIT_CAP: () => Wi,
+       reportCappedWasmFailure: () => Gi,
+       reportUncappedWasmFailure: () => li,
+       reportWasmCrash: () => Ri,
+       reportWasmFailure: () => mi
+     });
+     var ei = Ui(2396);
+ 
+     function Ri(ii) {
+       (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
+     }
+     const Wi = ei.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function mi(ii, ui, Ui, Ri) {
+ ... (407 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L7` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L429-L431) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/202.js#L7)

```diff
-       shaderPackTextures: () => KV
+       f: () => Ii,
+       h: () => vi,
+       j: () => Wi
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L9-L11` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L433-L434) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/202.js#L9-L11)

```diff
-     var kV = FV(8124);
-     let iV = null,
-       lV = null;
+     var ei = Ui(3409);
+     let Ri = null;
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L14-L21` → after: `L437-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L437-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L437-L499) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/202.js#L14-L21)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
-       })), lV
+       if (null === Ri) {
+         const ii = (0, ei.j)((ii => {
+           ii()
+         }));
+         Ri = {
+           core: ii,
+           optional: ii
+         }
+       }
+     }
+ 
+     function mi(ii) {
+       return (0, ei.j)((ui => {
+         const Ui = () => {
+           ui()
+         };
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L25-L26` → after: `L503-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L503-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L503-L538) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/202.js#L25-L26)

```diff
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
+       return null !== Ri
+     }
+   },
+   10615: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(3395);
+     const Ri = {
+       bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
+       bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
+       bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
+       bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
+       bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
+       bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
+       bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [202, 203, 207];
+ export const ids = [203];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L22` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L4-L7) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L4-L22)

```diff
-   10411: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       forgetOwnShaderPack: () => OV,
-       forgetShaderPackActiveHint: () => UV,
-       isOtherApiVersion: () => BV,
-       isShaderPackActive: () => pV,
-       loadOwnShaderPack: () => oV,
-       pageShaderPackValidationVersion: () => mV,
-       reconcileStoredShaderPackHint: () => CV,
-       removeShaderPack: () => TV,
-       removeShaderPackIf: () => cV,
-       replaceShaderPack: () => tV,
-       restoreOwnShaderPack: () => wV,
-       saveShaderPack: () => gV,
-       shaderPackNeedsCheck: () => DV,
-       storedPackOutcome: () => aV,
- ... (3 more removed lines; see GitHub link above)
+   44031: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => li,
+       c: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L24-L177` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L9-L19) · [Before (L24-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L24-L177)

```diff
-     var kV = FV(8124),
-       iV = FV(8120),
-       lV = FV(36),
-       fV = FV(5868),
-       KV = FV(1114),
-       yV = FV(5822),
-       IV = FV(10419),
-       dV = FV(10393);
-     const XV = "shaderPackOwn";
-     let MV = null;
- 
-     function LV(VV, GV, FV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, kV.v)(VV.files),
-         validation: GV,
- ... (138 more removed lines; see GitHub link above)
+     var ei = Ui(41566),
+       Ri = Ui(44040),
+       Wi = Ui(6256),
+       mi = Ui(3144);
+ 
+     function li() {
+       (0, mi.i)() && (0, ei.j)()
+     }
+ 
+     function Gi() {
+       (0, Wi.i)() && (0, Ri.h)()
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L180` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L22) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L180)

```diff
-   10393: (VV, GV, FV) => {
+   44055: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L183` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L25) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L183)

```diff
-       shaderPackTextures: () => KV
+       f: () => vi
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L185` → after: `L27-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L27-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L27-L65) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L185)

```diff
-     var kV = FV(8124);
+     var ei = Ui(44058),
+       Ri = Ui(44012),
+       Wi = Ui(7160),
+       mi = Ui(1004),
+       li = Ui(41820),
+       Gi = Ui(44031);
+     async function Ii(ii, ui) {
+       return await Promise.all([(0, Wi.g)(void 0, !0), (0, mi.i)()]), (0, Gi.b)(), (0, Gi.c)(), (0, ei.o)(ii, Ri.f, {
+         ...ui,
+         memoryMaximumBytes: (0, li.r)()
+       })
+     }
+     async function vi() {
+       return await (0, Wi.g)(void 0, !0), (0, ei.s)((0, li.r)())
+     }
+   },
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L187-L196` → after: `L67-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L67-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L67-L452) · [Before (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L187-L196)

```diff
-       lV = null;
- 
-     function fV() {
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       vi = !1;
+     const Si = new Map,
+       Pi = new Map;
+     let Di = null;
+ 
+     function Zi(ii) {
+       const ui = ui => ii.filter((ii => Si.get(ii)?.state === ui)).length,
+         Ui = ui("compiled");
+       return Ui > 0 && Ui === ii.length ? "compiled" : Ui + ui("compiling") > 0 ? "compiling" : "none"
+     }
+ 
+     function Xi() {
+       return Di ?? Zi([...Si.keys()])
+     }
+ 
+     function Qi(ii, ui, Ui) {
+ ... (370 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L199-L202` → after: `L455-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L455-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L455-L922) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/203.js#L199-L202)

```diff
- 
-     function KV() {
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
+   },
+   44046: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Si,
+       h: () => Xi,
+       k: () => Di,
+       n: () => Pi,
+       q: () => Qi
+     });
+     const ei = "bloxd-wasmDownloaded",
+       Ri = "bloxd-wasmFilled",
+       Wi = 12;
+ 
+     function mi(ii) {
+       return ii.pathname.slice(ii.pathname.lastIndexOf("/") + 1)
+     }
+ ... (452 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   13126: (VV, GV, FV) => {
+   10630: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L7-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L7) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L7-L12)

```diff
-       f: () => yV,
-       i: () => fV,
-       m: () => dV,
-       p: () => XV,
-       t: () => LV,
-       v: () => MV
+       shaderPackTextures: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L14-L3341` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L9-L11) · [Before (L14-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L14-L3341)

```diff
-     var kV = FV(948),
-       iV = FV(7126);
- 
-     function lV(VV) {
-       return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function fV(VV) {
-       return "object" === typeof VV && null !== VV ? VV.code : void 0
-     }
-     const KV = new Set([kV.e.failedConnectionArgs.code, kV.e.failedConnectionArgs2.code, kV.e.failedConnectionArgs4.code, kV.e.failedConnectionArgs5.code]);
- 
-     function yV(VV) {
-       return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
-     }
-     let IV = 0;
- ... (3312 more removed lines; see GitHub link above)
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3344-L3784` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L14) · [Before (L3344-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L3344-L3784)

```diff
-       const VV = (0, IV.u)(),
-         GV = null === VV ? void 0 : function(VV) {
-           return "adreno_6" === VV ? (0, XV.g)() ? .1 : 1 : "adreno_7" === VV ? .1 : void 0
-         }(VV);
-       return void 0 !== GV && function() {
-         const VV = dV.j.getItem(MV);
-         if ("number" === typeof VV && VV >= 0 && VV < 1) return VV;
-         const GV = Math.random();
-         return dV.j.setItem(MV, GV), GV
-       }() >= GV
-     }
-     var jV = FV(7867),
-       RV = FV(41852),
-       eV = FV(41860),
-       gV = FV(10397);
- 
- ... (425 more removed lines; see GitHub link above)
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3786` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L16-L18) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L3786)

```diff
-           texture: FV
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3788-L4315` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L20-L21) · [Before (L3788-L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L3788-L4315)

```diff
-         KV[2 * GV] = FV.width, KV[2 * GV + 1] = FV.height
-       }));
-       return {
-         handOver: {
-           names: fV.map((VV => {
-             let {
-               name: GV
-             } = VV;
-             return GV
-           })),
-           textures: fV.map((VV => {
-             let {
-               texture: GV
-             } = VV;
-             return GV.pixels
-           })),
- ... (512 more removed lines; see GitHub link above)
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+       })), Wi
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4319-L4323` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L25) · [Before (L4319-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/204.js#L4319-L4323)

```diff
-       const VV = new Uint8Array(XV * XV * 4);
-       for (let GV = 0; GV < VV.length; GV++) {
-         let FV = GV ^ GV >>> 16;
-         FV = Math.imul(FV, 2146121005), FV ^= FV >>> 15, FV = Math.imul(FV, 2221713035), VV[GV] = (FV ^ FV >>> 16) >>> 24
-       }
+       if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205];
+ export const ids = [204, 205, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L4-L180) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   10397: (VV, GV, FV) => {
+   10652: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       forgetOwnShaderPack: () => Oi,
+       forgetShaderPackActiveHint: () => fi,
+       isOtherApiVersion: () => ni,
+       isShaderPackActive: () => ki,
+       loadOwnShaderPack: () => si,
+       pageShaderPackValidationVersion: () => Vi,
+       reconcileStoredShaderPackHint: () => Ei,
+       removeShaderPack: () => gi,
+       removeShaderPackIf: () => ri,
+       replaceShaderPack: () => ti,
+       restoreOwnShaderPack: () => di,
+       saveShaderPack: () => zi,
+       shaderPackNeedsCheck: () => Hi,
+       storedPackOutcome: () => ji,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L9` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L182-L183) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/205.js#L6-L9)

```diff
-       d: () => pV,
-       g: () => aV,
-       i: () => AV,
-       l: () => qV
+       b: () => mi,
+       shaderPackTextures: () => li
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L11-L33` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L185-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L185-L201) · [Before (L11-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/205.js#L11-L33)

```diff
-     var kV = FV(5888);
-     const iV = 8,
-       lV = 3,
-       fV = 1,
-       KV = 2,
-       yV = 4,
-       IV = 8,
-       dV = 16,
-       XV = 32,
-       MV = 64,
-       LV = 128,
-       jV = 256,
-       RV = 512,
-       eV = 1024,
-       gV = 2048,
-       YV = 16384,
- ... (7 more removed lines; see GitHub link above)
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
+ 
+     function mi() {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
+         } = ii;
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+       })), Wi
+     }
+ 
+     function li() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L8` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L4-L12) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L4-L8)

```diff
-   54396: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       compilePagePack: () => dV,
-       prefetchCompiler: () => yV,
-       reconcileHint: () => IV
+   13429: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       h: () => Gi,
+       k: () => mi,
+       l: () => vi,
+       m: () => Si,
+       p: () => Di,
+       r: () => Pi
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L10-L14` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L14-L29) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L10-L14)

```diff
-     var kV = FV(10375),
-       iV = FV(10411),
-       lV = FV(10393),
-       fV = FV(10405),
-       KV = FV(10409);
+     var ei = Ui(914),
+       Ri = Ui(7387);
+ 
+     function Wi(ii) {
+       return mi(ii) === ei.d.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function mi(ii) {
+       return "object" === typeof ii && null !== ii ? ii.code : void 0
+     }
+     const li = new Set([ei.d.failedConnectionArgs.code, ei.d.failedConnectionArgs2.code, ei.d.failedConnectionArgs4.code, ei.d.failedConnectionArgs5.code]);
+ 
+     function Gi(ii) {
+       return "refused" === (null === ii || void 0 === ii ? void 0 : ii.at) && li.has(ii.code)
+     }
+     let Ii = 0;
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L17` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L32) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L17)

```diff
-       (0, kV.loadPageShaderPackCompiler)()
+       return Ii++, 1 === Ii ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L19-L21` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L34-L37) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L19-L21)

```diff
-     async function IV() {
-       const VV = await (0, kV.loadPageShaderPackCompiler)();
-       await (VV ? (0, iV.reconcileStoredShaderPackHint)(VV) : (0, iV.forgetShaderPackActiveHint)())
+ 
+     function Si(ii) {
+       var ui;
+       return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L23` → after: `L39-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L39-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L39-L166) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L23)

```diff
-     async function dV(VV) {
+ 
+     function Pi(ii) {
+       return "notWhitelisted" === ii ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Di = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   41878: (ii, ui, Ui) => {
+     function ei(ii) {
+       return String(ii).replace(/\d/g, (ii => String.fromCharCode(97 + Number(ii))))
+     }
+     Ui.d(ui, {
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L25-L44` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L168-L176) · [Before (L25-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L25-L44)

```diff
-       const FV = await (0, kV.loadPageShaderPackCompiler)();
-       if (!FV) return {
-         status: "none"
-       };
-       const yV = await (0, KV.withCurrentPreset)(VV, FV);
-       let IV = null;
-       const dV = () => IV ??= FV.eW((0, iV.storedShaderPackFiles)(yV), (0, lV.shaderPackTextures)()),
-         XV = await (0, fV.e)(yV, FV, dV),
-         MV = (0, iV.storedPackOutcome)(XV, FV);
-       if ("none" === MV.kind || void 0 !== (null === (GV = VV.validation) || void 0 === GV ? void 0 : GV.failedInGame)) return {
-         status: "none"
-       };
-       const LV = dV();
-       if ("blocked" === MV.kind) return {
-         status: "blocked",
-         messageKey: MV.messageKey,
- ... (4 more removed lines; see GitHub link above)
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Wi = null !== (ui = Object.keys(ei.d).find((ui => ei.d[ui].code === ii))) && void 0 !== ui ? ui : null;
+       if (null === Wi) return {
+         code: ii,
+         name: Wi,
+         reason: null !== Ui && void 0 !== Ui ? Ui : `${mi}\nCode: ${ii}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
```

#### 7. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L47-L49` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L179-L181) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L47-L49)

```diff
-         name: jV,
-         keepCircleShadows: RV
-       } = XV.manifest, eV = (0, KV.shippedPresetOf)(XV);
+         text: li,
+         canReconnect: Ii = !1
+       } = ei.d[Wi], vi = ii === ei.d.outdatedVersion.code || ii === ei.d.loadRecaptchaError.code;
```

#### 8. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L51-L60` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L183-L188) · [Before (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L51-L60)

```diff
-         status: "active",
-         pack: {
-           name: jV,
-           variants: LV.variants,
-           keepCircleShadows: !0 === RV,
-           ...eV && {
-             preset: eV,
-             presetCopy: XV
-           }
-         }
+         code: ii,
+         name: Wi,
+         reason: "" !== li ? li : null !== Ui && void 0 !== Ui ? Ui : ii === ei.d.gameOrPluginKick.code ? Gi : `Code: ${ii}`,
+         canReconnect: Ii,
+         automaticallyReconnect: (0, Ri.r)(ii),
+         requiresRefresh: vi
```

#### 9. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L64` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L192) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L64)

```diff
-   10405: (VV, GV, FV) => {
+   41884: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L66-L68` → after: `L194-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L194-L199) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L66-L68)

```diff
-       b: () => dV,
-       e: () => LV,
-       h: () => XV
+       d: () => ei,
+       f: () => vi,
+       h: () => mi,
+       i: () => Ri,
+       l: () => li,
+       m: () => Ii
```

#### 11. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L70-L76` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L201-L210) · [Before (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L70-L76)

```diff
-     var kV = FV(5868),
-       iV = FV(10409),
-       lV = FV(10411),
-       fV = FV(10393),
-       KV = FV(817);
-     const yV = 100,
-       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     class ei extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function Ri(ii) {
+       return ii instanceof RangeError && /call stack/i.test(ii.message) || ii instanceof Error && "InternalError" === ii.name && /recursion/i.test(ii.message)
+     }
+     const Wi = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
```

#### 12. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L80-L89` → after: `L214-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L214-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L214-L273) · [Before (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L80-L89)

```diff
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
-         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
-       return kV ? {
-         forWarnings: kV,
-         errors: FV,
-         warnings: []
-       } : {
-         forWarnings: kV,
-         errors: VV.errors,
-         warnings: FV
+       return ii instanceof WebAssembly.RuntimeError || ii instanceof ei || Ri(ii) && Wi.test(null !== (ui = ii.stack) && void 0 !== ui ? ui : "")
+     }
+ 
+     function li(ii, ui) {
+       if (mi(ii)) throw ii;
+       console.error(ui, ii)
+     }
+ 
+     function Gi(ii, ui, Ui, Ri, Wi) {
+       if (ui % Ri !== 0 || ui + Ui > ii.byteLength) throw new ei(`${Wi}: ${Ui} bytes at ${ui}, ${Ri}-aligned, outside ${ii.byteLength} bytes of memory`)
+     }
+ 
+     function Ii(ii, ui, Ui, ei, Ri) {
+       return 0 === Ui ? null : (Gi(ui, Ui, ei * ii.BYTES_PER_ELEMENT, ii.BYTES_PER_ELEMENT, Ri), new ii(ui, Ui, ei))
+     }
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L93-L95` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L277-L286) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L93-L95)

```diff
-     function XV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
+     function vi() {
+       if (null === mi) {
+         const ii = Wi();
+         mi = ii, ii.then((ui => {
+           mi === ii && (li = ui)
+         }), (() => {
+           mi === ii && (mi = null)
+         }))
+       }
+       return mi
```

#### 14. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L97-L115` → after: `L288-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L288-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L288-L321) · [Before (L97-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L97-L115)

```diff
-     async function MV(VV, GV, FV, iV) {
-       if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
-       const lV = await
-       function(VV) {
-         return (0, KV.b)(VV, "validate the shader pack")
-       }(iV);
-       if (!lV) return null;
-       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
-       const fV = await async function(VV) {
-         try {
-           return await VV.requestDevice()
-         } catch (GV) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", GV), null
-         }
-       }(lV);
-       if (!fV) return null;
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Si() {
+       vi().catch((() => {}))
+     }
+ 
+     function Pi() {
+       Gi.resolve()
+     }
+ 
+     function Di(ii, ui, Ui, ei) {
+       if (null === ii) return {
+         errorKind: ui,
+         fingerprint: Ri,
+         dedupe: `${ui}|${ei}`
+       };
+       const {
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L118-L139` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L324-L326) · [Before (L118-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L118-L139)

```diff
-         const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
-           GV.pushErrorScope("validation");
-           const kV = GV.createShaderModule({
-               code: FV.code
-             }),
-             iV = GV.popErrorScope(),
-             {
-               messages: lV
-             } = await kV.getCompilationInfo(),
-             fV = lV.filter((VV => "error" === VV.type)).map((GV => VV.mapValidationMessage(FV, GV))),
-             KV = await iV;
-           KV && 0 === fV.length && fV.push({
-             file: null,
-             line: 0,
-             message: KV.message,
-             variants: [FV.key]
- ... (6 more removed lines; see GitHub link above)
+         return Di(await Promise.race([vi(), Wi, Gi.promise]), ii, ui, Ui)
+       } catch {
+         return Di(null, ii, ui, Ui)
```

#### 16. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L141` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L328) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L141)

```diff
-         fV.destroy()
+         clearTimeout(Ri)
```

#### 17. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L144` → after: `L331-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L331-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L331-L500) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L144)

```diff
-     async function LV(VV, GV) {
+   },
+   41858: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       BUILT_IN_ANIMATIONS_SITE: () => Yu,
+       CAMERA_DIRECTOR_SITE: () => qu,
+       CORE_ERRORS_SITE: () => Gu,
+       EVENT_OVERFLOW_SITE: () => zu,
+       FIRST_VIEW_SITE: () => Ou,
+       GraphicsLostError: () => nU,
+       HIDDEN_KILL_RETRY_WORDS: () => je,
+       HIDDEN_RESTORE_FALLBACK_WORDS: () => ke,
+       JOIN_SITE: () => vu,
+       LEAVE_SITE: () => Su,
+       MAIN_THREAD_SITE: () => tu,
+       MODEL_FEED_SITE: () => Pu,
+       MODEL_POOL_SITE: () => Du,
+ ... (154 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L146-L153` → after: `L502-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L502-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L502-L898) · [Before (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L146-L153)

```diff
-       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
-       if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
-       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
-       if (!IV) return VV;
-       const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
-         XV = {
-           ...VV,
-           validation: dV ? IV : {
+       if (ii !== ti.Z.CameraCmdBad) return;
+       const Ri = 65535 & ui,
+         Wi = ui >>> 16;
+       return {
+         lastErrorDetail: `${null!==(Ui=Fi.get(Ri))&&void 0!==Ui?Ui:`cmd_${Ri}`}:${null!==(ei=xi.get(Wi))&&void 0!==ei?ei:`kind_${Wi}`}`
+       }
+     }
+     var Ai = Ui(41921),
+       Mi = Ui(41929),
+       bi = Ui(41840),
+       Ji = Ui(3390),
+       wi = Ui(3395),
+       Bi = Ui(41962),
+       Li = Ui(41903),
+       Ci = Ui(41984),
+       iu = Ui(41995),
+ ... (381 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L155` → after: `L900-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L900-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L900-L1043) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L155)

```diff
-             fromRecheck: !0
+             ...ji
+           };
+         if ((0, Ti.y)(Si, Pi) && (0, vi.g)(), (0, Ti.v)(Si, Pi)) {
+           const ii = (0, Ti.Q)(Si, Pi, Ti.c);
+           null !== ii && (0, vi.d)(ii);
+           const ui = (0, Ti.Q)(Si, Pi, Ti.f);
+           null !== ui && (0, vi.f)(ui), SU((() => {
+             console.info(`${lu} coreError ${Xi}: ${gi} (not sent: a session's underwater twins note, no failure)`, Hi);
+             const ii = (0, Ti.U)(Si, Pi);
+             null !== ii && (0, mi.R)({
+               path: ii,
+               atMs: performance.now()
+             })
+           }))
+         } else null !== Qi && (0, Ti.J)(Qi) ? SU((() => {
+           console.warn(`${lu} coreError ${Xi}: ${gi} (not sent: the session's render warnings of its kind went)`, Hi)
+ ... (128 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L157-L158` → after: `L1045-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1045-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L1045-L1048) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L157-L158)

```diff
-         };
-       return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
+         },
+         error: ii.error,
+         screen: Pi ? HU("graphicsLost") : void 0 !== mi ? HU("memory") : void 0
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L163-L168` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L1074-L1076) · [Before (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/206.js#L163-L168)

```diff
-         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === GV.length,
-         errors: GV.slice(0, yV),
-         moreErrors: Math.max(0, GV.length - yV),
-         offInStrict: FV.offInStrict,
-         warnings: FV.warnings
+         text: ui && "noContext" === ii ? (0, uu.q)(ii, Ui) : ei,
+         reload: "general:tryAgain" === ei.confirm,
+         stillBlocked: Ri
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/207.js#L4-L245) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   10411: (VV, GV, FV) => {
+   10636: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ki,
+       e: () => ji,
+       f: () => qi,
+       h: () => Ti
+     });
+     var ei = Ui(6185);
+     const Ri = 8,
+       Wi = 3,
+       mi = 1,
+       li = 2,
+       Gi = 4,
+       Ii = 8,
+       vi = 16,
+       Si = 32,
+ ... (226 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L6-L22` → after: `L247-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L247-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/207.js#L247-L278) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/207.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => OV,
-       forgetShaderPackActiveHint: () => UV,
-       isOtherApiVersion: () => BV,
-       isShaderPackActive: () => pV,
-       loadOwnShaderPack: () => oV,
-       pageShaderPackValidationVersion: () => mV,
-       reconcileStoredShaderPackHint: () => CV,
-       removeShaderPack: () => TV,
-       removeShaderPackIf: () => cV,
-       replaceShaderPack: () => tV,
-       restoreOwnShaderPack: () => wV,
-       saveShaderPack: () => gV,
-       shaderPackNeedsCheck: () => DV,
-       storedPackOutcome: () => aV,
-       storedShaderPackFiles: () => jV,
-       switchShaderPack: () => YV,
- ... (1 more removed lines; see GitHub link above)
+       SHADER_PACK_BUILT_IN_PRESETS: () => Ri.b,
+       SHADER_PACK_INPUTS_BINDING: () => mi.b,
+       SHADER_PACK_INPUTS_GROUP: () => mi.d,
+       SHADER_PACK_INPUTS_SIZE: () => mi.e,
+       SHADER_PACK_INPUTS_VAR: () => mi.h,
+       SHADER_PACK_MODES: () => mi.l,
+       SHADER_PACK_NOISE_BINDINGS: () => mi.o,
+       SHADER_PACK_NOISE_SIZE: () => mi.s,
+       SHADER_PACK_PROGRAMS: () => ei.e,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => mi.t,
+       SHADER_PACK_SKY_BINDINGS: () => mi.x,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => mi.A,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => mi.E,
+       SHADER_PACK_TEXTURES_BINDING: () => mi.F,
+       SKY_ACCESSOR: () => ei.h,
+       SKY_DEFAULT_ACCESSOR: () => ei.k,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L24-L178` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/207.js#L280-L283) · [Before (L24-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/207.js#L24-L178)

```diff
-     var kV = FV(8124),
-       iV = FV(8120),
-       lV = FV(36),
-       fV = FV(5868),
-       KV = FV(1114),
-       yV = FV(5822),
-       IV = FV(10419),
-       dV = FV(10393);
-     const XV = "shaderPackOwn";
-     let MV = null;
- 
-     function LV(VV, GV, FV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, kV.v)(VV.files),
-         validation: GV,
- ... (139 more removed lines; see GitHub link above)
+     var ei = Ui(6185),
+       Ri = Ui(6183),
+       Wi = Ui(10636),
+       mi = Ui(41954)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L374` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L4-L8) · [Before (L4-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L4-L374)

```diff
-   13017: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV
-     });
-     var kV = FV(21),
-       iV = FV(1565),
-       lV = FV(10440),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       let {
-         note: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, iV.D)(), {
- ... (355 more removed lines; see GitHub link above)
+   54673: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       compilePagePack: () => vi,
+       prefetchCompiler: () => Gi,
+       reconcileHint: () => Ii
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L376-L534` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L10-L14) · [Before (L376-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L376-L534)

```diff
- 
-     function LG(VV) {
-       let {
-         id: GV,
-         slot: FV,
-         icon: kV,
-         label: lV,
-         hidden: fV,
-         className: KV,
-         face: IV
-       } = VV;
-       const dV = (0, iV.useRef)(null);
-       return (0, iV.useLayoutEffect)((() => {
-         IV && dV.current && (0, dG.r)(dV.current, IV)
-       }), [IV]), (0, OV.jsxs)("div", {
-         className: yV()("TouchKeyHit", `TouchSlot${FV}`, KV, {
- ... (143 more removed lines; see GitHub link above)
+     var ei = Ui(10607),
+       Ri = Ui(10652),
+       Wi = Ui(10630),
+       mi = Ui(10641),
+       li = Ui(10646);
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L537-L582` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L17) · [Before (L537-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L537-L582)

```diff
-       return (0, OV.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, OV.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, OV.jsx)("div", {
-             className: "SocialBar",
-             children: (0, OV.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, OV.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, OV.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, OV.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, OV.jsx)("div", {
-                       className: "CondensedSectionValue",
- ... (30 more removed lines; see GitHub link above)
+       (0, ei.loadPageShaderPackCompiler)()
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L584-L647` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L19-L21) · [Before (L584-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L584-L647)

```diff
-     const oG = [{
-       icon: "person-running",
-       labelKey: "hudLayout:previewEffectSpeed",
-       level: 2,
-       leftMs: 45e3
-     }, {
-       icon: "angles-up",
-       labelKey: "hudLayout:previewEffectJump",
-       level: 1,
-       leftMs: 9e4
-     }, {
-       icon: "paw",
-       labelKey: "hudLayout:previewEffectBunnyHop",
-       level: 3,
-       leftMs: null
-     }];
- ... (48 more removed lines; see GitHub link above)
+     async function Ii() {
+       const ii = await (0, ei.loadPageShaderPackCompiler)();
+       await (ii ? (0, Ri.reconcileStoredShaderPackHint)(ii) : (0, Ri.forgetShaderPackActiveHint)())
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L649-L671` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L23-L27) · [Before (L649-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L649-L671)

```diff
-     var tG = FV(6920),
-       qG = FV(6669);
-     const AG = {
-         J: "JumpKey",
-         C: "CrouchKey"
-       },
-       TG = {
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
-         }
-       },
- ... (7 more removed lines; see GitHub link above)
+     async function vi(ii) {
+       var ui;
+       const Ui = await (0, ei.loadPageShaderPackCompiler)();
+       if (!Ui) return {
+         status: "none"
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L673-L1063` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L29) · [Before (L673-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L673-L1063)

```diff
- 
-     function aG(VV) {
-       let {
-         presence: GV,
-         portraitPhone: FV,
-         hidden: iV,
-         actionButtons: lV,
-         joystickFixed: fV,
-         keysAbove: KV,
-         auraBar: dV,
-         moved: XV,
-         newHud: LV = !1
-       } = VV;
-       const {
-         t: jV
-       } = (0, kV.D)(), {
- ... (375 more removed lines; see GitHub link above)
+       const Gi = await (0, li.withCurrentPreset)(ii, Ui);
```

#### 7. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1065-L1260` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L31-L35) · [Before (L1065-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1065-L1260)

```diff
-       const IV = () => {
-           yV !== (0 === lV.size) && (yV = 0 === lV.size, null === kV || void 0 === kV || kV(yV))
-         },
-         dV = VV => {
-           const GV = VV.cloneNode(!0);
-           if ("LINK" === GV.tagName) {
-             lV.add(GV);
-             const VV = () => {
-               lV.delete(GV), IV()
-             };
-             GV.addEventListener("load", VV), GV.addEventListener("error", VV), FV && GV.addEventListener("load", FV)
-           }
-           return GV
-         },
-         XV = () => {
-           const kV = function(VV) {
- ... (180 more removed lines; see GitHub link above)
+       const vi = () => Ii ??= Ui.JF((0, Ri.storedShaderPackFiles)(Gi), (0, Wi.shaderPackTextures)()),
+         Si = await (0, mi.g)(Gi, Ui, vi),
+         Pi = (0, Ri.storedPackOutcome)(Si, Ui);
+       if ("none" === Pi.kind || void 0 !== (null === (ui = ii.validation) || void 0 === ui ? void 0 : ui.failedInGame)) return {
+         status: "none"
```

#### 8. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1262-L1326` → after: `L37-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L37-L49) · [Before (L1262-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1262-L1326)

```diff
- 
-     function XF(VV) {
-       let {
-         preview: GV,
-         stageRef: FV,
-         ringRef: kV,
-         centreLineRef: lV,
-         snapCentre: fV,
-         ready: KV,
-         measure: yV,
-         k: IV,
-         viewport: dV,
-         boxes: XV,
-         pieces: MV,
-         selected: LV,
-         insets: jV,
- ... (49 more removed lines; see GitHub link above)
+       const Di = vi();
+       if ("blocked" === Pi.kind) return {
+         status: "blocked",
+         messageKey: Pi.messageKey,
+         variants: 0 === Di.errors.length ? Di.variants : null
+       };
+       if (Di.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Di.errors), {
+         status: "none"
+       };
+       const {
+         name: Zi,
+         keepCircleShadows: Xi
+       } = Si.manifest, Qi = (0, li.shippedPresetOf)(Si);
```

#### 9. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1328-L1464` → after: `L51-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L51-L58) · [Before (L1328-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1328-L1464)

```diff
-         busy: OV,
-         handlers: {
-           onPointerDown: VV => {
-             var GV;
-             if (!KV || oV.current || !VV.target.closest(".HudPreviewHandle")) return;
-             const kV = FV.current.getBoundingClientRect(),
-               iV = {
-                 x: (VV.clientX - kV.left) / IV,
-                 y: (VV.clientY - kV.top) / IV
-               },
-               lV = (0, NV.C)(iV, MV, GF / IV),
-               fV = null !== LV ? uV.m.get(LV) : void 0,
-               yV = void 0 !== fV && null !== (0, NV.C)(iV, MV.filter((VV => {
-                 let {
-                   id: GV
-                 } = VV;
- ... (121 more removed lines; see GitHub link above)
+         status: "active",
+         pack: {
+           name: Zi,
+           variants: Di.variants,
+           keepCircleShadows: !0 === Xi,
+           ...Qi && {
+             preset: Qi,
+             presetCopy: Si
```

#### 10. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1469-L1484` → after: `L63-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L63-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L63-L76) · [Before (L1469-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1469-L1484)

```diff
-     var MF = FV(10465),
-       LF = FV(13062),
-       jF = FV(13092),
-       RF = FV(13094),
-       eF = FV(13100);
-     const gF = "<!DOCTYPE html><html><head></head><body></body></html>";
- 
-     function YF(VV) {
-       return VV.map((VV => {
-         let {
-           id: GV,
-           box: FV
-         } = VV;
-         return `${GV}:${FV.left},${FV.top},${FV.right},${FV.bottom}`
-       })).join(";")
-     }
+   },
+   10641: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => vi,
+       g: () => Di,
+       i: () => Si
+     });
+     var ei = Ui(6174),
+       Ri = Ui(10646),
+       Wi = Ui(10652),
+       mi = Ui(10630),
+       li = Ui(792);
+     const Gi = 100,
+       Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 11. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1487-L1520` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L79-L89) · [Before (L1487-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1487-L1520)

```diff
-       const GV = [],
-         FV = GV => (0, cV.M)(GV) && !VV.documentElement.classList.contains((0, fG.L)(GV));
-       for (const KV of VV.querySelectorAll(`[${uV.f}]`)) {
-         if (KV.matches(".TouchInventoryKey.Hidden")) continue;
-         const VV = FV(KV.getAttribute(uV.f)) ? KV.querySelector(".ScaleOnHover") : null,
-           kV = (null !== VV && void 0 !== VV ? VV : KV).getBoundingClientRect();
-         (kV.width > 0 || kV.height > 0) && GV.push({
-           id: KV.getAttribute(uV.f),
-           box: (0, NV.d)(kV)
-         })
-       }
-       const kV = VV => (0, NV.N)(GV.filter((GV => {
-           let {
-             id: FV
-           } = GV;
-           return VV(FV)
- ... (18 more removed lines; see GitHub link above)
+       var ui;
+       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
+         ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
+       return ei ? {
+         forWarnings: ei,
+         errors: Ui,
+         warnings: []
+       } : {
+         forWarnings: ei,
+         errors: ii.errors,
+         warnings: Ui
```

#### 12. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1525-L1562` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L94-L95) · [Before (L1525-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1525-L1562)

```diff
-       const kV = GV.right - GV.left,
-         iV = GV.bottom - GV.top;
-       return xG(VV, "cluster", (GV => {
-         const lV = FV => {
-             GV(FV);
-             const kV = [...VV.querySelectorAll(`[${uV.f}]:not(.HudPreviewGhost)`)].filter((VV => uV.e.has(VV.getAttribute(uV.f)))).map((VV => (0, NV.d)(VV.getBoundingClientRect()))),
-               iV = (0, NV.N)(kV);
-             return iV ? {
-               w: iV.right - iV.left,
-               h: iV.bottom - iV.top
-             } : null
-           },
-           fV = VV => !VV || VV.w <= kV && VV.h <= iV,
-           KV = lV(1),
-           yV = lV(cV.d);
-         if (!KV || fV(yV)) return cV.d;
- ... (22 more removed lines; see GitHub link above)
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
+       return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
```

#### 13. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1564-L1587` → after: `L97-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L97-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L97-L105) · [Before (L1564-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1564-L1587)

```diff
- 
-     function AF(VV, GV) {
-       let {
-         layout: FV,
-         orientation: kV,
-         viewport: lV,
-         replicaKey: fV,
-         joystickFixed: KV,
-         newHud: yV = !1,
-         busy: IV
-       } = GV;
-       const [dV, XV] = (0, iV.useState)(null), [MV, LV] = (0, iV.useState)({
-         boxes: {},
-         pieces: []
-       }), [jV, RV] = (0, iV.useState)({
-         top: 0,
- ... (8 more removed lines; see GitHub link above)
+     async function Pi(ii, ui, Ui, Ri) {
+       if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
+       const Wi = await
+       function(ii) {
+         return (0, li.d)(ii, "validate the shader pack")
+       }(Ri);
+       if (!Wi) return null;
+       if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
+       const mi = await async function(ii) {
```

#### 14. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1589-L1892` → after: `L107-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L107-L115) · [Before (L1589-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1589-L1892)

```diff
-           FV.open(), FV.write(gF), FV.close()
-         } catch {
-           const FV = () => {
-             const kV = VV.contentDocument;
-             "about:srcdoc" === (null === kV || void 0 === kV ? void 0 : kV.URL) && "complete" === kV.readyState && (VV.removeEventListener("load", FV), GV(kV))
-           };
-           return VV.addEventListener("load", FV), VV.srcdoc = gF, () => {
-             VV.removeEventListener("load", FV)
-           }
-         }
-         return GV(FV), () => {}
-       }(VV.current, XV)), [VV]);
-       const AV = (0, iV.useCallback)((() => {
-           dV && ((0, lG.v)(dV), function(VV) {
-             const GV = VV.querySelector(`.${qG.m}`),
-               FV = GV ? `${GV.offsetHeight}px` : "",
- ... (288 more removed lines; see GitHub link above)
+           return await ii.requestDevice()
+         } catch (ui) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
+         }
+       }(Wi);
+       if (!mi) return null;
+       let Gi = !1;
+       mi.lost.then((() => {
+         Gi = !0
```

#### 15. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1894-L2279` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L117-L121) · [Before (L1894-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L1894-L2279)

```diff
-       const CG = (0, iV.useRef)({
-           layout: null,
-           input: "",
-           caps: {}
-         }),
-         UG = [YF(SV), oV.width, oV.height, PV.top, PV.right, PV.bottom, PV.left, nV, ZV].join("|");
-       (0, iV.useEffect)((() => {
-         const VV = pG ? pG.split(",") : [],
-           GV = () => {
-             var GV;
-             null === (GV = DG.current) || void 0 === GV || GV.call(DG, vV, VV, CG.current.caps)
-           };
-         let FV;
-         const kV = () => {
-           const VV = MG.current;
-           if (!WV || VV === CG.current.layout && UG === CG.current.input) return !1;
- ... (370 more removed lines; see GitHub link above)
+       try {
+         const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
+           ui.pushErrorScope("validation");
+           const ei = ui.createShaderModule({
+               code: Ui.code
```

#### 16. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2281-L2409` → after: `L123-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L123-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L123-L142) · [Before (L2281-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L2281-L2409)

```diff
-             children: [(0, OV.jsxs)("div", {
-               className: "HudElementRowHead",
-               children: [(0, OV.jsx)("button", {
-                 type: "button",
-                 className: "HudElementRowName",
-                 "aria-expanded": oV,
-                 onClick: () => {
-                   KV(FV.id)
-                 },
-                 children: (0, OV.jsxs)("span", {
-                   className: "HudElementRowLabel",
-                   children: [(0, uV.v)(FV.id, MV, GV, LV), 1 !== kV[2] && !oV && (0, OV.jsxs)(OV.Fragment, {
-                     children: [" ", (0, OV.jsx)("span", {
-                       className: "HudElementRowSize",
-                       children: rF(kV[2])
-                     })]
- ... (113 more removed lines; see GitHub link above)
+             Ri = ui.popErrorScope(),
+             {
+               messages: Wi
+             } = await ei.getCompilationInfo(),
+             mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
+             li = await Ri;
+           li && 0 === mi.length && mi.push({
+             file: null,
+             line: 0,
+             message: li.message,
+             variants: [Ui.key]
+           });
+           return mi
+         }(ii, mi, ui))));
+         return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
+       } catch (Ii) {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2411-L2505` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L144-L150) · [Before (L2411-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L2411-L2505)

```diff
-     const NF = 50;
-     const zF = {
-       cluster: "hudLayout:clusterNote",
-       inventory: "hudLayout:inventoryNote",
-       menu: "hudLayout:menuNote",
-       menuRow: "hudLayout:menuNote",
-       sprint: "hudLayout:sprintNote",
-       effects: "hudLayout:effectsNote",
-       zoom: "hudLayout:zoomNote",
-       drop: "hudLayout:dropNote"
-     };
- 
-     function bF(VV) {
-       let {
-         onClose: GV
-       } = VV;
- ... (79 more removed lines; see GitHub link above)
+     async function Di(ii, ui) {
+       var Ui, ei;
+       let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
+       if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
+       const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
+       if (!Ii) return ii;
+       const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
```

#### 18. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2507-L2577` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L152-L155) · [Before (L2507-L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L2507-L2577)

```diff
-           present: bV,
-           actionButtons: JV,
-           keyNames: EV,
-           scaleCaps: qV,
-           elements: IV.hudElements,
-           selected: MV,
-           onSelect: gV,
-           rowIconsOpen: RV,
-           onRowIconsOpen: eV,
-           newHud: yV,
-           onScalePreview: (VV, GV) => {
-             var FV;
-             null === (FV = DV.current) || void 0 === FV || FV.setScale(VV, GV)
-           },
-           onScale: (VV, GV) => {
-             sV(VV, {
- ... (55 more removed lines; see GitHub link above)
+           ...ii,
+           validation: vi ? Ii : {
+             ...Ii,
+             fromRecheck: !0
```

#### 19. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2580-L2723` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L158) · [Before (L2580-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L2580-L2723)

```diff
-       return (0, OV.jsxs)(BF, {
-         layout: lV,
-         orientation: KV,
-         selected: MV,
-         onSelect: gV,
-         onMove: function(VV, GV, FV) {
-           arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? ZV.amend((() => sV(VV, {
-             dx: GV,
-             dy: FV
-           }))) : (sV(VV, {
-             dx: GV,
-             dy: FV
-           }), (0, AV.reportAnalyticsClick)({
-             id: "hud_layout.edit",
-             value: `move:${VV}`
-           }))
- ... (128 more removed lines; see GitHub link above)
+       return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
```

#### 20. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2726-L3010` → after: `L161-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L161-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L161-L168) · [Before (L2726-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/208.js#L2726-L3010)

```diff
-     function QF() {
-       const {
-         t: VV
-       } = (0, kV.D)(), [GV, FV] = (0, iV.useState)(!1), lV = (0, iV.useCallback)((() => {
-         FV(!1)
-       }), []);
-       return (0, OV.jsxs)(OV.Fragment, {
-         children: [(0, OV.jsx)(CV.e, {
-           icon: "arrows-up-down-left-right",
-           title: VV("hudLayout:title"),
-           sub: VV("hudLayout:entrySub"),
-           onClick: () => {
-             FV(!0)
-           }
-         }), GV && (0, OV.jsx)(bF, {
-           onClose: lV
- ... (269 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       return {
+         headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
+         ok: 0 === ui.length,
+         errors: ui.slice(0, Gi),
+         moreErrors: Math.max(0, ui.length - Gi),
+         offInStrict: Ui.offInStrict,
+         warnings: Ui.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209, 292];
+ export const ids = [209];
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4-L8` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L4-L22) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L4-L8)

```diff
-   41930: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       g: () => LV,
-       i: () => RV
+   10652: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       forgetOwnShaderPack: () => Oi,
+       forgetShaderPackActiveHint: () => fi,
+       isOtherApiVersion: () => ni,
+       isShaderPackActive: () => ki,
+       loadOwnShaderPack: () => si,
+       pageShaderPackValidationVersion: () => Vi,
+       reconcileStoredShaderPackHint: () => Ei,
+       removeShaderPack: () => gi,
+       removeShaderPackIf: () => ri,
+       replaceShaderPack: () => ti,
+       restoreOwnShaderPack: () => di,
+       saveShaderPack: () => zi,
+       shaderPackNeedsCheck: () => Hi,
+       storedPackOutcome: () => ji,
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L10-L18` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L24-L33) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L10-L18)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(4497),
-       fV = FV(41940),
-       KV = FV(41970),
-       yV = FV(1565),
-       IV = FV(41933),
-       dV = FV(41961),
-       XV = FV(1444);
+     var ei = Ui(8383),
+       Ri = Ui(8378),
+       Wi = Ui(45),
+       mi = Ui(6174),
+       li = Ui(1085),
+       Gi = Ui(6131),
+       Ii = Ui(10660),
+       vi = Ui(10630);
+     const Si = "shaderPackOwn";
+     let Pi = null;
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L20-L39` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L35-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L35-L43) · [Before (L20-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L20-L39)

```diff
-     function MV(VV) {
-       let {
-         achievementKey: GV,
-         unlockedAt: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, yV.D)(), KV = (0, lV.n)(GV), MV = fV.e.getDefinition(GV);
-       if (!KV || !MV) return null;
-       const LV = null === FV ? MV.title : `${MV.title}\n${kV("achievements:unlockedOn",{date:(0,dV.e)(iV.code,FV)})}`;
-       return (0, XV.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: LV,
-         children: (0, XV.jsx)(IV.d, {
-           scope: KV.scope,
- ... (4 more removed lines; see GitHub link above)
+     function Di(ii, ui, Ui) {
+       return {
+         manifest: ii.manifest,
+         files: (0, ei.z)(ii.files),
+         validation: ui,
+         ...Ui && {
+           listing: Ui
+         }
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L43-L68` → after: `L47-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L47-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L47-L70) · [Before (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L43-L68)

```diff
-       var GV;
-       let {
-         unlock: FV,
-         onPick: kV
-       } = VV;
-       const {
-         t: iV
-       } = (0, yV.D)(), lV = null === FV.achKey ? null : fV.e.getDefinition(FV.achKey);
-       if (null !== FV.achKey && !lV) return null;
-       const KV = null !== FV.achKey ? (0, XV.jsx)(MV, {
-         achievementKey: FV.achKey,
-         unlockedAt: FV.achUnlockedAt
-       }) : (0, XV.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: iV("achievements:secretTitle"),
-         children: (0, XV.jsx)(jV, {
- ... (10 more removed lines; see GitHub link above)
+       return Object.keys(ii.files).map((ui => ({
+         path: ui,
+         source: ii.files[ui]
+       })))
+     }
+     let Xi = Promise.resolve();
+ 
+     function Qi(ii) {
+       const ui = Xi.then(ii);
+       return Xi = ui.catch((() => {})), ui
+     }
+ 
+     function zi(ii, ui) {
+       return Qi((async () => {
+         const Ui = await Ti(ii, ui);
+         return Ui && void 0 === ii.preset && await Wi.g.removeItem(Si), Ui
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L72-L80` → after: `L74-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L74-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L74-L103) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L72-L80)

```diff
-       let {
-         scope: GV
-       } = VV;
-       return (0, XV.jsx)(IV.d, {
-         scope: GV,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+       return Qi((async () => {
+         var ui;
+         const Ui = null !== (ui = await Wi.g.getItem(Si)) && void 0 !== ui ? ui : null;
+         return null !== Ui && await Ti(Ui, ii) ? (await Wi.g.removeItem(Si), Ui) : null
+       }))
+     }
+     async function si() {
+       var ii;
+       return null !== (ii = await Wi.g.getItem(Si)) && void 0 !== ii ? ii : null
+     }
+ 
+     function Oi() {
+       return Qi((async () => {
+         await Wi.g.removeItem(Si)
+       }))
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L84` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L107-L110) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L84)

```diff
-       return fV.e.getKnownKeys(VV)
+       return Qi((async () => {
+         const ui = await (0, Ii.g)(!0);
+         return !(null === ui || !ii(ui)) && (await qi(), !0)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L87-L412` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L113-L114) · [Before (L87-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L87-L412)

```diff
-     function eV(VV) {
-       let {
-         showcase: GV,
-         compact: FV = !1,
-         showsEmptySlots: kV = !1,
-         onPick: lV
-       } = VV;
-       const yV = RV(GV);
-       return (0, XV.jsx)("div", {
-         className: iV()("AchievementShowcaseBanner", {
-           Compact: FV
-         }),
-         children: Array.from({
-           length: kV ? KV.i : yV.length
-         }, ((VV, GV) => {
-           const kV = GV < yV.length ? yV[GV] : null,
- ... (310 more removed lines; see GitHub link above)
+     function ki(ii, ui) {
+       return "active" === ji(ii, ui).kind
```

#### 9. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L417-L435` → after: `L119-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L119-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L119-L146) · [Before (L417-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L417-L435)

```diff
-       return GV || (null !== (FV = VV.achXp) && void 0 !== FV ? FV : 0) > 0 || fV(VV)
-     }
- 
-     function yV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV.e;
-       const fV = [],
-         KV = [];
-       let yV = 0;
-       for (const kV of VV) {
-         const VV = FV.getDefinition(kV);
-         VV && FV.givesClaimAt(kV, GV) && (FV.isClaimableIn(kV, []) ? (fV.push(kV), yV += (0, iV.Q)(VV)) : KV.push((0, lV.n)(kV).scope))
-       }
-       if (0 === fV.length && 0 === KV.length) return null;
-       const IV = new Set(KV);
-       return {
-         keys: fV,
- ... (3 more removed lines; see GitHub link above)
+       if (null === ii) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, mi.k)(ii)) return {
+         kind: "active"
+       };
+       if (ni(ii)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.ok) && (ii.validation.failedInGame || !ii.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === ui) return {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L440-L445` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L151) · [Before (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L440-L445)

```diff
-       return VV.achSets.filter((VV => VV.achScope !== iV.V && VV.achUnlocked > 0)).sort(((VV, GV) => GV.achUnlocked - VV.achUnlocked || GV.achUnlocked / GV.achTotal - VV.achUnlocked / VV.achTotal))
-     }
-     const dV = 4;
- 
-     function XV(VV) {
-       return VV > dV + 1 ? dV : VV
+       return !(0, Ri.i)(ii.manifest.apiVersion)
```

#### 11. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L449` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L155) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L449)

```diff
-       return VV.achRecent.filter((GV => null === GV.achKey || !VV.achShowcase.includes(GV.achKey)))
+       return Pi ??= ii.Py((0, vi.shaderPackTextures)()), Pi
```

#### 12. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L471-L600` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L158-L160) · [Before (L471-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L471-L600)

```diff
-     function gV(VV) {
-       let {
-         tabs: GV,
-         value: FV,
-         onChange: kV,
-         ariaLabel: gV,
-         reselectable: YV,
-         rowRef: wV,
-         swipeable: oV = !1,
-         dropdown: OV = !1
-       } = VV;
-       const tV = (0, lV.useRef)(null),
-         qV = null !== wV && void 0 !== wV ? wV : tV,
-         {
-           tabs: AV,
-           body: TV,
- ... (114 more removed lines; see GitHub link above)
+     function Hi(ii, ui) {
+       var Ui;
+       return (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.headerVersion) !== Vi(ui)
```

#### 13. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L604-L609` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L164-L167) · [Before (L604-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L604-L609)

```diff
-       const GV = (0, kV.useContext)(fV);
-       (0, kV.useLayoutEffect)((() => {
-         if (VV) return GV((VV => VV + 1)), () => {
-           GV((VV => VV - 1))
-         }
-       }), [VV, GV])
+       return Qi((async () => {
+         const ui = await (0, Ii.g)(!0);
+         (null !== ii || null !== ui && null !== (0, mi.n)(ui)) && Ni(ui, ii)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L746` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L171-L173) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L746)

```diff
-       return (0, lV.isMobile)() && "function" === typeof navigator.vibrate
+       return Qi((async () => {
+         (0, li.j)(null)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L748-L773` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L175-L178) · [Before (L748-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/209.js#L748-L773)

```diff
-     const yV = new class {
-       constructor(VV) {
-         this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(VV, GV) {
-         var FV;
-         if (!this.deps.enabled()) return;
-         const kV = fV[VV],
-           iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
-         if (null === iV) return void console.warn("No vibration pattern for", VV);
-         const lV = this.deps.now();
-         lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this … [truncated]
-       }
-     }({
-       vibrate: VV => {
-         navigator.vibrate([...VV])
- ... (10 more removed lines; see GitHub link above)
+ 
+     function Ni(ii, ui) {
+       null !== ii && ki(ii, ui) && !(0, Gi.shaderPackPresetTestStopsForcing)(ii) ? (0, li.j)(null !== (0, mi.n)(ii) ? "builtIn" : "active") : (0, li.j)(null)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/210.js#L4)

```diff
-   10470: (VV, GV, FV) => {
+   13396: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/210.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => iV
+       c: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/210.js#L8)

```diff
-     var kV = FV(3447);
+     var ei = Ui(22),
+       Ri = Ui(1470),
+       Wi = Ui(10690),
+       mi = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L11` → after: `L14-L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L14-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L14-L3860) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/210.js#L11)

```diff
-       return kV.j.toBuffer(VV)
+       let {
+         note: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Ri.H)(), {
+         clientEscMenuOptions: li
+       } = (0, ei.j)(["clientEscMenuOptions"]);
+       return (0, mi.jsx)(Wi.d, {
+         label: Ui("touchSettings:actionButtons"),
+         checked: li.touchActionButtons,
+         onClick: ii => {
+           ei.c.setClientEscMenuOptions({
+             touchActionButtons: ii
+           })
+         },
+ ... (3831 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L2)

```diff
- export const ids = [211];
+ export const ids = [211, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   10496: (VV, GV, FV) => {
+   42026: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Qi,
+       f: () => Di,
+       i: () => Xi
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(4724),
+       mi = Ui(42039),
+       li = Ui(42062),
+       Gi = Ui(1470),
+       Ii = Ui(42034),
+       vi = Ui(42056),
+       Si = Ui(1366);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L13` → after: `L133-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L133-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L133-L456) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L6-L13)

```diff
-       BloxdDiscordSDK: () => eV,
-       DiscordLoginCancelledError: () => RV,
-       discordPopupTimeoutMs: () => jV
-     });
-     var kV = FV(453),
-       iV = FV(790),
-       lV = FV(1475),
-       fV = FV(1493),
+       PlayerProfileAchievements: () => ri,
+       default: () => gi
+     });
+     Ui(42023);
+     var ei = Ui(80),
+       Ri = Ui(41650),
+       Wi = Ui(1470),
+       mi = Ui(44448),
+       li = Ui(44454),
+       Gi = Ui(44463),
+       Ii = Ui(1803),
+       vi = Ui(44376),
+       Si = Ui(44484),
+       Pi = Ui(1590),
+       Di = Ui(42068),
+       Zi = Ui(1366);
+ ... (308 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L15-L24` → after: `L458-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L458-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L458-L741) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L15-L24)

```diff
-       yV = FV(1572),
-       IV = FV(36),
-       dV = FV(472),
-       XV = FV(2546),
-       MV = FV(1863),
-       LV = FV(1578);
-     const jV = 6e5;
-     class RV extends Error {
-       constructor() {
-         super(...arguments), this.name = lV.discordLoginCancelledErrorName
+       Wi = Ui(80),
+       mi = Ui(96),
+       li = Ui(39107),
+       Gi = Ui(39089),
+       Ii = Ui(10719),
+       vi = Ui(5583),
+       Si = Ui(5328),
+       Pi = Ui(1390),
+       Di = Ui(39110),
+       Zi = Ui(1148),
+       Xi = Ui(5591),
+       Qi = Ui(1366);
+ 
+     function zi(ii) {
+       let {
+         tabs: ui,
+ ... (268 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L26-L37` → after: `L743-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L743-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L743-L750) · [Before (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L26-L37)

```diff
-     }
-     class eV {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const VV = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (GV => {
-           var FV;
-           if (GV.origin !== VV || "oauth_authentication_discord" !== (null === (FV = GV.data) || void 0 === FV ? void 0 : FV.type)) return;
-           if ("string" !== typeof GV.data.code || !GV.data.code) return void this.failPopup(new RV("Discord authentication was cancelled on Discord"));
-           const kV = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === kV || void 0 === kV || kV(GV.data.code)
-         }))
+     };
+ 
+     function li() {
+       return (0, Wi.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const Gi = new class {
+       constructor(ii) {
+         this.deps = ii, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L39-L40` → after: `L752-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L752-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L752-L759) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       play(ii, ui) {
+         var Ui;
+         if (!this.deps.enabled()) return;
+         const ei = mi[ii],
+           Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
+         if (null === Ri) return void console.warn("No vibration pattern for", ii);
+         const Wi = this.deps.now();
+         Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L42-L145` → after: `L761-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L761-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L761-L773) · [Before (L42-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/211.js#L42-L145)

```diff
-       failPopup(VV) {
-         var GV;
-         const FV = this.popupWindowPromiseReject;
-         null === (GV = this.popupWindow) || void 0 === GV || GV.close(), this.resetPopupState(), null === FV || void 0 === FV || FV(VV)
-       }
-       openDiscordOAuthWindow() {
-         const VV = LV.d.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${VV}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((VV, GV) => {
-           MV.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
- ... (88 more removed lines; see GitHub link above)
+     }({
+       vibrate: ii => {
+         navigator.vibrate([...ii])
+       },
+       now: () => performance.now(),
+       enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
+     })
+   },
+   39455: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+     const ei = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   10505: (VV, GV, FV) => {
+   10727: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/212.js#L6-L7)

```diff
-       d: () => fV,
-       e: () => KV
+       encodeBinaryMessageWithMetricsCookies: () => Ri
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L9-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L8) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/212.js#L9-L11)

```diff
-     var kV = FV(116);
-     const iV = "AW-16469618203",
-       lV = !(0, kV.isMobileApp)();
+     var ei = Ui(3465);
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L13-L180` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L10-L11) · [Before (L13-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/212.js#L13-L180)

```diff
-     function fV() {
-       lV && window.gtag("config", iV)
-     }
- 
-     function KV() {
-       lV && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10501: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       BloxdFirebaseSdk: () => LV
-     });
-     var kV = FV(1227),
-       iV = FV(5778),
- ... (152 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       return ei.h.toBuffer(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L4)

```diff
-   10512: (VV, GV, FV) => {
+   10755: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => qV
+       BloxdDiscordSDK: () => Qi,
+       DiscordLoginCancelledError: () => Xi,
+       discordPopupTimeoutMs: () => Zi
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L8-L89` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L10-L24) · [Before (L8-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L8-L89)

```diff
-     var kV = FV(10517),
-       iV = FV(790),
-       lV = FV(472),
-       fV = FV(2423),
-       KV = FV(1837),
-       yV = FV(21),
-       IV = FV(1578),
-       dV = FV(146),
-       XV = FV(1565),
-       MV = FV(1623),
-       LV = FV(3122);
-     const jV = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (66 more removed lines; see GitHub link above)
+     var ei = Ui(433),
+       Ri = Ui(771),
+       Wi = Ui(1399),
+       mi = Ui(1407),
+       li = Ui.n(mi),
+       Gi = Ui(1478),
+       Ii = Ui(45),
+       vi = Ui(458),
+       Si = Ui(2503),
+       Pi = Ui(1803),
+       Di = Ui(1482);
+     const Zi = 6e5;
+     class Xi extends Error {
+       constructor() {
+         super(...arguments), this.name = Wi.discordLoginCancelledErrorName
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L94-L95` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L28-L37) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L94-L95)

```diff
-       constructor(VV, GV, FV) {
-         this.fetchCount = VV, this.subscribeToCount = GV, this.onChange = FV, this.count = null
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const ii = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (ui => {
+           var Ui;
+           if (ui.origin !== ii || "oauth_authentication_discord" !== (null === (Ui = ui.data) || void 0 === Ui ? void 0 : Ui.type)) return;
+           if ("string" !== typeof ui.data.code || !ui.data.code) return void this.failPopup(new Xi("Discord authentication was cancelled on Discord"));
+           const ei = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === ei || void 0 === ei || ei(ui.data.code)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L97-L101` → after: `L39-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L39-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L39-L67) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L97-L101)

```diff
-       async start() {
-         this.subscribeToCount((VV => {
-           this.set(VV)
-         })).catch((VV => {
-           console.error("Failed to follow the Discord Activity's participants:", VV)
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(ii) {
+         var ui;
+         const Ui = this.popupWindowPromiseReject;
+         null === (ui = this.popupWindow) || void 0 === ui || ui.close(), this.resetPopupState(), null === Ui || void 0 === Ui || Ui(ii)
+       }
+       openDiscordOAuthWindow() {
+         const ii = Di.c.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ii}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((ii, ui) => {
+           Pi.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L104-L105` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L114-L128) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L104-L105)

```diff
-           const VV = await this.fetchCount();
-           null === this.count && (this.count = VV)
+           const ei = await li()((async () => {
+             try {
+               return await (0, Wi.postJsonWithMetricsCookiesAndJsonResponse)(`${Gi.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: ui
+               }, {
+                 retries: 0
+               }, ii.getMetricsCookies())
+             } catch (Ui) {
+               if (zi(Ui)) throw new(li().AbortError)(Ui);
+               (0, Si.f)(Ui)
+             }
+           }), {
+             retries: 3
+           });
+           Ui = ei.accessToken, Ii.c.setItem(this.bloxdDiscordRefreshTokenKey, ei.refreshToken)
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L107` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L130-L135) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", VV)
+           if (zi(ei)) return Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, Si.c)(ei)) throw ei;
+           return console.error("Failed to refresh Discord access token:", ei), null
+         }
+         return {
+           accessToken: Ui
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L110-L114` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L138-L139) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L110-L114)

```diff
-       getCount() {
-         return this.count
-       }
-       set(VV) {
-         VV !== this.count && (this.count = VV, this.onChange())
+       signOut() {
+         this.failPopup(new Xi("Signed out of Discord during login")), Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L117-L389` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L142-L144) · [Before (L117-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/213.js#L117-L389)

```diff
-     var wV = FV(2551);
-     class oV {
-       constructor(VV) {
-         this.discordSdk = VV
-       }
-       async getSkus() {
-         const {
-           skus: VV
-         } = await (0, wV.h)("getSkus", this.discordSdk.commands.getSkus()), GV = MV.f.get().getCurrentLanguageCode();
-         return VV.map((VV => {
-           let {
-             id: FV,
-             price: iV
-           } = VV;
-           return {
-             id: FV,
- ... (257 more removed lines; see GitHub link above)
+ 
+     function zi(ii) {
+       return ii instanceof ei.d && 435 === ii.httpCode && !(0, Si.c)(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   10517: (VV, GV, FV) => {
+   10770: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L7-L4190` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L7) · [Before (L7-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L7-L4190)

```diff
-       c: () => hF,
-       g: () => wf,
-       k: () => NF
-     });
-     var kV = {};
-     FV.r(kV), FV.d(kV, {
-       e: () => rk,
-       j: () => vk,
-       i: () => Wk,
-       k: () => pk,
-       o: () => ck,
-       q: () => di,
-       t: () => Dk,
-       s: () => Ck,
-       u: () => Li,
-       v: () => ii,
- ... (4168 more removed lines; see GitHub link above)
+       f: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4193-L4201` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L13-L14) · [Before (L4193-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L4193-L4201)

```diff
-     function Vk(VV) {
-       return pF((GV => {
-         var FV;
-         const [kV] = null !== (FV = Object.entries(VV).find((VV => {
-           let [, FV] = VV;
-           return FV === GV
-         }))) && void 0 !== FV ? FV : [];
-         return null != GV && void 0 === kV ? VV.UNHANDLED : GV
-       }), NG().or(zG()))
+     function mi() {
+       Wi && window.gtag("config", Ri)
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4204-L4209` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L17-L20) · [Before (L4204-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L4204-L4209)

```diff
-     function Gk(VV) {
-       const GV = nG().transform((GV => {
-         const FV = VV.safeParse(GV);
-         return FV.success ? FV.data : VV._def.defaultValue()
-       }));
-       return GV.overlayType = VV, GV
+     function li() {
+       Wi && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Ri}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4211-L4945` → after: `L22-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L22-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L22-L33) · [Before (L4211-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L4211-L4945)

```diff
-     const Fk = CF.object({
-         image_url: CF.string()
-       }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
-       kk = CF.object({
-         mediaUrl: CF.string().max(1024)
-       }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
-       ik = CF.object({
-         access_token: CF.union([CF.string(), CF.null()]).optional()
-       }).describe('Request for "AUTHENTICATE" Command'),
-       lk = CF.object({
-         access_token: CF.string(),
-         user: CF.object({
-           username: CF.string(),
-           discriminator: CF.string(),
-           id: CF.string(),
-           avatar: CF.union([CF.string(), CF.null()]).optional(),
- ... (719 more removed lines; see GitHub link above)
+   },
+   10764: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       BloxdFirebaseSdk: () => Di
+     });
+     var ei = Ui(1182),
+       Ri = Ui(6083),
+       Wi = Ui(10770),
+       mi = Ui(135),
+       li = Ui(121),
+       Gi = Ui(2319),
+       Ii = Ui(2833);
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4947-L5404` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L35-L40) · [Before (L4947-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L4947-L5404)

```diff
-       [Ri.READY]: {
-         payload: ei.extend({
-           evt: oF(Ri.READY),
-           data: IF({
-             v: zG(),
-             config: IF({
-               cdn_host: NG().optional(),
-               api_endpoint: NG(),
-               environment: NG()
-             }),
-             user: IF({
-               id: NG(),
-               username: NG(),
-               discriminator: NG(),
-               avatar: NG().optional()
-             }).optional()
- ... (442 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
```

#### 7. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5406-L5431` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L42-L43) · [Before (L5406-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5406-L5431)

```diff
-     let ml;
-     const Dl = new Uint8Array(16);
-     const Cl = [];
-     for (let tf = 0; tf < 256; ++tf) Cl.push((tf + 256).toString(16).slice(1));
- 
-     function Ul(VV, GV, FV) {
-       if (Bl.randomUUID && !GV && !VV) return Bl.randomUUID();
-       const kV = (VV = VV || {}).random ?? VV.rng?.() ?? function() {
-         if (!ml) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           ml = crypto.getRandomValues.bind(crypto)
-         }
-         return ml(Dl)
-       }();
-       if (kV.length < 16) throw new Error("Random bytes length must be >= 16");
-       return kV[6] = 15 & kV[6] | 64, kV[8] = 63 & kV[8] | 128,
- ... (10 more removed lines; see GitHub link above)
+     var Si = Ui(2396),
+       Pi = Ui(2345);
```

#### 8. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5433-L5558` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L45-L48) · [Before (L5433-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5433-L5558)

```diff
-       getTransfer(VV) {
-         var GV;
-         switch (VV.cmd) {
-           case pk.SUBSCRIBE:
-           case pk.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (GV = VV.transfer) && void 0 !== GV ? GV : void 0
-         }
-       }
-       constructor(VV, GV) {
-         var FV;
-         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new XV, this.pendingCommands = new Map, this.sendCommand = VV => {
-             var GV;
-             if (null == this.source) throw new Error("Attempting to send message before initialization");
-             const FV = Ul();
- ... (110 more removed lines; see GitHub link above)
+       constructor() {}
+       static async setup() {
+         try {
+           return await Di.setupInternal()
```

#### 9. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5560` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L50) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5560)

```diff
-           return -1
+           return console.error("Failed to setup Firebase SDK:", ii), null
```

#### 10. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5564-L5565` → after: `L53-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L53-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L53-L82) · [Before (L5564-L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5564-L5565)

```diff
-       handshake() {
-         var VV;
+       static async setupInternal() {
+         const ii = await Promise.all([Ui.e(340), Ui.e(339)]).then((() => Ui(43874))),
+           ui = await Promise.all([Ui.e(340), Ui.e(341)]).then((() => Ui(43903))),
+           Zi = await Promise.all([Ui.e(340), Ui.e(342)]).then((() => Ui(43907))),
+           Xi = ii.initializeApp({
+             ...vi,
+             measurementId: Ri.bloxdGa4MeasurementId
+           });
+         (0, Ri.setUpGtag)(), window.gtag("config", Ri.bloxdGa4MeasurementId), (0, Ri.markBloxdGa4Configured)(), (0, Wi.b)();
+         const Qi = ui.getAnalytics(Xi),
+           zi = {
+             portal: mi.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         ui.setUserProperties(Qi, zi);
+         const Yi = Zi.initializeAuth(Xi, {
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5567-L5586` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L84-L86) · [Before (L5567-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5567-L5586)

```diff
-             v: 1,
-             encoding: "json",
-             client_id: this.clientId,
-             frame_id: this.frameId
-           },
-           FV = this.parseMajorMobileVersion();
-         (this.platform === hF.DESKTOP || FV >= 250) && (GV.sdk_version = this.sdkVersion), null === (VV = this.source) || void 0 === VV || VV.postMessage([Jl.HANDSHAKE, GV], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(Ri.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
-         }))
-       }
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const VV = (VV, GV) => {
- ... (4 more removed lines; see GitHub link above)
+           [ei.d.GOOGLE]: di,
+           [ei.d.APPLE]: si,
+           [ei.d.MICROSOFT]: Oi
```

#### 12. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5588-L5616` → after: `L88-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L88-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L88-L107) · [Before (L5588-L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5588-L5616)

```diff
-         al.forEach((GV => {
-           ! function(VV, GV, FV) {
-             const kV = VV[GV],
-               iV = VV;
-             kV && (VV[GV] = function() {
-               const VV = [].slice.call(arguments),
-                 lV = "" + VV.join(" ");
-               FV(GV, lV), kV.apply(iV, VV)
-             })
-           }(console, GV, VV)
-         }))
-       }
-       handleClose(VV) {
-         ni.parse(VV)
-       }
-       handleHandshake() {}
- ... (13 more removed lines; see GitHub link above)
+         window.gtag("set", {
+           cookie_flags: "SameSite=None;Secure"
+         }), await new Promise((ii => {
+           const ui = Zi.onIdTokenChanged(Yi, (Ui => {
+             ui(), ii()
+           }))
+         }));
+         const Ti = async ii => {
+           const ui = Yi.currentUser;
+           return null !== ui && (await ui.getIdTokenResult(!1)).signInProvider === ei.m[ii] ? ui : null
+         }, qi = async ii => {
+           var ui;
+           const Ui = await Ti(ii);
+           if (null === Ui) return null;
+           const Ri = Ui.providerData.find((ui => ui.providerId === ei.m[ii]));
+           return null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.email) && void 0 !== ui ? ui : Ui.email
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5618-L5948` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L109-L110) · [Before (L5618-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5618-L5948)

```diff
-           if (null == kV.nonce) return void console.error("Missing nonce", VV);
-           null === (FV = this.pendingCommands.get(kV.nonce)) || void 0 === FV || FV.resolve(kV), this.pendingCommands.delete(kV.nonce)
-         }
-       }
-       _getSearch() {
-         return "undefined" === typeof window ? "" : window.location.search
-       }
-     }
-     var rl, Zl = 1e9,
-       Wl = !0,
-       vl = "[DecimalError] ",
-       Sl = vl + "Invalid argument: ",
-       Pl = vl + "Exponent out of range: ",
-       Hl = Math.floor,
-       nl = Math.pow,
-       xl = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
- ... (315 more removed lines; see GitHub link above)
+           onIdTokenChanged(ii) {
+             Zi.onIdTokenChanged(Yi, ii)
```

#### 14. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5950-L6021` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L112-L127) · [Before (L5950-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L5950-L6021)

```diff
-           if (XV[dV] += lV, XV[dV] != sl) break;
-           XV[dV--] = 0, lV = 1
-         }
-       for (kV = XV.length; 0 === XV[--kV];) XV.pop();
-       if (Wl && (VV.e > zl || VV.e < -zl)) throw Error(Pl + kf(VV));
-       return VV
-     }
- 
-     function df(VV, GV) {
-       var FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV = VV.constructor,
-         LV = MV.precision;
-       if (!VV.s || !GV.s) return GV.s ? GV.s = -GV.s : GV = new MV(VV), Wl ? If(GV, LV) : GV;
-       if (yV = VV.d, XV = GV.d, kV = GV.e, IV = VV.e, yV = yV.slice(), fV = IV - kV) {
-         for ((dV = fV < 0) ? (FV = yV, fV = -fV, KV = XV.length) : (FV = XV, kV = IV, KV = yV.length), fV > (iV = Math.max(Math.ceil(LV / 7), KV) + 2) && (fV = iV, FV.length = 1), FV.reverse(), iV = fV; iV--;) FV.push(0);
-         FV.reverse()
-       } else {
- ... (56 more removed lines; see GitHub link above)
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(ii) {
+             var ui;
+             const Ui = await Zi.signInWithPopup(Yi, ti[ii]);
+             return null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.user) && void 0 !== ui ? ui : null
+           }
+           async getCurrentUser(ii) {
+             return await Ti(ii)
+           }
+           async getCurrentUserEmail(ii) {
+             return await qi(ii)
+           }
+           async signOut(ii) {
+             null !== await this.getCurrentUser(ii) && await Zi.signOut(Yi)
```

#### 15. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6482-L6487` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L130-L136) · [Before (L6482-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6482-L6487)

```diff
-         return FV.set(VV, GV), this
-       };
-       var BG = function(VV, GV, FV) {
-         for (var kV = -1, iV = Object(VV), lV = FV(VV), fV = lV.length; fV--;) {
-           var KV = lV[++kV];
-           if (!1 === GV(iV[KV], KV, iV)) break
+         async function ri(ii, ui) {
+           const Ui = await Gi.appBridge.request(`${ii}.${ui}`, {});
+           if (null === Ui) return null;
+           const ei = "google" === ii ? Zi.GoogleAuthProvider.credential(Ui.idToken) : si.credential({
+             idToken: Ui.idToken
+           });
+           return (await Zi.signInWithCredential(Yi, ei)).user
```

#### 16. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6489-L6553` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L138-L140) · [Before (L6489-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6489-L6553)

```diff
-         return VV
-       };
- 
-       function mG(VV, GV) {
-         return VV && BG(VV, GV, IF)
-       }
- 
-       function DG(VV, GV) {
-         for (var FV = 0, kV = (GV = HG(GV, VV) ? [GV] : rG(GV)).length; null != VV && FV < kV;) VV = VV[NG(GV[FV++])];
-         return FV && FV == kV ? VV : void 0
-       }
- 
-       function CG(VV, GV) {
-         return null != VV && GV in Object(VV)
-       }
- 
- ... (49 more removed lines; see GitHub link above)
+         class ki extends Di {
+           setUserProperties(ii) {
+             ui.setUserProperties(Qi, ii)
```

#### 17. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6555-L6639` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L142-L143) · [Before (L6555-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6555-L6639)

```diff
-           return !!cV && (dV || (dV = new cG), function(VV, GV, FV, kV, iV, lV) {
-             var fV = 2 & iV,
-               KV = IF(VV),
-               yV = KV.length,
-               IV = IF(GV),
-               dV = IV.length;
-             if (yV != dV && !fV) return !1;
-             for (var XV = yV; XV--;) {
-               var MV = KV[XV];
-               if (!(fV ? MV in GV : hV.call(GV, MV))) return !1
-             }
-             var LV = lV.get(VV);
-             if (LV && lV.get(GV)) return LV == GV;
-             var jV = !0;
-             lV.set(VV, GV), lV.set(GV, VV);
-             for (var RV = fV; ++XV < yV;) {
- ... (69 more removed lines; see GitHub link above)
+           onIdTokenChanged(ii) {
+             Zi.onIdTokenChanged(Yi, ii)
```

#### 18. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6641-L6646` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L145-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L145-L155) · [Before (L6641-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6641-L6646)

```diff
-         }(VV) : function(VV) {
-           return HG(VV) ? (GV = NG(VV), function(VV) {
-             return null == VV ? void 0 : VV[GV]
-           }) : function(VV) {
-             return function(GV) {
-               return DG(GV, VV)
+           canSignIn(ii) {
+             return null !== (0, Ii.e)(ii)
+           }
+           async signInWithPopup(ii) {
+             const ui = (0, Ii.e)(ii);
+             if (null === ui) return console.warn(`The app can't sign in with ${ii}; check canSignIn first`), null;
+             try {
+               return await ri(ui, "signIn")
+             } catch (Ui) {
+               if (Ui instanceof Pi.d && "timeout" === Ui.code) return null;
+               throw (0, Si.reportClientError)("login_failed", Ui, `app_${ui}`), Ui
```

#### 19. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6688-L6693` → after: `L158-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L158-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L158-L166) · [Before (L6688-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6688-L6693)

```diff
-           if (MV) {
-             if (!WV(GV, (function(VV, GV) {
-                 if (!MV.has(GV) && (LV === VV || FV(LV, VV, kV, iV, lV))) return MV.add(GV)
-               }))) {
-               XV = !1;
-               break
+           async getCurrentUser(ii) {
+             const ui = await Ti(ii);
+             if (null !== ui) return ui;
+             const Ui = (0, Ii.e)(ii);
+             if (null === Ui) return null;
+             try {
+               return await ri(Ui, "getCurrentUser")
+             } catch (ei) {
+               return console.error(`Failed to get the current ${ii} user from the app:`, ei), null
```

#### 20. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6695-L6697` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L168-L176) · [Before (L6695-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6695-L6697)

```diff
-           } else if (LV !== jV && !FV(LV, jV, kV, iV, lV)) {
-             XV = !1;
-             break
+           }
+           async getCurrentUserEmail(ii) {
+             return await qi(ii)
+           }
+           async signOut(ii) {
+             const ui = (0, Ii.e)(ii);
+             null !== ui && Gi.appBridge.request(`${ui}.signOut`, {}).catch((ui => {
+               console.error(`Failed to sign out of ${ii} in the app:`, ui)
+             })), null !== await Ti(ii) && await Zi.signOut(Yi)
```

#### 21. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6700-L6815` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L179) · [Before (L6700-L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6700-L6815)

```diff
-         return lV.delete(VV), lV.delete(GV), XV
-       }
- 
-       function WG(VV, GV) {
-         var FV = VV.__data__;
-         return function(VV) {
-           var GV = typeof VV;
-           return "string" == GV || "number" == GV || "symbol" == GV || "boolean" == GV ? "__proto__" !== VV : null === VV
-         }(GV) ? FV["string" == typeof GV ? "string" : "hash"] : FV.map
-       }
- 
-       function vG(VV, GV) {
-         var FV = function(VV, GV) {
-           return null == VV ? void 0 : VV[GV]
-         }(VV, GV);
-         return JG(FV) ? FV : void 0
- ... (100 more removed lines; see GitHub link above)
+         return (0, li.isMobileApp)() ? (await Gi.appBridge.ready, new ki) : new gi
```

#### 22. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6817-L6867` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L181) · [Before (L6817-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/214.js#L6817-L6867)

```diff
- 
-       function FF(VV) {
-         var GV = iF(VV) ? QV.call(VV) : "";
-         return GV == dV || "[object GeneratorFunction]" == GV
-       }
- 
-       function kF(VV) {
-         return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= kV
-       }
- 
-       function iF(VV) {
-         var GV = typeof VV;
-         return !!VV && ("object" == GV || "function" == GV)
-       }
- 
-       function lF(VV) {
- ... (35 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   10519: (VV, GV, FV) => {
+   10777: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => XV,
-       MsnSdkAdaptor: () => RV
+       BloxdDiscordActivitySdk: () => Ti
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L9-L96` → after: `L8-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L8-L49) · [Before (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L9-L96)

```diff
-     var kV = FV(1835),
-       iV = FV(1526),
-       lV = FV(6499),
-       fV = FV(472),
-       KV = FV(2404);
-     const yV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let IV = null;
- 
-     function dV() {
-       return IV ??= async function() {
-         await (0, iV.e)(yV, {}, !1);
-         for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, fV.J)(100)
-       }(), IV
-     }
-     class XV {
-       constructor() {}
- ... (72 more removed lines; see GitHub link above)
+     var ei = Ui(10783),
+       Ri = Ui(771),
+       Wi = Ui(458),
+       mi = Ui(2365),
+       li = Ui(1771),
+       Gi = Ui(22),
+       Ii = Ui(1482),
+       vi = Ui(143),
+       Si = Ui(1470),
+       Pi = Ui(1521),
+       Di = Ui(3120);
+     const Zi = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L99-L108` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L52-L55) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L99-L108)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L110-L112` → after: `L57-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L57-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L57-L179) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L110-L112)

```diff
-     class RV extends kV.c {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     async function Qi() {
+       const ii = (0, li.b)(),
+         {
+           verb: ui,
+           title: Ui
+         } = await async function(ii) {
+           var ui;
+           const Ui = "Playing";
+           if ((0, Wi.C)(ii)) return {
+             verb: Ui,
+             title: "Bloxd"
+           };
+           const ei = (0, vi.t)(ii);
+           var Ri;
+           if (null !== ei) return {
+             verb: null !== (Ri = Xi[ii]) && void 0 !== Ri ? Ri : Zi[ei.type],
+ ... (107 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L115-L154` → after: `L182-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L182-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L182-L243) · [Before (L115-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L115-L154)

```diff
-         return await dV(), new RV
-       }
-       playVideoAd(VV, GV) {
-         this.playVideoOrRewarded("video", VV, VV)
-       }
-       playRewarded(VV, GV) {
-         this.playVideoOrRewarded("rewarded", VV, GV)
-       }
-       canShowBloxdAd(VV) {
-         for (const GV in jV)
-           if (VV.adId in jV[GV]) return !1;
-         return !0
-       }
-       async renderBanner(VV) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,lV.b)(VV)}: msn placement is already showing so not requesting`);
-         const GV = jV[VV.adType][VV.adId];
- ... (24 more removed lines; see GitHub link above)
+         console.log("Setting up Discord SDK with client id", Ii.c.discordClientID);
+         const ii = new ei.d(Ii.c.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let ui = !1;
+         setTimeout((() => {
+           ui || (console.warn("Discord SDK took too long to initialize"), (0, mi.reloadBloxd)())
+         }), 15e3), await ii.ready(), ui = !0;
+         const Ui = new Ti(ii);
+         return Ui.isMobilePlatform() ? (Ui.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           Ui.applyDiscordSafeAreaNotch()
+         }))) : await Ui.encourageHardwareAcceleration(), Ui
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L156-L161` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L245-L249) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L156-L161)

```diff
-         } else console.warn(`AD ${(0,lV.b)(VV)}: couldn't find an msn unit that fit screen size`)
-       }
-       async clearBanner(VV) {
-         null !== this.currentlyShowingBannerPlacement && (0, lV.b)(VV) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,lV.b)(VV)}: Attempting to clear msn banner ads for banner`, VV), await this.clearAllBannerAds())
-       }
-       async clearAllBannerAds() {
+         })).catch((ui => {
+           console.error(`Failed to update Discord activity rich presence with description="${ii}":`, ui)
+         }))
+       }
+       async invite(ii, ui) {
```

#### 8. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L163-L164` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L251) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L163-L164)

```diff
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+           return await (0, di.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 9. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L166-L184` → after: `L253-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L253-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L253-L379) · [Before (L166-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L166-L184)

```diff
-           console.log("AD: Error while clearing all msn banner ads", VV)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-         }
-       }
-       playVideoOrRewarded(VV, GV, FV) {
-         const kV = GV => {
-           console.error(`AD: Error while playing MSN ${VV} ad: `, GV), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), FV()
-         };
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const FV = async () => {
-             try {
-               const FV = await window.$msstart.loadAdsAsync("rewarded" === VV),
-                 kV = await window.$msstart.showAdsAsync(FV.instanceId);
-               this.clearAllBannerAds(), await kV.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), GV()
- ... (3 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", ei)
+         }
+         const {
+           success: Ui
+         } = await (0, di.f)("shareLink", this.discordSdk.commands.shareLink({
+           message: ui,
+           custom_id: null !== ii && void 0 !== ii ? ii : void 0
+         }));
+         return Ui ? "share_link" : "share_link_closed"
+       }
+       getLaunchCustomId() {
+         return this.discordSdk.customId
+       }
+       getCurrentChannelType() {
+         const {
+           channelId: ii,
+ ... (111 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L186-L216` → after: `L381-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L381-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L381-L389) · [Before (L186-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/215.js#L186-L216)

```diff
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), FV()
-         } else kV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
-       }
-     }
- 
-     function eV(VV) {
-       let GV, FV;
-       switch (VV.placement) {
-         case "top":
-           GV = (window.innerWidth - VV.width) / 2, FV = MV;
-           break;
-         case "right":
-           GV = window.innerWidth - VV.width - MV, FV = window.innerHeight / 2 - VV.height / 2 - 10;
-           break;
- ... (15 more removed lines; see GitHub link above)
+         Gi.c.set({
+           notchSize: {
+             top: ui("top", window.innerHeight),
+             right: Math.max(ui("right", window.innerWidth), 7),
+             bottom: 0,
+             left: ui("left", window.innerWidth)
+           }
+         })
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   10521: (VV, GV, FV) => {
+   10783: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => NW,
+       g: () => ie,
+       k: () => Ym,
+       l: () => pU
+     });
+     var ei = {};
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L13-L32) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => lV
+       b: () => ce,
+       g: () => xe,
+       f: () => Fe,
+       j: () => ke,
+       l: () => re,
+       o: () => SR,
+       v: () => He,
+       r: () => Ee,
+       x: () => ZR,
+       y: () => WR,
+       z: () => DR,
+       C: () => je,
+       G: () => ne,
+       I: () => lR,
+       J: () => vR,
+       L: () => PR,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L33` → after: `L34-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L34-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L34-L108) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L8-L33)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
-     class lV extends kV.c {
-       constructor(VV) {
-         super(), this.setOnEndCb = VV, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let VV;
-         let GV;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: FV => {
-             const kV = () => {
-               GV && (window.adCompleteSoResume(), GV = !1), VV && (VV(), VV = null)
-             };
-             switch (FV.name) {
- ... (10 more removed lines; see GitHub link above)
+     var Ri = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
+ 
+     function Wi(ii) {
+       return ii && ii.__esModule && Object.prototype.hasOwnProperty.call(ii, "default") ? ii.default : ii
+     }
+     var mi, li = {
+       exports: {}
+     };
+     var Gi, Ii, vi = (mi || (mi = 1, function(ii) {
+         var ui = Object.prototype.hasOwnProperty,
+           Ui = "~";
+ 
+         function ei() {}
+ 
+         function Ri(ii, ui, Ui) {
+           this.fn = ii, this.context = ui, this.once = Ui || !1
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L35-L37` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L110-L111) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L35-L37)

```diff
-               case "SDK_GDPR_TRACKING":
-               case "SDK_GDPR_TARGETING":
-               default:
+               case 2:
+                 vi[Ii].fn.call(vi[Ii].context, ui);
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L39-L40` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L113-L114) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L39-L40)

```diff
-               case "AD_ERROR":
-                 console.error("Gamedis AD_ERROR fired"), kV();
+               case 3:
+                 vi[Ii].fn.call(vi[Ii].context, ui, ei);
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L42-L43` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L116-L117) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L42-L43)

```diff
-               case "AD_IS_ALREADY_RUNNING":
-                 console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), kV();
+               case 4:
+                 vi[Ii].fn.call(vi[Ii].context, ui, ei, Ri);
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L45-L46` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L119-L122) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L45-L46)

```diff
-               case "DISPLAYAD_ERROR":
-                 console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(FV)
+               default:
+                 if (!Gi)
+                   for (Pi = 1, Gi = new Array(Si - 1); Pi < Si; Pi++) Gi[Pi - 1] = arguments[Pi];
+                 vi[Ii].fn.apply(vi[Ii].context, Gi)
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L49-L52` → after: `L125-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L125-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L125-L616) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L49-L52)

```diff
-         }, await (0, iV.e)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new lV((GV => {
-           VV = GV
+           return !0
+         }, li.prototype.on = function(ii, ui, Ui) {
+           return Wi(this, ii, ui, Ui, !1)
+         }, li.prototype.once = function(ii, ui, Ui) {
+           return Wi(this, ii, ui, Ui, !0)
+         }, li.prototype.removeListener = function(ii, ui, ei, Ri) {
+           var Wi = Ui ? Ui + ii : ii;
+           if (!this._events[Wi]) return this;
+           if (!ui) return mi(this, Wi), this;
+           var li = this._events[Wi];
+           if (li.fn) li.fn !== ui || Ri && !li.once || ei && li.context !== ei || mi(this, Wi);
+           else {
+             for (var Gi = 0, Ii = [], vi = li.length; Gi < vi; Gi++)(li[Gi].fn !== ui || Ri && !li[Gi].once || ei && li[Gi].context !== ei) && Ii.push(li[Gi]);
+             Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
+           }
+           return this
+ ... (476 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L55-L56` → after: `L619-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L619-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L619-L1136) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L55-L56)

```diff
-       playVideoAd(VV, GV) {
-         this.setOnEndCb(VV), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       refinement(ii, ui) {
+         return this._refinement(((Ui, ei) => !!ii(Ui) || (ei.addIssue("function" === typeof ui ? ui(Ui, ei) : ui), !1)))
+       }
+       _refinement(ii) {
+         return new yu({
+           schema: this,
+           typeName: Bu.ZodEffects,
+           effect: {
+             type: "refinement",
+             refinement: ii
+           }
+         })
+       }
+       superRefine(ii) {
+         return this._refinement(ii)
+       }
+ ... (502 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L58-L59` → after: `L1138-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L1138-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L1138-L1612) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+     }
+ 
+     function Wu(ii, ui) {
+       const Ui = (ii.toString().split(".")[1] || "").length,
+         ei = (ui.toString().split(".")[1] || "").length,
+         Ri = Ui > ei ? Ui : ei;
+       return parseInt(ii.toFixed(Ri).replace(".", "")) % parseInt(ui.toFixed(Ri).replace(".", "")) / Math.pow(10, Ri)
+     }
+     Ru.create = ii => {
+       var ui;
+       return new Ru({
+         checks: [],
+         typeName: Bu.ZodString,
+         coerce: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.coerce) && void 0 !== ui && ui,
+         ...Ki(ii)
+       })
+ ... (459 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L61-L64` → after: `L1614-L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L1614-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L1614-L2162) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/216.js#L61-L64)

```diff
-       renderBanner(VV) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(VV.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, VV.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: VV.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((VV => console.info(VV)))) : console.error("window.gdsdk.AdType.Display is undefined")
+     }
+     Du.create = ii => new Du({
+       typeName: Bu.ZodAny,
+       ...Ki(ii)
+     });
+     class Zu extends ci {
+       constructor() {
+         super(...arguments), this._unknown = !0
+       }
+       _parse(ii) {
+         return qi(ii.data)
+       }
+     }
+     Zu.create = ii => new Zu({
+       typeName: Bu.ZodUnknown,
+       ...Ki(ii)
+ ... (533 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   10528: (VV, GV, FV) => {
+   10787: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => lV
+       BloxdMsnAccountSdk: () => Si,
+       MsnSdkAdaptor: () => Xi
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L10` → after: `L9-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L9-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L9-L110) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L8-L10)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
-     class lV extends kV.c {
+     var ei = Ui(1764),
+       Ri = Ui(1442),
+       Wi = Ui(6790),
+       mi = Ui(458),
+       li = Ui(2356);
+     const Gi = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let Ii = null;
+ 
+     function vi() {
+       return Ii ??= async function() {
+         await (0, Ri.b)(Gi, {}, !1);
+         for (let ii = 0; ii < 50 && !window.$msstart; ii++) await (0, mi.I)(100)
+       }(), Ii
+     }
+     class Si {
+       constructor() {}
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L12-L24` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L112) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L12-L24)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const VV = document.getElementsByClassName("ads-popup");
-         for (const GV of VV) GV instanceof HTMLElement && (GV.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L27` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L115) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L27)

```diff
-         return await (0, iV.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, iV.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new lV
+         return await vi(), new Xi
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L30-L31` → after: `L118-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L118-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L118-L186) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L30-L31)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+         this.playVideoOrRewarded("video", ii, ii)
+       }
+       playRewarded(ii, ui) {
+         this.playVideoOrRewarded("rewarded", ii, ui)
+       }
+       canShowBloxdAd(ii) {
+         for (const ui in Zi)
+           if (ii.adId in Zi[ui]) return !1;
+         return !0
+       }
+       async renderBanner(ii) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Wi.e)(ii)}: msn placement is already showing so not requesting`);
+         const ui = Zi[ii.adType][ii.adId];
+         if ((0, mi.C)(ui)) return void console.warn(`AD ${(0,Wi.e)(ii)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const Ui = [];
+         for (const ei of ui)
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L33-L53` → after: `L188-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L188-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L188-L216) · [Before (L33-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/217.js#L33-L53)

```diff
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), VV()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
-       }
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
- ... (5 more removed lines; see GitHub link above)
+           }), Ui()
+         } else ei(`AD: Can't play MSN ${ii} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function Qi(ii) {
+       let ui, Ui;
+       switch (ii.placement) {
+         case "top":
+           ui = (window.innerWidth - ii.width) / 2, Ui = Pi;
+           break;
+         case "right":
+           ui = window.innerWidth - ii.width - Pi, Ui = window.innerHeight / 2 - ii.height / 2 - 10;
+           break;
+         case "left":
+           ui = Pi, Ui = window.innerHeight / 2 - ii.height / 2 - 10
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   10536: (VV, GV, FV) => {
+   10793: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L6)

```diff
-       AdMobSdkAdaptor: () => UV
+       GameDistributionSdkAdaptor: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L31` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L8-L12) · [Before (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L8-L31)

```diff
-     var kV = FV(1835),
-       iV = FV(21),
-       lV = FV(7234),
-       fV = FV(2366),
-       KV = FV(2394),
-       yV = FV(940),
-       IV = FV(10541),
-       dV = FV(2005),
-       XV = FV(2013),
-       MV = FV(2008);
- 
-     function LV(VV, GV, FV) {
-       try {
-         (0, XV.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: VV,
- ... (8 more removed lines; see GitHub link above)
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     class Wi extends ei.b {
+       constructor(ii) {
+         super(), this.setOnEndCb = ii, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L33-L195` → after: `L14-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L14-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L14-L52) · [Before (L33-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L33-L195)

```diff
-     }
-     const jV = new Set(["busy", "unsupported", "notInApp"]);
-     const RV = [];
-     let eV = !1;
- 
-     function gV(VV) {
-       const GV = RV.find((GV => GV.requestName === VV));
-       void 0 === GV || GV.opened || (GV.opened = !0, LV("app_ad_opened", performance.now() - GV.requestedAtMs))
-     }
- 
-     function YV(VV, GV, FV, kV, iV) {
-       const lV = performance.now();
-       queueMicrotask((() => {
-         ! function(VV, GV, FV, kV, iV, lV) {
-           LV("app_ad_requested", FV, VV), eV || (eV = !0, (0, fV.observeAppRequestProgress)(gV));
-           const yV = {
- ... (147 more removed lines; see GitHub link above)
+       static async setup() {
+         let ii;
+         let ui;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Ui => {
+             const ei = () => {
+               ui && (window.adCompleteSoResume(), ui = !1), ii && (ii(), ii = null)
+             };
+             switch (Ui.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), ui = !1, ii ? (ii(), ii = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L198-L200` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L55-L56) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L198-L200)

```diff
-       static async setup() {
-         const VV = "mobileIos" === oV.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${VV}`), new UV(VV)
+       playVideoAd(ii, ui) {
+         this.setOnEndCb(ii), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L202-L273` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L58-L59) · [Before (L202-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L202-L273)

```diff
-       muteGameDuring(VV) {
-         return this.fullScreenAdsInFlight++, iV.e.set({
-           soundOnFromAd: !1
-         }), VV.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (iV.e.set({
-             soundOnFromAd: !0
-           }), lV.b.recoverAudio())
-         }))
-       }
-       playRewarded(VV, GV) {
-         const FV = this.adUnitIds.rewarded,
-           kV = fV.appBridge.request("ads.showRewarded", {
-             placementId: FV
-           });
-         YV("rewarded", "ads.showRewarded", kV, this.muteGameDuring(kV).then((FV => {
-           let {
- ... (56 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L276-L326` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L62-L64) · [Before (L276-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/218.js#L276-L326)

```diff
-         var GV;
-         const FV = (0, OV.b)(VV),
-           kV = this.adUnitIds.banners[FV];
-         if (void 0 === kV) return;
-         const iV = document.getElementById(VV.divId);
-         if (!iV) return console.warn(`AD ${FV}: AdMob renderBanner called but div ${VV.divId} is not in DOM`), void this.clearKeptBanner(VV);
-         const lV = iV.getBoundingClientRect(),
-           KV = window.innerWidth,
-           yV = window.innerHeight;
-         if (0 === KV || 0 === yV) return console.warn(`AD ${FV}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(VV);
-         const IV = (0, aV.f)(VV.alias, lV.width, lV.height);
-         if (0 === IV.length) {
-           console.log(`AD ${FV}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${lV.width}x${lV.height} slot`);
-           const VV = this.bannerPlacementByBloxdId.get(FV);
-           return void(void 0 !== VV && this.dropBanner(FV, VV))
-         }
- ... (35 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ii.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ii.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: ii.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ii => console.info(ii)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   10553: (VV, GV, FV) => {
+   10798: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => lV
+       CoolMathGamesSdkAdaptor: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/219.js#L8-L10)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
-     class lV extends kV.c {
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     class Wi extends ei.b {
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L12` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L12-L24) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/219.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const ii = document.getElementsByClassName("ads-popup");
+         for (const ui of ii) ui instanceof HTMLElement && (ui.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L15-L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L27) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/219.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
-           window.adsbygoogle.push(VV)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, iV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new lV
+         return await (0, Ri.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Ri.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Wi
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L30-L49` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L30-L36) · [Before (L30-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/219.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let FV = !1;
-         const kV = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FV = !0, VV()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === GV ? "start" : "next",
-           name: GV,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(kV), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ii()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L4)

```diff
-   10556: (VV, GV, FV) => {
+   10802: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L6)

```diff
-       AditudeSdkAdaptor: () => fV
+       AdMobSdkAdaptor: () => fi
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L8-L9` → after: `L8-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L8-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L8-L148) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L8-L9)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
+     var ei = Ui(1764),
+       Ri = Ui(22),
+       Wi = Ui(7473),
+       mi = Ui(2319),
+       li = Ui(2345),
+       Gi = Ui(910),
+       Ii = Ui(10804),
+       vi = Ui(1978),
+       Si = Ui(1991),
+       Pi = Ui(1982);
+ 
+     function Di(ii, ui, Ui) {
+       try {
+         (0, Si.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: ii,
+ ... (125 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L11-L12` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L150-L173) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L14-L16` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L175-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L175-L196) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L14-L16)

```diff
-     class fV extends kV.c {
-       constructor() {
-         super(), this.name = "aditude"
+     class fi extends ei.b {
+       constructor(ii) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
+           const ui = this.unsettledInterstitials[0];
+           var Ui;
+           "ads.showInterstitial" !== ii || void 0 === ui || ui.opened || (ui.opened = !0, null === (Ui = ui.onCovers) || void 0 === Ui || Ui.call(ui))
+         })), mi.appBridge.on("ads.bannerStatus", (ii => {
+           let {
+             placementId: ui,
+             shown: Ui,
+             error: ei
+           } = ii;
+           const Ri = this.loadsAwaitingAnswer.delete(ui),
+             Wi = this.isPlacementUp(ui);
+           if (this.answers.answered(ui, {
+               answersLoad: Ri,
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L19-L24` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L199-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L199-L209) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L19-L24)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, iV.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new fV
-       }
-       playVideoAd(VV, GV) {
-         this.playVideoOrRewarded("video", VV, VV)
+         const ii = "mobileIos" === si.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${ii}`), new fi(ii)
+       }
+       muteGameDuring(ii) {
+         return this.fullScreenAdsInFlight++, Ri.c.set({
+           soundOnFromAd: !1
+         }), ii.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Ri.c.set({
+             soundOnFromAd: !0
+           }), Wi.c.recoverAudio())
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L27` → after: `L212-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L212-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L212-L273) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L27)

```diff
-         this.playVideoOrRewarded("rewarded", VV, GV)
+         const Ui = this.adUnitIds.rewarded,
+           ei = mi.appBridge.request("ads.showRewarded", {
+             placementId: Ui
+           });
+         Yi("rewarded", "ads.showRewarded", ei, this.muteGameDuring(ei).then((Ui => {
+           let {
+             rewarded: ei
+           } = Ui;
+           ei ? ii() : ui()
+         }), (ii => {
+           console.warn(`AD ${Ui}: AdMob rewarded failed:`, ii), ui()
+         })), (ii => {
+           let {
+             rewarded: ui
+           } = ii;
+           return ui ? "rewarded" : "not_rewarded"
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L43-L69` → after: `L277-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L277-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L277-L304) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L43-L69)

```diff
-         let iV = !1;
-         const fV = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", iV = !0
-           },
-           KV = (VV, GV) => {
-             console.error(`AD: Error while playing Aditude video ad: ${VV}:`, GV), fV(), FV()
-           };
-         if (console.log(`AD: Requesting Aditude ${VV} ad`), void 0 === (null === (kV = window.tude) || void 0 === kV ? void 0 : kV.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${VV} ad playing`), void KV("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: lV[VV],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((FV => {
- ... (11 more removed lines; see GitHub link above)
+         const Ui = (0, Oi.e)(ii),
+           ei = this.adUnitIds.banners[Ui];
+         if (void 0 === ei) return;
+         const Ri = document.getElementById(ii.divId);
+         if (!Ri) return console.warn(`AD ${Ui}: AdMob renderBanner called but div ${ii.divId} is not in DOM`), void this.clearKeptBanner(ii);
+         const Wi = Ri.getBoundingClientRect(),
+           li = window.innerWidth,
+           Gi = window.innerHeight;
+         if (0 === li || 0 === Gi) return console.warn(`AD ${Ui}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ii);
+         const Ii = (0, ji.i)(ii.alias, Wi.width, Wi.height);
+         if (0 === Ii.length) {
+           console.log(`AD ${Ui}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Wi.width}x${Wi.height} slot`);
+           const ii = this.bannerPlacementByBloxdId.get(Ui);
+           return void(void 0 !== ii && this.dropBanner(Ui, ii))
+         }
+         const vi = this.bannerPlacementByBloxdId.get(Ui) === ei,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L71-L79` → after: `L306-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L306-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/220.js#L306-L386) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/220.js#L71-L79)

```diff
-               kV(500), kV(1e3), kV(1500), kV(2e3)
-             })).catch((VV => {
-               KV("Error occurred while requesting instream player", VV)
-             }))
-           } catch (FV) {
-             KV("Failed to request instream player", FV)
-           }
-         }))
-       }
+             return mi.left >= -1 && mi.top >= -1 && mi.right <= Ui.width + 1 && mi.bottom <= Ui.height + 1 ? (0, Vi.h)(mi, ui.width * ei / 2, ui.height * ei / 2) : {
+               left: ni.c.clamp(ii.left, 0, Ui.width),
+               top: ni.c.clamp(ii.top, 0, Ui.height),
+               right: ni.c.clamp(ii.right, 0, Ui.width),
+               bottom: ni.c.clamp(ii.bottom, 0, Ui.height)
+             }
+           }(Wi, Di, {
+             width: li,
+             height: Gi
+           }, ji.e),
+           Xi = {
+             x1: Zi.left / li * 100,
+             y1: Zi.top / Gi * 100,
+             x2: Zi.right / li * 100,
+             y2: Zi.bottom / Gi * 100
+           };
+ ... (65 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L5-L3063` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/221.js#L4-L51) · [Before (L5-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/221.js#L5-L3063)

```diff
-   10582: (VV, GV, FV) => {
-     var kV = FV(10590);
-     GV.d = {
-       prefix: kV.prefix,
-       iconName: kV.iconName,
-       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
-     }, GV.g = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
-   },
-   10598: (VV, GV) => {
-     var FV = "alarm-clock",
-       kV = [9200],
-       iV = "f34e",
-       lV = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     GV.d = {
-       prefix: "fas",
-       iconName: FV,
- ... (3043 more removed lines; see GitHub link above)
+   10817: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       AdsenseForGamesSdkAdaptor: () => Wi
+     });
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     class Wi extends ei.b {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ii) {
+           window.adsbygoogle.push(ii)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/222.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/222.js#L4-L28)

```diff
-   12210: (VV, GV) => {
-     var FV = "youtube",
-       kV = [61802],
-       iV = "f167",
-       lV = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     GV.d = {
-       prefix: "fab",
-       iconName: FV,
-       icon: [576, 512, kV, iV, lV]
-     }, GV.f = GV.d
-   },
-   41553: (VV, GV) => {
-     var FV = "anchor",
-       kV = [9875],
-       iV = "f13d",
-       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   10826: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       AditudeSdkAdaptor: () => mi
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L281` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/222.js#L8-L80) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/222.js#L30-L281)

```diff
-     var FV = "bolt",
-       kV = [9889, "zap"],
-       iV = "f0e7",
-       lV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     GV.definition = {
-       prefix: "fas",
-       iconName: FV,
-       icon: [448, 512, kV, iV, lV]
-     }, GV.faBolt = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
-   },
-   10825: (VV, GV) => {
-     var FV = "circle",
-       kV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       iV = "f111",
-       lV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     GV.b = {
- ... (236 more removed lines; see GitHub link above)
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     const Wi = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class mi extends ei.b {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Ri.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new mi
+       }
+       playVideoAd(ii, ui) {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4-L11` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L5-L56) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L4-L11)

```diff
-   12899: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => gV,
-       d: () => RV,
-       f: () => eV,
-       j: () => jV,
-       m: () => LV,
-       p: () => MV
+   10851: (ii, ui, Ui) => {
+     var ei = Ui(10854);
+     ui.b = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+     }, ui.d = ui.b, ei.prefix, ei.iconName, ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData, ei.aliases
+   },
+   10860: (ii, ui) => {
+     var Ui = "alarm-clock",
+       ei = [9200],
+       Ri = "f34e",
+       Wi = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L13-L137` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L58-L136) · [Before (L13-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L13-L137)

```diff
-     FV(76);
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(799),
-       fV = FV(3319),
-       KV = FV(1565),
-       yV = FV(5029),
-       IV = FV(12907),
-       dV = FV(1444);
- 
-     function XV(VV) {
-       return (0, IV.q)(VV, lV.j, IV.g, IV.i, IV.j)
-     }
- 
-     function MV(VV) {
-       const GV = [];
- ... (109 more removed lines; see GitHub link above)
+     var Ui = "angles-up",
+       ei = ["angle-double-up"],
+       Ri = "f102",
+       Wi = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faAnglesUp = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10891: (ii, ui) => {
+     var Ui = "archway",
+       ei = [],
+       Ri = "f557",
+       Wi = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     ui.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L139-L329` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L138-L166) · [Before (L139-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L139-L329)

```diff
-     var kV = FV(76),
-       iV = FV(7008),
-       lV = FV(1472),
-       fV = FV(1966),
-       KV = FV(27),
-       yV = FV(6432),
-       IV = FV(3319),
-       dV = FV(799),
-       XV = FV(2645),
-       MV = FV(2696),
-       LV = FV(1565),
-       jV = FV(21),
-       RV = FV(2208),
-       eV = FV(12899),
-       gV = FV(12912),
-       YV = FV(12907),
- ... (175 more removed lines; see GitHub link above)
+     var Ui = "arrow-up-right-from-square",
+       ei = ["external-link"],
+       Ri = "f08e",
+       Wi = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faArrowUpRightFromSquare = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10935: (ii, ui, Ui) => {
+     var ei = Ui(10944);
+     ui.e = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L331-L334` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L168-L176) · [Before (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L331-L334)

```diff
-     var kV = FV(2626);
-     const iV = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       lV = VV => "string" === typeof VV.icon && "" !== VV.icon && "string" === typeof VV.keycode && iV.test(VV.keycode),
-       fV = VV => "Space" === VV ? "_" : kV.h[VV]
+     var Ui = "arrows-left-right",
+       ei = ["arrows-h"],
+       Ri = "f07e",
+       Wi = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.faArrowsLeftRight = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 576, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L336-L338` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L178-L180) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L336-L338)

```diff
-   12912: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV
+   10954: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L340-L344` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L182-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L182-L190) · [Before (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L340-L344)

```diff
-     var kV = FV(21);
- 
-     function iV() {
-       return !kV.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+     var Ui = "arrows-rotate",
+       ei = [128472, "refresh", "sync"],
+       Ri = "f021",
+       Wi = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faArrowsRotate = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 7. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L346-L354` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L192-L194) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L346-L354)

```diff
-   12934: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => XV,
-       d: () => RV,
-       f: () => jV,
-       g: () => wV,
-       h: () => eV,
-       l: () => YV,
-       p: () => gV
+   10944: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
```

#### 8. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L356-L527` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L196-L240) · [Before (L356-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L356-L527)

```diff
-     var kV = FV(76),
-       iV = FV(4307),
-       lV = FV(27),
-       fV = FV(21),
-       KV = FV(12943),
-       yV = FV(12930),
-       IV = FV(971),
-       dV = FV(5006);
-     const XV = 2e3,
-       MV = 2,
-       LV = 8;
- 
-     function jV(VV, GV) {
-       let {
-         lowPriority: FV = !1
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
- ... (156 more removed lines; see GitHub link above)
+     var Ui = "arrows-up-down-left-right",
+       ei = ["arrows"],
+       Ri = "f047",
+       Wi = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faArrowsUpDownLeftRight = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10958: (ii, ui) => {
+     var Ui = "award",
+       ei = [],
+       Ri = "f559",
+       Wi = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     ui.e = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L529-L556` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L242-L318) · [Before (L529-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L529-L556)

```diff
-     const kV = 14,
-       iV = 6,
-       lV = (kV + iV) / 2,
-       fV = 200,
-       KV = fV / 2,
-       yV = fV / 2 - 1,
-       IV = iV / kV * (fV / 2),
-       dV = (VV, GV) => -Math.PI / 2 + 2 * VV * Math.PI / GV,
-       XV = (VV, GV, FV) => {
-         const kV = 2 * Math.PI / FV;
-         return (Math.round((Math.atan2(GV, VV) + Math.PI / 2) / kV) % FV + FV) % FV
-       },
-       MV = .5,
-       LV = (VV, GV, FV) => Math.hypot(VV.x, VV.y) < MV ? FV : XV(VV.x, VV.y, GV),
-       jV = (VV, GV, FV, kV, iV) => {
-         const lV = Math.PI / GV,
- ... (12 more removed lines; see GitHub link above)
+     var Ui = "bars",
+       ei = ["navicon"],
+       Ri = "f0c9",
+       Wi = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faBars = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   10983: (ii, ui) => {
+     var Ui = [128716],
+       ei = "f236",
+       Ri = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     ui.d = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L558-L654` → after: `L320-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L320-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L320-L375) · [Before (L558-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L558-L654)

```diff
-     var kV = FV(76),
-       iV = FV(21),
-       lV = FV(12930),
-       fV = FV(12934),
-       KV = FV(5006),
-       yV = FV(12899),
-       IV = FV(12943),
-       dV = FV(1754);
-     const XV = 150,
-       MV = 1e3;
- 
-     function LV() {
-       const VV = (0, dV.n)("wheelClosedDraw");
-       return "zero" === VV || "off" === VV ? VV : "nearZero"
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+     var Ui = "bolt",
+       ei = [9889, "zap"],
+       Ri = "f0e7",
+       Wi = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faBolt = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11027: (ii, ui) => {
+     var Ui = "bookmark",
+       ei = [128278, 61591],
+       Ri = "f02e",
+       Wi = "M64 0C28.7 0 0 28.7 0 64L0 480c0 11.5 6.2 22.2 16.2 27.8s22.3 5.5 32.2-.4L192 421.3 335.5 507.4c9.9 5.9 22.2 6.1 32.2 .4S384 491.5 384 480l0-416c0-35.3-28.7-64-64-64L64 0z";
+     ui.b = {
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L656-L673` → after: `L377-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L377-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L377-L452) · [Before (L656-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L656-L673)

```diff
-     var kV = FV(76),
-       iV = FV(12874),
-       lV = FV(4304);
- 
-     function fV() {
-       const VV = (0, lV.l)("shopInfo"),
-         [, GV] = (0, kV.useState)((() => (0, iV.b)(VV)));
-       return (0, lV.h)("shopInfo", (VV => {
-         GV((0, iV.b)(VV))
-       })), !(0, iV.b)(VV)
-     }
-   },
-   12838: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       f: () => fV,
- ... (2 more removed lines; see GitHub link above)
+     var Ui = "camera",
+       ei = [62258, "camera-alt"],
+       Ri = "f030",
+       Wi = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCamera = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11055: (ii, ui, Ui) => {
+     var ei = Ui(11057);
+     ui.e = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L675-L717` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L454-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L454-L532) · [Before (L675-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L675-L717)

```diff
-     var kV = FV(12846);
-     const iV = VV => {
-         const GV = [];
-         VV.holdingGun && GV.push({
-           kind: "reload"
-         }), VV.touchscreenActionButton && GV.push({
-           kind: "touchButton",
-           label: VV.touchscreenActionButton
-         });
-         for (const lV of null !== (FV = null === (iV = VV.customButtons) || void 0 === iV ? void 0 : iV.filter(kV.f)) && void 0 !== FV ? FV : []) {
-           var FV, iV;
-           GV.push({
-             kind: "customButton",
-             id: lV.id,
-             icon: lV.icon,
-             description: lV.description
- ... (27 more removed lines; see GitHub link above)
+     var Ui = "cart-shopping",
+       ei = [128722, "shopping-cart"],
+       Ri = "f07a",
+       Wi = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [640, 512, ei, Ri, Wi]
+     }, ui.faCartShopping = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 640, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11097: (ii, ui) => {
+     var Ui = "check",
+       ei = [10003, 10004],
+       Ri = "f00c",
+       Wi = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     ui.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L719-L740` → after: `L534-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L534-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L534-L542) · [Before (L719-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L719-L740)

```diff
-     var kV = FV(76),
-       iV = FV(27),
-       lV = FV(1966),
-       fV = FV(12838),
-       KV = FV(12854);
-     let yV = null;
-     const IV = () => yV,
-       dV = VV => {
-         (0, fV.h)(yV, VV) || (yV = VV, iV.i.wX(KV.e, yV))
-       },
-       XV = () => {
-         const [VV, GV] = (0, kV.useState)(IV);
-         return (0, lV.d)(KV.e, GV), VV
-       };
-     let MV = !1;
-     const LV = VV => {
- ... (6 more removed lines; see GitHub link above)
+     var Ui = "circle-info",
+       ei = ["info-circle"],
+       Ri = "f05a",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCircleInfo = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 14. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L742-L750` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L544-L546) · [Before (L742-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L742-L750)

```diff
-   12854: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       e: () => kV,
-       h: () => iV,
-       i: () => KV,
-       m: () => yV,
-       o: () => IV,
-       s: () => fV
+   11134: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L752-L765` → after: `L548-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L548-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L548-L571) · [Before (L752-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L752-L765)

```diff
-     const kV = "controllerActionHintChanged",
-       iV = "controllerActionWheelHintChanged",
-       lV = "controllerOpenChat",
-       fV = "controllerSneakToggledChanged",
-       KV = "controllerAttackLatchedChanged",
-       yV = "controllerDropStackHoldChanged",
-       IV = "controllerPickBlockHintChanged"
-   },
-   12787: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV,
-       g: () => lV,
-       j: () => yV,
-       l: () => KV
+     var Ui = "circle-plus",
+       ei = ["plus-circle"],
+       Ri = "f055",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCirclePlus = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11136: (ii, ui) => {
+     var Ui = "circle-xmark",
+       ei = [61532, "times-circle", "xmark-circle"],
+       Ri = "f057",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     ui.d = {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L767-L791` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L573-L581) · [Before (L767-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L767-L791)

```diff
-     var kV = FV(1966),
-       iV = FV(1920);
-     const lV = "controllerInventoryCursorChanged",
-       fV = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
- ... (9 more removed lines; see GitHub link above)
+     var Ui = "clock-rotate-left",
+       ei = ["history"],
+       Ri = "f1da",
+       Wi = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.faClockRotateLeft = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 576, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 17. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L793-L801` → after: `L583-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L583-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L583-L670) · [Before (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L793-L801)

```diff
-   12778: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV,
-       e: () => KV,
-       g: () => yV,
-       j: () => fV,
-       l: () => lV,
-       n: () => dV,
-       r: () => XV
+   11158: (ii, ui) => {
+     var Ui = "cloud-bolt",
+       ei = [127785, "thunderstorm"],
+       Ri = "f76c",
+       Wi = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.f = ui.e
+   },
+   11161: (ii, ui) => {
+     var Ui = "cloud-fog",
+       ei = [127787, "fog"],
+       Ri = "f74e",
+       Wi = "M32 224c0 53 43 96 96 96l320 0c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1-112 112 0 7.1 .7 14.1 1.9 20.8-38.3 12.6-65.9 48.7-65.9 91.2zM512 392c0-13.3- … [truncated]
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L803-L827` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L672-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L672-L680) · [Before (L803-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L803-L827)

```diff
-     let kV = null;
-     const iV = new Set,
-       lV = VV => (kV = VV, () => {
-         if (kV === VV) {
-           kV = null;
-           for (const VV of iV) VV()
-         }
-       }),
-       fV = VV => (iV.add(VV), () => {
-         iV.delete(VV)
-       }),
-       KV = () => kV,
-       yV = () => null !== kV;
-     let IV = null;
-     const dV = VV => {
-         IV = VV
- ... (9 more removed lines; see GitHub link above)
+     var Ui = "comment-dots",
+       ei = [128172, 62075, "commenting"],
+       Ri = "f4ad",
+       Wi = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faCommentDots = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 19. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L829-L832` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L682-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L682-L714) · [Before (L829-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L829-L832)

```diff
-   12789: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => lV,
-       f: () => fV
+   11213: (ii, ui) => {
+     var Ui = "comment-smile",
+       ei = [],
+       Ri = "f4b4",
+       Wi = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     ui.b = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.f = ui.b
+   },
+   11217: (ii, ui, Ui) => {
+     var ei = Ui(11207);
+     ui.d = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L834-L858` → after: `L716-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L716-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L716-L884) · [Before (L834-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L834-L858)

```diff
-     var kV = FV(76);
-     const iV = new WeakMap,
-       lV = VV => {
-         var GV, FV;
-         return null !== (GV = null === (FV = iV.get(VV)) || void 0 === FV ? void 0 : FV.current) && void 0 !== GV ? GV : null
-       },
-       fV = (VV, GV) => {
-         const FV = (0, kV.useRef)(GV);
-         FV.current = GV;
-         const lV = (0, kV.useRef)(null);
-         (0, kV.useEffect)((() => {
-           const GV = VV.current,
-             kV = lV.current;
-           GV !== kV && (kV && iV.get(kV) === FV && iV.delete(kV), lV.current = GV, GV && iV.set(GV, FV))
-         })), (0, kV.useEffect)((() => () => {
-           const VV = lV.current;
- ... (9 more removed lines; see GitHub link above)
+     var Ui = "computer-mouse",
+       ei = [128433, "mouse"],
+       Ri = "f8cc",
+       Wi = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faComputerMouse = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11226: (ii, ui) => {
+     var Ui = "cookie",
+       ei = [127850],
+       Ri = "f563",
+       Wi = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     ui.c = {
+ ... (153 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L860-L870` → after: `L886-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L886-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L886-L894) · [Before (L860-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L860-L870)

```diff
-     FV(27);
-     var kV = FV(2642),
-       iV = FV(1920),
-       lV = FV(1909);
-     const fV = VV => {
-         var GV, FV;
-         return (0, lV.k)() && null !== (GV = null === (FV = (0, iV.f)()) || void 0 === FV ? void 0 : FV.getGlyphForNoaAction(VV)) && void 0 !== GV ? GV : null
-       },
-       KV = "controllerGlyph:",
-       yV = VV => VV.startsWith(KV);
-     lV.b, kV.e, kV.d
+     var Ui = "ellipsis",
+       ei = ["ellipsis-h"],
+       Ri = "f141",
+       Wi = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faEllipsis = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 22. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L872-L876` → after: `L896-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L896-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L896-L986) · [Before (L872-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L872-L876)

```diff
-   12237: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV,
-       f: () => yV,
-       j: () => lV
+   11338: (ii, ui, Ui) => {
+     var ei = Ui(11332);
+     ui.c = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+     }, ui.d = ui.c, ei.prefix, ei.iconName, ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData, ei.aliases
+   },
+   11344: (ii, ui) => {
+     var Ui = "exclamation",
+       ei = [10069, 10071, 61738],
+       Ri = "M64 432c22.1 0 40 17.9 40 40s-17.9 40-40 40-40-17.9-40-40c0-22.1 17.9-40 40-40zM64 0c26.5 0 48 21.5 48 48 0 .6 0 1.1 0 1.7l-16 304c-.9 17-15 30.3-32 30.3S33 370.7 32 353.7L16 49.7c0-.6 0-1.1 0-1.7 0-26.5 21.5-48 48-48z";
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [128, 512, ei, "21", Ri]
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L878-L938` → after: `L988-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L988-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L988-L1011) · [Before (L878-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L878-L938)

```diff
-     const kV = (VV, GV) => {
-         var FV, kV;
-         return null !== (FV = VV && (null === (kV = Object.getOwnPropertyDescriptor(VV, GV)) || void 0 === kV ? void 0 : kV.get)) && void 0 !== FV ? FV : null
-       },
-       iV = VV => {
-         const GV = VV.vendorName;
-         return "string" === typeof GV ? GV : void 0
-       },
-       lV = VV => {
-         const GV = VV;
-         return {
-           index: GV.index,
-           id: GV.id,
-           connected: GV.connected,
-           mapping: GV.mapping,
-           buttons: Array.from(GV.buttons, (VV => ({
- ... (45 more removed lines; see GitHub link above)
+     var Ui = "face-dizzy",
+       ei = ["dizzy"],
+       Ri = "f567",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faFaceDizzy = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11405: (ii, ui) => {
+     var Ui = "face-raised-eyebrow",
+       ei = [],
+       Ri = "e388",
+       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     ui.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L940-L978` → after: `L1013-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1013-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1013-L1044) · [Before (L940-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L940-L978)

```diff
-     const kV = {
-         min: .1,
-         max: .3
-       },
-       iV = 1e3,
-       lV = 100;
-     class fV {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(VV, GV) {
-         const FV = null === this.lastMs ? 0 : Math.min(Math.max(0, GV - this.lastMs), lV);
-         this.lastMs = GV;
-         const fV = Math.hypot(VV.x, VV.y);
-         if (fV >= kV.max) return this.anchor = null, void(this.returning = !0);
-         fV >= kV.min || (this.returning = !1);
- ... (23 more removed lines; see GitHub link above)
+     var Ui = "face-smile",
+       ei = [128578, "smile"],
+       Ri = "f118",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faFaceSmile = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11419: (ii, ui) => {
+     var Ui = "face-worried",
+       ei = [],
+       Ri = "e3a3",
+       Wi = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     ui.c = {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L980-L1019` → after: `L1046-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1046-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1046-L1074) · [Before (L980-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L980-L1019)

```diff
-     const kV = VV => ({
-         pressed: VV,
-         value: VV ? 1 : 0
-       }),
-       iV = VV => {
-         const GV = GV => {
-             var FV;
-             return null !== (FV = VV.buttons[GV]) && void 0 !== FV ? FV : kV(!1)
-           },
-           FV = GV => {
-             var FV;
-             return null !== (FV = VV.axes[GV]) && void 0 !== FV ? FV : 0
-           },
-           iV = VV.axes.length > 9,
-           lV = iV ? (VV => {
-             const GV = 0 !== VV;
- ... (24 more removed lines; see GitHub link above)
+     var Ui = "feather-pointed",
+       ei = ["feather-alt"],
+       Ri = "f56b",
+       Wi = "M475.3 .1c9.9-.8 19.6 3 26.6 10s10.8 16.7 10 26.6c-4 49.3-17.4 126.2-46.3 199.7-1.8 4.5-5.5 7.9-10.2 9.3L374.5 270c-3.9 1.2-6.5 4.7-6.5 8.8 0 5.1 4.1 9.2 9.2 9.2l38.6 0c12 0 19.7 12.8 13.5 23.1-4 6.7-8.3 13.2-12.7 19.6-2 2.9-5 5-8.4 6.1L310.5 366c-3.9 1.2-6.5 4.7-6.5  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faFeatherPointed = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11435: (ii, ui, Ui) => {
+     var ei = Ui(11440);
+     ui.d = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1021-L1034` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1076-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1076-L1084) · [Before (L1021-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1021-L1034)

```diff
-     let kV = null;
-     const iV = function(VV) {
-         const GV = {
-           cycle: VV,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kV = GV, () => {
-           kV === GV && (kV = null)
-         }
-       },
-       lV = () => {
-         var VV;
-         return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
-       }
+     var Ui = "file-lines",
+       ei = [128441, 128462, 61686, "file-alt", "file-text"],
+       Ri = "f15c",
+       Wi = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faFileLines = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 27. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1036-L1044` → after: `L1086-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1086-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1086-L1192) · [Before (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1036-L1044)

```diff
-   12922: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       c: () => fV,
-       f: () => lV,
-       i: () => kV,
-       j: () => KV,
-       l: () => IV,
-       m: () => dV
+   11458: (ii, ui, Ui) => {
+     var ei = Ui(11440);
+     ui.c = {
+       prefix: ei.prefix,
+       iconName: ei.iconName,
+       icon: [ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData]
+     }, ui.g = ui.c, ei.prefix, ei.iconName, ei.width, ei.height, ei.aliases, ei.unicode, ei.svgPathData, ei.aliases
+   },
+   11462: (ii, ui) => {
+     var Ui = "film",
+       ei = [127902, 62368, "film-alt", "film-simple"],
+       Ri = "f008",
+       Wi = "M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 1 … [truncated]
+     ui.e = {
+       prefix: "fas",
+       iconName: Ui,
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1046-L1060` → after: `L1194-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1194-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1194-L1217) · [Before (L1046-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1046-L1060)

```diff
-     const kV = "controllerActionWheelOpen",
-       iV = "controllerActionWheelAim",
-       lV = "controllerActionWheelCommit",
-       fV = "controllerActionWheelClose",
-       KV = "controllerActionWheelPick";
-     let yV = !1;
-     const IV = () => yV,
-       dV = VV => {
-         yV = VV
-       }
-   },
-   12917: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => lV,
-       g: () => iV
+     var Ui = "gauge-high",
+       ei = [62461, "tachometer-alt", "tachometer-alt-fast"],
+       Ri = "f625",
+       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64 0-16.2-6-31.1-16-42.3l69.5-138.9c5.9-11.9 1.1-26.3-10.7-32.2s-26.3-1.1-32.2 10.7L261.1 288.2c-1.7-.1-3.4-.2-5.1-.2-35.3 0-64 28.7-64 64s28.7 64 64  … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faGaugeHigh = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11527: (ii, ui) => {
+     var Ui = "gavel",
+       ei = ["legal"],
+       Ri = "f0e3",
+       Wi = "M169.6 153.4l-18.7-18.7c-12.5-12.5-12.5-32.8 0-45.3L265.6-25.4c12.5-12.5 32.8-12.5 45.3 0L329.6-6.6c12.5 12.5 12.5 32.8 0 45.3L214.9 153.4c-12.5 12.5-32.8 12.5-45.3 0zM276 211.7l-31.4-31.4 112-112 119.4 119.4-112 112-31.4-31.4-232 232c-15.6 15.6-40.9 15.6-56.6 0s-15.6 … [truncated]
+     ui.d = {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1062-L1066` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1219-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1219-L1227) · [Before (L1062-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1062-L1066)

```diff
-     let kV = 0;
-     const iV = () => {
-         kV++
-       },
-       lV = () => kV
+     var Ui = "gear",
+       ei = [9881, "cog"],
+       Ri = "f013",
+       Wi = "M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 3 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [512, 512, ei, Ri, Wi]
+     }, ui.faGear = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 512, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 30. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1068-L1075` → after: `L1229-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1229-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1229-L1318) · [Before (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1068-L1075)

```diff
-   12805: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => yV,
-       g: () => iV,
-       k: () => fV,
-       m: () => lV,
-       p: () => kV,
-       r: () => IV
+   11532: (ii, ui) => {
+     var Ui = [128142],
+       ei = "f3a5",
+       Ri = "M116.7 33.8c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152zm38.5 39.8c-3.3 2.5-4.2 7-2.1 10.5L210.5 179.8 63.3 192c-4.1 .3-7.3 3.8 … [truncated]
+     ui.c = {
+       prefix: "fas",
+       iconName: "gem",
+       icon: [512, 512, Ui, ei, Ri]
+     }, ui.e = ui.c
+   },
+   11536: (ii, ui) => {
+     var Ui = "gift",
+       ei = [127873],
+       Ri = "f06b",
+       Wi = "M321.5 68.8C329.1 55.9 342.9 48 357.8 48l2.2 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-73.3 0 34.8-59.2zm-131 0l34.8 59.2-73.3 0c-22.1 0-40-17.9-40-40s17.9-40 40-40l2.2 0c14.9 0 28.8 7.9 36.3 20.8zm89.6-24.3l-24.1 41-24.1-41C215.7 16.9 186.1 0 154.2 0L152 0c-48.6 0-88 39 … [truncated]
+     ui.e = {
+ ... (74 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1077-L1098` → after: `L1320-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1320-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1320-L1328) · [Before (L1077-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1077-L1098)

```diff
-     const kV = "controllerQuickChatWheelOpen",
-       iV = "controllerQuickChatWheelAim",
-       lV = "controllerQuickChatWheelCommit",
-       fV = "controllerQuickChatWheelClose";
-     let KV = !1;
-     const yV = () => KV,
-       IV = VV => {
-         KV = VV
-       }
-   },
-   12951: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       return 0 === VV.length ? 0 : VV[Math.min(VV.length - 1, Math.floor(GV * VV.length))]
-     }
- 
-     function iV(VV) {
- ... (6 more removed lines; see GitHub link above)
+     var Ui = "hand-fist",
+       ei = [9994, "fist-raised"],
+       Ri = "f6de",
+       Wi = "M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faHandFist = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
```

#### 32. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1100-L1114` → after: `L1330-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1330-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1330-L1480) · [Before (L1100-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1100-L1114)

```diff
-   12943: (VV, GV, FV) => {
-     FV.d(GV, {
-       B: () => jV,
-       E: () => BV,
-       H: () => LV,
-       d: () => eV,
-       e: () => RV,
-       i: () => oV,
-       j: () => JV,
-       m: () => gV,
-       o: () => DV,
-       r: () => UV,
-       s: () => AV,
-       w: () => YV,
-       x: () => wV
+   11764: (ii, ui) => {
+     var Ui = "hand-holding-box",
+       ei = [],
+       Ri = "f47b",
+       Wi = "M224 121.7L224 0 176 0c-26.5 0-48 21.5-48 48l0 160c0 26.5 21.5 48 48 48l224 0c26.5 0 48-21.5 48-48l0-160c0-26.5-21.5-48-48-48l-48 0 0 121.7c0 3.5-2.8 6.3-6.3 6.3-1.1 0-2.2-.3-3.1-.8l-46.6-26.6c-4.9-2.8-11-2.8-15.9 0l-46.6 26.6c-1 .5-2 .8-3.1 .8-3.5 0-6.3-2.8-6.3-6.3zM … [truncated]
+     ui.b = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.c = ui.b
+   },
+   11577: (ii, ui) => {
+     var Ui = "hand-holding-medical",
+       ei = [],
+       Ri = "e05c",
+       Wi = "M240 24c0-13.3 10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 56 56 0c13.3 0 24 10.7 24 24l0 48c0 13.3-10.7 24-24 24l-56 0 0 56c0 13.3-10.7 24-24 24l-48 0c-13.3 0-24-10.7-24-24l0-56-56 0c-13.3 0-24-10.7-24-24l0-48c0-13.3 10.7-24 24-24l56 0 0-56zM66.7 384l42.5-42.5c24-24 56 … [truncated]
+ ... (135 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1116-L1261` → after: `L1482-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1482-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1482-L1692) · [Before (L1116-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1116-L1261)

```diff
-     var kV = FV(27),
-       iV = FV(12947),
-       lV = FV(12951),
-       fV = FV(1754);
-     const KV = 40;
-     let yV = !1,
-       IV = null,
-       dV = null,
-       XV = 0;
- 
-     function MV() {
-       let VV = 0;
-       return GV => {
-         VV >= KV || (VV++, (0, fV.l)("frame", `${GV} at ${(0,lV.b)(performance.now())} ms${VV===KV?" (last of these lines)":""}`))
-       }
-     }
- ... (130 more removed lines; see GitHub link above)
+     var Ui = "hourglass",
+       ei = [9203, 62032, "hourglass-empty"],
+       Ri = "f254",
+       Wi = "M0 32C0 14.3 14.3 0 32 0L352 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 67.9 67.9c30 30 46.9 70.7 46.9 113.1l0 11c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l0-11c0-42.4 16.9-83.1 46.9-113.1l67. … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faHourglass = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11650: (ii, ui) => {
+     var Ui = "hourglass-clock",
+       ei = [],
+       Ri = "e41b",
+       Wi = "M32 32C32 14.3 46.3 0 64 0L384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 17.9 17.9c-14.4 16.5-26 35.6-34.1 56.4l-29-29-67.9 67.9c-18 18-28.1 42.4-28.1 67.9l0 11 118 0c6 23.3 16.3 45 30 64L64 512c-17.7 0-32-14.3-32-32s14.3-32 32- … [truncated]
+     ui.d = {
+ ... (195 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1263-L1345` → after: `L1694-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L1694-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L1694-L3052) · [Before (L1263-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1263-L1345)

```diff
-     var kV = FV(1690),
-       iV = FV(2429),
-       lV = FV(12237),
-       fV = FV(1922),
-       KV = FV(12232),
-       yV = FV(1935),
-       IV = FV(12241),
-       dV = FV(1266);
-     const XV = 2e3,
-       MV = 300,
-       LV = .25,
-       jV = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       RV = ["pointermove", "touchmove"];
- 
-     function eV() {
-       let VV = performance.now();
- ... (67 more removed lines; see GitHub link above)
+     var Ui = "location-xmark",
+       ei = ["map-marker-times", "map-marker-xmark"],
+       Ri = "f60e",
+       Wi = "M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zm259.9-64.5c-9.4-9.4-24.6-9.4-33.9 0l-33.9 33.9-33.9-33.9c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l33.9 33.9-33.9 33.9c-9.4 9.4- … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [384, 512, ei, Ri, Wi]
+     }, ui.faLocationXmark = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 384, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11747: (ii, ui) => {
+     var Ui = "lock",
+       ei = [128274],
+       Ri = "f023",
+       Wi = "M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z";
+     ui.e = {
+ ... (1343 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1347` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L3054-L3055) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1347)

```diff
-       b: () => fV
+       e: () => Ri,
+       h: () => Wi
```

#### 36. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L1349-L1366` → after: `L3057-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L3057-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/223.js#L3057-L3064) · [Before (L1349-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/223.js#L1349-L1366)

```diff
-     var kV = FV(12876),
-       iV = FV(472),
-       lV = FV(862);
- 
-     function fV(VV) {
-       var GV, FV;
-       if ((0, iV.E)(VV)) return !0;
-       const fV = null !== (GV = null === (FV = lV.siteUsedData[lV.siteUsed]) || void 0 === FV ? void 0 : FV.adConfig.showRewardedAds) && void 0 !== GV && GV;
-       for (const iV in VV) {
-         const GV = VV[iV];
-         if (null !== GV && void 0 !== GV && GV.items)
-           for (const VV in GV.items)
-             if ((0, kV.n)(GV.items[VV], fV)) return !1
-       }
-       return !0
-     }
- ... (2 more removed lines; see GitHub link above)
+     var ei = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       Ri = ei,
+       Wi = ei
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L4-L28) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/224.js#L4-L12)

```diff
-   42367: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       f: () => YV,
-       i: () => LV,
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
-       t: () => gV
+   12542: (ii, ui) => {
+     var Ui = "youtube",
+       ei = [61802],
+       Ri = "f167",
+       Wi = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     ui.c = {
+       prefix: "fab",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.d = ui.c
+   },
+   41658: (ii, ui) => {
+     var Ui = "anchor",
+       ei = [9875],
+       Ri = "f13d",
+       Wi = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L30-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L30-L141) · [Before (L14-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/224.js#L14-L97)

```diff
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
- 
-     function MV() {
-       var VV;
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var Ui = "bolt",
+       ei = [9889, "zap"],
+       Ri = "f0e7",
+       Wi = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, Ri, Wi]
+     }, ui.faBolt = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   11119: (ii, ui) => {
+     var Ui = "circle",
+       ei = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Ri = "f111",
+       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     ui.e = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L99-L118` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L143-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L143-L252) · [Before (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/224.js#L99-L118)

```diff
-     var kV = FV(7025),
-       iV = FV(7008);
- 
-     function lV(VV) {
-       let {
-         children: GV,
-         showing: FV,
-         globallyUniqueKey: lV,
-         alwaysMountChildren: fV = !1,
-         doGameplayStartStopOnShow: KV = !0,
-         keepsMovement: yV = !1
-       } = VV;
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
-     }
-   },
-   42374: (VV, GV, FV) => {
- ... (4 more removed lines; see GitHub link above)
+     var Ui = "plus",
+       ei = [10133, 61543, "add"],
+       Ri = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [448, 512, ei, "2b", Ri]
+     }, ui.faPlus = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = "2b", ui.svgPathData = Ri, ui.aliases = ei
+   },
+   12096: (ii, ui) => {
+     var Ui = "snowflake",
+       ei = [10052, 10054],
+       Ri = "f2dc",
+       Wi = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     ui.e = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L120-L583` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/224.js#L254-L281) · [Before (L120-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/224.js#L120-L583)

```diff
-     var kV = FV(76);
- 
-     function iV(VV) {
-       return KV(VV, yV)
-     }
- 
-     function lV(VV) {
-       return KV(VV, IV)
-     }
- 
-     function fV(VV) {
-       return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
-     }
- 
-     function KV(VV, GV) {
-       const [, FV] = (0, kV.useState)(null);
- ... (448 more removed lines; see GitHub link above)
+     var Ui = "wifi",
+       ei = ["wifi-3", "wifi-strong"],
+       Ri = "f1eb",
+       Wi = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     ui.definition = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.faWifi = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 576, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   },
+   12406: (ii, ui) => {
+     var Ui = "wrench",
+       ei = [128295],
+       Ri = "f0ad",
+       Wi = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     ui.b = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L4)

```diff
-   42367: (VV, GV, FV) => {
+   13277: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L7-L11` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L7-L10) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L7-L11)

```diff
-       f: () => YV,
-       i: () => LV,
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
+       h: () => Xi,
+       l: () => Qi,
+       n: () => Zi,
+       p: () => Di,
```

#### 3. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L13-L21) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L14-L22)

```diff
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
+     Ui(80);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(780),
+       mi = Ui(3314),
+       li = Ui(1470),
+       Gi = Ui(5259),
+       Ii = Ui(13285),
+       vi = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L23-L24) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L24-L28)

```diff
-     function MV() {
-       var VV;
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
-       })
+     function Si(ii) {
+       return (0, Ii.t)(ii, Wi.m, Ii.g, Ii.j, Ii.k)
```

#### 5. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L28-L29) · [Before (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L32-L38)

```diff
-       var GV;
-       let {
-         show: FV
-       } = VV;
-       (0, KV.f)(iV.d, (0, iV.A)());
-       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
-       return (0, IV.useEffect)((() => {
+       const ui = [];
+       for (let ei = 0; ei < Wi.m; ei++) {
```

#### 6. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L31-L33) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L40-L45)

```diff
-         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
-       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
-         showing: FV,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === yV || void 0 === yV ? void 0 : yV.content
-       })
+         ui.push(null !== (Ui = ii[ei]) && void 0 !== Ui ? Ui : null)
+       }
+       return ui
```

#### 7. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L37) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L50-L51)

```diff
-       let GV = jV.get(VV);
-       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
+       return ii.findIndex((ii => null !== ii))
```

#### 8. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L42-L45) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L56)

```diff
-         placement: GV = "bottom"
+         closed: ui,
+         closedDrawing: Ui,
+         closedHighlight: ei,
+         pad: Wi = !1
```

#### 9. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L47-L51) · [Before (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L58-L64)

```diff
-       const FV = (0, IV.useRef)(null);
-       return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
-         ref: FV,
-         id: `clientGameHud-${GV}`,
-         style: {
-           display: "contents"
-         }
+       return Ri()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: Wi,
+         EmoteWheelOverlayClosed: ui,
+         EmoteWheelOverlayClosedDrawing: ui && Ui,
+         EmoteWheelOverlayClosedHighlight: ui && ei
```

#### 10. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L56-L64) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L69)

```diff
-       return (0, yV.f)(RV(VV))
+       return ii.flatMap((ii => {
+         const ui = null !== ii ? (0, Gi.d)("emote", ii) : null;
+         return null !== ui ? [ui] : []
+       }))
+     }
+ 
+     function Qi(ii, ui, Ui) {
+       const ei = null !== ui ? ii[ui] : null;
+       return null !== ei ? (0, mi.j)(ei).displayName : Ui("emotes:pickEmote")
```

#### 11. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L69-L72) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L74-L75)

```diff
-         children: GV,
-         placement: FV = "bottom"
+         slots: ui,
+         highlightedSlotIdx: Ui,
+         centreLabel: ei,
+         onSelect: Pi
```

#### 12. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L77-L78` → after: `L74-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L74-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L74-L168) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L77-L78)

```diff
-       const kV = gV(FV);
-       return kV ? (0, dV.createPortal)(GV, kV) : null
+       const {
+         t: Di
+       } = (0, li.H)();
+       return (0, vi.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * Ii.q + "rem",
+           height: 2 * Ii.q + "rem"
+         },
+         children: [(0, vi.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${Ii.m} ${Ii.m}`,
+           children: [ui.map(((ii, ui) => (0, vi.jsx)("path", {
+             d: Si(ui),
+             className: Ri()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: ui === Ui,
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L83` → after: `L172-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L172-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L172-L302) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L83)

```diff
-       const VV = (0, yV.f)(wV);
+       return "inGame" === Zi.c.get("gameState") && !(0, Xi.q)()
+     }
+     const ni = (0, ei.memo)((function() {
+       const {
+         t: ii
+       } = (0, Di.H)(), {
+         userContext: ui
+       } = (0, Wi.d)(), [Ui, Zi] = (0, ei.useState)(null), [ki, ni] = (0, ei.useState)(null), Vi = (0, ei.useRef)(null), Hi = (0, ei.useCallback)((ii => {
+         Vi.current = ii, ni(ii)
+       }), []), Ei = (0, ei.useRef)(0), fi = (0, ei.useRef)(null), Ni = (0, ei.useRef)({
+         x: 0,
+         y: 0
+       }), yi = (0, ei.useRef)(null), [Ki, ci] = (0, ei.useState)(0), oi = (0, ei.useMemo)((() => {
+         const ii = (0, ti.w)(ui);
+         return (0, Qi.t)(ii)
+       }), [ui, Ki, ui.getOwnedCosmeticPacks(), ui.dailyDrop]), {
+ ... (115 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L85-L87` → after: `L304-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L304-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L304-L313) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === VV ? void 0 : {
-           "--top-hud-floor": `${VV}px`
+         ref: yi,
+         className: (0, Qi.n)({
+           closed: iu,
+           closedDrawing: xi,
+           closedHighlight: null !== ai,
+           pad: "pad" === Ui
+         }),
+         "aria-hidden": !!iu || void 0,
+         onMouseDown: iu ? void 0 : ii => {
+           ii.target === ii.currentTarget && Bi()
```

#### 15. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L89-L91` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L315-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L315-L322) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L89-L91)

```diff
-         children: (0, XV.jsx)(eV, {
-           placement: "topCentre"
-         })
+         children: (0, qi.jsx)(Qi.e, {
+           slots: oi,
+           highlightedSlotIdx: Uu,
+           centreLabel: eu,
+           onSelect: iu ? void 0 : ii => {
+             Bi(), Li(ii)
+           }
+         }, Ai)
```

#### 16. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L95` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L346) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L95)

```diff
-   39246: (VV, GV, FV) => {
+   13315: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L97` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L348-L354) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L97)

```diff
-       b: () => lV
+       c: () => Si,
+       e: () => Xi,
+       i: () => Zi,
+       l: () => di,
+       n: () => Qi,
+       p: () => Yi,
+       r: () => zi
```

#### 18. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L99-L100` → after: `L356-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L356-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L356-L384) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L99-L100)

```diff
-     var kV = FV(7025),
-       iV = FV(7008);
+     var ei = Ui(80),
+       Ri = Ui(4541),
+       Wi = Ui(31),
+       mi = Ui(22),
+       li = Ui(13321),
+       Gi = Ui(13313),
+       Ii = Ui(952),
+       vi = Ui(5220);
+     const Si = 2e3,
+       Pi = 2,
+       Di = 8;
+ 
+     function Zi(ii, ui) {
+       let {
+         lowPriority: Ui = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L104-L111` → after: `L443-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L443-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L443-L511) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L104-L111)

```diff
-         children: GV,
-         showing: FV,
-         globallyUniqueKey: lV,
-         alwaysMountChildren: fV = !1,
-         doGameplayStartStopOnShow: KV = !0,
-         keepsMovement: yV = !1
-       } = VV;
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
+         drawsOnShow: Ui = !1,
+         keepsWatching: Ii = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const vi = Ui || Ii,
+         Si = (0, Ri.j)(),
+         [Pi, Di] = (0, ei.useState)((() => Si.shown || !vi && mi.c.get("isAppSkipped"))),
+         [Zi, Qi] = (0, ei.useState)(!1);
+       return (0, ei.useEffect)((() => {
+         if (Pi) return;
+         let Ui, ei = !1,
+           Ri = () => {},
+           Zi = performance.now(),
+           zi = () => {},
+           di = !vi,
+           si = null,
+           Oi = null,
+ ... (53 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L114` → after: `L514-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L514-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L514-L552) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L114)

```diff
-   12809: (VV, GV, FV) => {
+   13285: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       g: () => li,
+       j: () => Ii,
+       k: () => Gi,
+       m: () => mi,
+       n: () => Ri,
+       q: () => ei,
+       t: () => Zi,
+       u: () => Si,
+       w: () => vi,
+       x: () => Pi,
+       z: () => Di
+     });
+     const ei = 14,
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L134` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1036) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L134)

```diff
-   65217: (VV, GV, FV) => {
+   13304: (ii, ui, Ui) => {
```

#### 22. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L136-L139` → after: `L1038-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1038-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1038-L1040) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L136-L139)

```diff
-       c: () => yV,
-       g: () => fV,
-       j: () => KV,
-       l: () => IV,
+       d: () => Ri,
+       h: () => mi,
+       k: () => Wi,
```

#### 23. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L141` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1042-L1043) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L141)

```diff
-       p: () => MV,
+       n: () => li,
+       q: () => Ii,
```

#### 24. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L144-L165` → after: `L1046-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1046-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1046-L1054) · [Before (L144-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L144-L165)

```diff
-     const kV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       iV = [0, 1, 2, 0, 2, 3],
-       lV = [4, 5];
- 
-     function fV(VV, GV, FV, kV, iV) {
-       for (let fV = 0; fV < 6; fV++) lV.includes(fV) === iV && LV(VV, GV, FV, kV, fV)
-     }
- 
-     function KV(VV, GV, FV, kV) {
-       for (let iV = 0; iV < 6; iV++) LV(VV, GV, FV, kV, iV)
-     }
- 
-     function yV(VV, GV, FV, kV, iV) {
-       for (let lV = 0; lV < 3; lV++) {
-         const [fV, yV] = [(lV + 1) % 3, (lV + 2) % 3];
-         for (const IV of [-1, 1])
- ... (6 more removed lines; see GitHub link above)
+     const ei = "controllerActionWheelOpen",
+       Ri = "controllerActionWheelAim",
+       Wi = "controllerActionWheelCommit",
+       mi = "controllerActionWheelClose",
+       li = "controllerActionWheelPick";
+     let Gi = !1;
+     const Ii = () => Gi,
+       vi = ii => {
+         Gi = ii
```

#### 25. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L233` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1057) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L233)

```diff
-   65376: (VV, GV, FV) => {
+   13300: (ii, ui, Ui) => {
```

#### 26. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L237-L253` → after: `L1062-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1062-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1062-L1066) · [Before (L237-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L237-L253)

```diff
-     var kV = FV(65374);
-     const iV = 5,
-       lV = [0, 0, 0],
-       fV = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
- 
-     function KV(VV, GV, FV, KV, yV, IV) {
-       let [dV, XV, MV] = KV;
-       const LV = (dV + .5 - FV[0]) ** 2 + (XV - FV[1]) ** 2 + (MV + .5 - FV[2]) ** 2;
-       let jV = null;
-       LV <= IV ** 2 && (lV[0] = dV + .5, lV[1] = XV + yV, lV[2] = MV + .5, jV = GV.projectWorldPosToViewport(lV));
-       const RV = null !== jV && jV.x > -iV && jV.x < 100 + iV && jV.y > -iV && jV.y < 100 + iV;
-       return (0, kV.f)(VV, !RV), RV ? (fV.x = jV.x, fV.y = jV.y, fV.distSq = LV, fV) : null
- ... (1 more removed lines; see GitHub link above)
+     let ei = 0;
+     const Ri = () => {
+         ei++
+       },
+       Wi = () => ei
```

#### 27. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L255` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1068) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L255)

```diff
-   65374: (VV, GV, FV) => {
+   13168: (ii, ui, Ui) => {
```

#### 28. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L257-L258` → after: `L1070-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1070-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1070-L1075) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L257-L258)

```diff
-       e: () => fV,
-       f: () => lV
+       c: () => Gi,
+       f: () => Ri,
+       j: () => mi,
+       m: () => Wi,
+       o: () => ei,
+       p: () => Ii
```

#### 29. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L260-L270` → after: `L1077-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1077-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1077-L1087) · [Before (L260-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L260-L270)

```diff
-     const kV = new WeakMap;
- 
-     function iV(VV) {
-       let GV = kV.get(VV);
-       return GV || (GV = {
-         hidden: VV.hidden,
-         x: NaN,
-         y: NaN
-       }, kV.set(VV, GV)), GV
-     }
- 
+     const ei = "controllerQuickChatWheelOpen",
+       Ri = "controllerQuickChatWheelAim",
+       Wi = "controllerQuickChatWheelCommit",
+       mi = "controllerQuickChatWheelClose";
+     let li = !1;
+     const Gi = () => li,
+       Ii = ii => {
+         li = ii
+       }
+   },
+   13335: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L272-L273` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1089) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L272-L273)

```diff
-       const FV = iV(VV);
-       FV.hidden !== GV && (FV.hidden = GV, VV.hidden = GV)
+       return 0 === ii.length ? 0 : ii[Math.min(ii.length - 1, Math.floor(ui * ii.length))]
```

#### 31. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L276-L278` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1092-L1093) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L276-L278)

```diff
-     function fV(VV, GV, FV) {
-       const kV = iV(VV);
-       kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
+     function Ri(ii) {
+       return ii.toFixed(1)
```

#### 32. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L281` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1100) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L281)

```diff
-   65365: (VV, GV, FV) => {
+   13321: (ii, ui, Ui) => {
```

#### 33. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L287-L290` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1105) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L287-L290)

```diff
-       F: () => MV,
-       I: () => RV,
-       K: () => gV,
-       M: () => iV,
+       G: () => Di,
```

#### 34. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L292-L294` → after: `L1107-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1107-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1107-L1110) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L292-L294)

```diff
-       h: () => yV,
-       k: () => wV,
-       o: () => IV,
+       g: () => Xi,
+       i: () => si,
+       m: () => Ni,
+       n: () => zi,
```

#### 35. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L296-L297` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1112-L1113) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L296-L297)

```diff
-       q: () => fV,
-       t: () => lV,
+       r: () => fi,
+       u: () => qi,
```

#### 36. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L300` → after: `L1116-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1116-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1116-L1124) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L300)

```diff
-     var kV = FV(9879);
+     var ei = Ui(31),
+       Ri = Ui(13329),
+       Wi = Ui(13335),
+       mi = Ui(1653);
+     const li = 40;
+     let Gi = !1,
+       Ii = null,
+       vi = null,
+       Si = 0;
```

#### 37. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L302-L303` → after: `L1126-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1126-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1126-L1130) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L302-L303)

```diff
-     function iV(VV) {
-       return Math.floor(VV).toLocaleString("en-US")
+     function Pi() {
+       let ii = 0;
+       return ui => {
+         ii >= li || (ii++, (0, mi.m)("frame", `${ui} at ${(0,Wi.e)(performance.now())} ms${ii===li?" (last of these lines)":""}`))
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L313-L325` → after: `L1133-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1133-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1133-L1152) · [Before (L313-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L313-L325)

```diff
-     function MV(VV) {
-       const GV = VV.split("|")[0];
-       return (0, kV.g)(GV) ? GV === kV.b ? "cryo" : "water" : null
-     }
-     const LV = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ],
-       jV = 63;
+     function Di() {
+       if (Si = 0, Gi) return;
+       Gi = !0, document.hidden && (Ii = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (Ii = performance.now(), vi = null) : vi = performance.now()
+       }));
+       const ii = Pi();
+       ei.h.subscribe("cameraZoomSet", (ui => {
+         0 === Si && ui > 0 ? ii(`zoom left first person (to ${ui.toFixed(1)})`) : Si > 0 && 0 === ui && ii("zoom back to first person"), Si = ui
+       }));
+       const ui = Pi(),
+         Ui = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L327-L344` → after: `L1154-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1154-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1154-L1165) · [Before (L327-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L327-L344)

```diff
-     function RV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const FV = GV ? function(VV, GV, FV) {
-         const kV = LV.findIndex((kV => {
-           let [iV, lV, fV] = kV;
-           return iV === VV && lV === GV && fV === FV
-         }));
-         return kV < 0 ? 0 : 1 << kV
-       }(GV[0], GV[1], GV[2]) : 0;
-       return "maker" === VV ? {
-         kind: VV,
-         faces: FV
-       } : "user" === VV ? {
-         kind: VV,
-         faces: jV & ~FV
-       } : {
- ... (2 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `${ii} prewarm ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
+     }
+ 
+     function Xi(ii, ui) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `chat effect prewarm scope ${ii}, worn in the room: [${ui.join(", ")}], at ${(0,Wi.e)(performance.now())} ms`)
+     }
+ 
+     function Qi(ii, ui, Ui) {
+       if ((0, mi.q)("frame")) {
+         const ei = "menu" === Ui ? "for the menu's tiles" : "for a player present";
+         (0, mi.m)("frame", `chat effect prewarm drew ${ii} ${ei} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
```

#### 40. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L348-L349` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1169-L1170) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L348-L349)

```diff
-     function eV(VV) {
-       return "pipe" === VV || "tank" === VV || "maker" === VV
+     function zi(ii, ui, Ui) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel drawn closed (opacity ${Ui}) ${ii} after ${Math.round(ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
```

#### 41. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L353` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1174) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L353)

```diff
-       return 0 !== (VV.faces & 1 << FV) && 0 !== (GV.faces & 1 << (1 ^ FV)) && (eV(VV.kind) || eV(GV.kind))
+       (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm ${ii} ${ui} after ${Math.round(Ui)} ms, at ${(0,Wi.e)(performance.now())} ms`)
```

#### 42. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L355-L360` → after: `L1176-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1176-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1176-L1185) · [Before (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L355-L360)

```diff
-     const YV = (VV, GV, FV, kV) => ({
-         input: VV,
-         inputAmount: kV,
-         output: GV,
-         outputAmount: FV
-       }),
+ 
+     function di(ii) {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `join wait prewarm off (${ii}), at ${(0,Wi.e)(performance.now())} ms`)
+     }
+ 
+     function si() {
+       (0, mi.q)("frame") && (0, mi.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Wi.e)(performance.now())} ms`)
+     }
+     const Oi = 1e3,
+       ti = 5e3,
```

#### 43. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L362-L407` → after: `L1187-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1187-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1187-L1189) · [Before (L362-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L362-L407)

```diff
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
-           powerPerOp: 60,
-           fluidMade: 12,
-           couplable: !0,
-           couplerSlot: 0
-         },
-         Centrifuge: {
-           kind: "Centrifuge",
-           opMs: 12e3,
-           inputSlot: 0,
- ... (30 more removed lines; see GitHub link above)
+         watching: !1,
+         longestMs: 0,
+         frames: 0
```

#### 44. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L410-L411` → after: `L1192-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1192-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1192-L1194) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L410-L411)

```diff
-     function oV(VV, GV) {
-       return 1e3 * (null !== GV && void 0 !== GV ? GV : 0) / VV.opMs
+     function qi(ii) {
+       var ui;
+       Ti.watching && (Ti.frames++, Ti.longestMs = Math.max(Ti.longestMs, ii), null !== (ui = ki) && void 0 !== ui && ui.tailOver && Ei())
```

#### 45. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L415-L417` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1202) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L415-L417)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const FV = oV(wV["Coolant Mixer"], XV) * GV;
-       return VV <= 0 ? 0 : Math.ceil(VV / FV - 1e-9)
+       gi = ii
```

#### 46. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L438-L443` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1205-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1205-L1206) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L438-L443)

```diff
-     function MV(VV, GV, FV) {
-       const kV = new Set([lV.d, lV.b, XV, ...GV, ...FV, ...VV ? [fV.o] : []]);
-       return {
-         makers: new Set(GV),
-         roots: kV
-       }
+     function Vi(ii) {
+       return ii.join(",")
```

#### 47. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L445-L449` → after: `L1208-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1208-L1209) · [Before (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L445-L449)

```diff
-     const LV = {
-         water: MV(!0, ["Condenser"], ["Centrifuge", "Synthesizer", fV.d]),
-         cryo: MV(!1, [fV.d], [])
-       },
-       jV = new Set([...LV.water.roots, ...LV.cryo.roots]),
+ 
+     function Hi(ii, ui) {
```

#### 48. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L451-L465` → after: `L1211-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1211-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1211-L1215) · [Before (L451-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L451-L465)

```diff
-         nx: [-1, 0, 0],
-         ny: [0, -1, 0],
-         nz: [0, 0, -1],
-         px: [1, 0, 0],
-         py: [0, 1, 0],
-         pz: [0, 0, 1]
-       },
-       eV = iV.e.map((VV => RV[VV])),
-       gV = eV.map((VV => {
-         let [GV, FV, kV] = VV;
-         return fV.x.findIndex((VV => {
-           let [iV, lV, fV] = VV;
-           return iV === GV && lV === FV && fV === kV
-         }))
-       }));
+         atMs: performance.now(),
+         by: ii,
+         slots: Vi(ui)
+       }
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L467-L481` → after: `L1217-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1217-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1217-L1221) · [Before (L467-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L467-L481)

```diff
-     function YV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const FV = kV.l[VV],
-         iV = null === FV || void 0 === FV ? void 0 : FV.meta.rootName,
-         MV = LV[GV];
-       if (!iV || !MV.roots.has(iV)) return null;
-       if ((0, lV.g)(iV)) return (0, fV.F)(FV.name) === GV ? yV : null;
-       if (iV === fV.o) return IV;
-       if (iV === XV) return FV.name.endsWith("|Water") ? dV : null;
-       const [jV, RV] = KV.g[(FV.meta.rot || 1) - 1];
-       return (0, fV.I)(MV.makers.has(iV) ? "maker" : "user", [-jV, 0, -RV])
-     }
- 
-     function wV(VV, GV, FV, iV) {
-       let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+     function Ei() {
+       var ii;
+       const ui = ki;
+       if (null === ui) return;
+       ki = null, null !== ui.timer && clearTimeout(ui.timer);
```

#### 50. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L483-L491` → after: `L1223-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1223-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1223-L1231) · [Before (L483-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L483-L491)

```diff
-         makers: KV
-       } = LV[lV];
-       return eV.some(((IV, dV) => {
-         var XV, MV;
-         let [LV, jV, RV] = IV;
-         const eV = VV(GV + LV, FV + jV, iV + RV),
-           wV = YV(eV, lV);
-         return null !== wV && KV.has(null !== (XV = null === (MV = kV.l[eV]) || void 0 === MV ? void 0 : MV.meta.rootName) && void 0 !== XV ? XV : "") && !(0, fV.K)(yV, wV, gV[dV])
-       }))
+         longestMs: Ui,
+         frames: ei
+       } = Ti;
+       Ti.watching = !1;
+       const Ri = performance.now(),
+         Gi = null !== (ii = ui.closedMs) && void 0 !== ii ? ii : Ri,
+         Ii = `to ${Math.round(Ri-Gi)} ms after its close ${Math.round(Gi-ui.openedMs)} ms in`,
+         vi = 0 === ei ? "no drawn frames counted" : `longest frame ${(0,Wi.e)(Ui)} ms of ${ei}`;
+       ji++, (0, mi.m)("frame", `${ui.text}; ${vi} ${Ii}${ji===li?" (last of these lines)":""}`)
```

#### 51. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L494-L496` → after: `L1234-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1234-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1234-L1248) · [Before (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L494-L496)

```diff
-     function oV(VV) {
-       const GV = kV.l[VV];
-       return GV ? (0, fV.F)(GV.name) : null
+     function fi(ii, ui, Ui) {
+       if (null !== ki && null === ki.closedMs) return;
+       if (Ei(), !(0, mi.q)("frame") || ji >= li) return;
+       const ei = performance.now(),
+         Gi = (0, Ri.d)(),
+         Si = [`emote wheel opened (${ii}) at ${(0,Wi.e)(ei)} ms`];
+       null === ri ? Si.push("never drawn before", null === Gi ? "no render loss" : "a render loss before") : Si.push(`last drawn ${Math.round(ei-ri.atMs)} ms before (${ri.by})`, ri.slots === Vi(ui) ? "slots same" : "slots changed", null !== Gi && Gi >= ri.atMs ? "a render loss si … [truncated]
+         return null === Ii ? "page not hidden since the frame topic started" : null === vi ? `page hidden ${Math.round(ii-Ii)} ms before, not shown since` : `page last hidden ${Math.round(ii-Ii)} ms before (for ${Math.round(vi-Ii)} ms)`
+       }(ei), `backend ${gi}`), ki = {
+         openedMs: ei,
+         closedMs: null,
+         tailOver: !1,
+         text: Si.join(", "),
+         timer: null
+       }, Ti.longestMs = 0, Ti.frames = 0, Ti.watching = !0
```

#### 52. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L501-L528` → after: `L1252-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1252-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1252-L1256) · [Before (L501-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L501-L528)

```diff
-       if (!OV) {
-         OV = new Map;
-         for (const VV of ["water", "cryo"])
-           for (let GV = 0; GV < 64; GV++)
-             for (const FV of [!1, !0]) OV.set((0, lV.h)(VV, GV, FV), {
-               gM: VV,
-               mask: GV,
-               full: FV
-             })
-       }
-       return OV.get(VV)
-     }
-     const qV = new Map(Array.from({
-       length: lV.f + 1
-     }, ((VV, GV) => [(0, lV.k)(GV), GV])));
- 
- ... (12 more removed lines; see GitHub link above)
+       Hi("open", ii);
+       const ui = ki;
+       null !== ui && null === ui.closedMs && (ui.closedMs = performance.now(), ui.timer = setTimeout((() => {
+         ui.tailOver = !0, ui.timer = setTimeout(Ei, ti)
+       }), Oi))
```

#### 53. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L530-L543` → after: `L1258-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1258-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1258-L1341) · [Before (L530-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L530-L543)

```diff
-     class TV {
-       constructor() {
-         this.reshapeOffsets = eV
-       }
-       handles(VV) {
-         return null !== oV(VV)
-       }
-       affects(VV) {
-         var GV, FV;
-         return jV.has(null !== (GV = null === (FV = kV.l[VV]) || void 0 === FV ? void 0 : FV.meta.rootName) && void 0 !== GV ? GV : "")
-       }
-       placedBy(VV) {
-         var GV;
-         return (null === (GV = kV.l[VV]) || void 0 === GV ? void 0 : GV.meta.rootName) === lV.b ? lV.d : null
+   },
+   13313: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Qi
+     });
+     var ei = Ui(1598),
+       Ri = Ui(7205),
+       Wi = Ui(12582),
+       mi = Ui(1887),
+       li = Ui(12575),
+       Gi = Ui(1893),
+       Ii = Ui(12584),
+       vi = Ui(1202);
+     const Si = 2e3,
+       Pi = 300,
+       Di = .25,
+ ... (68 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L545-L568` → after: `L1343-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1343-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1343-L1361) · [Before (L545-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L545-L568)

```diff
-       shape(VV, GV, FV, iV, KV, IV) {
-         var dV, XV, MV;
-         const LV = null !== (dV = null === (XV = kV.l[KV]) || void 0 === XV ? void 0 : XV.name) && void 0 !== dV ? dV : "",
-           jV = IV || LV !== lV.d ? null !== (MV = (0, fV.F)(LV)) && void 0 !== MV ? MV : "water" : function(VV, GV, FV, kV) {
-             return eV.some(((iV, lV) => {
-               let [KV, IV, dV] = iV;
-               const XV = YV(VV(GV + KV, FV + IV, kV + dV), "cryo");
-               return null !== XV && "port" !== XV.kind && (0, fV.K)(yV, XV, gV[lV])
-             })) ? "cryo" : "water"
-           }(VV, GV, FV, iV),
-           RV = function(VV, GV, FV, kV) {
-             let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
-               lV = 0;
-             return eV.forEach(((KV, IV) => {
-               let [dV, XV, MV] = KV;
-               const LV = YV(VV(GV + dV, FV + XV, kV + MV), iV);
- ... (8 more removed lines; see GitHub link above)
+     }
+   },
+   13241: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(13250),
+       Ri = Ui(458),
+       Wi = Ui(829);
+ 
+     function mi(ii) {
+       var ui, Ui;
+       if ((0, Ri.C)(ii)) return !0;
+       const mi = null !== (ui = null === (Ui = Wi.siteUsedData[Wi.siteUsed]) || void 0 === Ui ? void 0 : Ui.adConfig.showRewardedAds) && void 0 !== ui && ui;
+       for (const Ri in ii) {
+         const ui = ii[Ri];
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L571` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/225.js#L1365-L1366) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/225.js#L571)

```diff
-   }
+   },
+   13337: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L4-L7)

```diff
-   42367: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       f: () => YV,
+   42352: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Qi,
+       g: () => Yi,
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L9-L22` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L9-L22) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L9-L22)

```diff
-       m: () => oV,
-       o: () => MV,
-       q: () => wV,
-       t: () => gV
-     });
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
+       l: () => si,
+       p: () => Pi,
+       t: () => di,
+       w: () => zi
+     });
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+       Ii = Ui(80),
+       vi = Ui(96),
+       Si = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L26-L27)

```diff
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
+       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
+         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L36-L37)

```diff
-       (0, KV.f)(iV.d, (0, iV.A)());
-       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       (0, li.i)(Ri.e, (0, Ri.u)());
+       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
```

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L41)

```diff
-       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L51)

```diff
-       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
+       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
```

#### 7. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L61)

```diff
-         id: `clientGameHud-${GV}`,
+         id: `clientGameHud-${ui}`,
```

#### 8. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L69)

```diff
-       return (0, yV.f)(RV(VV))
+       return (0, Gi.g)(Xi(ii))
```

#### 9. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L80)

```diff
-     const wV = new yV.b;
+     const di = new Gi.c;
```

#### 10. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L83)

```diff
-       const VV = (0, yV.f)(wV);
+       const ii = (0, Gi.g)(di);
```

#### 11. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L87)

```diff
-           "--top-hud-floor": `${VV}px`
+           "--top-hud-floor": `${ii}px`
```

#### 12. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L95-L100) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L95-L100)

```diff
-   39246: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV
-     });
-     var kV = FV(7025),
-       iV = FV(7008);
+   39285: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi
+     });
+     var ei = Ui(7296),
+       Ri = Ui(7288);
```

#### 13. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L111-L114` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L111-L114) · [Before (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L111-L114)

```diff
-       return (0, iV.e)(!0, FV, lV, yV), (0, kV.d)(KV, FV), FV || fV ? GV : null
-     }
-   },
-   12809: (VV, GV, FV) => {
+       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
+     }
+   },
+   42359: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L134-L139` → after: `L179-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L179-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L179-L217) · [Before (L134-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L134-L139)

```diff
-   67914: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Smp2OnboardingUi: () => eV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
+   65367: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri
+     });
+     const ei = 1e3;
+ 
+     function Ri(ii, ui) {
+       const Ui = performance.now() + ii;
+       return 0 !== ui && Math.abs(Ui - ui) < ei ? ui : Ui
+     }
+   },
+   65374: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(2659),
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L141-L180` → after: `L219-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L219-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/226.js#L219-L295) · [Before (L141-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/226.js#L141-L180)

```diff
-       fV = FV(65426),
-       KV = FV(27),
-       yV = FV(42367),
-       IV = FV(4037),
-       dV = FV(2812),
-       XV = FV(1649),
-       MV = FV(5400),
-       LV = FV(1422),
-       jV = FV(65417),
-       RV = FV(1444);
- 
-     function eV(VV) {
-       let {
-         store: GV
-       } = VV;
-       const FV = function(VV) {
- ... (24 more removed lines; see GitHub link above)
+       mi = Ui(1845),
+       li = Ui(1557),
+       Gi = Ui(6929),
+       Ii = Ui(1390),
+       vi = Ui(42359),
+       Si = Ui(1148),
+       Pi = Ui(22),
+       Di = Ui(1470),
+       Zi = Ui(31),
+       Xi = Ui(65385),
+       Qi = Ui(65399),
+       zi = Ui(1366);
+     const Yi = 10;
+ 
+     function di(ii) {
+       let {
+ ... (61 more added lines; see GitHub link above)
```
