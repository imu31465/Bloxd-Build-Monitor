# Changed — Bundle Modifications Report (Part 074 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `74 / 167` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 073](part-073.md) · [Part 075 →](part-075.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (784 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 542. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7245) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7245)

```diff
-       code: (At = ht._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${At?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(positio … [truncated]
+       code: (VN = eN._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${VN?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(positio … [truncated]
```

#### 543. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7279` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7279) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7279)

```diff
-     return null !== (tt = null === (pt = this.copy) || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null
+     return null !== (NN = null === (nN = this.copy) || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null
```

#### 544. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7293` → after: `L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7293) · [Before (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7293)

```diff
-     if (et += this.drawList(Gt, pt, tt._directBindings, 0, tt._directBindings.length), et += this.drawList(Gt, pt, Rt, 0, At >= 0 ? At : Rt.length), Gt.end(), At < 0) return et;
+     if (FN += this.drawList(HN, nN, NN._directBindings, 0, NN._directBindings.length), FN += this.drawList(HN, nN, ON, 0, VN >= 0 ? VN : ON.length), HN.end(), VN < 0) return FN;
```

#### 545. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7326` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7326) · [Before (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7326)

```diff
-     const Rt = (null !== (ht = pt._config.depth) && void 0 !== ht ? ht : pt._config.rt)._depthTexture,
+     const ON = (null !== (eN = nN._config.depth) && void 0 !== eN ? eN : nN._config.rt)._depthTexture,
```

#### 546. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7333` → after: `L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7333) · [Before (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7333)

```diff
-     this.retired = null !== (pt = null === (ht = this.copy) || void 0 === ht ? void 0 : ht.texture) && void 0 !== pt ? pt : null;
+     this.retired = null !== (nN = null === (eN = this.copy) || void 0 === eN ? void 0 : eN.texture) && void 0 !== nN ? nN : null;
```

#### 547. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7418` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7418) · [Before (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7418)

```diff
-       code: (bt = this.edge, `${(0,gp.N)()}${NL({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforw … [truncated]
+       code: (uN = this.edge, `${(0,pn.H)()}${lt({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforw … [truncated]
```

#### 548. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7460` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7460) · [Before (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7460)

```diff
-     return null !== (tt = null === (pt = this.targets) || void 0 === pt ? void 0 : pt.maskView) && void 0 !== tt ? tt : null
+     return null !== (NN = null === (nN = this.targets) || void 0 === nN ? void 0 : nN.maskView) && void 0 !== NN ? NN : null
```

#### 549. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7507` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7507) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7507)

```diff
-     const Lt = (null !== (pt = tt._config.depth) && void 0 !== pt ? pt : tt._config.rt)._depthTexture;
+     const tN = (null !== (nN = NN._config.depth) && void 0 !== nN ? nN : NN._config.rt)._depthTexture;
```

#### 550. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7526` → after: `L7526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7526) · [Before (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7526)

```diff
-       bt = null !== (ht = tt._targetSignature._depthStencilFormat) && void 0 !== ht ? ht : pt.format,
+       uN = null !== (eN = NN._targetSignature._depthStencilFormat) && void 0 !== eN ? eN : nN.format,
```

#### 551. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7560` → after: `L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7560) · [Before (L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7560)

```diff
-           resource: (null !== Ut && void 0 !== Ut ? Ut : pt).createView({
+           resource: (null !== KN && void 0 !== KN ? KN : nN).createView({
```

#### 552. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7616` → after: `L7616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7616) · [Before (L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7616)

```diff
-     status: "pA"
+     status: "HV"
```

#### 553. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7630` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7630) · [Before (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7630)

```diff
-           Dr: tt.runtime
+           cB: NN.runtime
```

#### 554. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7634` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7634) · [Before (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7634)

```diff
-           return At && iR(pt.programKey(At, !1, Rt)) ? (await At.ready, tt.isCancelled() ? Se : At.bindGroupLayout ? await async function(tt, pt, ht, Lt) {
+           return VN && XO(nN.programKey(VN, !1, ON)) ? (await VN.ready, NN.isCancelled() ? Nf : VN.bindGroupLayout ? await async function(NN, nN, eN, tN) {
```

#### 555. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7645` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7645) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7645)

```diff
-             const [Ut, Gt] = await Promise.all([bt, At.built.then((() => null), (tt => null !== tt && void 0 !== tt ? tt : new Error("pipeline failed")))]);
+             const [KN, HN] = await Promise.all([uN, VN.built.then((() => null), (NN => null !== NN && void 0 !== NN ? NN : new Error("pipeline failed")))]);
```

#### 556. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7648` → after: `L7648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7648) · [Before (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7648)

```diff
-               kt = et.length > 0 ? et.map((tt => `${At.name} ${tt.lineNum}:${tt.linePos}: ${tt.message}`)).join("\n") : `${At.name}: ${hk(null!==Gt&&void 0!==Gt?Gt:Ut)}`;
+               fN = FN.length > 0 ? FN.map((NN => `${VN.name} ${NN.lineNum}:${NN.linePos}: ${NN.message}`)).join("\n") : `${VN.name}: ${Of(null!==HN&&void 0!==HN?HN:KN)}`;
```

#### 557. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7654` → after: `L7654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7654) · [Before (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7654)

```diff
-           }(pt, At, pt.programKey(At, "none" !== At.texture, Rt), ht): (console.warn(`Shader pack: skipped the compile check for "${Lt.name}", whose textures failed to load`), Je)) : Se
+           }(nN, VN, nN.programKey(VN, "none" !== VN.texture, ON), eN): (console.warn(`Shader pack: skipped the compile check for "${tN.name}", whose textures failed to load`), nf)) : Nf
```

#### 558. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7670-L7671` → after: `L7670-L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7670-L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7670-L7671) · [Before (L7670-L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7670-L7671)

```diff
-         }), null !== (bt = pt.timeoutMs) && void 0 !== bt ? bt : Ee), Lt = setInterval((() => {
-           pt.isCancelled() && At("pA")
+         }), null !== (uN = nN.timeoutMs) && void 0 !== uN ? uN : AF), tN = setInterval((() => {
+           nN.isCancelled() && VN("HV")
```

#### 559. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7690-L7691` → after: `L7690-L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7690-L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7690-L7691) · [Before (L7690-L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7690-L7691)

```diff
-   if ("pA" === Ut || ht()) return {
-     status: "pA"
+   if ("HV" === KN || eN()) return {
+     status: "HV"
```

#### 560. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7704` → after: `L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7704) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7704)

```diff
-   } : "timeout" === Ut ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(et=tt.timeoutMs)&&void 0!==et?et:Ee)/1e3} s`), {
+   } : "timeout" === KN ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(FN=NN.timeoutMs)&&void 0!==FN?FN:AF)/1e3} s`), {
```

#### 561. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7724` → after: `L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7724) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7724)

```diff
-   return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.message) && void 0 !== pt ? pt : String(tt)
+   return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.message) && void 0 !== nN ? nN : String(NN)
```

#### 562. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7730` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7730) · [Before (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7730)

```diff
-     mp(tt, "terrain", ht, Rt, Lt ? `${Lt.lineNum}:${Lt.linePos} error: ${Lt.message}` : null)
+     fn(NN, "terrain", eN, ON, tN ? `${tN.lineNum}:${tN.linePos} error: ${tN.message}` : null)
```

#### 563. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7733-L7736` → after: `L7733-L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7733-L7736) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7733-L7736)

```diff
- var Rk = ht(41607),
-   Ak = ht(41621),
-   bk = ht(41635),
-   Uk = ht(5297);
+ var uf = eN(41642),
+   Kf = eN(41646),
+   Hf = eN(41654),
+   Ff = eN(5390);
```

#### 564. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7748` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7748) · [Before (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7748)

```diff
-     Bm: mt
+     Gr: rN
```

#### 565. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7750` → after: `L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7750) · [Before (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7750)

```diff
-   let Tt = tt.stt(Ut[0], Ut[1], Ut[2]);
+   let dN = NN.GNN(KN[0], KN[1], KN[2]);
```

#### 566. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7756` → after: `L7756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7756) · [Before (L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7756)

```diff
-     const At = tt.stt(Ut[0], Ut[1], Ut[2]),
+     const VN = NN.GNN(KN[0], KN[1], KN[2]),
```

#### 567. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7764` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7764) · [Before (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7764)

```diff
-       !tt.isDrawn(At, bt, Gt) && tt.hasParts(At, bt, Gt) && Rt.add(`${At},${bt},${Gt}`)
+       !NN.isDrawn(VN, uN, HN) && NN.hasParts(VN, uN, HN) && ON.add(`${VN},${uN},${HN}`)
```

#### 568. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7776` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7776) · [Before (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7776)

```diff
-     this.device = tt, this.FY = pt, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
+     this.device = NN, this.ZY = nN, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
```

#### 569. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7787` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7787) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7787)

```diff
-     const pt = null !== (tt = this.free.pop()) && void 0 !== tt ? tt : this.next++;
+     const nN = null !== (NN = this.free.pop()) && void 0 !== NN ? NN : this.next++;
```

#### 570. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7790` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7790) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7790)

```diff
-       tt.set(this.data), this.data = tt, this.words = new Uint32Array(tt.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.FY()
+       NN.set(this.data), this.data = NN, this.words = new Uint32Array(NN.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.ZY()
```

#### 571. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7834` → after: `L7834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7834) · [Before (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7834)

```diff
-     this.device = tt, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
+     this.device = NN, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials =  … [truncated]
```

#### 572. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7911` → after: `L7911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7911) · [Before (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7911)

```diff
-           buffer: null !== tt && void 0 !== tt ? tt : this.slots.buffer
+           buffer: null !== NN && void 0 !== NN ? NN : this.slots.buffer
```

#### 573. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7916` → after: `L7916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7916) · [Before (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7916)

```diff
-           buffer: null !== pt && void 0 !== pt ? pt : this.slots.buffer
+           buffer: null !== nN && void 0 !== nN ? nN : this.slots.buffer
```

#### 574. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7922` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7922) · [Before (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7922)

```diff
-     const ht = null !== pt && void 0 !== pt ? pt : tt;
+     const eN = null !== nN && void 0 !== nN ? nN : NN;
```

#### 575. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7943)

```diff
-       LO: 0,
+       fL: 0,
```

#### 576. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7963) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7963)

```diff
-     const At = (0, Pe.f)(pt),
+     const VN = (0, vF.g)(nN),
```

#### 577. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7969) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7969)

```diff
-         faceGroups: null !== (Lt = pt.faceGroups) && void 0 !== Lt ? Lt : null
+         faceGroups: null !== (tN = nN.faceGroups) && void 0 !== tN ? tN : null
```

#### 578. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7973` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7973) · [Before (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7973)

```diff
-     if ("tooBig" === Ut) return this.setShape(Rt, bt), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Rt.vertexCount} vertices is more than a buffer may hold, and is left out.`);
+     if ("tooBig" === KN) return this.setShape(ON, uN), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${ON.vertexCount} vertices is more than a buffer may hold, and is left out.`);
```

#### 579. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7979` → after: `L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7979) · [Before (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7979)

```diff
-     }), pt.jr && this.setChunkMeshLight(tt, pt.jr)
+     }), nN.CB && this.setChunkMeshLight(NN, nN.CB)
```

#### 580. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7984` → after: `L7984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7984) · [Before (L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7984)

```diff
-     ht && this.geometry.setLight(null !== (Lt = this.pending.get(ht)) && void 0 !== Lt ? Lt : ht, pt)
+     eN && this.geometry.setLight(null !== (tN = this.pending.get(eN)) && void 0 !== tN ? tN : eN, nN)
```

#### 581. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L7992` → after: `L7992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L7992) · [Before (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L7992)

```diff
-       const pt = Rk.j;
+       const nN = uf.n;
```

#### 582. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8040-L8043` → after: `L8040-L8043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8040-L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8040-L8043) · [Before (L8040-L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8040-L8043)

```diff
-     const Lt = tt.Zm,
-       [Rt, At, bt] = Lt.Pbt(pt.origin[0], pt.origin[1], pt.origin[2]),
-       Ut = Lt.gf.Ff(Rt, At, bt);
-     Ut && (Ut.uf = !0, Ut.Zf = !0, Lt.Pf(Ut, !1))
+     const tN = NN.ar,
+       [ON, VN, uN] = tN.wuN(nN.origin[0], nN.origin[1], nN.origin[2]),
+       KN = tN.vj.Ij(ON, VN, uN);
+     KN && (KN.Dj = !0, KN.kj = !0, tN.pj(KN, !1))
```

#### 583. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8047` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8047) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8047)

```diff
-     tt.faceMask = ht, tt.rangeCount = (0, Ak.m)(pt, ht, Lt), tt.first0 = Lt[0], tt.count0 = Lt[1], tt.first1 = Lt[2], tt.count1 = Lt[3]
+     NN.faceMask = eN, NN.rangeCount = (0, Kf.o)(nN, eN, tN), NN.first0 = tN[0], NN.count0 = tN[1], NN.first1 = tN[2], NN.count1 = tN[3]
```

#### 584. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8060` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8060) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8060)

```diff
-     if (!ht) return this.warnOnce(`material:${tt.name}`, `Lite terrain cannot draw material "${tt.name}"; its chunks are skipped.`), null;
+     if (!eN) return this.warnOnce(`material:${NN.name}`, `Lite terrain cannot draw material "${NN.name}"; its chunks are skipped.`), null;
```

#### 585. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8074` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8074) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8074)

```diff
-         label: `terrain-material-${tt.name}`,
+         label: `terrain-material-${NN.name}`,
```

#### 586. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8081` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8081) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8081)

```diff
-       kht: 0,
+       teN: 0,
```

#### 587. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8089` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8089) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8089)

```diff
-       console.error(`Lite terrain failed to load the textures of material "${tt.name}"`, pt)
+       console.error(`Lite terrain failed to load the textures of material "${NN.name}"`, nN)
```

#### 588. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8106` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8106) · [Before (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8106)

```diff
-         label: `terrain-material-${ht}`,
+         label: `terrain-material-${eN}`,
```

#### 589. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8153` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8153) · [Before (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8153)

```diff
-       tt.atlasCount = Lt.length, tt.kht = Lt[0].layerWidth, tt.atlasLayers = Lt[0].layers, pt.animDataPerTex && ht.push({
+       NN.atlasCount = tN.length, NN.teN = tN[0].layerWidth, NN.atlasLayers = tN[0].layers, nN.animDataPerTex && eN.push({
```

#### 590. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8167` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8167) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8167)

```diff
-       ht.push(this.sampler), ht.push(Et(this.device, Lt, Rt, At, 1, `terrain-${pt}`).createView({
+       eN.push(this.sampler), eN.push(WN(this.device, tN, ON, VN, 1, `terrain-${nN}`).createView({
```

#### 591. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8173` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8173) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8173)

```diff
-       label: `terrain-material-${tt.model.name}`,
+       label: `terrain-material-${NN.model.name}`,
```

#### 592. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8184` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8184) · [Before (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8184)

```diff
-       Rt = ht ? ht.Dr : this.Dr,
+       ON = eN ? eN.cB : this.cB,
```

#### 593. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8188` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8188) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8188)

```diff
-         kht: tt.kht,
+         teN: NN.teN,
```

#### 594. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8191` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8191) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8191)

```diff
-         alphaTest: tt.model.transparencyMode === Mt.l.alphaTest,
+         alphaTest: NN.model.transparencyMode === ZN.q.alphaTest,
```

#### 595. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8198` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8198) · [Before (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8198)

```diff
-       Ut = "atlas" === tt.texture && tt.model.transparencyMode === Mt.l.opaque && mR(bt.packVariant);
+       KN = "atlas" === NN.texture && NN.model.transparencyMode === ZN.q.opaque && LO(uN.packVariant);
```

#### 596. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8207` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8207) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8207)

```diff
-     return void 0 === ht ? eR : {
+     return void 0 === eN ? rO : {
```

#### 597. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8219` → after: `L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8219) · [Before (L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8219)

```diff
-     return tt.model.transparencyMode === Mt.l.alphaBlend
+     return NN.model.transparencyMode === ZN.q.alphaBlend
```

#### 598. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8244` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8244) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8244)

```diff
-     return void 0 !== Rt ? Rt : (this.startPipeline(Lt, tt, this.programKey(tt, pt), ht), null)
+     return void 0 !== ON ? ON : (this.startPipeline(tN, NN, this.programKey(NN, nN), eN), null)
```

#### 599. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8253-L8254` → after: `L8253-L8254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8253-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8253-L8254) · [Before (L8253-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8253-L8254)

```diff
-     } = tt.model, Gt = this.packVariant(tt, this.Dr), et = (pt ? 2 : 0) + (ht ? 1 : 0), kt = tt.pipelineIds[et];
-     if (null !== kt && kt.lighting === Rt && kt.dirLightCount === At && kt.packVariant === Gt && kt.transparencyMode === bt && kt.cull === Ut && kt.atlasCount === tt.atlasCount && kt.kht === tt.kht && kt.atlasLayers === tt.atlasLayers && kt.colorFormat === Lt._colorFormat && kt.d … [truncated]
+     } = NN.model, HN = this.packVariant(NN, this.cB), FN = (nN ? 2 : 0) + (eN ? 1 : 0), fN = NN.pipelineIds[FN];
+     if (null !== fN && fN.lighting === ON && fN.dirLightCount === VN && fN.packVariant === HN && fN.transparencyMode === uN && fN.cull === KN && fN.atlasCount === NN.atlasCount && fN.teN === NN.teN && fN.atlasLayers === NN.atlasLayers && fN.colorFormat === tN._colorFormat && fN.d … [truncated]
```

#### 600. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8268` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8268) · [Before (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8268)

```diff
-       kht: tt.kht,
+       teN: NN.teN,
```

#### 601. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8281` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8281) · [Before (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8281)

```diff
-     return null !== (Lt = this.builds.get(Rt)) && void 0 !== Lt ? Lt : this.startPipeline(Rt, tt, pt, ht)
+     return null !== (tN = this.builds.get(ON)) && void 0 !== tN ? tN : this.startPipeline(ON, NN, nN, eN)
```

#### 602. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8290` → after: `L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8290) · [Before (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8290)

```diff
-         const Rt = (0, Fp.d)(tt.packVariant);
+         const ON = (0, vn.h)(NN.packVariant);
```

#### 603. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8305` → after: `L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8305) · [Before (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8305)

```diff
-         offset: lh.i.Mh,
+         offset: ce.f.Ze,
```

#### 604. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8309` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8309) · [Before (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8309)

```diff
-         offset: lh.i.normalOffset,
+         offset: ce.f.normalOffset,
```

#### 605. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8313` → after: `L8313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8313) · [Before (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8313)

```diff
-         offset: lh.i.colorOffset,
+         offset: ce.f.colorOffset,
```

#### 606. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8318` → after: `L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8318) · [Before (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8318)

```diff
-         offset: lh.i.uvOffset,
+         offset: ce.f.uvOffset,
```

#### 607. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8322` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8322) · [Before (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8322)

```diff
-         offset: lh.i.normalOffset,
+         offset: ce.f.normalOffset,
```

#### 608. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8325` → after: `L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8325) · [Before (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8325)

```diff
-         arrayStride: lh.i.strideWithoutAtlas,
+         arrayStride: ce.f.strideWithoutAtlas,
```

#### 609. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8344` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8344) · [Before (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8344)

```diff
-         }, Lt, bt ? rk : null),
+         }, tN, uN ? Tf : null),
```

#### 610. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8347` → after: `L8347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8347) · [Before (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8347)

```diff
-           depthCompare: null !== (Rt = Lt._depthCompare) && void 0 !== Rt ? Rt : Mp,
+           depthCompare: null !== (ON = tN._depthCompare) && void 0 !== ON ? ON : Zn,
```

#### 611. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8365` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8365) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8365)

```diff
-       this.compiling -= Ot, console.error(`Lite terrain pipeline ${At} failed`, tt), Lk(this.device, ht, At, et, tt)
+       this.compiling -= LN, console.error(`Lite terrain pipeline ${VN} failed`, NN), Vf(this.device, eN, VN, FN, NN)
```

#### 612. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8376` → after: `L8376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8376) · [Before (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8376)

```diff
-       Rt = this.device.createRenderPipelineAsync(ht ? pt : {
+       ON = this.device.createRenderPipelineAsync(eN ? nN : {
```

#### 613. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8386` → after: `L8386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8386) · [Before (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8386)

```diff
-         label: `${pt.label}-prepass`,
+         label: `${nN.label}-prepass`,
```

#### 614. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8404` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8404) · [Before (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8404)

```diff
-     console.error(`Lite terrain pipeline ${ht} failed`, Lt), Lk(this.device, pt, ht, null, Lt);
+     console.error(`Lite terrain pipeline ${eN} failed`, tN), Vf(this.device, nN, eN, null, tN);
```

#### 615. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8440` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8440) · [Before (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8440)

```diff
-       FT: bt
+       Qd: uN
```

#### 616. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8442-L8445` → after: `L8442-L8445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8442-L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8442-L8445) · [Before (L8442-L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8442-L8445)

```diff
-     this.lighting = tt.pK;
-     const Ut = (0, oe.z)(pt);
-     this.dirLightCount = Math.min(Ut, 4), this.Dr = null !== (ht = bt.Dr) && void 0 !== ht ? ht : null, Ut > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(tt, pt), this.animateMaterials(pt.animTick);
-     const Gt = bt.tO,
+     this.lighting = NN.NT;
+     const KN = (0, gF.C)(nN);
+     this.dirLightCount = Math.min(KN, 4), this.cB = null !== (eN = uN.cB) && void 0 !== eN ? eN : null, KN > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(NN, nN), this.animateMaterials(nN.animTick);
+     const HN = uN.KL,
```

#### 617. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8458` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8458) · [Before (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8458)

```diff
-     const ft = bt.Zm.Dm,
+     const jN = uN.ar.sr,
```

#### 618. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8461` → after: `L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8461) · [Before (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8461)

```diff
-     const qt = !!this.Dr && kR(this.Dr.defineFor("liquid"));
+     const RN = !!this.cB && dO(this.cB.defineFor("liquid"));
```

#### 619. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8463-L8464` → after: `L8463-L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8463-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8463-L8464) · [Before (L8463-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8463-L8464)

```diff
-     const It = null !== (Lt = null === (Rt = bt.nC) || void 0 === Rt ? void 0 : Rt.visibility) && void 0 !== Lt ? Lt : null,
-       Qt = this.visCull && Tt && 0 === this.compiling && null !== It && bt.Zm.ekt[0] >= this.visCullMinDistance ? this.target : null,
+     const YN = null !== (tN = null === (ON = uN.lG) || void 0 === ON ? void 0 : ON.visibility) && void 0 !== tN ? tN : null,
+       gN = this.visCull && dN && 0 === this.compiling && null !== YN && uN.ar.bFN[0] >= this.visCullMinDistance ? this.target : null,
```

#### 620. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8475` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8475) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8475)

```diff
-         if (0 === Ot && (Ot = (0, Ak.c)(mt, pt.renderWidth, pt.renderHeight), Ot !== this.faceFocalPx && (this.faceFocalPx = Ot, rt = ++this.faceEpoch)), tt.faceEpoch !== rt) {
+         if (0 === LN && (LN = (0, Kf.d)(rN, nN.renderWidth, nN.renderHeight), LN !== this.faceFocalPx && (this.faceFocalPx = LN, BN = ++this.faceEpoch)), NN.faceEpoch !== BN) {
```

#### 621. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8477` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8477) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8477)

```diff
-           const pt = Math.sqrt(tt.LO) + Kt,
+           const nN = Math.sqrt(NN.fL) + TN,
```

#### 622. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8497` → after: `L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8497) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8497)

```diff
-       if (Qt && (Number.isNaN(Xt.key) && (Xt.ci = Math.floor(Xt.origin[0] / ft), Xt.cj = Math.floor(Xt.origin[1] / ft), Xt.ck = Math.floor(Xt.origin[2] / ft), Xt.key = (0, Uk.g)(Xt.ci, Xt.cj, Xt.ck)), (!Lt || tt < 1 || Rt || !this.batchDraws(ht, Xt.packed, Qt)) && this.visSeeThro … [truncated]
+       if (gN && (Number.isNaN(cN.key) && (cN.ci = Math.floor(cN.origin[0] / jN), cN.cj = Math.floor(cN.origin[1] / jN), cN.ck = Math.floor(cN.origin[2] / jN), cN.key = (0, Ff.f)(cN.ci, cN.cj, cN.ck)), (!tN || NN < 1 || ON || !this.batchDraws(eN, cN.packed, gN)) && this.visSeeThro … [truncated]
```

#### 623. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8506` → after: `L8506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8506) · [Before (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8506)

```diff
-       if (Xt.LO = kt * kt + mt * mt + Ot * Ot, this.lighting && !Xt.lit && (it = Math.max(it, Xt.vertexCount), this.unlit.push(Xt)), Rt) continue;
+       if (cN.fL = fN * fN + rN * rN + LN * LN, this.lighting && !cN.lit && (hN = Math.max(hN, cN.vertexCount), this.unlit.push(cN)), ON) continue;
```

#### 624. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8511` → after: `L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8511) · [Before (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8511)

```diff
-     null === (At = (0, LG.u)(bt)) || void 0 === At || At.update(pt.frustum, this.originOffset, ft, lt);
+     null === (VN = (0, VH.z)(uN)) || void 0 === VN || VN.update(nN.frustum, this.originOffset, jN, sN);
```

#### 625. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8523-L8524` → after: `L8523-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8523-L8524) · [Before (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8523-L8524)

```diff
-       Zm: Lt
-     } = tt.FT, Rt = Lt.Dm, At = this.visPassable, bt = this.eye[0] + this.originOffset[0], Ut = this.eye[1] + this.originOffset[1], Gt = this.eye[2] + this.originOffset[2];
+       ar: tN
+     } = NN.Qd, ON = tN.sr, VN = this.visPassable, uN = this.eye[0] + this.originOffset[0], KN = this.eye[1] + this.originOffset[1], HN = this.eye[2] + this.originOffset[2];
```

#### 626. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8526-L8527` → after: `L8526-L8527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8526-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8526-L8527) · [Before (L8526-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8526-L8527)

```diff
-     const [et, kt] = Lt.ekt, mt = ht.update(bt, Ut, Gt, Rt, et, kt, At);
-     return this.visSweeps = ht.sweeps, mt ? ht : null
+     const [FN, fN] = tN.bFN, rN = eN.update(uN, KN, HN, ON, FN, fN, VN);
+     return this.visSweeps = eN.sweeps, rN ? eN : null
```

#### 627. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8541` → after: `L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8541) · [Before (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8541)

```diff
-     let At = null !== (Lt = this.visBatchDraws.get(tt)) && void 0 !== Lt ? Lt : 0;
+     let VN = null !== (tN = this.visBatchDraws.get(NN)) && void 0 !== tN ? tN : 0;
```

#### 628. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8543` → after: `L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8543) · [Before (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8543)

```diff
-       At |= 1 << Rt | (!!tt.bindGroupLayout && this.canDraw(tt, pt) && !!this.pipelines.get(this.pipelineIdNow(tt, pt, !1, ht)) ? 2 << Rt : 0), this.visBatchDraws.set(tt, At)
+       VN |= 1 << ON | (!!NN.bindGroupLayout && this.canDraw(NN, nN) && !!this.pipelines.get(this.pipelineIdNow(NN, nN, !1, eN)) ? 2 << ON : 0), this.visBatchDraws.set(NN, VN)
```

#### 629. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8549` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8549) · [Before (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8549)

```diff
-       FT: Lt
+       Qd: tN
```

#### 630. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8551-L8552` → after: `L8551-L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8551-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8551-L8552) · [Before (L8551-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8551-L8552)

```diff
-       Zm: Rt
-     } = Lt, At = Rt.Dm, bt = new Set;
+       ar: ON
+     } = tN, VN = ON.sr, uN = new Set;
```

#### 631. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8556` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8556) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8556)

```diff
-       mt = new ub.ar,
+       rN = new pu.AB,
```

#### 632. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8566` → after: `L8566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8566) · [Before (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8566)

```diff
-         stt: (tt, pt, ht) => Rt.stt(tt, pt, ht),
+         GNN: (NN, nN, eN) => ON.GNN(NN, nN, eN),
```

#### 633. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8569` → after: `L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8569) · [Before (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8569)

```diff
-         Bm: At,
+         Gr: VN,
```

#### 634. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8571-L8572` → after: `L8571-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8571-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8571-L8572) · [Before (L8571-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8571-L8572)

```diff
-         hasParts: (tt, pt, ht) => bt.has((0, Uk.g)(tt, pt, ht))
-       }, [this.eye[0] + Gt, this.eye[1] + et, this.eye[2] + kt], ((tt, pt) => (ub.ar.TransformCoordinatesFromFloatsToRef(tt, pt, .5, Ut, mt), [mt.x + Gt, mt.y + et, mt.z + kt])), (Rt.ekt[0] + 1) * At);
+         hasParts: (NN, nN, eN) => uN.has((0, Ff.f)(NN, nN, eN))
+       }, [this.eye[0] + HN, this.eye[1] + FN, this.eye[2] + fN], ((NN, nN) => (pu.AB.TransformCoordinatesFromFloatsToRef(NN, nN, .5, KN, rN), [rN.x + HN, rN.y + FN, rN.z + fN])), (ON.bFN[0] + 1) * VN);
```

#### 635. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8574` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8574) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8574)

```diff
-     for (const Ot of Tt) this.warnOnce(`vis:${Ot}`, `Lite terrain cave culling skipped chunk ${Ot}, which a ray from the eye reaches.`)
+     for (const LN of dN) this.warnOnce(`vis:${LN}`, `Lite terrain cave culling skipped chunk ${LN}, which a ray from the eye reaches.`)
```

#### 636. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8577` → after: `L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8577) · [Before (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8577)

```diff
-     const tt = this.Dr;
+     const NN = this.cB;
```

#### 637. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8586-L8587` → after: `L8586-L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8586-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8586-L8587) · [Before (L8586-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8586-L8587)

```diff
-     const et = kR(Gt) ? null !== (Lt = null === (Rt = this.sceneDepth) || void 0 === Rt ? void 0 : Rt.view) && void 0 !== Lt ? Lt : this.standIn() : null,
-       kt = Ut ? null !== (At = null === (bt = this.shadowMask) || void 0 === bt ? void 0 : bt.view) && void 0 !== At ? At : this.standIn() : null;
+     const FN = dO(HN) ? null !== (tN = null === (ON = this.sceneDepth) || void 0 === ON ? void 0 : ON.view) && void 0 !== tN ? tN : this.standIn() : null,
+       fN = KN ? null !== (VN = null === (uN = this.shadowMask) || void 0 === uN ? void 0 : uN.view) && void 0 !== VN ? VN : this.standIn() : null;
```

#### 638. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8600` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8600) · [Before (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8600)

```diff
-     return null !== (tt = null === (pt = this.shaderPackInputs) || void 0 === pt ? void 0 : pt.bindGroupFor(null, !0)) && void 0 !== tt ? tt : null
+     return null !== (NN = null === (nN = this.shaderPackInputs) || void 0 === nN ? void 0 : nN.bindGroupFor(null, !0)) && void 0 !== NN ? NN : null
```

#### 639. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8620` → after: `L8620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8620) · [Before (L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8620)

```diff
-       ht.nearest = ht.meshes.length > 0 ? ht.meshes[0].LO : 1 / 0
+       eN.nearest = eN.meshes.length > 0 ? eN.meshes[0].fL : 1 / 0
```

#### 640. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8640` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8640) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8640)

```diff
-     return !(!pt || !(0, Rk.o)(tt.model)) && (!this.Dr || ! function(tt) {
+     return !(!nN || !(0, uf.t)(NN.model)) && (!this.cB || ! function(NN) {
```

#### 641. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8642-L8643` → after: `L8642-L8643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8642-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8642-L8643) · [Before (L8642-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8642-L8643)

```diff
-       return !(null === (pt = (0, Fp.d)(tt)) || void 0 === pt || !pt.movesVertices)
-     }(this.packVariant(tt, this.Dr)))
+       return !(null === (nN = (0, vn.h)(NN)) || void 0 === nN || !nN.movesVertices)
+     }(this.packVariant(NN, this.cB)))
```

#### 642. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8648-L8649` → after: `L8648-L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8648-L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8648-L8649) · [Before (L8648-L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8648-L8649)

```diff
-     if ((0, oe.C)(tt, ht), ht[Lt.fogInfos] = pt.fogEnabled ? pt.fogMode : 0, ht[Lt.fogInfos + 1] = pt.fogStart, ht[Lt.fogInfos + 2] = pt.fogEnd, ht[Lt.fogInfos + 3] = pt.fogDensity, ht.set(pt.fogColour, Lt.fogColour), ht[Lt.outputHeight] = pt.renderHeight, ht.set(pt.ambientColour … [truncated]
-       const pt = (0, Pe.j)(tt.Kf, tt.yr, tt.Nr);
+     if ((0, gF.G)(NN, eN), eN[tN.fogInfos] = nN.fogEnabled ? nN.fogMode : 0, eN[tN.fogInfos + 1] = nN.fogStart, eN[tN.fogInfos + 2] = nN.fogEnd, eN[tN.fogInfos + 3] = nN.fogDensity, eN.set(nN.fogColour, tN.fogColour), eN[tN.outputHeight] = nN.renderHeight, eN.set(nN.ambientColour … [truncated]
+       const nN = (0, vF.k)(NN.Xj, NN.PB, NN.EB);
```

#### 643. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8660` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8660) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8660)

```diff
-     return !("atlas" === tt.texture && !pt) || (this.warnOnce(`stride:${tt.id}`, `Lite terrain: material "${tt.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
+     return !("atlas" === NN.texture && !nN) || (this.warnOnce(`stride:${NN.id}`, `Lite terrain: material "${NN.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
```

#### 644. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8668` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8668) · [Before (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8668)

```diff
-       Rt && (tt.setPipeline(Rt), tt.setBindGroup(2, Lt.material.bindGroup), this.Dr && this.bindShaderPackInputs(tt, Lt.material, this.Dr, this.prepassOf.has(Rt)), ht += this.drawBatch(tt, Lt))
+       ON && (NN.setPipeline(ON), NN.setBindGroup(2, tN.material.bindGroup), this.cB && this.bindShaderPackInputs(NN, tN.material, this.cB, this.prepassOf.has(ON)), eN += this.drawBatch(NN, tN))
```

#### 645. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8677` → after: `L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8677) · [Before (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8677)

```diff
-       Rt = this.Dr;
+       ON = this.cB;
```

#### 646. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8714` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8714) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8714)

```diff
-       Ut && (Ut !== Lt && (tt.setPipeline(Ut), Lt = Ut, this.Dr && this.bindShaderPackInputs(tt, bt, this.Dr)), bt !== Rt && (tt.setBindGroup(2, bt.bindGroup), Rt = bt), ht += this.geometry.draw(tt, At, this.lighting))
+       KN && (KN !== tN && (NN.setPipeline(KN), tN = KN, this.cB && this.bindShaderPackInputs(NN, uN, this.cB)), uN !== ON && (NN.setBindGroup(2, uN.bindGroup), ON = uN), eN += this.geometry.draw(NN, VN, this.lighting))
```

#### 647. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8721` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8721) · [Before (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8721)

```diff
-   return `${FR(tt)}|${tt.atlasLayers}|${tt.kht}|${pt}|${ht}|${Lt._colorFormat}|${Lt._depthStencilFormat}|${Lt._sampleCount}`
+   return `${SO(NN)}|${NN.atlasLayers}|${NN.teN}|${nN}|${eN}|${tN._colorFormat}|${tN._depthStencilFormat}|${tN._sampleCount}`
```

#### 648. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8725` → after: `L8725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8725) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8725)

```diff
-   return tt.LO - pt.LO
+   return NN.fL - nN.fL
```

#### 649. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8729` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8729) · [Before (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8729)

```diff
-   return pt.LO - tt.LO
+   return nN.fL - NN.fL
```

#### 650. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8737` → after: `L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8737) · [Before (L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8737)

```diff
-       const pt = tt[ht].LO;
+       const nN = NN[eN].fL;
```

#### 651. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8746` → after: `L8746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8746) · [Before (L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8746)

```diff
-           At = Lt * ht.LO;
+           VN = tN * eN.fL;
```

#### 652. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8748` → after: `L8748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8748) · [Before (L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8748)

```diff
-         for (; bt >= pt && Lt * tt[bt].LO > At; bt--) tt[bt + 1] = tt[bt];
+         for (; uN >= nN && tN * NN[uN].fL > VN; uN--) NN[uN + 1] = NN[uN];
```

#### 653. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8754` → after: `L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8754) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8754)

```diff
-     if (this.sortRange(tt, pt, Rt, Lt), this.sortRange(tt, Rt, ht, Lt), Lt * tt[Rt - 1].LO <= Lt * tt[Rt].LO) return;
+     if (this.sortRange(NN, nN, ON, tN), this.sortRange(NN, ON, eN, tN), tN * NN[ON - 1].fL <= tN * NN[ON].fL) return;
```

#### 654. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8762` → after: `L8762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8762) · [Before (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8762)

```diff
-     for (; Ut < bt && Gt < ht;) tt[et++] = Lt * tt[Gt].LO < Lt * At[Ut].LO ? tt[Gt++] : At[Ut++];
+     for (; KN < uN && HN < eN;) NN[FN++] = tN * NN[HN].fL < tN * VN[KN].fL ? NN[HN++] : VN[KN++];
```

#### 655. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8799` → after: `L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8799) · [Before (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8799)

```diff
-     return (tt.K8 !== this.builtVersion || this.blockCaster.length !== pt) && (this.build(tt, pt), !0)
+     return (NN.E1 !== this.builtVersion || this.blockCaster.length !== nN) && (this.build(NN, nN), !0)
```

#### 656. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8802` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8802) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8802)

```diff
-     this.builtVersion = tt.K8;
+     this.builtVersion = NN.E1;
```

#### 657. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8817` → after: `L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8817) · [Before (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8817)

```diff
-     const ht = tt.Dht[pt];
+     const eN = NN.ReN[nN];
```

#### 658. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8822` → after: `L8822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8822) · [Before (L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8822)

```diff
-       return this.warnOnce(`Sun shadows: no caster option for block ${pt}: ${Lt instanceof Error?Lt.message:String(Lt)}`), null
+       return this.warnOnce(`Sun shadows: no caster option for block ${nN}: ${tN instanceof Error?tN.message:String(tN)}`), null
```

#### 659. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8832` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8832) · [Before (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8832)

```diff
-         key: `planes:${JSON.stringify(tt)}`,
+         key: `planes:${JSON.stringify(NN)}`,
```

#### 660. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8836-L8837` → after: `L8836-L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8836-L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8836-L8837) · [Before (L8836-L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8836-L8837)

```diff
-     if (tt.gO[pt]) return null;
-     const Rt = tt.FO[pt] ? tt.ptt(pt) : null;
+     if (NN.lL[nN]) return null;
+     const ON = NN.xL[nN] ? NN.nNN(nN) : null;
```

#### 661. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8855` → after: `L8855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8855) · [Before (L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8855)

```diff
-       }(tt) ? Eh : tt.every((tt => 0 === tt)) ? null : {
+       }(NN) ? qe : NN.every((NN => 0 === NN)) ? null : {
```

#### 662. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8857` → after: `L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8857) · [Before (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8857)

```diff
-         key: `shape:${tt.join(",")}`,
+         key: `shape:${NN.join(",")}`,
```

#### 663. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8861` → after: `L8861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8861) · [Before (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8861)

```diff
-     if (tt.Uy[pt] || !tt.qf[pt]) return null;
+     if (NN.bD[nN] || !NN.Yj[nN]) return null;
```

#### 664. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8863` → after: `L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8863) · [Before (L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8863)

```diff
-       const Rt = tt.Qf[6 * pt + Lt];
+       const ON = NN.gj[6 * nN + tN];
```

#### 665. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8866` → after: `L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8866) · [Before (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8866)

```diff
-         if (!tt || tt.df) return null;
+         if (!NN || NN.Cj) return null;
```

#### 666. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8868-L8870` → after: `L8868-L8870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8868-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8868-L8870) · [Before (L8868-L8870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8868-L8870)

```diff
-           eht: pt,
-           kht: ht,
-           Ght: Lt
+           eeN: nN,
+           teN: eN,
+           neN: tN
```

#### 667. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8889` → after: `L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8889) · [Before (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8889)

```diff
-       }(tt.sf(Rt)), ht.set(Rt, At)), At
+       }(NN.yj(ON)), eN.set(ON, VN)), VN
```

#### 668. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8894` → after: `L8894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8894) · [Before (L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8894)

```diff
-         return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.width) && void 0 !== pt ? pt : 1
+         return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.width) && void 0 !== nN ? nN : 1
```

#### 669. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8897` → after: `L8897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8897) · [Before (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8897)

```diff
-       Gt = At.map((tt => null === tt ? Ut : Yk(tt.alpha, tt.width, tt.width, bt)));
+       HN = VN.map((NN => null === NN ? KN : wf(NN.alpha, NN.width, NN.width, uN)));
```

#### 670. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8900` → after: `L8900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8900) · [Before (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8900)

```diff
-       key: `cutout:${bt}:${Gt.map((tt=>tt.join(","))).join("|")}`,
+       key: `cutout:${uN}:${HN.map((NN=>NN.join(","))).join("|")}`,
```

#### 671. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8945` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8945) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8945)

```diff
-     return pt || (pt = this.loadTexture(tt).catch((pt => (this.warn(`Sun shadows: no mask for ${tt}: ${pt instanceof Error?pt.message:String(pt)}`), null))), this.textures.set(tt, pt)), pt
+     return nN || (nN = this.loadTexture(NN).catch((nN => (this.warn(`Sun shadows: no mask for ${NN}: ${nN instanceof Error?nN.message:String(nN)}`), null))), this.textures.set(NN, nN)), nN
```

#### 672. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8959` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8959) · [Before (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8959)

```diff
- var Mk = ht(5275);
+ var Gf = eN(5360);
```

#### 673. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8962` → after: `L8962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8962) · [Before (L8962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8962)

```diff
-   return !tt.uf && !tt.YF && !tt.Uf
+   return !NN.Dj && !NN.rM && !NN.fj
```

#### 674. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8965` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8965) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8965)

```diff
- function jk() {
+ function of() {
```

#### 675. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8975` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L8975) · [Before (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L8975)

```diff
-     this.casters = tt, this.writeVoxels = pt, this.writePool = ht, this.warn = Lt, this.eyeChunk = null, this.slotChunk = new Array(uh).fill(null), this.slotVersion = new Float64Array(uh).fill(-1), this.slotPool = new Array(uh).fill(null), this.starved = new Uint8Array(uh), this. … [truncated]
+     this.casters = NN, this.writeVoxels = nN, this.writePool = eN, this.warn = tN, this.eyeChunk = null, this.slotChunk = new Array(De).fill(null), this.slotVersion = new Float64Array(De).fill(-1), this.slotPool = new Array(De).fill(null), this.starved = new Uint8Array(De), this. … [truncated]
```

#### 676. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9001` → after: `L9001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9001) · [Before (L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9001)

```diff
-       tt && (tt.mF || tt.kf !== this.slotVersion[Ut]) && this.enqueue(Ut)
+       NN && (NN.pC || NN.Bj !== this.slotVersion[KN]) && this.enqueue(KN)
```

#### 677. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9031-L9032` → after: `L9031-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9031-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9031-L9032) · [Before (L9031-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9031-L9032)

```diff
-           if (kt && !kt.mF && kt.i === ht && kt.j === Ut && kt.k === Gt) continue;
-           const mt = null !== (At = tt(ht, Ut, Gt)) && void 0 !== At ? At : null;
+           if (fN && !fN.pC && fN.i === eN && fN.j === KN && fN.k === HN) continue;
+           const rN = null !== (VN = NN(eN, KN, HN)) && void 0 !== VN ? VN : null;
```

#### 678. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9055` → after: `L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9055) · [Before (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9055)

```diff
-       !pt || pt.mF || Ck(pt) ? (this.queued[tt] = 0, this.encodeSlot(tt), ht++) : Lt.push(tt)
+       !nN || nN.pC || sf(nN) ? (this.queued[NN] = 0, this.encodeSlot(NN), eN++) : tN.push(NN)
```

#### 679. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9080` → after: `L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9080) · [Before (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9080)

```diff
-     const Gt = null !== (pt = null === (ht = this.slotPool[tt]) || void 0 === ht ? void 0 : ht.length) && void 0 !== pt ? pt : 0;
+     const HN = null !== (nN = null === (eN = this.slotPool[NN]) || void 0 === eN ? void 0 : eN.length) && void 0 !== nN ? nN : 0;
```

#### 680. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9084-L9085` → after: `L9084-L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9084-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9084-L9085) · [Before (L9084-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9084-L9085)

```diff
-     if (!et || et.mF || !et.bO) return this.slotChunk[tt] = null, this.slotVersion[tt] = -1, kt.fill(0), this.writeRecord(tt, kt), void(Gt > 0 && this.requeueStarved());
-     this.slotVersion[tt] = et.kf;
+     if (!FN || FN.pC || !FN.dL) return this.slotChunk[NN] = null, this.slotVersion[NN] = -1, fN.fill(0), this.writeRecord(NN, fN), void(HN > 0 && this.requeueStarved());
+     this.slotVersion[NN] = FN.Bj;
```

#### 681. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9087` → after: `L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9087) · [Before (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9087)

```diff
-     kt[0] = et.i, kt[1] = et.j, kt[2] = et.k, kt[3] = mt, this.writeRecord(tt, kt), null === (Lt = this.encoded) || void 0 === Lt || Lt.call(this, et), Ut && (null !== (Rt = null === (At = this.slotPool[tt]) || void 0 === At ? void 0 : At.length) && void 0 !== Rt ? Rt : 0) < Gt & … [truncated]
+     fN[0] = FN.i, fN[1] = FN.j, fN[2] = FN.k, fN[3] = rN, this.writeRecord(NN, fN), null === (tN = this.encoded) || void 0 === tN || tN.call(this, FN), KN && (null !== (ON = null === (VN = this.slotPool[NN]) || void 0 === VN ? void 0 : VN.length) && void 0 !== ON ? ON : 0) < HN & … [truncated]
```

#### 682. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9090` → after: `L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9090) · [Before (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9090)

```diff
-     if (tt.Xr) return gh;
+     if (NN.pB) return ve;
```

#### 683. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9096` → after: `L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9096) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9096)

```diff
-       } = tt.bO,
+       } = NN.dL,
```

#### 684. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9111` → after: `L9111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9111) · [Before (L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9111)

```diff
-         Lt = tt.tr[qt],
+         tN = NN.HB[RN],
```

#### 685. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9130` → after: `L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9130) · [Before (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9130)

```diff
-     return 0 === ft ? gh : 32768 === Kt ? Fh | it << 8 : (this.writePoolEntries(pt, ht, Lt), this.writeVoxels(yh + pt * Nh, Tt), nh | it << 8)
+     return 0 === jN ? ve : 32768 === TN ? Ie | hN << 8 : (this.writePoolEntries(nN, eN, tN), this.writeVoxels(Qe + nN * le, dN), Se | hN << 8)
```

#### 686. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9169` → after: `L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9169) · [Before (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9169)

```diff
-       tt && !tt.mF && tt.bO && (tt.kf === this.slotVersion[Rt] || Ck(tt)) && this.encodeSlot(Rt, this.victimScratch, !1)
+       NN && !NN.pC && NN.dL && (NN.Bj === this.slotVersion[ON] || sf(NN)) && this.encodeSlot(ON, this.victimScratch, !1)
```

#### 687. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9180` → after: `L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9180) · [Before (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9180)

```diff
-     this.device = tt, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new iL, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Zm = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = tt.createBuffer({
+     this.device = NN, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new Rt, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.ar = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = NN.createBuffer({
```

#### 688. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9195` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9195) · [Before (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9195)

```diff
-     Lt.Mm(tt, pt), ht.forEachSunShadowCaster((tt => {
+     tN.cr(NN, nN), eN.forEachSunShadowCaster((NN => {
```

#### 689. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9214` → after: `L9214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9214) · [Before (L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9214)

```diff
-       Zm: Lt,
+       ar: tN,
```

#### 690. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9221` → after: `L9221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9221) · [Before (L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9221)

```diff
-       for (let Gt = 0; Gt < bt; Gt++) Ut ? (oL(At, 16 * Gt, Lt, Rt, this.Zm), ht.add(pt, this.Zm)) : ht.add(pt, At, 16 * Gt);
+       for (let HN = 0; HN < uN; HN++) KN ? (Yt(VN, 16 * HN, tN, ON, this.ar), eN.add(nN, this.ar)) : eN.add(nN, VN, 16 * HN);
```

#### 691. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9233` → after: `L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9233) · [Before (L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9233)

```diff
-     const Ut = `${ht?Lt:-1-Lt}:${Rt}:${null!==At&&void 0!==At?At:""}`;
+     const KN = `${eN?tN:-1-tN}:${ON}:${null!==VN&&void 0!==VN?VN:""}`;
```

#### 692. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9294` → after: `L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9294) · [Before (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9294)

```diff
-       }((0, pU.j)(At, tt.vertexCount), pt ? tt.indexData : null, ht, Lt, Rt) : null;
+       }((0, tK.i)(VN, NN.vertexCount), nN ? NN.indexData : null, eN, tN, ON) : null;
```

#### 693. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9341` → after: `L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9341) · [Before (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9341)

```diff
-     const [ht, Lt, Rt] = YL.o;
+     const [eN, tN, ON] = it.q;
```

#### 694. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9382-L9383` → after: `L9382-L9383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9382-L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9382-L9383) · [Before (L9382-L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9382-L9383)

```diff
-     const Lt = null !== (tt = null === (pt = this.casters) || void 0 === pt ? void 0 : pt.planesLoading) && void 0 !== tt ? tt : 0;
-     return Lt > 0 && ht.push(`${Lt} Lite sun shadow plane casters loading their textures`), ht
+     const tN = null !== (NN = null === (nN = this.casters) || void 0 === nN ? void 0 : nN.planesLoading) && void 0 !== NN ? NN : 0;
+     return tN > 0 && eN.push(`${tN} Lite sun shadow plane casters loading their textures`), eN
```

#### 695. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9387` → after: `L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9387) · [Before (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9387)

```diff
-     const Rt = gp.A;
+     const ON = pn.w;
```

#### 696. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9394` → after: `L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9394) · [Before (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9394)

```diff
-       binding: Rt.bO,
+       binding: ON.dL,
```

#### 697. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9412` → after: `L9412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9412) · [Before (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9412)

```diff
-         buffer: null !== (tt = null === (pt = this.entities) || void 0 === pt ? void 0 : pt.frameBuffer) && void 0 !== tt ? tt : this.entityStandIn
+         buffer: null !== (NN = null === (nN = this.entities) || void 0 === nN ? void 0 : nN.frameBuffer) && void 0 !== NN ? NN : this.entityStandIn
```

#### 698. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9417` → after: `L9417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9417) · [Before (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9417)

```diff
-         buffer: null !== (ht = null === (Lt = this.entities) || void 0 === Lt ? void 0 : Lt.gridBuffer) && void 0 !== ht ? ht : this.entityStandIn
+         buffer: null !== (eN = null === (tN = this.entities) || void 0 === tN ? void 0 : tN.gridBuffer) && void 0 !== eN ? eN : this.entityStandIn
```

#### 699. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9424` → after: `L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9424) · [Before (L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9424)

```diff
-     const Rt = null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.sunShadowReach()) && void 0 !== Lt ? Lt : {
+     const ON = null !== (tN = null === eN || void 0 === eN ? void 0 : eN.sunShadowReach()) && void 0 !== tN ? tN : {
```

#### 700. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9429` → after: `L9429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9429) · [Before (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9429)

```diff
-     if (tt.Zm.Dm !== sh) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${tt.Zm.Dm}; everything is lit.`)));
+     if (NN.ar.sr !== ye) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${NN.ar.sr}; everything is lit.`)));
```

#### 701. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9431-L9432` → after: `L9431-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9431-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9431-L9432) · [Before (L9431-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9431-L9432)

```diff
-     this.casters.update(tt.qm, tt.qm.FO.length);
-     const bt = tt.tO;
+     this.casters.update(NN.Jr, NN.Jr.xL.length);
+     const uN = NN.KL;
```

#### 702. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9434` → after: `L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9434) · [Before (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9434)

```diff
-     const Ut = (0, YL.t)(this.eye);
+     const KN = (0, it.y)(this.eye);
```

#### 703. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9436-L9438` → after: `L9436-L9438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9436-L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9436-L9438) · [Before (L9436-L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9436-L9438)

```diff
-     const Gt = tt.Zm.gf;
-     At.update(this.eye, ((tt, pt, ht) => Gt.Ff(tt, pt, ht)), 1);
-     const et = (0, YL.p)(ht.sunDirection()),
+     const HN = NN.ar.vj;
+     VN.update(this.eye, ((NN, nN, eN) => HN.Ij(NN, nN, eN)), 1);
+     const FN = (0, it.s)(eN.sunDirection()),
```

#### 704. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9449` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9449) · [Before (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9449)

```diff
-       if (Lt[At] + ht <= pt[At] - ht || Lt[At] >= pt[At] + YL.o[At] + ht) return;
+       if (tN[VN] + eN <= nN[VN] - eN || tN[VN] >= nN[VN] + it.q[VN] + eN) return;
```

#### 705. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9460` → after: `L9460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9460) · [Before (L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9460)

```diff
-     this.staleAll && tt - this.staleAllSwept >= YL.g && (this.staleAll = !1, pt.length = 0);
+     this.staleAll && NN - this.staleAllSwept >= it.i && (this.staleAll = !1, nN.length = 0);
```

#### 706. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9463` → after: `L9463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9463) · [Before (L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9463)

```diff
-       if (tt - pt[Rt + 3] < YL.g) {
+       if (NN - nN[ON + 3] < it.i) {
```

#### 707. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9470` → after: `L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9470) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9470)

```diff
-       for (let tt = 0; tt < 3; tt++) Lt[16 + 4 * Rt + tt] = 4 * Rt < ht ? pt[4 * Rt + tt] * sh : 0
+       for (let NN = 0; NN < 3; NN++) tN[16 + 4 * ON + NN] = 4 * ON < eN ? nN[4 * ON + NN] * ye : 0
```

#### 708. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9488` → after: `L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9488) · [Before (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9488)

```diff
-     const Rt = (0, YL.s)(this.volumeHolds, tt);
+     const ON = (0, it.v)(this.volumeHolds, NN);
```

#### 709. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9490` → after: `L9490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9490) · [Before (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9490)

```diff
-     const At = 1 === Rt.length && Rt[0].size.every(((tt, pt) => tt === YL.o[pt])),
+     const VN = 1 === ON.length && ON[0].size.every(((NN, nN) => NN === it.q[nN])),
```

#### 710. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9496` → after: `L9496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9496) · [Before (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9496)

```diff
-     if ((At || this.written || et || kt) && (this.fastLeft = YL.g), At || this.written || Gt || et) {
+     if ((VN || this.written || FN || fN) && (this.fastLeft = it.i), VN || this.written || HN || FN) {
```

#### 711. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9499` → after: `L9499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9499) · [Before (L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9499)

```diff
-       this.sweepLeft = At ? 0 : YL.g
+       this.sweepLeft = VN ? 0 : it.i
```

#### 712. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9501-L9502` → after: `L9501-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9501-L9502) · [Before (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9501-L9502)

```diff
-     if (At ? this.swept += YL.g : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Rt.push(...(0, YL.u)(tt, this.slice)), this.slice = (this.slice + 1) % YL.g, this.swept++), 0 === Rt.length) … [truncated]
-     const mt = (0, YL.w)(this.workData, pt, Rt);
+     if (VN ? this.swept += it.i : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, ON.push(...(0, it.C)(NN, this.slice)), this.slice = (this.slice + 1) % it.i, this.swept++), 0 === ON.length) … [truncated]
+     const rN = (0, it.F)(this.workData, nN, ON);
```

#### 713. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9510` → after: `L9510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9510) · [Before (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9510)

```diff
-     Ot.setPipeline(Lt.pipeline), Ot.setBindGroup(ML.group, Lt.bindGroup), Ot.dispatchWorkgroups(Math.ceil(mt / YL.i)), Ot.end(), this.device.queue.submit([Tt.finish()])
+     LN.setPipeline(tN.pipeline), LN.setBindGroup(bt.group, tN.bindGroup), LN.dispatchWorkgroups(Math.ceil(rN / it.l)), LN.end(), this.device.queue.submit([dN.finish()])
```

#### 714. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9526` → after: `L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9526) · [Before (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9526)

```diff
-           binding: tt.bO,
+           binding: NN.dL,
```

#### 715. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9562` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9562) · [Before (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9562)

```diff
-           binding: tt.bO,
+           binding: NN.dL,
```

#### 716. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9600` → after: `L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9600) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9600)

```diff
-       this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(tt)}`)
+       this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(NN)}`)
```

#### 717. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9620-L9621` → after: `L9620-L9621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9620-L9621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9620-L9621) · [Before (L9620-L9621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9620-L9621)

```diff
-     return tt.Zm.on("chunkAdded", Lt), this.stopWindow = () => {
-       tt.Zm.removeListener("chunkAdded", Lt)
+     return NN.ar.on("chunkAdded", tN), this.stopWindow = () => {
+       NN.ar.removeListener("chunkAdded", tN)
```

#### 718. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9625-L9626` → after: `L9625-L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9625-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9625-L9626) · [Before (L9625-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9625-L9626)

```diff
- var Pk = ht(42992),
-   gk = ht(43e3);
+ var If = eN(43019),
+   Sf = eN(43026);
```

#### 719. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9635-L9636` → after: `L9635-L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9635-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9635-L9636) · [Before (L9635-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9635-L9636)

```diff
- const Nk = `\n${BR}\n\nconst MAX_STOPS = ${gk.d}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${gk.d/4}>,\n\tcolor1: array<vec4f, ${gk.d}>,\n\tcolo … [truncated]
- var wk = ht(57772);
+ const af = `\n${ZO}\n\nconst MAX_STOPS = ${Sf.b}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Sf.b/4}>,\n\tcolor1: array<vec4f, ${Sf.b}>,\n\tcolo … [truncated]
+ var Pf = eN(57842);
```

#### 720. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9646` → after: `L9646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9646) · [Before (L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9646)

```diff
-       label: `particles-${Rt}`,
+       label: `particles-${ON}`,
```

#### 721. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9650-L9651` → after: `L9650-L9651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9650-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9650-L9651) · [Before (L9650-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9650-L9651)

```diff
-       label: `particles-uniforms-${Rt}`,
-       size: 4 * gk.s,
+       label: `particles-uniforms-${ON}`,
+       size: 4 * Sf.n,
```

#### 722. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9656` → after: `L9656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9656) · [Before (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9656)

```diff
-     const pt = (0, wk.d)(this.system, this.uniformBits, tt);
+     const nN = (0, Pf.e)(this.system, this.uniformBits, NN);
```

#### 723. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9663-L9665` → after: `L9663-L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9663-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9663-L9665) · [Before (L9663-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9663-L9665)

```diff
-     (0, wk.m)(tt, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
-       label: `particles-ramp-${tt.name}`,
-       size: [gk.m, 1],
+     (0, Pf.k)(NN, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
+       label: `particles-ramp-${NN.name}`,
+       size: [Sf.i, 1],
```

#### 724. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9671-L9672` → after: `L9671-L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9671-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9671-L9672) · [Before (L9671-L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9671-L9672)

```diff
-       bytesPerRow: 4 * gk.m
-     }, [gk.m, 1]));
+       bytesPerRow: 4 * Sf.i
+     }, [Sf.i, 1]));
```

#### 725. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9675` → after: `L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9675) · [Before (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9675)

```diff
-       label: `particles-${tt.name}`,
+       label: `particles-${NN.name}`,
```

#### 726. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9709` → after: `L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9709) · [Before (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9709)

```diff
-     this.device = tt, this.resources = pt, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096),  … [truncated]
+     this.device = NN, this.resources = nN, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096),  … [truncated]
```

#### 727. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9809` → after: `L9809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9809) · [Before (L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9809)

```diff
-   get akt() {
+   get jfN() {
```

#### 728. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9816` → after: `L9816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9816) · [Before (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9816)

```diff
-     return (0, Pk.d)(this.systems.keys(), "Lite")
+     return (0, If.i)(this.systems.keys(), "Lite")
```

#### 729. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9819` → after: `L9819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9819) · [Before (L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9819)

```diff
-     const ht = new Pk.b(tt, pt, this);
+     const eN = new If.e(NN, nN, this);
```

#### 730. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9822-L9823` → after: `L9822-L9823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9822-L9823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9822-L9823) · [Before (L9822-L9823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9822-L9823)

```diff
-   DLt(tt, pt) {
-     for (const ht of this.systems.keys()) ht.DLt(tt, pt)
+   htN(NN, nN) {
+     for (const eN of this.systems.keys()) eN.htN(NN, nN)
```

#### 731. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9829-L9830` → after: `L9829-L9830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9829-L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9829-L9830) · [Before (L9829-L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9829-L9830)

```diff
-     if (pt.texture = ht, pt.pipelines.length = 0, !Ap(tt.blendMode)) return this.warnOnce(`blend:${tt.blendMode}`, `particle blend mode ${tt.blendMode} is not drawn (${tt.name})`), !0;
-     const Lt = (0, Ht.i)(tt.blendMode);
+     if (nN.texture = eN, nN.pipelines.length = 0, !On(NN.blendMode)) return this.warnOnce(`blend:${NN.blendMode}`, `particle blend mode ${NN.blendMode} is not drawn (${NN.name})`), !0;
+     const tN = (0, aN.j)(NN.blendMode);
```

#### 732. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9870` → after: `L9870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9870) · [Before (L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9870)

```diff
-     const pt = `${tt._colorFormat}|${tt._depthStencilFormat}|${tt._depthCompare}|${tt._sampleCount}`;
+     const nN = `${NN._colorFormat}|${NN._depthStencilFormat}|${NN._depthCompare}|${NN._sampleCount}`;
```

#### 733. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9881-L9882` → after: `L9881-L9882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9881-L9882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9881-L9882) · [Before (L9881-L9882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9881-L9882)

```diff
-       At = tt === Ht.d,
-       bt = null !== (pt = Rt._depthCompare) && void 0 !== pt ? pt : Mp,
+       VN = NN === aN.c,
+       uN = null !== (nN = ON._depthCompare) && void 0 !== nN ? nN : Zn,
```

#### 734. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9887` → after: `L9887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9887) · [Before (L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9887)

```diff
-       label: `particles-${tt}`,
+       label: `particles-${NN}`,
```

#### 735. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9915` → after: `L9915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9915) · [Before (L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9915)

```diff
-       ht.set(tt, !1), console.error("Lite particle pipeline failed", pt), mp(Ut, "particles", `blend-${tt}`, pt)
+       eN.set(NN, !1), console.error("Lite particle pipeline failed", nN), fn(KN, "particles", `blend-${NN}`, nN)
```

#### 736. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9951` → after: `L9951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9951) · [Before (L9951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9951)

```diff
-     this.lite = tt, this.canvas = pt, this.info = ht, this.resources = Rt, this.RUt = !1, this.needPOTTextures = !1, this.lht = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
+     this.lite = NN, this.canvas = nN, this.info = eN, this.resources = ON, this.PuN = !1, this.needPOTTextures = !1, this.JeN = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
```

#### 737. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9967` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9967) · [Before (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9967)

```diff
-     this.lite = tt, (0, Zt.q)(tt, this.renderWidth, this.renderHeight)
+     this.lite = NN, (0, kN.m)(NN, this.renderWidth, this.renderHeight)
```

#### 738. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9986` → after: `L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9986) · [Before (L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9986)

```diff
-       (0, Zt.q)(Rt, tt, pt)
+       (0, kN.m)(ON, NN, nN)
```

#### 739. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9991` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L9991) · [Before (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L9991)

```diff
-           (0, Zt.q)(Rt, ht, Lt)
+           (0, kN.m)(ON, eN, tN)
```

#### 740. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10019` → after: `L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10019) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10019)

```diff
-   Wht(tt, pt) {
+   ZeN(NN, nN) {
```

#### 741. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10021` → after: `L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10021) · [Before (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10021)

```diff
-     return null !== (ht = this.resources.Wht.get(tt)) && void 0 !== ht ? ht : new Op(this.resources, tt, pt)
+     return null !== (eN = this.resources.ZeN.get(NN)) && void 0 !== eN ? eN : new dn(this.resources, NN, nN)
```

#### 742. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10040` → after: `L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10040) · [Before (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10040)

```diff
-     this.canvas = pt, this.options = ht, this.rAt = void 0, this.backendName = "WebGPU (Lite)", this.Sht = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new ck, this.lastFrameTime = 0, this.engine = void 0, this.bK = void 0, th … [truncated]
+     this.canvas = nN, this.options = eN, this.dVN = void 0, this.backendName = "WebGPU (Lite)", this.leN = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new zf, this.lastFrameTime = 0, this.engine = void 0, this.VT = void 0, th … [truncated]
```

#### 743. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10045` → after: `L10045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10045) · [Before (L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10045)

```diff
-     this.resources = Rt, this.particles = tt.particles, this.rAt = new Vk(tt.engine, pt, Lt, tt.device.limits, Rt), (0, jt.A)({
+     this.resources = ON, this.particles = NN.particles, this.dVN = new Wf(NN.engine, nN, tN, NN.device.limits, ON), (0, GN.z)({
```

#### 744. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10053` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10053) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10053)

```diff
-     }), this.Sht = At.Sht, this.modelMeshes = At.modelMeshes
+     }), this.leN = VN.leN, this.modelMeshes = VN.modelMeshes
```

#### 745. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10065` → after: `L10065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10065) · [Before (L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10065)

```diff
-     this.engine = tt.engine, this.bK = tt.bK, this.sceneTask = tt.sceneTask, this.device = tt.device, this.liteTerrain = tt.terrain, this.meshes = tt.meshes, this.sunShadow = tt.sunShadow, this.shaderPackSky = tt.shaderPackSky;
+     this.engine = NN.engine, this.VT = NN.VT, this.sceneTask = NN.sceneTask, this.device = NN.device, this.liteTerrain = NN.terrain, this.meshes = NN.meshes, this.sunShadow = NN.sunShadow, this.shaderPackSky = NN.shaderPackSky;
```

#### 746. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10070` → after: `L10070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10070) · [Before (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10070)

```diff
-     })), tt.bK.camera = this.camera
+     })), NN.VT.camera = this.camera
```

#### 747. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10075` → after: `L10075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10075) · [Before (L10075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10075)

```diff
-     this.halted = !0, this.liteTerrain.retire(), null === (tt = this.sunShadow) || void 0 === tt || tt.dispose(), this.rAt.detach();
+     this.halted = !0, this.liteTerrain.retire(), null === (NN = this.sunShadow) || void 0 === NN || NN.dispose(), this.dVN.detach();
```

#### 748. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10082-L10083` → after: `L10082-L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10082-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10082-L10083) · [Before (L10082-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10082-L10083)

```diff
-         width: this.rAt.renderWidth,
-         height: this.rAt.renderHeight
+         width: this.dVN.renderWidth,
+         height: this.dVN.renderHeight
```

#### 749. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10089` → after: `L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10089) · [Before (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10089)

```diff
-       this.resources.rebind(Ut, Gt), this.particles.rebind(Gt), this.Sht.dropSteady();
+       this.resources.rebind(KN, HN), this.particles.rebind(HN), this.leN.dropSteady();
```

#### 750. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10093` → after: `L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10093) · [Before (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10093)

```diff
-           Sht: this.Sht,
+           leN: this.leN,
```

#### 751. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10098` → after: `L10098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10098) · [Before (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10098)

```diff
-       if (null !== ht) throw new Error(`WebGPU device lost while Lite was rebuilding (${ht.reason}): ${ht.message}`);
+       if (null !== eN) throw new Error(`WebGPU device lost while Lite was rebuilding (${eN.reason}): ${eN.message}`);
```

#### 752. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10103-L10104` → after: `L10103-L10104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10103-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10103-L10104) · [Before (L10103-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10103-L10104)

```diff
-       } = this.bK.clearColor;
-       this.install(pt), this.setClearColour(Lt, Rt, At), this.rAt.rebind(Ut)
+       } = this.VT.clearColor;
+       this.install(nN), this.setClearColour(tN, ON, VN), this.dVN.rebind(KN)
```

#### 753. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10108` → after: `L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10108) · [Before (L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10108)

```diff
-     return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (pt = this.Wm) || void 0 === pt || pt.resize(), null === (ht = this.Wm) || void 0 === ht || null === (Lt = ht.FT) || void 0 === Lt || null === (Rt = Lt.nC) || void 0 === Rt || Rt.remeshForRendere … [truncated]
+     return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (nN = this.Ir) || void 0 === nN || nN.resize(), null === (eN = this.Ir) || void 0 === eN || null === (tN = eN.Qd) || void 0 === tN || null === (ON = tN.lG) || void 0 === ON || ON.remeshForRendere … [truncated]
```

#### 754. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10128-L10129` → after: `L10128-L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10128-L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10128-L10129) · [Before (L10128-L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10128-L10129)

```diff
-     this.Wm = tt, this.modelMeshes.attach(tt.model, tt.sceneMirror);
-     const pt = tt.bK;
+     this.Ir = NN, this.modelMeshes.attach(NN.model, NN.sceneMirror);
+     const nN = NN.VT;
```

#### 755. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10138` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10138) · [Before (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10138)

```diff
-     if (this.lm) {
+     if (this.Mr) {
```

#### 756. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10140` → after: `L10140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10140) · [Before (L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10140)

```diff
-         this.rAt.gC(), tt.bK.render()
+         this.dVN.QG(), NN.VT.render()
```

#### 757. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10155` → after: `L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10155) · [Before (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10155)

```diff
-     const Rt = [...this.particles.describePendingWork(), ...null !== (tt = null === (pt = this.sunShadow) || void 0 === pt ? void 0 : pt.describePendingWork()) && void 0 !== tt ? tt : []],
+     const ON = [...this.particles.describePendingWork(), ...null !== (NN = null === (nN = this.sunShadow) || void 0 === nN ? void 0 : nN.describePendingWork()) && void 0 !== NN ? NN : []],
```

#### 758. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10157` → after: `L10157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10157) · [Before (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10157)

```diff
-     At > 0 && Rt.push(`${At} Lite pipelines compiling`);
+     VN > 0 && ON.push(`${VN} Lite pipelines compiling`);
```

#### 759. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10159` → after: `L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10159) · [Before (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10159)

```diff
-     bt > 0 && Rt.push(`${bt} Lite terrain buffers awaiting their out-of-memory verdict`);
+     uN > 0 && ON.push(`${uN} Lite terrain buffers awaiting their out-of-memory verdict`);
```

#### 760. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10161` → after: `L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10161) · [Before (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10161)

```diff
-     return Ut > 0 && Rt.push(`${Ut} Lite textures loading`), Rt
+     return KN > 0 && ON.push(`${KN} Lite textures loading`), ON
```

#### 761. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10169` → after: `L10169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10169) · [Before (L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10169)

```diff
-     this.camera.copyFromView(et), this.setClearColour(et.clearColour[0], et.clearColour[1], et.clearColour[2]), null === (ht = this.sunShadow) || void 0 === ht || ht.prepare(tt.FT, et.eye, null !== (Lt = tt.FT.Dr) && void 0 !== Lt ? Lt : null), this.shaderPackSky.prepare(et, tt.m … [truncated]
+     this.camera.copyFromView(FN), this.setClearColour(FN.clearColour[0], FN.clearColour[1], FN.clearColour[2]), null === (eN = this.sunShadow) || void 0 === eN || eN.prepare(NN.Qd, FN.eye, null !== (tN = NN.Qd.cB) && void 0 !== tN ? tN : null), this.shaderPackSky.prepare(FN, NN.m … [truncated]
```

#### 762. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10173` → after: `L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10173) · [Before (L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10173)

```diff
-       (0, Zt.p)(this.engine, this.lastFrameTime > 0 ? kt - this.lastFrameTime : 0)
+       (0, kN.l)(this.engine, this.lastFrameTime > 0 ? fN - this.lastFrameTime : 0)
```

#### 763. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10180` → after: `L10180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10180) · [Before (L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10180)

```diff
-     const Lt = this.bK.clearColor;
+     const tN = this.VT.clearColor;
```

#### 764. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10214` → after: `L10214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10214) · [Before (L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10214)

```diff
-       throw Object.assign(new Error(`${Ek} (${tt}): ${pt}`), {
+       throw Object.assign(new Error(`${Nr} (${NN}): ${nN}`), {
```

#### 765. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10220` → after: `L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10220) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10220)

```diff
-     throw bt.destroy(), null === Ut() ? Gt : (0, fe.g)(Gt, "device")
+     throw uN.destroy(), null === KN() ? HN : (0, hF.f)(HN, "device")
```

#### 766. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10227` → after: `L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10227) · [Before (L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10227)

```diff
-   if (!tt) throw (0, fe.g)(new Error("No WebGPU adapter"), "no_adapter");
+   if (!NN) throw (0, hF.f)(new Error("No WebGPU adapter"), "no_adapter");
```

#### 767. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10233-L10234` → after: `L10233-L10234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10233-L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10233-L10234) · [Before (L10233-L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10233-L10234)

```diff
-     Rt = await (0, Zt.h)(tt, {
-       msaaSamples: pt.JV ? 4 : 1,
+     ON = await (0, kN.f)(NN, {
+       msaaSamples: nN.Rm ? 4 : 1,
```

#### 768. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10239` → after: `L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10239) · [Before (L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10239)

```diff
-     throw (0, fe.g)(bt, "#47" === (null === (At = bt) || void 0 === At ? void 0 : At.message) ? "no_adapter" : "device")
+     throw (0, hF.f)(uN, "#47" === (null === (VN = uN) || void 0 === VN ? void 0 : VN.message) ? "no_adapter" : "device")
```

#### 769. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10242` → after: `L10242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10242) · [Before (L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10242)

```diff
-   return null !== ht && (0, Zt.q)(Rt, ht.width, ht.height), Rt
+   return null !== eN && (0, kN.m)(ON, eN.width, eN.height), ON
```

#### 770. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10248` → after: `L10248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10248) · [Before (L10248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10248)

```diff
-     pt = tt, console.error(`WebGPU device lost (${tt.reason}): ${tt.message}`)
+     nN = NN, console.error(`WebGPU device lost (${NN.reason}): ${NN.message}`)
```

#### 771. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10258` → after: `L10258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10258) · [Before (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10258)

```diff
-     et = null !== (Rt = null === Lt || void 0 === Lt ? void 0 : Lt.resources) && void 0 !== Rt ? Rt : new Te(tt, pt),
+     FN = null !== (ON = null === tN || void 0 === tN ? void 0 : tN.resources) && void 0 !== ON ? ON : new BF(NN, nN),
```

#### 772. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10263` → after: `L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10263) · [Before (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10263)

```diff
-         if (Lt._targetSignature === pt) return null !== (ht = Lt._sceneBG) && void 0 !== ht ? ht : null
+         if (tN._targetSignature === nN) return null !== (eN = tN._sceneBG) && void 0 !== eN ? eN : null
```

#### 773. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10266-L10267` → after: `L10266-L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10266-L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10266-L10267) · [Before (L10266-L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10266-L10267)

```diff
-     }(Gt, tt)), null === Lt || void 0 === Lt ? void 0 : Lt.Sht, null === Lt || void 0 === Lt ? void 0 : Lt.modelMeshes),
-     Tt = null !== (At = null === Lt || void 0 === Lt ? void 0 : Lt.particles) && void 0 !== At ? At : new Hk(pt, et);
+     }(HN, NN)), null === tN || void 0 === tN ? void 0 : tN.leN, null === tN || void 0 === tN ? void 0 : tN.modelMeshes),
+     dN = null !== (VN = null === tN || void 0 === tN ? void 0 : tN.particles) && void 0 !== VN ? VN : new mf(nN, FN);
```

#### 774. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10280` → after: `L10280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10280) · [Before (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10280)

```diff
-       if ("bK" === pt.name) return pt;
+       if ("VT" === nN.name) return nN;
```

#### 775. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10287` → after: `L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10287) · [Before (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10287)

```diff
-   return kt.shaderPackSky = ft, mt.shaderPackSky = ft, await (0, Nt.f)(Gt), {
+   return fN.shaderPackSky = jN, rN.shaderPackSky = jN, await (0, QN.g)(HN), {
```

#### 776. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10289` → after: `L10289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10289) · [Before (L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10289)

```diff
-     bK: Gt,
+     VT: HN,
```

#### 777. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10300` → after: `L10300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10300) · [Before (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10300)

```diff
- }, 40143: (tt, pt, ht) => {
+ }, 40128: (NN, nN, eN) => {
```

#### 778. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10303-L10312` → after: `L10303-L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10303-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10303-L10312) · [Before (L10303-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10303-L10312)

```diff
-     D: () => Gt,
-     G: () => bt,
-     J: () => ot,
-     N: () => Kt,
-     O: () => it,
-     R: () => qt,
-     b: () => Rt,
-     d: () => Lt,
-     h: () => ft,
-     l: () => Ot,
+     C: () => uN,
+     F: () => XN,
+     H: () => TN,
+     I: () => hN,
+     M: () => RN,
+     e: () => ON,
+     g: () => tN,
+     k: () => jN,
+     m: () => LN,
+     o: () => YN,
```

#### 779. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10314-L10315` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10314) · [Before (L10314-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10314-L10315)

```diff
-     s: () => kt,
-     t: () => mt,
+     q: () => rN,
```

#### 780. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10317` → after: `L10316-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10316-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10316-L10317) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10317)

```diff
-     x: () => et
+     v: () => FN,
+     w: () => KN
```

#### 781. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10325` → after: `L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10325) · [Before (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10325)

```diff
-       bO: 4,
+       dL: 4,
```

#### 782. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10380` → after: `L10380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10380) · [Before (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10380)

```diff
-         return `    ${pt}: ${ht},\n`
+         return `    ${nN}: ${eN},\n`
```

#### 783. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10382` → after: `L10382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10382) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10382)

```diff
-       pt = `@group(${Lt})`,
+       nN = `@group(${tN})`,
```

#### 784. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10384` → after: `L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/283.js#L10384) · [Before (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/283.js#L10384)

```diff
-     return `struct ${Tt} {\n${tt}}\n${pt} @binding(${Rt}) var<uniform> ${Ot}: ${Tt};\n${pt} @binding(${ht.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${pt} @binding(${ht.sampler}) var bloxdNoiseSampler: sampler;\n`
+     return `struct ${dN} {\n${NN}}\n${nN} @binding(${ON}) var<uniform> ${LN}: ${dN};\n${nN} @binding(${eN.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${nN} @binding(${eN.sampler}) var bloxdNoiseSampler: sampler;\n`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (646 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   42823: (tt, pt, ht) => {
+   42843: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L19` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L6-L19) · [Before (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L6-L19)

```diff
-       "./combat_1.png": 42826,
-       "./dungeon_crumbling_crypt.png": 42835,
-       "./dungeon_frozen_hollow.png": 42843,
-       "./dungeon_wildwood_grove.png": 42852,
-       "./dungeons.png": 42859,
-       "./farming_1.png": 42863,
-       "./fishing_1.png": 42872,
-       "./hub.png": 42877,
-       "./island.png": 42882,
-       "./mining_1.png": 42884,
-       "./mining_1_bridge.png": 42891,
-       "./mining_1_gallery.png": 42893,
-       "./mining_1_hollow.png": 42899,
-       "./mining_1_village.png": 42901
+       "./combat_1.png": 42846,
+       "./dungeon_crumbling_crypt.png": 42852,
+       "./dungeon_frozen_hollow.png": 42859,
+       "./dungeon_wildwood_grove.png": 42866,
+       "./dungeons.png": 42870,
+       "./farming_1.png": 42874,
+       "./fishing_1.png": 42882,
+       "./hub.png": 42890,
+       "./island.png": 42898,
+       "./mining_1.png": 42907,
+       "./mining_1_bridge.png": 42915,
+       "./mining_1_gallery.png": 42918,
+       "./mining_1_hollow.png": 42925,
+       "./mining_1_village.png": 42932
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L36)

```diff
-     }, Rt.resolve = At, tt.exports = Rt, Rt.id = 42823
+     }, ON.resolve = VN, NN.exports = ON, ON.id = 42843
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L38)

```diff
-   40437: (tt, pt, ht) => {
+   40467: (NN, nN, eN) => {
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L40-L41)

```diff
-       c: () => Rt,
-       d: () => At
+       d: () => ON,
+       h: () => VN
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L51)

```diff
-       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
+       return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L54)

```diff
-   42763: (tt, pt, ht) => {
+   42771: (NN, nN, eN) => {
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L56)

```diff
-       d: () => Lt
+       b: () => tN
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L60-L61) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L60-L61)

```diff
-         this.bm = tt, this.beforeOpen = pt, this.afterClose = ht, this.open = !1, this.Wr = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.Wr && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.dr = NN, this.beforeOpen = nN, this.afterClose = eN, this.open = !1, this.SB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.SB && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L79)

```diff
-         this.open = !1, this.emit(), this.Wr = !0
+         this.open = !1, this.emit(), this.SB = !0
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L85)

```diff
-         this.Wr || (this.snapshot = this.buildSnapshot(), this.bm(this.snapshot))
+         this.SB || (this.snapshot = this.buildSnapshot(), this.dr(this.snapshot))
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L89)

```diff
-   42935: (tt, pt, ht) => {
+   42968: (NN, nN, eN) => {
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L94-L96` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L94-L96) · [Before (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L94-L96)

```diff
-     var Lt = ht(716),
-       Rt = ht(3658),
-       At = ht(42943);
+     var tN = eN(740),
+       ON = eN(3723),
+       VN = eN(42972);
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L99)

```diff
-       if (tt.metaInfo === Lt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
+       if (NN.metaInfo === tN.d || "Iron Guardian" === NN.type || "Gold Guardian" === NN.type) return !0;
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L105)

```diff
-         const Lt = (0, Rt.l)(tt);
+         const tN = (0, ON.i)(NN);
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L135)

```diff
-   42739: (tt, pt, ht) => {
+   42758: (NN, nN, eN) => {
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L139)

```diff
-     var Lt = ht(42693);
+     var tN = eN(42712);
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L141)

```diff
-     var At = ht(42748);
+     var VN = eN(42760);
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L146)

```diff
-         Gt = pt => bt ? (0, At.b)(pt[0] - tt.mapOrigin[0], pt[2] - tt.mapOrigin[2], bt.bounds) : [50, 50],
+         HN = nN => uN ? (0, VN.e)(nN[0] - NN.mapOrigin[0], nN[2] - NN.mapOrigin[2], uN.bounds) : [50, 50],
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L151-L152` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L151-L152) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L151-L152)

```diff
-             name: ht(tt.visited && tt.nameKey ? null !== (pt = tt.mapLabelKey) && void 0 !== pt ? pt : tt.nameKey : "skyblockGame:mapUnknown"),
-             icon: tt.visited && null !== (Lt = tt.icon) && void 0 !== Lt ? Lt : "unknown",
+             name: eN(NN.visited && NN.nameKey ? null !== (nN = NN.mapLabelKey) && void 0 !== nN ? nN : NN.nameKey : "skyblockGame:mapUnknown"),
+             icon: NN.visited && null !== (tN = NN.icon) && void 0 !== tN ? tN : "unknown",
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L165)

```diff
-             icon: pt.visited && null !== (Lt = pt.icon) && void 0 !== Lt ? Lt : "unknown",
+             icon: nN.visited && null !== (tN = nN.icon) && void 0 !== tN ? tN : "unknown",
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L178)

```diff
-             name: ht(null !== (pt = tt.nameKey) && void 0 !== pt ? pt : "skyblockGame:mapUnknown"),
+             name: eN(null !== (nN = NN.nameKey) && void 0 !== nN ? nN : "skyblockGame:mapUnknown"),
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L188)

```diff
-         Tt = Lt ? et : kt,
+         dN = tN ? FN : fN,
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L195)

```diff
-         portals: Lt ? mt : [],
+         portals: tN ? rN : [],
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L201)

```diff
-         canTravel: [...Tt, ...Lt ? mt : []].some((tt => tt.visited && !tt.current)),
+         canTravel: [...dN, ...tN ? rN : []].some((NN => NN.visited && !NN.current)),
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L232)

```diff
-           id: `${ht.id}-${Lt}`,
+           id: `${eN.id}-${tN}`,
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L239-L240` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L239-L240) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L239-L240)

```diff
-     var Gt = ht(42763);
-     class et extends Gt.d {}
+     var HN = eN(42771);
+     class FN extends HN.b {}
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L260)

```diff
-           if (!this.map || this.pending || this.Wr) return;
+           if (!this.map || this.pending || this.SB) return;
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L271)

```diff
-                   expiresAt: this.now() + Lt.b
+                   expiresAt: this.now() + tN.c
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L291)

```diff
-         if (!this.Wr)
+         if (!this.SB)
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L301)

```diff
-                 this.pending = null, this.feedbackKey = null !== (At = tt.errorKey) && void 0 !== At ? At : "", null === tt.errorKey && this.close()
+                 this.pending = null, this.feedbackKey = null !== (VN = NN.errorKey) && void 0 !== VN ? VN : "", null === NN.errorKey && this.close()
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L328)

```diff
-     var Tt = ht(432);
+     var dN = eN(448);
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L357)

```diff
-             id: `landmark:${tt.id}`,
+             id: `landmark:${NN.id}`,
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L359-L360` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L359-L360) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L359-L360)

```diff
-             icon: null !== (pt = tt.icon) && void 0 !== pt ? pt : "unknown",
-             nameKey: null !== (ht = tt.nameKey) && void 0 !== ht ? ht : "skyblockGame:compassUnknown",
+             icon: null !== (nN = NN.icon) && void 0 !== nN ? nN : "unknown",
+             nameKey: null !== (eN = NN.nameKey) && void 0 !== eN ? eN : "skyblockGame:compassUnknown",
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L371)

```diff
-         if ("enemy" !== this.kind || this.alive(tt.wh)) return this.position(tt.wh)
+         if ("enemy" !== this.kind || this.alive(NN.xe)) return this.position(NN.xe)
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L380-L381` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L380-L381) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L380-L381)

```diff
-             id: `${this.kind}:${Lt.compassEntityId}`,
-             wh: Lt.compassEntityId,
+             id: `${this.kind}:${tN.compassEntityId}`,
+             xe: tN.compassEntityId,
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L383)

```diff
-             icon: null !== (pt = Lt.icon) && void 0 !== pt ? pt : Lt.npcSkin ? `npc_${Lt.npcSkin}` : this.kind,
+             icon: null !== (nN = tN.icon) && void 0 !== nN ? nN : tN.npcSkin ? `npc_${tN.npcSkin}` : this.kind,
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L386)

```diff
-             nameKey: null !== (ht = Lt.nameKey) && void 0 !== ht ? ht : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
+             nameKey: null !== (eN = tN.nameKey) && void 0 !== eN ? eN : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L404)

```diff
-             nameKey: null !== (pt = tt.nameKey) && void 0 !== pt ? pt : "skyblockGame:compassUnvisitedZone",
+             nameKey: null !== (nN = NN.nameKey) && void 0 !== nN ? nN : "skyblockGame:compassUnvisitedZone",
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L434-L435` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L434-L435) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L434-L435)

```diff
-         offset: Tt.d.computeShortestRotation(ht, (0, Tt.Mb)([Rt, 0, At])),
-         LO: Math.hypot(Rt, Lt[1] - pt[1], At)
+         offset: dN.d.computeShortestRotation(eN, (0, dN.Xb)([ON, 0, VN])),
+         fL: Math.hypot(ON, tN[1] - nN[1], VN)
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L472)

```diff
-                 LO: Math.hypot(ht[0] - tt[0], ht[1] - tt[1], ht[2] - tt[2])
+                 fL: Math.hypot(eN[0] - NN[0], eN[1] - NN[1], eN[2] - NN[2])
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L474)

```diff
-             })).filter((tt => tt.LO <= pt.range)).sort(((tt, pt) => tt.LO - pt.LO)).slice(0, pt.limit);
+             })).filter((NN => NN.fL <= nN.range)).sort(((NN, nN) => NN.fL - nN.fL)).slice(0, nN.limit);
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L503-L504) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L503-L504)

```diff
-     var Bt = ht(3986),
-       Dt = ht(64);
+     var iN = eN(4044),
+       wN = eN(77);
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L564-L566` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L564-L566) · [Before (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L564-L566)

```diff
-         et = tt => tt < 10 ? `0${tt}` : String(tt),
-         kt = pt ? `.${Lt}` : "";
-       return Gt > 0 ? `${Gt}:${et(Ut)}:${et(At)}${kt}` : `${Ut}:${et(At)}${kt}`
+         FN = NN => NN < 10 ? `0${NN}` : String(NN),
+         fN = nN ? `.${tN}` : "";
+       return HN > 0 ? `${HN}:${FN(KN)}:${FN(VN)}${fN}` : `${KN}:${FN(VN)}${fN}`
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L637-L642` → after: `L637-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L637-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L637-L642) · [Before (L637-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L637-L642)

```diff
-     var wt = ht(752);
-     var xt = ht(40199);
-     var Ht = ht(42771),
-       Vt = ht(3981),
-       ct = ht(26),
-       zt = ht(11528);
+     var lN = eN(772);
+     var xN = eN(40189);
+     var aN = eN(42779),
+       PN = eN(4036),
+       EN = eN(27),
+       mN = eN(11707);
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L730)

```diff
-     const Tp = new Set(Tt.zb);
+     const rn = new Set(dN.Hb);
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L872)

```diff
-       return `rgb(${Ip[tt].join(", ")})`
+       return `rgb(${Xn[NN].join(", ")})`
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L878)

```diff
-       for (const [Rt, At] of Object.entries(ht)) Lt[Rt] = "string" === typeof At ? At : tt(At.translationKey);
+       for (const [ON, VN] of Object.entries(eN)) tN[ON] = "string" === typeof VN ? VN : NN(VN.translationKey);
```

#### 49. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L926)

```diff
-           kind: null === this.followUp ? Ut : "step",
+           kind: null === this.followUp ? KN : "step",
```

#### 50. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L934` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L934) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L934)

```diff
-           iconItem: null !== (At = null === mt || void 0 === mt ? void 0 : mt.step.questIconItem) && void 0 !== At ? At : null,
+           iconItem: null !== (VN = null === rN || void 0 === rN ? void 0 : rN.step.questIconItem) && void 0 !== VN ? VN : null,
```

#### 51. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L952` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L952) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L952)

```diff
-           title: pt(`skyblockGame:${Lt}`),
+           title: nN(`skyblockGame:${tN}`),
```

#### 52. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L956)

```diff
-           description: bt.percent === Ut.percent ? null : pt(`${Ut.translationKey}Change`, {
+           description: uN.percent === KN.percent ? null : nN(`${KN.translationKey}Change`, {
```

#### 53. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1030` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1030) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1030)

```diff
-         null === tt || this.held ? this.advance() : (this.followUp = tt, this.token++, this.shownAt = this.now(), this.expiresAt = null !== pt && void 0 !== pt ? pt : this.shownAt + this.durationMs())
+         null === NN || this.held ? this.advance() : (this.followUp = NN, this.token++, this.shownAt = this.now(), this.expiresAt = null !== nN && void 0 !== nN ? nN : this.shownAt + this.durationMs())
```

#### 54. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1042` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1042) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1042)

```diff
-           At = null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.subquests.find((tt => "ready" === tt.status))) && void 0 !== pt ? pt : null === Rt || void 0 === Rt ? void 0 : Rt.subquests.find((tt => "active" === tt.status));
+           VN = null !== (nN = null === ON || void 0 === ON ? void 0 : ON.subquests.find((NN => "ready" === NN.status))) && void 0 !== nN ? nN : null === ON || void 0 === ON ? void 0 : ON.subquests.find((NN => "active" === NN.status));
```

#### 55. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1055) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1055)

```diff
-         this.current = this.held ? null : null !== (tt = this.pending.shift()) && void 0 !== tt ? tt : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
+         this.current = this.held ? null : null !== (NN = this.pending.shift()) && void 0 !== NN ? NN : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1066-L1069` → after: `L1066-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1066-L1069) · [Before (L1066-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1066-L1069)

```diff
-     var Cp = ht(42778),
-       jp = ht(42787),
-       lp = ht(42734),
-       Xp = ht(3681);
+     var bn = eN(42796),
+       Gn = eN(42805),
+       sn = eN(42743),
+       cn = eN(3741);
```

#### 57. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1079)

```diff
-       const pt = new Xp.i(tt);
+       const nN = new cn.k(NN);
```

#### 58. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1118)

```diff
-         At.push(`${(50+et*Ut).toFixed(2)} ${(50+et*Gt).toFixed(2)}`)
+         VN.push(`${(50+FN*KN).toFixed(2)} ${(50+FN*HN).toFixed(2)}`)
```

#### 59. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1120) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1120)

```diff
-       return `M${At.join("L")}Z`
+       return `M${VN.join("L")}Z`
```

#### 60. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1122` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1122) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1122)

```diff
-     var Pp = ht(4554);
+     var Dn = eN(4658);
```

#### 61. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1145` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1145) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1145)

```diff
-         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Wr = !1, this.mountCompass = tt => {
+         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.SB = !1, this.mountCompass = NN => {
```

#### 62. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1147)

```diff
-           if (null === (pt = this.stopLayout) || void 0 === pt || pt.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !tt || this.Wr) return;
+           if (null === (nN = this.stopLayout) || void 0 === nN || nN.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !NN || this.SB) return;
```

#### 63. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1158)

```diff
-           const Lt = (0, lp.e)(gp, [tt], this.layout);
+           const tN = (0, sn.d)(pn, [NN], this.layout);
```

#### 64. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1163)

```diff
-           this.terrain = this.Wr ? null : tt, this.render(this.frame)
+           this.terrain = this.SB ? null : NN, this.render(this.frame)
```

#### 65. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1169)

```diff
-           this.player = this.Wr ? null : tt, this.render(this.frame)
+           this.player = this.SB ? null : NN, this.render(this.frame)
```

#### 66. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1172` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1172) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1172)

```diff
-           if (null === (pt = this.stopWaypoint) || void 0 === pt || pt.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !tt || this.Wr) return;
+           if (null === (nN = this.stopWaypoint) || void 0 === nN || nN.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !NN || this.SB) return;
```

#### 67. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1174` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1174) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1174)

```diff
-           Lt.replaceChildren((0, jp.d)("quest")), this.markerIcon = "quest", this.waypoint = {
+           tN.replaceChildren((0, Gn.c)("quest")), this.markerIcon = "quest", this.waypoint = {
```

#### 68. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1180)

```diff
-             LO: tt.querySelector(".SkyblockQuestWaypointDistance"),
+             fL: NN.querySelector(".SkyblockQuestWaypointDistance"),
```

#### 69. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1211` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1211) · [Before (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1211)

```diff
-           if (null === (pt = this.stopWaypointOrigin) || void 0 === pt || pt.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = tt && !this.Wr ? Number(tt.dataset.notificationToken) : null, tt && !this.Wr && !(0, Pp.c)()) {
+           if (null === (nN = this.stopWaypointOrigin) || void 0 === nN || nN.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = NN && !this.SB ? Number(NN.dataset.notificationToken) : null, NN && !this.SB && !(0, Dn.b)()) {
```

#### 70. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1240)

```diff
-               return (null !== (pt = tt.querySelector(".MiddleTextTop")) && void 0 !== pt ? pt : tt).getBoundingClientRect()
+               return (null !== (nN = NN.querySelector(".MiddleTextTop")) && void 0 !== nN ? nN : NN).getBoundingClientRect()
```

#### 71. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1253` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1253) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1253)

```diff
-                 et = `${kt}px`, Gt = tt;
+                 FN = `${fN}px`, HN = NN;
```

#### 72. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1270)

```diff
-           tt.style.top = `${Gt}px`, this.compassSize.trackHalfWidth !== mt && this.render(this.frame)
+           NN.style.top = `${HN}px`, this.compassSize.trackHalfWidth !== rN && this.render(this.frame)
```

#### 73. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1274)

```diff
-         this.searchAreas[tt] = this.Wr ? null : pt, this.render(this.frame)
+         this.searchAreas[NN] = this.SB ? null : nN, this.render(this.frame)
```

#### 74. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1277)

```diff
-         if (this.Wr) return;
+         if (this.SB) return;
```

#### 75. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1289) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1289)

```diff
-             bt || (bt = document.createElement("span"), bt.className = "SkyblockCompassMarker", this.markers.set(Lt.id, bt), this.compass.track.appendChild(bt)), bt.dataset.icon !== Lt.icon && (bt.dataset.icon = Lt.icon, bt.replaceChildren((0, jp.d)(Lt.icon))), bt.style.color = n … [truncated]
+             uN || (uN = document.createElement("span"), uN.className = "SkyblockCompassMarker", this.markers.set(tN.id, uN), this.compass.track.appendChild(uN)), uN.dataset.icon !== tN.icon && (uN.dataset.icon = tN.icon, uN.replaceChildren((0, Gn.c)(tN.icon))), uN.style.color = n … [truncated]
```

#### 76. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1305-L1306` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1305-L1306) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1305-L1306)

```diff
-             ht.style.left = `${pt.left}%`, ht.style.top = `${pt.top}%`, ht.style.width = `${pt.width}%`, ht.style.height = `${pt.height}%`
-           } if (this.player && (np(this.player, !(null !== tt && void 0 !== tt && tt.player) || tt.player.hidden), null !== tt && void 0 !== tt && tt.player && (this.player.style.left = `${tt.player.left}%`, this.player.style.top = `${tt.player.top}%`, this.player.style.setProper … [truncated]
+             eN.style.left = `${nN.left}%`, eN.style.top = `${nN.top}%`, eN.style.width = `${nN.width}%`, eN.style.height = `${nN.height}%`
+           } if (this.player && (In(this.player, !(null !== NN && void 0 !== NN && NN.player) || NN.player.hidden), null !== NN && void 0 !== NN && NN.player && (this.player.style.left = `${NN.player.left}%`, this.player.style.top = `${NN.player.top}%`, this.player.style.setProper … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1313` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1313) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1313)

```diff
-             LO: bt,
+             fL: uN,
```

#### 78. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1338) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1338)

```diff
-               mt = (0, Cp.c)(Gt, pt, this.viewport),
+               rN = (0, bn.d)(HN, nN, this.viewport),
```

#### 79. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1340-L1342` → after: `L1340-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1340-L1342) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1340-L1342)

```diff
-               Ot = et < 1 ? kt.x + (mt.x - kt.x) * Tt : mt.x,
-               rt = et < 1 ? kt.y + (mt.y - kt.y) * Tt : mt.y;
-             ht.style.translate = `${Ot}vw ${rt}vh`, Lt.style.clipPath = `inset(${pt.top}px ${pt.x}px ${pt.bottom}px)`, np(Rt, et < 1 || !tt.waypoint.text), Rt.style.opacity = String(1 - tt.waypoint.nearness), tt.waypoint.text && (Rt.style.translate = `${tt.waypoint.text.x}vw ${tt … [truncated]
+               LN = FN < 1 ? fN.x + (rN.x - fN.x) * dN : rN.x,
+               BN = FN < 1 ? fN.y + (rN.y - fN.y) * dN : rN.y;
+             eN.style.translate = `${LN}vw ${BN}vh`, tN.style.clipPath = `inset(${nN.top}px ${nN.x}px ${nN.bottom}px)`, In(ON, FN < 1 || !NN.waypoint.text), ON.style.opacity = String(1 - NN.waypoint.nearness), NN.waypoint.text && (ON.style.translate = `${NN.waypoint.text.x}vw ${NN … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1351) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1351)

```diff
-         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Wr = !0
+         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.SB = !0
```

#### 81. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1360)

```diff
-     var yp = ht(42756);
+     var Un = eN(42765);
```

#### 82. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1367)

```diff
-         this.map = tt, this.quests = pt, this.compass = ht, this.display = new Fp, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Wr = !1, this.snapshot = null, this.texts = new Map, this.translate = Lt
+         this.map = NN, this.quests = nN, this.compass = eN, this.display = new vn, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.SB = !1, this.snapshot = null, this.texts = new Map, this.translate = tN
```

#### 83. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1373) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1373)

```diff
-         const ht = void 0 === pt ? tt : `${tt} ${pt}`;
+         const eN = void 0 === nN ? NN : `${NN} ${nN}`;
```

#### 84. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1376` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1376) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1376)

```diff
-           LO: pt
+           fL: nN
```

#### 85. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1383) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1383)

```diff
-         if (this.Wr) return;
+         if (this.SB) return;
```

#### 86. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1403` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1403) · [Before (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1403)

```diff
-               Lt = tt => "quest" === tt.kind ? tt.LO - 1 : tt.LO,
+               tN = NN => "quest" === NN.kind ? NN.fL - 1 : NN.fL,
```

#### 87. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1419)

```diff
-             for (const Lt of tt) Math.abs(Lt.offset) <= pt && (!ht || Lt.LO < ht.LO || Lt.LO === ht.LO && Math.abs(Lt.offset) < Math.abs(ht.offset)) && (ht = Lt);
+             for (const tN of NN) Math.abs(tN.offset) <= nN && (!eN || tN.fL < eN.fL || tN.fL === eN.fL && Math.abs(tN.offset) < Math.abs(eN.offset)) && (eN = tN);
```

#### 88. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1424` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1424) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1424)

```diff
-             return null !== (pt = tt.displayName) && void 0 !== pt ? pt : this.translateCached(tt.nameKey)
+             return null !== (nN = NN.displayName) && void 0 !== nN ? nN : this.translateCached(NN.nameKey)
```

#### 89. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1443` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1443) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1443)

```diff
-                   left: null !== Lt && void 0 !== Lt ? Lt : 0,
+                   left: null !== tN && void 0 !== tN ? tN : 0,
```

#### 90. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1447` → after: `L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1447) · [Before (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1447)

```diff
-               label: et ? `${kt(et)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Qt(et.LO,this.locale))}` : ""
+               label: FN ? `${fN(FN)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",gN(FN.fL,this.locale))}` : ""
```

#### 91. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1460` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1460) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1460)

```diff
-             } = (0, At.d)(pt, ht, Rt, Lt.background.bounds);
+             } = (0, VN.g)(nN, eN, ON, tN.background.bounds);
```

#### 92. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1465)

```diff
-           const [Gt, et] = (0, At.b)(pt, ht, Lt.background.bounds);
+           const [HN, FN] = (0, VN.e)(nN, eN, tN.background.bounds);
```

#### 93. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1479` → after: `L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1479) · [Before (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1479)

```diff
-           } = Lt.background, [pt, ht] = (0, At.b)(Ot.position[0] - Lt.mapOrigin[0], Ot.position[2] - Lt.mapOrigin[2], tt);
+           } = tN.background, [nN, eN] = (0, VN.e)(LN.position[0] - tN.mapOrigin[0], LN.position[2] - tN.mapOrigin[2], NN);
```

#### 94. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1505` → after: `L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1505) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1505)

```diff
-             LO: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Lt)),
+             fL: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(tN)),
```

#### 95. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1512` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1512) · [Before (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1512)

```diff
-         this.Wr = !0, this.snapshot = null, this.display.dispose()
+         this.SB = !0, this.snapshot = null, this.display.dispose()
```

#### 96. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1539-L1540` → after: `L1539-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1539-L1540) · [Before (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1539-L1540)

```diff
-           label: this.translate(`skyblockGame:${tt}`),
-           description: this.translate(`skyblockGame:${tt}Description`)
+           label: this.translate(`skyblockGame:${NN}`),
+           description: this.translate(`skyblockGame:${NN}Description`)
```

#### 97. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1560` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1560) · [Before (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1560)

```diff
-         }), pt("skyblockGame:noYoungCropXp")] : Object.entries("mining" === tt ? Kp : qp).map((tt => {
+         }), nN("skyblockGame:noYoungCropXp")] : Object.entries("mining" === NN ? jn : hn).map((NN => {
```

#### 98. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1578)

```diff
-         if (!this.Wr) {
+         if (!this.SB) {
```

#### 99. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1604)

```diff
-         if (!this.progress || this.Wr || ht) return;
+         if (!this.progress || this.SB || eN) return;
```

#### 100. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1607)

```diff
-           return "Air" === pt || pt === `Barkless ${tt}` ? Object.hasOwn(rp, ht) ? {
+           return "Air" === nN || nN === `Barkless ${NN}` ? Object.hasOwn(Ln, eN) ? {
```

#### 101. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1640)

```diff
-         if (this.Wr) return;
+         if (this.SB) return;
```

#### 102. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1657)

```diff
-           levelUpToken: null !== Rt && void 0 !== Rt ? Rt : bt
+           levelUpToken: null !== ON && void 0 !== ON ? ON : uN
```

#### 103. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1703` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1703) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1703)

```diff
-           detail: null !== (tt = Lt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
+           detail: null !== (NN = tN.find((NN => NN.selected))) && void 0 !== NN ? NN : null,
```

#### 104. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1710) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1710)

```diff
-             levelUpToken: null !== (pt = null === (ht = this.recent) || void 0 === ht ? void 0 : ht.levelUpToken) && void 0 !== pt ? pt : null,
+             levelUpToken: null !== (nN = null === (eN = this.recent) || void 0 === eN ? void 0 : eN.levelUpToken) && void 0 !== nN ? nN : null,
```

#### 105. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1744` → after: `L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1744) · [Before (L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1744)

```diff
-           this.selected = null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.trackedQuestId) && void 0 !== tt ? tt : null, this.show()
+           this.selected = null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.trackedQuestId) && void 0 !== NN ? NN : null, this.show()
```

#### 106. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1751)

```diff
-           !this.Wr && null !== tt && void 0 !== tt && tt.canTrack && (this.trackReplyDeadline = this.now() + Lt.b, this.requestTracking(tt.id), this.emit())
+           !this.SB && null !== NN && void 0 !== NN && NN.canTrack && (this.trackReplyDeadline = this.now() + tN.c, this.requestTracking(NN.id), this.emit())
```

#### 107. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1760` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1760) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1760)

```diff
-         return null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.trackedQuestId) && void 0 !== tt ? tt : null
+         return null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.trackedQuestId) && void 0 !== NN ? NN : null
```

#### 108. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1763` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1763) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1763)

```diff
-         !this.Wr && this.notifications.enqueue(tt) && this.emitNotification()
+         !this.SB && this.notifications.enqueue(NN) && this.emitNotification()
```

#### 109. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1770-L1771` → after: `L1770-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1770-L1771) · [Before (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1770-L1771)

```diff
-         if (this.Wr) return;
-         this.notifications.Pm() && this.emitNotification();
+         if (this.SB) return;
+         this.notifications.kr() && this.emitNotification();
```

#### 110. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1782` → after: `L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1782) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1782)

```diff
-         if (!this.Wr)
+         if (!this.SB)
```

#### 111. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1794-L1796` → after: `L1794-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1794-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1794-L1796) · [Before (L1794-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1794-L1796)

```diff
-             params: null !== (pt = tt.npcNoteParams) && void 0 !== pt ? pt : {},
-             nameKeys: null !== (ht = tt.npcNoteNameKeys) && void 0 !== ht ? ht : {},
-             iconItem: null !== (Lt = tt.npcNoteIconItem) && void 0 !== Lt ? Lt : null
+             params: null !== (nN = NN.npcNoteParams) && void 0 !== nN ? nN : {},
+             nameKeys: null !== (eN = NN.npcNoteNameKeys) && void 0 !== eN ? eN : {},
+             iconItem: null !== (tN = NN.npcNoteIconItem) && void 0 !== tN ? tN : null
```

#### 112. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1805)

```diff
-           this.authoritative = tt.snapshot, this.notifications.Pm() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
+           this.authoritative = NN.snapshot, this.notifications.kr() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
```

#### 113. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1814` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1814) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1814)

```diff
-         this.Wr || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
+         this.SB || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
```

#### 114. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1818)

```diff
-         return null !== (tt = this.translateWithIcons) && void 0 !== tt ? tt : this.translate
+         return null !== (NN = this.translateWithIcons) && void 0 !== NN ? NN : this.translate
```

#### 115. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1849-L1850` → after: `L1849-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1849-L1850) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1849-L1850)

```diff
-           finished: new Set([...null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.finished) && void 0 !== ht ? ht : [], ...bt]),
-           unlocked: new Set([...null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.unlocked) && void 0 !== Lt ? Lt : [], ...Ut])
+           finished: new Set([...null !== (eN = null === HN || void 0 === HN ? void 0 : HN.finished) && void 0 !== eN ? eN : [], ...uN]),
+           unlocked: new Set([...null !== (tN = null === HN || void 0 === HN ? void 0 : HN.unlocked) && void 0 !== tN ? tN : [], ...KN])
```

#### 116. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1860` → after: `L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1860) · [Before (L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1860)

```diff
-             const kt = null !== (ht = pt.handInNpcName) && void 0 !== ht ? ht : tt.giverName,
+             const fN = null !== (eN = nN.handInNpcName) && void 0 !== eN ? eN : NN.giverName,
```

#### 117. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1882` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1882) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1882)

```diff
-               iconItem: Ot && null !== (Lt = pt.questIconItem) && void 0 !== Lt ? Lt : null,
+               iconItem: LN && null !== (tN = nN.questIconItem) && void 0 !== tN ? tN : null,
```

#### 118. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1903` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1903) · [Before (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1903)

```diff
-           focusStep: null !== (Lt = Ut.find((tt => null !== tt.barPercent))) && void 0 !== Lt ? Lt : null,
+           focusStep: null !== (tN = KN.find((NN => null !== NN.barPercent))) && void 0 !== tN ? tN : null,
```

#### 119. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1912` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1912) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1912)

```diff
-         const kt = [...null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.active) && void 0 !== tt ? tt : [], ...null !== (ht = null === (Lt = this.authoritative) || void 0 === Lt ? void 0 : Lt.completed) && void 0 !== ht ? ht : []];
+         const fN = [...null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.active) && void 0 !== NN ? NN : [], ...null !== (eN = null === (tN = this.authoritative) || void 0 === tN ? void 0 : tN.completed) && void 0 !== eN ? eN : []];
```

#### 120. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1914-L1915` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1914-L1915) · [Before (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1914-L1915)

```diff
-         kt.some((tt => tt.id === this.selected)) || (this.selected = null !== (mt = null !== (Tt = null === (Ot = this.authoritative) || void 0 === Ot ? void 0 : Ot.trackedQuestId) && void 0 !== Tt ? Tt : null === (rt = kt[0]) || void 0 === rt ? void 0 : rt.id) && void 0 !== mt ? … [truncated]
-         const ft = null !== (Rt = null === (At = this.authoritative) || void 0 === At ? void 0 : At.active.map((tt => this.entry(tt, !1)))) && void 0 !== Rt ? Rt : [];
+         fN.some((NN => NN.id === this.selected)) || (this.selected = null !== (rN = null !== (dN = null === (LN = this.authoritative) || void 0 === LN ? void 0 : LN.trackedQuestId) && void 0 !== dN ? dN : null === (BN = fN[0]) || void 0 === BN ? void 0 : BN.id) && void 0 !== rN ? … [truncated]
+         const jN = null !== (ON = null === (VN = this.authoritative) || void 0 === VN ? void 0 : VN.active.map((NN => this.entry(NN, !1)))) && void 0 !== ON ? ON : [];
```

#### 121. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1917) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1917)

```diff
-         const Kt = null !== (bt = null === (Ut = this.authoritative) || void 0 === Ut ? void 0 : Ut.completed.map((tt => this.entry(tt, !0)))) && void 0 !== bt ? bt : [];
+         const TN = null !== (uN = null === (KN = this.authoritative) || void 0 === KN ? void 0 : KN.completed.map((NN => this.entry(NN, !0)))) && void 0 !== uN ? uN : [];
```

#### 122. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1924-L1925` → after: `L1924-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1924-L1925) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1924-L1925)

```diff
-           detail: null !== (Gt = [...ft, ...Kt].find((tt => tt.selected))) && void 0 !== Gt ? Gt : null,
-           tracked: null !== (et = ft.find((tt => tt.tracked))) && void 0 !== et ? et : null,
+           detail: null !== (HN = [...jN, ...TN].find((NN => NN.selected))) && void 0 !== HN ? HN : null,
+           tracked: null !== (FN = jN.find((NN => NN.tracked))) && void 0 !== FN ? FN : null,
```

#### 123. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1935` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1935) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1935)

```diff
-       return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.active.find((pt => pt.id === tt.trackedQuestId))) && void 0 !== pt ? pt : null
+       return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.active.find((nN => nN.id === NN.trackedQuestId))) && void 0 !== nN ? nN : null
```

#### 124. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1966)

```diff
-         if (!this.Wr) return "open" === tt.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== tt.kind ? "snapshot" === tt.kind && (this.authoritative = tt.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (pt = null === (ht = this.p … [truncated]
+         if (!this.SB) return "open" === NN.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== NN.kind ? "snapshot" === NN.kind && (this.authoritative = NN.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (nN = null === (eN = this.p … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1977)

```diff
-         void 0 !== ht ? this.open && this.pickerDungeonId === tt || (this.pickerDungeonId = tt, this.pageIndex = Math.max(0, ht.difficulties.findLastIndex((tt => null !== tt.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
+         void 0 !== eN ? this.open && this.pickerDungeonId === NN || (this.pickerDungeonId = NN, this.pageIndex = Math.max(0, eN.difficulties.findLastIndex((NN => null !== NN.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1981` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1981) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1981)

```diff
-         const Lt = null !== (pt = null === (ht = this.pickerEntry()) || void 0 === ht ? void 0 : ht.difficulties.length) && void 0 !== pt ? pt : 0;
+         const tN = null !== (nN = null === (eN = this.pickerEntry()) || void 0 === eN ? void 0 : eN.difficulties.length) && void 0 !== nN ? nN : 0;
```

#### 127. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1986` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L1986) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L1986)

```diff
-         return null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.dungeons.find((tt => tt.id === this.pickerDungeonId))) && void 0 !== tt ? tt : null
+         return null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.dungeons.find((NN => NN.id === this.pickerDungeonId))) && void 0 !== NN ? NN : null
```

#### 128. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2012) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2012)

```diff
-           beatenSummary: `${ht} / ${pt.length}`,
+           beatenSummary: `${eN} / ${nN.length}`,
```

#### 129. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2027-L2030` → after: `L2027-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2027-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2027-L2030) · [Before (L2027-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2027-L2030)

```diff
-             bossMobType: null !== (Lt = null === Ut || void 0 === Ut ? void 0 : Ut.bossMobType) && void 0 !== Lt ? Lt : null,
-             bossMobVariation: null !== (Rt = null === Ut || void 0 === Ut ? void 0 : Ut.bossMobVariation) && void 0 !== Rt ? Rt : null,
-             lockedHint: null !== (At = null === Gt || void 0 === Gt ? void 0 : Gt.text) && void 0 !== At ? At : null,
-             lockedHintHighlight: null !== (bt = null === Gt || void 0 === Gt ? void 0 : Gt.highlight) && void 0 !== bt ? bt : null,
+             bossMobType: null !== (tN = null === KN || void 0 === KN ? void 0 : KN.bossMobType) && void 0 !== tN ? tN : null,
+             bossMobVariation: null !== (ON = null === KN || void 0 === KN ? void 0 : KN.bossMobVariation) && void 0 !== ON ? ON : null,
+             lockedHint: null !== (VN = null === HN || void 0 === HN ? void 0 : HN.text) && void 0 !== VN ? VN : null,
+             lockedHintHighlight: null !== (uN = null === HN || void 0 === HN ? void 0 : HN.highlight) && void 0 !== uN ? uN : null,
```

#### 130. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2054-L2055` → after: `L2054-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2054-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2054-L2055) · [Before (L2054-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2054-L2055)

```diff
-         const At = null !== (ht = null === (Lt = this.authoritative) || void 0 === Lt ? void 0 : Lt.dungeons) && void 0 !== ht ? ht : [],
-           bt = pt > 0 ? tt : null !== (Rt = At[At.indexOf(tt) - 1]) && void 0 !== Rt ? Rt : null,
+         const VN = null !== (eN = null === (tN = this.authoritative) || void 0 === tN ? void 0 : tN.dungeons) && void 0 !== eN ? eN : [],
+           uN = nN > 0 ? NN : null !== (ON = VN[VN.indexOf(NN) - 1]) && void 0 !== ON ? ON : null,
```

#### 131. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2109) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2109)

```diff
-         const Lt = null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.dungeons) && void 0 !== tt ? tt : [];
+         const tN = null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.dungeons) && void 0 !== NN ? NN : [];
```

#### 132. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2111` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2111) · [Before (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2111)

```diff
-         Lt.some((tt => tt.id === this.selected)) || (this.selected = null !== (Rt = null === (At = Lt[0]) || void 0 === At ? void 0 : At.id) && void 0 !== Rt ? Rt : null);
+         tN.some((NN => NN.id === this.selected)) || (this.selected = null !== (ON = null === (VN = tN[0]) || void 0 === VN ? void 0 : VN.id) && void 0 !== ON ? ON : null);
```

#### 133. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2117)

```diff
-           detail: null !== (ht = bt.find((tt => tt.selected))) && void 0 !== ht ? ht : null,
+           detail: null !== (eN = uN.find((NN => NN.selected))) && void 0 !== eN ? eN : null,
```

#### 134. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2298` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2298) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2298)

```diff
-       for (const [tt, pt] of Object.entries(null !== (fh = PU.blocks) && void 0 !== fh ? fh : {})) {
+       for (const [NN, nN] of Object.entries(null !== (Te = vK.blocks) && void 0 !== Te ? Te : {})) {
```

#### 135. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2305) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2305)

```diff
-       for (const tt of null !== (Kh = PU.drops) && void 0 !== Kh ? Kh : []) {
+       for (const NN of null !== (he = vK.drops) && void 0 !== he ? he : []) {
```

#### 136. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2343` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2343) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2343)

```diff
-         if (!this.Wr)
+         if (!this.SB)
```

#### 137. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2373` → after: `L2373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2373) · [Before (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2373)

```diff
-           detail: null !== (tt = pt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
+           detail: null !== (NN = nN.find((NN => NN.selected))) && void 0 !== NN ? NN : null,
```

#### 138. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2385` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2385) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2385)

```diff
-           label: this.translate(`skyblockGame:${tt}`),
+           label: this.translate(`skyblockGame:${NN}`),
```

#### 139. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2396` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2396) · [Before (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2396)

```diff
-         const Lt = null !== (pt = this.counts.get(tt.id)) && void 0 !== pt ? pt : 0,
+         const tN = null !== (nN = this.counts.get(NN.id)) && void 0 !== nN ? nN : 0,
```

#### 140. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2398` → after: `L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2398) · [Before (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2398)

```diff
-           At = null !== (ht = tt.tiers[Rt]) && void 0 !== ht ? ht : null,
+           VN = null !== (eN = NN.tiers[ON]) && void 0 !== eN ? eN : null,
```

#### 141. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2422) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2422)

```diff
-           skill: this.translate(`skyblockGame:${tt.category}`)
+           skill: this.translate(`skyblockGame:${NN.category}`)
```

#### 142. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2432` → after: `L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2432) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2432)

```diff
-         return ih(tt, null !== (pt = this.counts.get(tt.id)) && void 0 !== pt ? pt : 0)
+         return Re(NN, null !== (nN = this.counts.get(NN.id)) && void 0 !== nN ? nN : 0)
```

#### 143. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2446` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2446) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2446)

```diff
-         this.bm = tt, this.storage = pt, this.now = ht, this.view = null, this.token = 0, this.hideTimer = null
+         this.dr = NN, this.storage = nN, this.now = eN, this.view = null, this.token = 0, this.hideTimer = null
```

#### 144. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2468` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2468) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2468)

```diff
-         "arrival" === (null === (pt = this.view) || void 0 === pt ? void 0 : pt.phase) && this.view.token === tt && (this.clearTimer(), this.view = null, this.bm(null))
+         "arrival" === (null === (nN = this.view) || void 0 === nN ? void 0 : nN.phase) && this.view.token === NN && (this.clearTimer(), this.view = null, this.dr(null))
```

#### 145. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2480-L2481` → after: `L2480-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2480-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2480-L2481) · [Before (L2480-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2480-L2481)

```diff
-         }, this.bm(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.bm(null), null === At || void 0 === At || At()
+         }, this.dr(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.dr(null), null === VN || void 0 === VN || VN()
```

#### 146. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2497)

```diff
-         this.bm = tt, this.isBusy = pt, this.holdQuestPopups = ht, this.onHeldCoinsChanged = Lt, this.onCoinLanded = Rt, this.onStarted = At, this.onFinished = bt, this.onItemLanded = Ut, this.now = Gt, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.dr = NN, this.isBusy = nN, this.holdQuestPopups = eN, this.onHeldCoinsChanged = tN, this.onCoinLanded = ON, this.onStarted = VN, this.onFinished = uN, this.onItemLanded = KN, this.now = HN, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 147. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2501` → after: `L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2501) · [Before (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2501)

```diff
-         return null !== (tt = null === (pt = this.playing) || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null
+         return null !== (NN = null === (nN = this.playing) || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null
```

#### 148. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2507` → after: `L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2507) · [Before (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2507)

```diff
-         return ht - (null !== (tt = null === (pt = this.playing) || void 0 === pt ? void 0 : pt.released) && void 0 !== tt ? tt : 0)
+         return eN - (null !== (NN = null === (nN = this.playing) || void 0 === nN ? void 0 : nN.released) && void 0 !== NN ? NN : 0)
```

#### 149. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2510` → after: `L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2510) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2510)

```diff
-         "dailyRewardClaimed" !== tt.kind ? (this.queue.push(tt), this.Pm()) : this.held.push({
+         "dailyRewardClaimed" !== NN.kind ? (this.queue.push(NN), this.kr()) : this.held.push({
```

#### 150. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2534` → after: `L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2534) · [Before (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2534)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.bm(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.dr(null)
```

#### 151. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2554) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2554)

```diff
-         }, this.holdQuestPopups(!0), this.bm(ht), this.onStarted(ht)
+         }, this.holdQuestPopups(!0), this.dr(eN), this.onStarted(eN)
```

#### 152. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2557)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.bm(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.dr(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 153. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2578) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2578)

```diff
-         this.bm = tt, this.isBusy = pt, this.onStarted = ht, this.now = Lt, this.waiting = [], this.playing = null, this.token = 0, this.itemName = tt => tt
+         this.dr = NN, this.isBusy = nN, this.onStarted = eN, this.now = tN, this.waiting = [], this.playing = null, this.token = 0, this.itemName = NN => NN
```

#### 154. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2582` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2582) · [Before (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2582)

```diff
-         return null !== (tt = null === (pt = this.playing) || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null
+         return null !== (NN = null === (nN = this.playing) || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null
```

#### 155. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2588)

```diff
-         this.waiting.push(...tt.mailLetters), this.Pm()
+         this.waiting.push(...NN.mailLetters), this.kr()
```

#### 156. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2592` → after: `L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2592) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2592)

```diff
-         null !== this.playing && tt - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.bm(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(tt)
+         null !== this.playing && NN - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.dr(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(NN)
```

#### 157. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2595` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2595) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2595)

```diff
-         this.playing = null, this.waiting = [], this.bm(null)
+         this.playing = null, this.waiting = [], this.dr(null)
```

#### 158. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2609` → after: `L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2609) · [Before (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2609)

```diff
-         }, this.bm(ht), this.onStarted(ht)
+         }, this.dr(eN), this.onStarted(eN)
```

#### 159. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2619` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2619) · [Before (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2619)

```diff
-               label: null !== (pt = tt.mailItemLabel) && void 0 !== pt ? pt : this.itemName(tt.mailItemName)
+               label: null !== (nN = NN.mailItemLabel) && void 0 !== nN ? nN : this.itemName(NN.mailItemName)
```

#### 160. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2632` → after: `L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2632) · [Before (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2632)

```diff
-       const pt = [`M ${tt[0].x} ${tt[0].y}`];
+       const nN = [`M ${NN[0].x} ${NN[0].y}`];
```

#### 161. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2635` → after: `L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2635) · [Before (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2635)

```diff
-         pt.push(`Q ${tt[Lt].x} ${tt[Lt].y} ${(tt[Lt].x+ht.x)/2} ${(tt[Lt].y+ht.y)/2}`)
+         nN.push(`Q ${NN[tN].x} ${NN[tN].y} ${(NN[tN].x+eN.x)/2} ${(NN[tN].y+eN.y)/2}`)
```

#### 162. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2638` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2638) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2638)

```diff
-       return pt.push(`L ${ht.x} ${ht.y}`), pt.join(" ")
+       return nN.push(`L ${eN.x} ${eN.y}`), nN.join(" ")
```

#### 163. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2642)

```diff
-       return tt < pt ? `${tt}|${pt}` : `${pt}|${tt}`
+       return NN < nN ? `${NN}|${nN}` : `${nN}|${NN}`
```

#### 164. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2671)

```diff
-         if (!this.Wr)
+         if (!this.SB)
```

#### 165. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2684` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2684) · [Before (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2684)

```diff
-             ht.e(144).then((() => ht(8809))).then((ht => {
+             eN.e(144).then((() => eN(8893))).then((eN => {
```

#### 166. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2688` → after: `L2688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2688) · [Before (L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2688)

```diff
-               this.Wr || pt !== this.graphCount || (this.layout = function(tt, pt, ht) {
+               this.SB || nN !== this.graphCount || (this.layout = function(NN, nN, eN) {
```

#### 167. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2712-L2713` → after: `L2712-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2712-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2712-L2713) · [Before (L2712-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2712-L2713)

```diff
-                   width: Math.ceil(null !== (Lt = et.width) && void 0 !== Lt ? Lt : 0),
-                   height: Math.ceil(null !== (Rt = et.height) && void 0 !== Rt ? Rt : 0),
+                   width: Math.ceil(null !== (tN = FN.width) && void 0 !== tN ? tN : 0),
+                   height: Math.ceil(null !== (ON = FN.height) && void 0 !== ON ? ON : 0),
```

#### 168. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2719-L2720` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2719-L2720) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2719-L2720)

```diff
-                       left: (null !== (pt = Lt.x) && void 0 !== pt ? pt : 0) - 95,
-                       top: (null !== (ht = Lt.y) && void 0 !== ht ? ht : 0) - 26
+                       left: (null !== (nN = tN.x) && void 0 !== nN ? nN : 0) - 95,
+                       top: (null !== (eN = tN.y) && void 0 !== eN ? eN : 0) - 26
```

#### 169. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2726) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2726)

```diff
-                       Lt = null !== (pt = At.edge(ht.graphFromId, ht.graphToId).points) && void 0 !== pt ? pt : [];
+                       tN = null !== (nN = VN.edge(eN.graphFromId, eN.graphToId).points) && void 0 !== nN ? nN : [];
```

#### 170. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2729-L2730` → after: `L2729-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2729-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2729-L2730) · [Before (L2729-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2729-L2730)

```diff
-                       key: `${tt.graphFromId}|${tt.graphToId}|${tt.graphEdgeKind}`,
-                       path: Ph(ht.graphFromId === tt.graphFromId ? Lt : [...Lt].reverse())
+                       key: `${NN.graphFromId}|${NN.graphToId}|${NN.graphEdgeKind}`,
+                       path: pe(eN.graphFromId === NN.graphFromId ? tN : [...tN].reverse())
```

#### 171. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2759) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2759)

```diff
-         return null !== (tt = null === this.hoveredId || null === (pt = this.layout) || void 0 === pt ? void 0 : pt.plans.get(this.hoveredId)) && void 0 !== tt ? tt : new Set
+         return null !== (NN = null === this.hoveredId || null === (nN = this.layout) || void 0 === nN ? void 0 : nN.plans.get(this.hoveredId)) && void 0 !== NN ? NN : new Set
```

#### 172. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2787` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2787) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2787)

```diff
-               detail: null === ht.graphGiverName ? ht.graphZoneId : `${ht.graphGiverName} \xb7 ${ht.graphZoneId}`,
+               detail: null === eN.graphGiverName ? eN.graphZoneId : `${eN.graphGiverName} \xb7 ${eN.graphZoneId}`,
```

#### 173. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2812` → after: `L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2812) · [Before (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2812)

```diff
-     var nh = ht(41181);
+     var Se = eN(41221);
```

#### 174. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2841-L2842` → after: `L2841-L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2841-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2841-L2842) · [Before (L2841-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2841-L2842)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(ht)*Lt).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(ht)*Lt).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(eN)*tN).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(eN)*tN).toFixed(3)})`,
```

#### 175. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2845-L2846` → after: `L2845-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2845-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2845-L2846) · [Before (L2845-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2845-L2846)

```diff
-             "--duration": `${(1.8+7*pt%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*pt%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*nN%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*nN%3).toFixed(2)}s`
```

#### 176. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2864-L2867` → after: `L2864-L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2864-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2864-L2867) · [Before (L2864-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2864-L2867)

```diff
-           "--distance": `${Rt.toFixed(2)}rem`,
-           "--length": `${At.toFixed(2)}rem`,
-           "--width": `${bt}rem`,
-           "--duration": `${Math.round(Ut)}ms`,
+           "--distance": `${ON.toFixed(2)}rem`,
+           "--length": `${VN.toFixed(2)}rem`,
+           "--width": `${uN}rem`,
+           "--duration": `${Math.round(KN)}ms`,
```

#### 177. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2919` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2919) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2919)

```diff
-           Ut.push(`${(Gt/bt*100).toFixed(3)}% { opacity: ${Ot.toFixed(3)}; transform: translate(${rt.toFixed(3)}rem, ${ft.toFixed(3)}rem) rotate(${Kt.toFixed(2)}deg) scale(${mt.toFixed(3)}); filter: brightness(${Tt.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
+           KN.push(`${(HN/uN*100).toFixed(3)}% { opacity: ${LN.toFixed(3)}; transform: translate(${BN.toFixed(3)}rem, ${jN.toFixed(3)}rem) rotate(${TN.toFixed(2)}deg) scale(${rN.toFixed(3)}); filter: brightness(${dN.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
```

#### 178. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2921) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2921)

```diff
-         return `@keyframes SkyblockForgeSwordBurst { ${Ut.join(" ")} }`
+         return `@keyframes SkyblockForgeSwordBurst { ${KN.join(" ")} }`
```

#### 179. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2938` → after: `L2938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2938) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2938)

```diff
-           null !== this.forging || (null !== (ht = this.owned[(0, nh.o)(pt, tt)]) && void 0 !== ht ? ht : 0) <= 0 || (this.selected[tt] = this.selected[tt] === pt ? null : pt, this.status = null, null === (Lt = this.onPartSelected) || void 0 === Lt || Lt.call(this), this.emit())
+           null !== this.forging || (null !== (eN = this.owned[(0, Se.r)(nN, NN)]) && void 0 !== eN ? eN : 0) <= 0 || (this.selected[NN] = this.selected[NN] === nN ? null : nN, this.status = null, null === (tN = this.onPartSelected) || void 0 === tN || tN.call(this), this.emit())
```

#### 180. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2943` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/284.js#L2943) · [Before (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/284.js#L2943)

```diff
-           const At = (0, nh.n)(Rt);
+           const VN = (0, Se.p)(ON);
```
